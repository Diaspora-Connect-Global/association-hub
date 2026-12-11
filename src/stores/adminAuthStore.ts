import { onLocalSignOut, writeStoredActivity } from "@/lib/idleSessionChannel";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  adminLogin as adminLoginApi,
  completeAdminTwoFactorLogin,
  resendAdminTwoFactorLoginCode,
} from "@/services/graphql/adminAuth";
import type { AdminLoginResponse, AdminTwoFactorCodeSent, AdminUserInfo } from "@/services/graphql/adminAuth";
import { useAssociationAdminStore } from "@/stores/associationAdminStore";
import { clearTwoFactorPromptSeen } from "@/lib/twoFactorPrompt";
import { clearAllDrafts } from "@/lib/composerDraft";
import { graphqlErrorMessage, safeServerMessage } from "@/lib/graphqlErrors";

type JwtRole = "ASSOCIATION_ADMIN";
type JwtScopeType = "ASSOCIATION";

export interface DecodedAdminJwt {
  sub?: string;
  userId?: string;
  role?: JwtRole | string;
  /** Every role the token carries (a custom-role admin holds "CUSTOM"). */
  roles?: string[];
  scopeType?: JwtScopeType;
  scopeId?: string;
  /** Permissions of the admin's CUSTOM role(s) in its own association (enforced by the gateway). */
  entityPermissions?: string[];
  exp?: number;
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;

    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    const decoded = atob(padded);

    return JSON.parse(decoded) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function stringList(value: unknown): string[] | undefined {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : undefined;
}

export function decodeAdminJwt(token: string | null): DecodedAdminJwt | null {
  if (!token) return null;
  const payload = decodeJwtPayload(token);
  if (!payload) return null;

  return {
    role: typeof payload.role === "string" ? (payload.role as JwtRole) : undefined,
    scopeType: typeof payload.scopeType === "string" ? (payload.scopeType as JwtScopeType) : undefined,
    scopeId: typeof payload.scopeId === "string" ? payload.scopeId : undefined,
    roles: stringList(payload.roles),
    entityPermissions: stringList(payload.entityPermissions),
    exp: typeof payload.exp === "number" ? payload.exp : undefined,
    sub: typeof payload.sub === "string" ? payload.sub : undefined,
    userId: typeof payload.userId === "string" ? payload.userId : undefined,
  };
}

function getTokenExpiry(token: string | null): number | null {
  if (!token) return null;

  const payload = decodeJwtPayload(token);
  const exp = payload?.exp;

  return typeof exp === "number" ? exp * 1000 : null;
}

/** The password was right but a second step is needed; hold this only in component state. */
export interface TwoFactorChallenge {
  token: string;
  method: "EMAIL" | "TOTP";
  /** Masked address the code went to (EMAIL only). */
  emailMasked: string | null;
}

export interface LoginResult {
  success: boolean;
  error?: string;
  /** Set instead of a session when the account has two-step verification. */
  twoFactor?: TwoFactorChallenge;
}

interface AdminAuthState {
  accessToken: string | null;
  refreshToken: string | null;
  admin: AdminUserInfo | null;
  myAssociationId: string | null;
  tokenExpiresAt: number | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  login: (email: string, password: string) => Promise<LoginResult>;
  /** Second sign-in step; a wrong/expired code rejects with a ClientError carrying extensions.code. */
  completeTwoFactor: (twoFactorToken: string, code: string) => Promise<LoginResult>;
  resendTwoFactorCode: (twoFactorToken: string) => Promise<AdminTwoFactorCodeSent>;
  logout: () => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

type SetState = (partial: Partial<AdminAuthState>) => void;

/** Stores a token-bearing sign-in answer (shared by the password and two-factor steps). */
function finishSignIn(response: AdminLoginResponse, set: SetState): LoginResult {
  if (response.success && response.admin?.isActive === false) {
    const inactiveMessage = "Your account has been disabled. Contact the system administrator.";
    set({ isLoading: false, error: inactiveMessage });
    return { success: false, error: inactiveMessage };
  }

  const decodedJwt = decodeAdminJwt(response.accessToken ?? null);
  const jwtScopeId = decodedJwt?.scopeId;
  const jwtScopeType = decodedJwt?.scopeType;
  const jwtRole = decodedJwt?.role;
  const derivedAssociationId =
    jwtScopeType === "ASSOCIATION" && jwtScopeId ? jwtScopeId : response.admin?.scopeId ?? null;

  if (
    response.success &&
    response.accessToken &&
    response.admin &&
    response.admin.scopeType === "ASSOCIATION" &&
    response.admin.isActive &&
    derivedAssociationId &&
    jwtScopeType === "ASSOCIATION" &&
    jwtRole === "ASSOCIATION_ADMIN"
  ) {
    clearTwoFactorPromptSeen(); // a new sign-in session may show the two-step recommendation again
    writeStoredActivity(Date.now()); // a fresh sign-in is activity (a stale value must not sign it straight out)
    set({
      accessToken: response.accessToken,
      refreshToken: response.refreshToken ?? null,
      admin: response.admin,
      myAssociationId: derivedAssociationId,
      tokenExpiresAt: getTokenExpiry(response.accessToken),
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });
    return { success: true };
  }

  const localReason =
    response.admin?.scopeType && response.admin.scopeType !== "ASSOCIATION"
      ? "This portal is restricted to association admin accounts."
      : !response.admin?.isActive
        ? "Your account has been disabled. Contact the system administrator."
      : "Login failed";
  // The server's own reason, unless it names an id.
  const fallbackError = safeServerMessage(response.error ?? response.message, localReason);

  set({
    isLoading: false,
    error: fallbackError,
  });
  return { success: false, error: fallbackError };
}

export const useAdminAuthStore = create<AdminAuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      admin: null,
      myAssociationId: null,
      tokenExpiresAt: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const response = await adminLoginApi({ email, password });

