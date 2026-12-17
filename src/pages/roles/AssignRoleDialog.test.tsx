// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";

/**
 * "Assign role": offers only roles the server accepts (strictly below the giver's
 * own), never one the admin already holds, and sends what was picked.
 */
const assignAdminRole = vi.hoisted(() => vi.fn());
vi.mock("@/services/graphql/admin-management", () => ({
  assignAdminRole,
  listAdmins: vi.fn(), createAdmin: vi.fn(), getAdminById: vi.fn(), getRoleDefinitions: vi.fn(),
  revokeAdminRole: vi.fn(), updateAdminStatus: vi.fn(), resetAdminTwoFactor: vi.fn(),
}));
vi.mock("@/contexts/SettingsContext", () => ({ useSettings: () => ({ settings: { language: "en" } }) }));
vi.mock("@/hooks/use-toast", () => ({ toast: vi.fn(), useToast: () => ({ toast: vi.fn() }) }));

import { AssignRoleDialog } from "./AdminsTab";
import { filterGrantableRoleTypes } from "@/lib/adminAccess";
import { ASSOCIATION_ADMIN_TYPES } from "@/constants/adminPermissions";

const ASSOCIATION = "a-1";
const CUSTOM_ROLES = [
  { id: "def-opp", name: "Opp publisher", permissions: [], isSystem: false },
  { id: "def-media", name: "Media and Comms", permissions: [], isSystem: false },
] as never;
const admin = {
  id: "adm-1", email: "a@b.org", status: "ACTIVE", adminType: "MODERATOR", permissions: [],
  roles: [{ id: "as-1", roleType: "CUSTOM", scopeType: "ASSOCIATION", scopeId: ASSOCIATION, roleDefinitionId: "def-opp" }],
} as never;

beforeAll(() => {
  const proto = Element.prototype as unknown as Record<string, unknown>;
  proto.hasPointerCapture ??= () => false;
  proto.releasePointerCapture ??= () => {};
  proto.scrollIntoView ??= () => {};
  (globalThis as unknown as Record<string, unknown>).ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});
afterEach(() => {
  cleanup();
  assignAdminRole.mockReset();
});

function open(roleTypes: { value: string; label: string }[] = []) {
  const onAssigned = vi.fn();
  render(
    <AssignRoleDialog
      admin={admin}
      associationId={ASSOCIATION}
      roleTypes={roleTypes}
      customRoles={CUSTOM_ROLES}
      onOpenChange={vi.fn()}
      onAssigned={onAssigned}
    />,
  );
  return { onAssigned };
}
const submit = () => fireEvent.click(screen.getByRole("button", { name: /assign/i }));

describe("filterGrantableRoleTypes", () => {
  it("an association admin is not offered Association Admin: the server always refuses it", () => {
    const jwt = { role: "ASSOCIATION_ADMIN" } as never;
    expect(filterGrantableRoleTypes(ASSOCIATION_ADMIN_TYPES, null, jwt).map((r) => r.value)).toEqual(["MODERATOR"]);
  });
});

describe("AssignRoleDialog", () => {
  it("starts on the first role the admin does not hold, and assigns it", async () => {
    assignAdminRole.mockResolvedValue({ success: true, message: "Role assigned" });
    const { onAssigned } = open();
    submit();
    await waitFor(() => expect(onAssigned).toHaveBeenCalledWith("adm-1"));
    expect(assignAdminRole).toHaveBeenCalledWith({
      adminId: "adm-1", scopeType: "ASSOCIATION", scopeId: ASSOCIATION, roleDefinitionId: "def-media",
    });
  });

  it("shows the held role greyed out and sends the role that was picked", async () => {
    assignAdminRole.mockResolvedValue({ success: true });
    open([{ value: "MODERATOR", label: "Moderator" }]);
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
    expect(screen.getByRole("option", { name: "Opp publisher" }).getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(screen.getByRole("option", { name: "Media and Comms" }));
    submit();
    await waitFor(() => expect(assignAdminRole).toHaveBeenCalledTimes(1));
    expect(assignAdminRole.mock.calls[0][0]).toMatchObject({ roleDefinitionId: "def-media" });
  });
});
