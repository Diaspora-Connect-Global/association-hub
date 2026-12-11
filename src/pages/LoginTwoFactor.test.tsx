// @vitest-environment jsdom
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ClientError } from "graphql-request";

vi.mock("@/contexts/SettingsContext", () => ({ useSettings: () => ({ settings: { language: "en" } }) }));
vi.mock("@/hooks/use-toast", () => ({ useToast: () => ({ toast: vi.fn() }), toast: vi.fn() }));

import { useAdminAuthStore } from "@/stores/adminAuthStore";
import Login from "./Login";

const login = vi.fn();
const completeTwoFactor = vi.fn();

beforeAll(() => {
  class RO { observe() {} unobserve() {} disconnect() {} }
  (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = RO;
});
beforeEach(() => {
  login.mockReset();
  completeTwoFactor.mockReset();
  useAdminAuthStore.setState({ login, completeTwoFactor } as never);
});
afterEach(cleanup);

const passwordStep = async () => {
  render(<MemoryRouter><Login /></MemoryRouter>);
  fireEvent.change(screen.getByLabelText("Admin Email"), { target: { value: "ada@example.org" } });
  fireEvent.change(screen.getByLabelText("Admin Password"), { target: { value: "Correct-Horse-9-Battery" } });
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: /login to admin dashboard/i }));
  });
};

describe("association Login second step", () => {
  it("shows the email code step, and Back returns to the password step", async () => {
    login.mockResolvedValue({
      success: false,
      twoFactor: { token: "t", method: "EMAIL", emailMasked: "ad***@example.org" },
    });
    await passwordStep();
    expect(await screen.findByText("We sent a code to ad***@example.org")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /back to password/i }));
    expect(await screen.findByLabelText("Admin Password")).toBeTruthy();
  });

  it("TOTP: asks for the authenticator code", async () => {
    login.mockResolvedValue({ success: false, twoFactor: { token: "t", method: "TOTP", emailMasked: null } });
    await passwordStep();
    expect(await screen.findByText(/code from your authenticator app/i)).toBeTruthy();
  });

  it("an expired sign-in lands back on the password step with the reason", async () => {
    login.mockResolvedValue({ success: false, twoFactor: { token: "t", method: "TOTP", emailMasked: null } });
    completeTwoFactor.mockRejectedValue(
      new ClientError({ status: 200, errors: [{ message: "x", extensions: { code: "ADMIN_2FA_CODE_EXPIRED" } }] } as never, {
        query: "q",
      }),
    );
    await passwordStep();
    fireEvent.change(await screen.findByLabelText(/6-digit code/i), { target: { value: "123456" } });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /verify and sign in/i }));
    });
    await waitFor(() => expect(screen.getByLabelText("Admin Password")).toBeTruthy());
    expect(screen.getByRole("alert").textContent).toMatch(/expired/i);
  });
});
