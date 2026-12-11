import { getGraphQLClient } from "@/core/graphql-client";
import type {
  CreateAdminInput,
  CreateAdminResponse,
  UpdateAdminStatusInput,
  AdminCommonResponse,
  AssignAdminRoleInput,
  AssignAdminRoleResponse,
  CreateRoleDefinitionInput,
  UpdateRoleDefinitionInput,
} from "./types";

const CREATE_ADMIN = /* GraphQL */ `
  mutation CreateAdmin($input: CreateAdminInput!) {
    createAdmin(input: $input) {
      success
      message
      admin {
        id
        email
        status
        adminType
        roles {
          id
          roleType
          scopeType
          scopeId
          roleDefinitionId
        }
        permissions
      }
    }
  }
`;

const UPDATE_ADMIN_STATUS = /* GraphQL */ `
  mutation UpdateAdminStatus($input: UpdateAdminStatusInput!) {
    updateAdminStatus(input: $input) {
      success
      message
    }
  }
`;

const ASSIGN_ADMIN_ROLE = /* GraphQL */ `
  mutation AssignAdminRole($input: AssignAdminRoleInput!) {
    assignAdminRole(input: $input) {
      success
      message
      assignment {
        id
        roleType
        scopeType
        scopeId
        roleDefinitionId
      }
    }
  }
`;

const REVOKE_ADMIN_ROLE = /* GraphQL */ `
  mutation RevokeAdminRole($roleAssignmentId: String!, $reason: String) {
    revokeAdminRole(roleAssignmentId: $roleAssignmentId, reason: $reason) {
      success
      message
    }
  }
`;

const CREATE_ROLE_DEFINITION = /* GraphQL */ `
  mutation CreateRoleDefinition($input: CreateRoleDefinitionInput!) {
    createRoleDefinition(input: $input) {
      success
      message
    }
  }
`;

export async function createAdmin(input: CreateAdminInput): Promise<CreateAdminResponse> {
  const client = getGraphQLClient();
  const data = await client.request<{ createAdmin: CreateAdminResponse }, { input: CreateAdminInput }>(
    CREATE_ADMIN,
    { input },
  );
  return data.createAdmin;
}

export async function updateAdminStatus(
  input: UpdateAdminStatusInput,
): Promise<AdminCommonResponse> {
  const client = getGraphQLClient();
  const data = await client.request<
    { updateAdminStatus: AdminCommonResponse },
    { input: UpdateAdminStatusInput }
  >(UPDATE_ADMIN_STATUS, { input });
  return data.updateAdminStatus;
}

export async function assignAdminRole(
  input: AssignAdminRoleInput,
): Promise<AssignAdminRoleResponse> {
  const client = getGraphQLClient();
  const data = await client.request<
    { assignAdminRole: AssignAdminRoleResponse },
    { input: AssignAdminRoleInput }
  >(ASSIGN_ADMIN_ROLE, { input });
  return data.assignAdminRole;
}

export async function revokeAdminRole(
  roleAssignmentId: string,
  reason?: string,
): Promise<AdminCommonResponse> {
  const client = getGraphQLClient();
  const data = await client.request<
    { revokeAdminRole: AdminCommonResponse },
    { roleAssignmentId: string; reason?: string }
  >(REVOKE_ADMIN_ROLE, { roleAssignmentId, reason });
  return data.revokeAdminRole;
}

export async function createRoleDefinition(
  input: CreateRoleDefinitionInput,
): Promise<AdminCommonResponse> {
  const client = getGraphQLClient();
  const data = await client.request<
    { createRoleDefinition: AdminCommonResponse },
    { input: CreateRoleDefinitionInput }
  >(CREATE_ROLE_DEFINITION, { input });
  return data.createRoleDefinition;
}

const UPDATE_ROLE_DEFINITION = /* GraphQL */ `
  mutation UpdateRoleDefinition($input: UpdateRoleDefinitionInput!) {
    updateRoleDefinition(input: $input)
  }
`;

const DELETE_ROLE_DEFINITION = /* GraphQL */ `
  mutation DeleteRoleDefinition($roleId: String!) {
    deleteRoleDefinition(roleId: $roleId)
  }
`;

/** Edit a custom role of this association (name, description, permissions). */
export async function updateRoleDefinition(input: UpdateRoleDefinitionInput): Promise<boolean> {
  const client = getGraphQLClient();
  const data = await client.request<{ updateRoleDefinition: boolean }, { input: UpdateRoleDefinitionInput }>(
    UPDATE_ROLE_DEFINITION,
    { input },
  );
  return data.updateRoleDefinition;
}

/** Delete a custom role of this association. Admins holding it lose its permissions. */
export async function deleteRoleDefinition(roleId: string): Promise<boolean> {
  const client = getGraphQLClient();
  const data = await client.request<{ deleteRoleDefinition: boolean }, { roleId: string }>(
    DELETE_ROLE_DEFINITION,
    { roleId },
  );
  return data.deleteRoleDefinition;
}

const RESET_ADMIN_TWO_FACTOR = /* GraphQL */ `
  mutation ResetAdminTwoFactor($adminId: ID!, $reason: String) {
    resetAdminTwoFactor(adminId: $adminId, reason: $reason) {
      method
    }
  }
`;

/**
 * Turns off another admin's two-step verification (an owner, for admins in their own scope).
 * A refusal is a GraphQL error with extensions.code ADMIN_NOT_FOUND, ADMIN_NOT_ALLOWED,
 * ADMIN_CANNOT_RESET_SELF or RATE_LIMITED.
 */
export async function resetAdminTwoFactor(adminId: string, reason?: string): Promise<{ method: string }> {
  const data = await getGraphQLClient().request<
    { resetAdminTwoFactor: { method: string } },
    { adminId: string; reason?: string }
  >(RESET_ADMIN_TWO_FACTOR, { adminId, reason: reason?.trim() || undefined });
  return data.resetAdminTwoFactor;
}
