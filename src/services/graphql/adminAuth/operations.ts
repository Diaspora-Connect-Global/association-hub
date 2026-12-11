import { getGraphQLClient } from "@/core/graphql-client";
import type {
  AdminLoginInput,
  AdminLoginResponse,
  AdminTwoFactorCodeSent,
  RefreshAdminTokenResponse,
} from "./types";

/** Selection set shared by adminLogin and completeAdminTwoFactorLogin (same response type). */
const ADMIN_LOGIN_FIELDS = `
      success
      message
      error
      accessToken
      refreshToken
      requiresTwoFactor
      twoFactorMethod
      twoFactorToken
      twoFactorEmailMasked
      admin {
        id
        userId
        scopeType
        scopeId
        isActive
        role {
          id
          name
          scopeType
          permissions
          description
        }
      }
`;

const ADMIN_LOGIN = /* GraphQL */ `
  mutation AdminLogin($input: AdminLoginInput!) {
    adminLogin(input: $input) {
      ${ADMIN_LOGIN_FIELDS}
    }
  }
`;

const REFRESH_ADMIN_TOKEN = /* GraphQL */ `
  mutation RefreshAdminToken($refreshToken: String!) {
    refreshAdminToken(refreshToken: $refreshToken) {
      success
      accessToken
      refreshToken
    }
  }
`;

export interface AdminLoginVariables {
  input: AdminLoginInput;
}

export interface AdminLoginResult {
  adminLogin: AdminLoginResponse;
}

interface RefreshAdminTokenVariables {
  refreshToken: string;
}

interface RefreshAdminTokenResult {
  refreshAdminToken: RefreshAdminTokenResponse;
}

export async function adminLogin(input: AdminLoginInput): Promise<AdminLoginResponse> {
  const client = getGraphQLClient();
  const data = await client.request<AdminLoginResult, AdminLoginVariables>(ADMIN_LOGIN, {
    input,
  });
  return data.adminLogin;
}

export async function refreshAdminToken(refreshToken: string): Promise<RefreshAdminTokenResponse> {
  const client = getGraphQLClient();
  const data = await client.request<RefreshAdminTokenResult, RefreshAdminTokenVariables>(
    REFRESH_ADMIN_TOKEN,
    { refreshToken }
  );
  return data.refreshAdminToken;
}

const COMPLETE_ADMIN_TWO_FACTOR_LOGIN = /* GraphQL */ `
  mutation CompleteAdminTwoFactorLogin($twoFactorToken: String!, $code: String!) {
    completeAdminTwoFactorLogin(twoFactorToken: $twoFactorToken, code: $code) {
      ${ADMIN_LOGIN_FIELDS}
    }
  }
`;

const RESEND_ADMIN_TWO_FACTOR_LOGIN_CODE = /* GraphQL */ `
  mutation ResendAdminTwoFactorLoginCode($twoFactorToken: String!) {
    resendAdminTwoFactorLoginCode(twoFactorToken: $twoFactorToken) {
      sent
      emailMasked
      retryAfterSeconds
    }
  }
`;

/** Second sign-in step. A refusal is a ClientError whose first error carries extensions.code. */
export async function completeAdminTwoFactorLogin(
  twoFactorToken: string,
  code: string,
): Promise<AdminLoginResponse> {
  const data = await getGraphQLClient().request<
    { completeAdminTwoFactorLogin: AdminLoginResponse },
    { twoFactorToken: string; code: string }
  >(COMPLETE_ADMIN_TWO_FACTOR_LOGIN, { twoFactorToken, code });
  return data.completeAdminTwoFactorLogin;
}

export async function resendAdminTwoFactorLoginCode(
  twoFactorToken: string,
): Promise<AdminTwoFactorCodeSent> {
  const data = await getGraphQLClient().request<
    { resendAdminTwoFactorLoginCode: AdminTwoFactorCodeSent },
    { twoFactorToken: string }
  >(RESEND_ADMIN_TWO_FACTOR_LOGIN_CODE, { twoFactorToken });
  return data.resendAdminTwoFactorLoginCode;
}

const REQUEST_ADMIN_PASSWORD_RESET = /* GraphQL */ `
  mutation RequestAdminPasswordReset($email: String!) {
    requestAdminPasswordReset(email: $email)
  }
`;

const RESET_ADMIN_PASSWORD = /* GraphQL */ `
  mutation ResetAdminPassword($email: String!, $code: String!, $newPassword: String!) {
    resetAdminPassword(email: $email, code: $code, newPassword: $newPassword)
  }
`;

/**
 * Ask for an admin password-reset code by email. Admin accounts only (never the user account
 * that may share the address). Always answers true, whether or not an admin uses the address;
 * a throttled caller gets RATE_LIMITED.
 */
export async function requestAdminPasswordReset(email: string): Promise<boolean> {
  const data = await getGraphQLClient().request<
    { requestAdminPasswordReset: boolean },
    { email: string }
  >(REQUEST_ADMIN_PASSWORD_RESET, { email });
  return data.requestAdminPasswordReset === true;
}

/**
 * Consume the emailed code and set the password. A refusal is a GraphQL error whose
 * extensions.code is ADMIN_RESET_CODE_INVALID, ADMIN_PASSWORD_WEAK or RATE_LIMITED.
 */
export async function resetAdminPassword(input: {
  email: string;
  code: string;
  newPassword: string;
}): Promise<boolean> {
  const data = await getGraphQLClient().request<
    { resetAdminPassword: boolean },
    { email: string; code: string; newPassword: string }
  >(RESET_ADMIN_PASSWORD, input);
  return data.resetAdminPassword === true;
}
