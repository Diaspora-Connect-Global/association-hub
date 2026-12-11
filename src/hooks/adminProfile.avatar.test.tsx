// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, renderHook } from "@testing-library/react";

const requestUrl = vi.hoisted(() => vi.fn());
vi.mock("@/services/graphql/adminProfile/operations", () => ({
  getCurrentAdmin: vi.fn(), updateAdminProfile: vi.fn(), getLinkedCommunities: vi.fn(),
  getAssociationAdmins: vi.fn(), updateAdminPassword: vi.fn(),
  requestAdminAvatarUploadUrl: (...a: unknown[]) => requestUrl(...a),
}));
vi.mock("@/services/graphql/association/operations", () => ({}));
vi.mock("@/contexts/SettingsContext", () => ({ useSettings: () => ({ settings: { language: "en" } }) }));
const toast = vi.hoisted(() => vi.fn());
vi.mock("@/hooks/use-toast", () => ({ useToast: () => ({ toast }), toast }));

import { useAdminAvatarUpload } from "./adminProfile";

const fetchMock = vi.fn();
beforeEach(() => {
  [requestUrl, toast, fetchMock].forEach((m) => m.mockReset());
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const file = (type: string, size = 10) => {
  const f = new File(["x"], "me", { type });
  Object.defineProperty(f, "size", { value: size });
  return f;
};

describe("admin photo upload", () => {
  it("refuses a wrong type or a file over 5 MB before asking for a URL", async () => {
    const { result } = renderHook(() => useAdminAvatarUpload());
    await act(async () => { await expect(result.current.uploadAvatar(file("image/gif"))).rejects.toThrow(); });
    await act(async () => { await expect(result.current.uploadAvatar(file("image/png", 5 * 1024 * 1024 + 1))).rejects.toThrow(); });
    expect(requestUrl).not.toHaveBeenCalled();
    expect(toast).toHaveBeenCalledWith(expect.objectContaining({ description: expect.stringMatching(/JPG, PNG or WebP/) }));
    expect(toast).toHaveBeenCalledWith(expect.objectContaining({ description: expect.stringMatching(/5 MB/) }));
  });

  it("PUTs with the same content type and returns the read URL and key", async () => {
    requestUrl.mockResolvedValue({ uploadUrl: "https://storage.example/put", readUrl: "https://storage.example/get", avatarKey: "k.webp" });
    fetchMock.mockResolvedValue({ ok: true });
    const { result } = renderHook(() => useAdminAvatarUpload());
    let out: unknown;
    await act(async () => { out = await result.current.uploadAvatar(file("image/webp")); });
    expect(requestUrl).toHaveBeenCalledWith("me", "image/webp");
    expect(fetchMock.mock.calls[0][1].headers["Content-Type"]).toBe("image/webp");
    expect(out).toEqual({ readUrl: "https://storage.example/get", avatarKey: "k.webp" });
  });

  it("a failed PUT is an error, never a key", async () => {
    requestUrl.mockResolvedValue({ uploadUrl: "https://storage.example/put", readUrl: "r", avatarKey: "k.png" });
    fetchMock.mockResolvedValue({ ok: false });
    const { result } = renderHook(() => useAdminAvatarUpload());
    await act(async () => { await expect(result.current.uploadAvatar(file("image/png"))).rejects.toThrow(); });
    expect(toast).toHaveBeenCalled();
  });
});
