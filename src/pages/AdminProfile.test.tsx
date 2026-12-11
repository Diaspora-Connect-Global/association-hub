// @vitest-environment jsdom
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const saveProfile = vi.fn();
const changePassword = vi.fn();
// Stable references: the page re-runs effects when these change, so fresh objects per render would loop.
const stable = vi.hoisted(() => ({
  current: {
    profile: {
      id: "x", firstName: "Ada", lastName: "Old", email: "ada@example.org", phone: "",
      twoFactorEnabled: false, twoFactorMethod: "EMAIL",
      notificationPreferences: { emailEnabled: true, pushEnabled: true, inAppEnabled: true },
    },
    loading: false, error: null, fetchProfile: () => {},
  },
  avatar: { uploading: false, error: null, uploadAvatar: vi.fn() },
}));
vi.mock("@/hooks/adminProfile", () => ({
  useGetCurrentAdmin: () => stable.current,
  useUpdateAdminProfile: () => ({ loading: false, error: null, saveProfile: (...a: unknown[]) => saveProfile(...a) }),
  useUpdateAdminPassword: () => ({ loading: false, error: null, changePassword: (...a: unknown[]) => changePassword(...a) }),
  useAdminAvatarUpload: () => stable.avatar,
}));
vi.mock("@/components/layout/AdminLayout", () => ({
  AdminLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("@/components/profile/AdminTwoFactorCard", () => ({
  AdminTwoFactorCard: ({ initialMethod }: { initialMethod?: string }) => (
    <div data-testid="two-factor-card">{initialMethod}</div>
  ),
}));
const signOutAdmin = vi.fn();
vi.mock("@/stores/adminAuthStore", () => ({ signOutAdmin: () => signOutAdmin() }));
const toast = vi.fn();
vi.mock("@/hooks/use-toast", () => ({
  useToast: () => ({ toast: (...a: unknown[]) => toast(...a) }),
  toast: (...a: unknown[]) => toast(...a),
}));
vi.mock("@/contexts/SettingsContext", () => ({ useSettings: () => ({ settings: { language: "en" } }) }));

import AdminProfile from "./AdminProfile";

beforeAll(() => {
  class RO { observe() {} unobserve() {} disconnect() {} }
  (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = RO;
});
beforeEach(() => {
  [saveProfile, changePassword, signOutAdmin, toast].forEach((m) => m.mockReset());
  saveProfile.mockResolvedValue({ success: true });
});
afterEach(cleanup);

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={["/profile"]}>
      <Routes>
        <Route path="/profile" element={<AdminProfile />} />
        <Route path="/login" element={<div>login page</div>} />
      </Routes>
    </MemoryRouter>,
  );
const type = (label: RegExp | string, v: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value: v } });

describe("association admin profile", () => {
  it("saves first name, last name and an international phone", async () => {
    renderPage();
    type(/first name/i, " Ada ");
    type(/last name/i, "Mensah");
    type(/phone number/i, "+233 20 123 4567");
    fireEvent.click(screen.getByRole("button", { name: /save changes/i }));
    await waitFor(() => expect(saveProfile).toHaveBeenCalled());
    expect(saveProfile).toHaveBeenCalledWith({
      firstName: "Ada", lastName: "Mensah", phone: "+233201234567",
    });
  });

  it("refuses a phone that is not international before calling the server", async () => {
    renderPage();
    type(/phone number/i, "0201234567");
    fireEvent.click(screen.getByRole("button", { name: /save changes/i }));
    expect(await screen.findByText(/international format/i)).toBeTruthy();
    expect(saveProfile).not.toHaveBeenCalled();
  });

  it("hands the two-factor section to the admin card with the profile's method", () => {
    renderPage();
    fireEvent.mouseDown(screen.getByRole("tab", { name: /security/i }), { button: 0 });
    expect(screen.getByTestId("two-factor-card").textContent).toBe("EMAIL");
  });

  describe("profile photo", () => {
    const pick = () => {
      const input = document.querySelector('input[type="file"]') as HTMLInputElement;
      const file = new File(["x"], "me.png", { type: "image/png" });
      fireEvent.change(input, { target: { files: [file] } });
    };

    it("saves the key from the upload and previews the read URL", async () => {
      stable.avatar.uploadAvatar.mockResolvedValue({ readUrl: "https://files.example/read", avatarKey: "k/1.png" });
      renderPage();
      pick();
      await waitFor(() => expect(saveProfile).toHaveBeenCalledWith({ avatarKey: "k/1.png" }));
      expect(JSON.stringify(saveProfile.mock.calls)).not.toContain("avatarUrl");
      await screen.findByRole("button", { name: /remove photo/i });
    });

    it("does not show a photo the server refused to keep", async () => {
      stable.avatar.uploadAvatar.mockResolvedValue({ readUrl: "https://files.example/read", avatarKey: "k/1.png" });
      saveProfile.mockResolvedValue({ success: false });
      renderPage();
      pick();
      await waitFor(() => expect(saveProfile).toHaveBeenCalled());
      expect(screen.queryByRole("button", { name: /remove photo/i })).toBeNull();
    });

    it("removing the photo sends an empty avatarKey", async () => {
      stable.avatar.uploadAvatar.mockResolvedValue({ readUrl: "https://files.example/read", avatarKey: "k/1.png" });
      renderPage();
      pick();
      fireEvent.click(await screen.findByRole("button", { name: /remove photo/i }));
      await waitFor(() => expect(saveProfile).toHaveBeenLastCalledWith({ avatarKey: "" }));
    });
  });

  describe("password change", () => {
    const fill = (next: string, confirm = next) => {
      fireEvent.mouseDown(screen.getByRole("tab", { name: /security/i }), { button: 0 });
      type("Current Password", "Old-Password-1!");
      type("New Password", next);
      type("Confirm New Password", confirm);
      fireEvent.click(screen.getByRole("button", { name: /update password/i }));
    };

    it("signs out and goes to /login after the server accepted it", async () => {
      changePassword.mockResolvedValue({ success: true });
      renderPage();
      fill(GOOD_PASSWORD);
      await screen.findByText("login page");
      expect(changePassword).toHaveBeenCalledWith("Old-Password-1!", GOOD_PASSWORD);
      expect(signOutAdmin).toHaveBeenCalled();
      expect(toast).toHaveBeenCalledWith(expect.objectContaining({ title: "Password changed" }));
    });

    it("stays signed in when the server refuses", async () => {
      changePassword.mockResolvedValue({ success: false });
      renderPage();
      fill(GOOD_PASSWORD);
      await waitFor(() => expect(changePassword).toHaveBeenCalled());
      expect(signOutAdmin).not.toHaveBeenCalled();
      expect(screen.queryByText("login page")).toBeNull();
    });

    it("applies the 12-character admin rule before calling the server", async () => {
      renderPage();
      fill("Short1!");
      expect(await screen.findByText(/at least 12 characters long/i)).toBeTruthy();
      expect(changePassword).not.toHaveBeenCalled();
    });
  });
});

const GOOD_PASSWORD = "Correct-Horse-9-Battery";
