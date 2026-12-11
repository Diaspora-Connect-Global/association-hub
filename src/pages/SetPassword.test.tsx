// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const requestReset = vi.fn();
const resetPassword = vi.fn();
vi.mock("@/services/graphql/adminAuth", () => ({
  requestAdminPasswordReset: (...a: unknown[]) => requestReset(...a),
  resetAdminPassword: (...a: unknown[]) => resetPassword(...a),
}));
vi.mock("@/contexts/SettingsContext", () => ({ useSettings: () => ({ settings: { language: "en" } }) }));

import SetPassword from "./SetPassword";

beforeEach(() => {
  requestReset.mockReset();
  resetPassword.mockReset();
});
afterEach(cleanup);

const GOOD = "Correct-Horse-9-Battery";
const type = (label: RegExp | string, v: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value: v } });

describe("association forgot password uses the admin-only reset", () => {
  it("requests the code with requestAdminPasswordReset and answers neutrally", async () => {
    requestReset.mockResolvedValue(true);
    render(<MemoryRouter><SetPassword /></MemoryRouter>);
    type(/email address/i, "ada@example.org");
    fireEvent.click(screen.getByRole("button", { name: /send me a code/i }));
    await screen.findByLabelText(/one-time code/i);
    expect(requestReset).toHaveBeenCalledWith("ada@example.org");
    expect(screen.getByRole("status").textContent).toMatch(/if an admin account uses this email, we've sent a code/i);
    // The description names the typed address, never the raw placeholder.
    expect(document.body.textContent).toContain("sent to ada@example.org");
    expect(document.body.textContent).not.toContain("{{email}}");
  });

  it("completes with resetAdminPassword (email, code, new password)", async () => {
    requestReset.mockResolvedValue(true);
    resetPassword.mockResolvedValue(true);
    render(<MemoryRouter><SetPassword /></MemoryRouter>);
    type(/email address/i, "ada@example.org");
    fireEvent.click(screen.getByRole("button", { name: /send me a code/i }));
    await screen.findByLabelText(/one-time code/i);
    type(/one-time code/i, "123456");
    type(/^new password/i, GOOD);
    type(/confirm new password/i, GOOD);
    fireEvent.click(screen.getByRole("button", { name: /set password/i }));
    await waitFor(() =>
      expect(resetPassword).toHaveBeenCalledWith({ email: "ada@example.org", code: "123456", newPassword: GOOD }),
    );
  });
});
