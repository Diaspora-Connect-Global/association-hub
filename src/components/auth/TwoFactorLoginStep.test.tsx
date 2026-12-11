// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { ClientError } from "graphql-request";

const complete = vi.fn();
const resend = vi.fn();
vi.mock("@/stores/adminAuthStore", () => ({
  useAdminAuthStore: {
    getState: () => ({ completeTwoFactor: complete, resendTwoFactorCode: resend }),
  },
}));
vi.mock("@/contexts/SettingsContext", () => ({ useSettings: () => ({ settings: { language: "en" } }) }));

import { TwoFactorLoginStep } from "./TwoFactorLoginStep";

const refused = (code: string) =>
  new ClientError({ status: 200, errors: [{ message: "x", extensions: { code } }] } as never, { query: "q" });
const email = { token: "tok", method: "EMAIL" as const, emailMasked: "jo***@gmail.com" };
const totp = { token: "tok", method: "TOTP" as const, emailMasked: null };

beforeEach(() => {
  vi.useFakeTimers();
  complete.mockReset();
  resend.mockReset();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const enter = (code: string) =>
  fireEvent.change(screen.getByLabelText(/6-digit code/i), { target: { value: code } });
const submit = async () => {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: /verify and sign in/i }));
  });
};

const advance = async (ms: number) => {
  for (let i = 0; i < ms / 1000; i++) await act(async () => void vi.advanceTimersByTime(1000));
};

describe("TwoFactorLoginStep (association)", () => {
  it("EMAIL: names the masked address, marks the field one-time-code and counts down the resend", async () => {
    render(<TwoFactorLoginStep challenge={email} onSignedIn={vi.fn()} onBack={vi.fn()} />);
    expect(screen.getByText("We sent a code to jo***@gmail.com")).toBeTruthy();
    expect(screen.getByLabelText(/6-digit code/i).getAttribute("autocomplete")).toBe("one-time-code");
    expect((screen.getByRole("button", { name: /send a new code in 60s/i }) as HTMLButtonElement).disabled).toBe(true);
    await advance(3000);
    expect(screen.getByRole("button", { name: /in 57s/i })).toBeTruthy();
  });

  it("EMAIL: after the countdown, resend restarts it from retryAfterSeconds", async () => {
    resend.mockResolvedValue({ sent: true, emailMasked: "jo***@gmail.com", retryAfterSeconds: 45 });
    render(<TwoFactorLoginStep challenge={email} onSignedIn={vi.fn()} onBack={vi.fn()} />);
    await advance(60_000);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /^send a new code$/i }));
    });
    expect(resend).toHaveBeenCalledWith("tok");
    expect(screen.getByRole("button", { name: /in 45s/i })).toBeTruthy();
  });

  it("TOTP: asks for the authenticator code and offers no resend", () => {
    render(<TwoFactorLoginStep challenge={totp} onSignedIn={vi.fn()} onBack={vi.fn()} />);
    expect(screen.getByText(/code from your authenticator app/i)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /send a new code/i })).toBeNull();
  });

  it("submits the code with the challenge token and signs in", async () => {
    complete.mockResolvedValue({ success: true });
    const onSignedIn = vi.fn();
    render(<TwoFactorLoginStep challenge={totp} onSignedIn={onSignedIn} onBack={vi.fn()} />);
    enter("123 456");
    await submit();
    expect(complete).toHaveBeenCalledWith("tok", "123456");
    expect(onSignedIn).toHaveBeenCalled();
  });

  it("a wrong code shows the message and stays on the step", async () => {
    complete.mockRejectedValue(refused("ADMIN_2FA_CODE_INVALID"));
    const onBack = vi.fn();
    render(<TwoFactorLoginStep challenge={totp} onSignedIn={vi.fn()} onBack={onBack} />);
    enter("111111");
    await submit();
    expect(screen.getByRole("alert").textContent).toMatch(/not correct/i);
    expect(onBack).not.toHaveBeenCalled();
  });

  it("an expired sign-in goes back to the password step with the reason", async () => {
    complete.mockRejectedValue(refused("ADMIN_2FA_CODE_EXPIRED"));
    const onBack = vi.fn();
    render(<TwoFactorLoginStep challenge={email} onSignedIn={vi.fn()} onBack={onBack} />);
    enter("111111");
    await submit();
    expect(onBack).toHaveBeenCalledWith(expect.stringMatching(/expired\. enter your password again/i));
  });

  it("never shows the request (ClientError.message embeds it) for an unmapped error", async () => {
    complete.mockRejectedValue(
      new ClientError({ status: 200, errors: [{ message: "Something odd" }] } as never, {
        query: "q",
        variables: { code: "111111", twoFactorToken: "tok" },
      }),
    );
    render(<TwoFactorLoginStep challenge={totp} onSignedIn={vi.fn()} onBack={vi.fn()} />);
    enter("111111");
    await submit();
    const text = screen.getByRole("alert").textContent ?? "";
    expect(text).toBe("Something odd");
    expect(text).not.toMatch(/111111|tok/);
  });
});
