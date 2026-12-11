// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const getStatus = vi.fn();
vi.mock("@/services/graphql/adminProfile/twoFactor", () => ({
  getAdminTwoFactorStatus: () => getStatus(),
}));
vi.mock("@/contexts/SettingsContext", () => ({ useSettings: () => ({ settings: { language: "en" } }) }));

import { TwoFactorRecommendationModal } from "./TwoFactorRecommendationModal";
import { clearTwoFactorPromptSeen, twoFactorPromptSeen } from "@/lib/twoFactorPrompt";

const Where = () => {
  const l = useLocation();
  return <div data-testid="where">{l.pathname + l.search + l.hash}</div>;
};

const renderAt = (path: string) =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="*" element={<><TwoFactorRecommendationModal /><Where /></>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );

beforeEach(() => {
  getStatus.mockReset();
  clearTwoFactorPromptSeen();
});
afterEach(cleanup);

describe("two-step recommendation modal", () => {
  it("shows once when two-step is off, as a labelled dialog", async () => {
    getStatus.mockResolvedValue({ method: "NONE", totpSetupPending: false });
    renderAt("/");
    const dialog = await screen.findByRole("dialog", { name: /protect your admin account/i });
    expect(dialog).toBeTruthy();
  });

  it.each(["EMAIL", "TOTP"])("does not show when the method is %s", async (method) => {
    getStatus.mockResolvedValue({ method, totpSetupPending: false });
    renderAt("/");
    await waitFor(() => expect(getStatus).toHaveBeenCalled());
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("does not show when the status query fails", async () => {
    getStatus.mockRejectedValue(new Error("down"));
    renderAt("/");
    await waitFor(() => expect(getStatus).toHaveBeenCalled());
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("remind me later closes it for the rest of the session", async () => {
    getStatus.mockResolvedValue({ method: "NONE", totpSetupPending: false });
    const first = renderAt("/");
    fireEvent.click(await screen.findByRole("button", { name: /remind me later/i }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(twoFactorPromptSeen()).toBe(true);
    first.unmount();
    getStatus.mockClear();
    renderAt("/members");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(getStatus).not.toHaveBeenCalled();
  });

  it("Esc counts as remind me later", async () => {
    getStatus.mockResolvedValue({ method: "NONE", totpSetupPending: false });
    renderAt("/");
    await screen.findByRole("dialog");
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(twoFactorPromptSeen()).toBe(true);
  });

  it("shows again after the flag is cleared by a new sign-in", async () => {
    getStatus.mockResolvedValue({ method: "NONE", totpSetupPending: false });
    const first = renderAt("/");
    fireEvent.click(await screen.findByRole("button", { name: /remind me later/i }));
    first.unmount();
    clearTwoFactorPromptSeen();
    renderAt("/");
    expect(await screen.findByRole("dialog")).toBeTruthy();
  });

  it("the button opens the security tab with the two-factor card in view", async () => {
    getStatus.mockResolvedValue({ method: "NONE", totpSetupPending: false });
    renderAt("/");
    fireEvent.click(await screen.findByRole("button", { name: /turn on two-step verification/i }));
    await waitFor(() =>
      expect(screen.getByTestId("where").textContent).toBe("/admin-profile?tab=security#two-factor"),
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("does not cover the profile page itself", async () => {
    getStatus.mockResolvedValue({ method: "NONE", totpSetupPending: false });
    renderAt("/admin-profile?tab=security");
    await waitFor(() => expect(getStatus).toHaveBeenCalled());
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(twoFactorPromptSeen()).toBe(false);
  });
});