          if (response.requiresTwoFactor) {
            // No tokens yet: nothing is stored.
            set({ isLoading: false, error: null });
            if (!response.twoFactorToken) return { success: false, error: "Login failed" };
            return {
              success: false,
              twoFactor: {
                token: response.twoFactorToken,
                method: response.twoFactorMethod === "TOTP" ? "TOTP" : "EMAIL",
                emailMasked: response.twoFactorEmailMasked ?? null,
              },
            };
          }

          return finishSignIn(response, set);
        } catch (err) {
          const message = graphqlErrorMessage(err, "Network error");
          set({ isLoading: false, error: message });
          return { success: false, error: message };
        }
      },

      completeTwoFactor: async (twoFactorToken, code) => {
        // Errors propagate to the step, which maps extensions.code to a message.
        const response = await completeAdminTwoFactorLogin(twoFactorToken, code);
        return finishSignIn(response, set);
      },

      resendTwoFactorCode: (twoFactorToken) => resendAdminTwoFactorLoginCode(twoFactorToken),

      logout: () => {
        clearTwoFactorPromptSeen();
        set({
          accessToken: null,
          refreshToken: null,
          admin: null,
          myAssociationId: null,
          tokenExpiresAt: null,
          isAuthenticated: false,
          error: null,
        });
        onLocalSignOut();
      },

      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: "admin-auth",
      onRehydrateStorage: () => (state) => {
        if (!state) return;

        const expiry = getTokenExpiry(state.accessToken);
        const decoded = decodeAdminJwt(state.accessToken);
        const associationId =
          decoded?.scopeType === "ASSOCIATION" && decoded.scopeId
            ? decoded.scopeId
            : state.admin?.scopeType === "ASSOCIATION"
              ? state.admin.scopeId
              : null;
        const isExpired = typeof expiry === "number" ? Date.now() >= expiry : false;

        state.tokenExpiresAt = expiry;
        state.myAssociationId = associationId;
        state.isAuthenticated = Boolean(state.accessToken && state.admin && associationId && !isExpired);

        if (isExpired) {
          state.accessToken = null;
          state.refreshToken = null;
          state.admin = null;
          state.myAssociationId = null;
          state.tokenExpiresAt = null;
          state.isAuthenticated = false;
        }
      },
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        admin: state.admin,
        myAssociationId: state.myAssociationId,
        tokenExpiresAt: state.tokenExpiresAt,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

/** Returns current access token (for GraphQL client auth getter). Use outside React. */
export function getAdminAccessToken(): string | null {
  return useAdminAuthStore.getState().accessToken;
}

export function getAdminAssociationId(): string | null {
  const state = useAdminAuthStore.getState();
  if (state.myAssociationId) return state.myAssociationId;

  const decoded = decodeAdminJwt(state.accessToken);
  if (decoded?.scopeType === "ASSOCIATION" && decoded.scopeId) return decoded.scopeId;

  return state.admin?.scopeType === "ASSOCIATION" ? state.admin.scopeId : null;
}

export function getAdminPermissions(): string[] {
  return useAdminAuthStore.getState().admin?.role?.permissions ?? [];
}

export function getAdminTokenExpiry(): number | null {
  return useAdminAuthStore.getState().tokenExpiresAt;
}

export function isAdminSessionExpired(): boolean {
  const expiry = useAdminAuthStore.getState().tokenExpiresAt;
  return typeof expiry === "number" ? Date.now() >= expiry : false;
}

export function clearAdminSession(): void {
  useAdminAuthStore.getState().logout();
  useAssociationAdminStore.getState().clear();
}

/**
 * Explicit sign-out (the admin chose it): end the session AND delete every post draft in
 * this browser — consoles run on shared office machines. A forced logout (expired token,
 * unauthenticated response) uses clearAdminSession alone and keeps the drafts: they are
 * keyed to this admin, expire after 14 days, and the admin usually signs straight back in.
 */
export function signOutAdmin(): void {
  clearAllDrafts();
  clearAdminSession();
}

export function getAdminRefreshToken(): string | null {
  return useAdminAuthStore.getState().refreshToken;
}

export function updateAdminTokens(accessToken: string, refreshToken?: string | null): void {
  const state = useAdminAuthStore.getState();
  const decoded = decodeAdminJwt(accessToken);
  const associationId =
    decoded?.scopeType === "ASSOCIATION" && decoded.scopeId
      ? decoded.scopeId
      : state.myAssociationId ?? (state.admin?.scopeType === "ASSOCIATION" ? state.admin.scopeId : null);

  useAdminAuthStore.setState({
    accessToken,
    refreshToken: refreshToken ?? state.refreshToken,
    myAssociationId: associationId,
    tokenExpiresAt: getTokenExpiry(accessToken),
    isAuthenticated: Boolean(state.admin && associationId),
    error: null,
  });
}
