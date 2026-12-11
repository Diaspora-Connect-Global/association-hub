import { ClientError } from "graphql-request";
import type { TranslationKeys } from "@/lib/translations";
import { graphqlErrorMessage } from "@/lib/graphqlErrors";

/** Codes the admin account-security operations answer with (never FORBIDDEN). */
export const ADMIN_SECURITY_CODES = [
  "ADMIN_2FA_CODE_INVALID",
  "ADMIN_2FA_CODE_EXPIRED",
  "ADMIN_2FA_TOO_MANY_ATTEMPTS",
  "ADMIN_2FA_RESEND_COOLDOWN",
  "ADMIN_2FA_ALREADY_ENABLED",
  "ADMIN_2FA_NOT_ENABLED",
  "ADMIN_2FA_SETUP_NOT_STARTED",
  "ADMIN_2FA_UNAVAILABLE",
  "ADMIN_PASSWORD_INCORRECT",
  "ADMIN_PASSWORD_WEAK",
  "ADMIN_PROFILE_INVALID",
  "ADMIN_RESET_CODE_INVALID",
  "ADMIN_ACCOUNT_LOCKED",
  "RATE_LIMITED",
] as const;

/** The machine code of the first GraphQL error (extensions.code, or the gateway's top-level code). */
export function adminErrorCode(err: unknown): string | null {
  if (!(err instanceof ClientError)) return null;
  for (const e of err.response?.errors ?? []) {
    const code = e.extensions?.code ?? (e as unknown as { code?: unknown }).code;
    if (typeof code === "string" && code) return code;
  }
  return null;
}

/**
 * A translated, plain-words message for a failed admin security call: the message for the
 * error's code when we have one, else the server's own (id-free) message, else `fallback`.
 * Never ClientError.message, which embeds the request, passwords included.
 */
export function adminSecurityMessage(err: unknown, t: TranslationKeys, fallback?: string): string {
  const code = adminErrorCode(err);
  if (code && (ADMIN_SECURITY_CODES as readonly string[]).includes(code)) {
    return t[`adminSecErrors${code}` as keyof TranslationKeys];
  }
  return graphqlErrorMessage(err, fallback ?? t.adminSecErrorsGeneric);
}
