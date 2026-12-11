import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createGraphQLClient, silentRefreshAdminToken } from "./graphql-client";
import { REFRESH_ADMIN_TOKEN_QUERY } from "@/services/graphql/adminAuth/operations";

const json = (body: unknown) =>
  new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } });

const fetchMock = vi.fn();
const onAuthRefresh = vi.fn();
const onUnauthenticated = vi.fn();

beforeEach(() => {
  fetchMock.mockReset();
  onAuthRefresh.mockReset();
  onUnauthenticated.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  createGraphQLClient({ getRefreshToken: () => "old-refresh", onAuthRefresh, onUnauthenticated });
});
afterEach(() => vi.unstubAllGlobals());

describe("association session renewal", () => {
  it("renews with the gateway's refreshToken mutation and stores both tokens", async () => {
    fetchMock.mockResolvedValue(
      json({ data: { refreshToken: { success: true, accessToken: "a2", refreshToken: "r2" } } }),
    );
    expect(await silentRefreshAdminToken()).toBe("ok");
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.query).toContain("refreshToken(refreshToken: $refreshToken)");
    expect(body.query).not.toContain("refreshAdminToken");
    expect(body.variables).toEqual({ refreshToken: "old-refresh" });
    expect(onAuthRefresh).toHaveBeenCalledWith("a2", "r2");
  });

  it("an UNAUTHENTICATED answer means signed out", async () => {
    fetchMock.mockResolvedValue(json({ errors: [{ message: "no", extensions: { code: "UNAUTHENTICATED" } }] }));
    expect(await silentRefreshAdminToken()).toBe("refused");
    expect(onAuthRefresh).not.toHaveBeenCalled();
  });

  it("a network error stays transient", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    expect(await silentRefreshAdminToken()).toBe("transient");
  });

  it("any other server error is transient, not a sign-out", async () => {
    fetchMock.mockResolvedValue(json({ errors: [{ message: "boom", extensions: { code: "INTERNAL_SERVER_ERROR" } }] }));
    expect(await silentRefreshAdminToken()).toBe("transient");
  });

  it("the sign-in module's operation also names refreshToken", () => {
    expect(REFRESH_ADMIN_TOKEN_QUERY).toContain("refreshToken(refreshToken: $refreshToken)");
    expect(REFRESH_ADMIN_TOKEN_QUERY).not.toContain("refreshAdminToken");
  });
});
