import { beforeEach, describe, expect, it, vi } from "vitest";

describe("temporary Demo session boundary", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
  });

  it("keeps the bearer token in module memory and starts empty", async () => {
    const session = await import("@/demo-poc/demo-session");
    expect(session.getDemoSessionToken()).toBeNull();
    expect(Object.keys(window.localStorage)).toHaveLength(0);
    expect(Object.keys(window.sessionStorage)).toHaveLength(0);
  });

  it("accepts a valid temporary token and clears it on restart", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(
      JSON.stringify({ sessionToken: "A".repeat(43) }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    ));
    vi.stubGlobal("fetch", fetchMock);
    const session = await import("@/demo-poc/demo-session");

    await session.beginDemoSession();
    expect(session.getDemoSessionToken()).toBe("A".repeat(43));
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/demo/v1/sessions"),
      expect.objectContaining({ method: "POST", cache: "no-store" }),
    );
    expect(Object.keys(window.localStorage)).toHaveLength(0);
    expect(Object.keys(window.sessionStorage)).toHaveLength(0);

    session.clearDemoSession();
    expect(session.getDemoSessionToken()).toBeNull();
  });

  it("rejects malformed server tokens rather than persisting an invalid session", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(
      JSON.stringify({ sessionToken: "short" }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    )));
    const session = await import("@/demo-poc/demo-session");

    await expect(session.beginDemoSession()).rejects.toThrow("invalid temporary session");
    expect(session.getDemoSessionToken()).toBeNull();
  });
});
