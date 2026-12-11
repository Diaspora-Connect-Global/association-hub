/** Scope for admin: PLATFORM (super admin), COMMUNITY, or ASSOCIATION */
export type AdminScopeType = "PLATFORM" | "COMMUNITY" | "ASSOCIATION";

export interface AdminLoginInput {
  email: string;
  password: string;
}

export interface AdminRoleInfo {
  id: string;
  name: string;
  scopeType: string;
  permissions: string[];
  description: string | null;
}

export interface AdminUserInfo {
  id: string;
  userId: string;
  scopeType: AdminScopeType;
  scopeId: string | null;
  isActive: boolean;
  role: AdminRoleInfo | null;
}

export interface AdminLoginResponse {
  success: boolean;
  message: string | null;
  error: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  admin: AdminUserInfo | null;
  /** Password accepted, but a second step is needed: no tokens, no admin in this answer. */
  requiresTwoFactor?: boolean | null;
  /** "EMAIL" or "TOTP". */
  twoFactorMethod?: string | null;
  /** Opaque single-use challenge; only ever sent back to the two-factor mutations. */
  twoFactorToken?: string | null;
  /** Masked address the code was sent to (EMAIL only). */
  twoFactorEmailMasked?: string | null;
}

export interface AdminTwoFactorCodeSent {
  sent: boolean;
  emailMasked?: string | null;
  retryAfterSeconds: number;
}

export interface RefreshAdminTokenResponse {
  success: boolean;
  accessToken: string | null;
  refreshToken: string | null;
}
