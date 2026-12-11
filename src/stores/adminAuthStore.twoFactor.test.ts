import { beforeEach, describe, expect, it, vi } from "vitest";

const adminLogin = vi.fn();
const completeAdminTwoFactorLogin = vi.fn();
vi.mock("@/services/graphql/adminAuth", () => ({
  adminLogin: (...a: unknown[]) => adminLogin(...a),
  completeAdminTwoFactorLogin: (...a: unknown[]) => completeAdminTwoFactorLogin(...a),
  resendAdminTwoFactorLoginCode: vi.fn(),
}));

import { useAdminAuthStore } from "./adminAuthStore";

const b64 = (o: unknown) => btoa(JSON.stringify(o)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
const token = `h.${b64({ role: "ASSOCIATION_ADMIN", scopeType: "ASSOCIATION", scopeId: "a1", exp: 4102444800 })}.s`;
const admin = { id: "x", userId: "y", scopeType: "ASSOCIATION", scopeId: "a1", isActive: true, role: null };

beforeEach(() => {
  adminLogin.mockReset();
  completeAdminTwoFactorLogin.mockReset();
  useAdminAuthStore.getState().logout();
});

describe("association sign-in with two-step verification", () => {
  it("stores no session after the password step and hands back the challenge", async () => {
    adminLogin.mockResolvedValue({
      success: true, requiresTwoFactor: true, twoFactorMethod: "EMAIL",
      twoFactorToken: "chal", twoFactorEmailMasked: "ad***@example.org",
      accessToken: null, refreshToken: null, admin: null, message: null, error: null,
    });
    const result = await useAdminAuthStore.getState().login("a@b.co", "pw");
    expect(result).toEqual({
      success: false,
      twoFactor: { token: "chal", method: "EMAIL", emailMasked: "ad***@example.org" },
    });
    expect(useAdminAuthStore.getState().isAuthenticated).toBe(false);
    expect(useAdminAuthStore.getState().accessToken).toBeNull();
  });

  it("the second step signs in exactly as a password-only sign-in does", async () => {
    completeAdminTwoFactorLogin.mockResolvedValue({
      success: true, accessToken: token, refreshToken: "r", admin, message: null, error: null,
    });
    const result = await useAdminAuthStore.getState().completeTwoFactor("chal", "123456");
    expect(completeAdminTwoFactorLogin).toHaveBeenCalledWith("chal", "123456");
    expect(result).toEqual({ success: true });
    const s = useAdminAuthStore.getState();
    expect(s.isAuthenticated).toBe(true);
    expect(s.myAssociationId).toBe("a1");
    expect(s.refreshToken).toBe("r");
  });

  it("a refused code rejects (the step maps its code) and signs nobody in", async () => {
    completeAdminTwoFactorLogin.mockRejectedValue(new Error("refused"));
    await expect(useAdminAuthStore.getState().completeTwoFactor("chal", "000000")).rejects.toThrow();
    expect(useAdminAuthStore.getState().isAuthenticated).toBe(false);
  });

  it("a password-only account still gets tokens straight away", async () => {
    adminLogin.mockResolvedValue({
      success: true, accessToken: token, refreshToken: "r", admin, message: null, error: null,
    });
    expect(await useAdminAuthStore.getState().login("a@b.co", "pw")).toEqual({ success: true });
  });
});
