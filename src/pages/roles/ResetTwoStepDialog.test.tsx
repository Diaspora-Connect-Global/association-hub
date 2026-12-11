// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ClientError } from "graphql-request";

const resetAdminTwoFactor = vi.fn();
vi.mock("@/services/graphql/admin-management", async () => {
  const actual = await vi.importActual<object>("@/services/graphql/admin-management/types");
  return {
    ...actual,
    listAdmins: vi.fn(), createAdmin: vi.fn(), getAdminById: vi.fn(), getRoleDefinitions: vi.fn(),
    assignAdminRole: vi.fn(), revokeAdminRole: vi.fn(), updateAdminStatus: vi.fn(),
    resetAdminTwoFactor: (...a: unknown[]) => resetAdminTwoFactor(...a),
  };
});
vi.mock("@/contexts/SettingsContext", () => ({ useSettings: () => ({ settings: { language: "en" } }) }));
const toast = vi.fn();
vi.mock("@/hooks/use-toast", () => ({ toast: (...a: unknown[]) => toast(...a), useToast: () => ({ toast }) }));

import { ResetTwoStepDialog } from "./AdminsTab";

const admin = {
  id: "11111111-1111-4111-8111-111111111111", email: "bola@example.org", status: "active",
  adminType: "ASSOCIATION_ADMIN", roles: [], permissions: [], twoFactorMethod: "TOTP",
};
const onOpenChange = vi.fn();
const onReset = vi.fn();
const err = (code: string) =>
  new ClientError({ status: 200, errors: [{ message: "x", extensions: { code } }] } as never, { query: "q" });

const open = () => render(<ResetTwoStepDialog admin={admin} onOpenChange={onOpenChange} onReset={onReset} />);

beforeEach(() => [resetAdminTwoFactor, onOpenChange, onReset, toast].forEach((m) => m.mockReset()));
afterEach(cleanup);

describe("owner resets an admin's two-step verification", () => {
  it("confirms with the email (never the id), then resets with the reason and refreshes the row", async () => {
    resetAdminTwoFactor.mockResolvedValue({ method: "NONE" });
    open();
    expect(document.body.textContent).toContain("bola@example.org");
    expect(document.body.textContent).not.toContain(admin.id);
    expect(screen.getByRole("dialog").textContent).toMatch(/set it up again|set up again|should set it up/i);
    fireEvent.change(screen.getByLabelText(/reason/i), { target: { value: "lost phone" } });
    fireEvent.click(screen.getByRole("button", { name: /reset two-step$/i }));
    await waitFor(() => expect(onReset).toHaveBeenCalledWith(admin.id, "NONE"));
    expect(resetAdminTwoFactor).toHaveBeenCalledWith(admin.id, "lost phone");
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("limits the reason to 500 characters", () => {
    open();
    expect(screen.getByLabelText(/reason/i).getAttribute("maxlength")).toBe("500");
  });

  it.each([
    ["ADMIN_NOT_FOUND", /could not be found/i],
    ["ADMIN_NOT_ALLOWED", /not allowed/i],
    ["ADMIN_CANNOT_RESET_SELF", /your own/i],
    ["RATE_LIMITED", /too many attempts/i],
  ])("shows a plain message for %s and leaves the dialog open", async (code, text) => {
    resetAdminTwoFactor.mockRejectedValue(err(code));
    open();
    fireEvent.click(screen.getByRole("button", { name: /reset two-step$/i }));
    expect((await screen.findByRole("alert")).textContent).toMatch(text);
    expect(onReset).not.toHaveBeenCalled();
    expect(onOpenChange).not.toHaveBeenCalledWith(false);
  });
});
