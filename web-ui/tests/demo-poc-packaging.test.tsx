import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

vi.mock("@/components/audio/SoundPreferenceProvider", () => ({ SoundPreferenceProvider: ({ children }: { children: ReactNode }) => children }));
vi.mock("@/components/audio/UiAudioBoundary", () => ({ UiAudioBoundary: ({ children }: { children: ReactNode }) => children }));
vi.mock("@/components/stages/StageSelectionScreen", () => ({ StageSelectionScreen: () => <main data-testid="stage-map">Stage map</main> }));
vi.mock("@/components/battle/BattleExperience", () => ({ BattleExperience: ({ selectedStageId }: { selectedStageId?: string }) => <main data-testid="battle-experience">{selectedStageId}</main> }));
vi.mock("@/components/manual/HeroGalleryExperience", () => ({ HeroGalleryExperience: () => <main>Full Hero Gallery</main> }));
vi.mock("@/components/manual/BattleInstructionExperience", () => ({ BattleInstructionExperience: () => <main>Battle Instruction</main> }));

import { DemoPackagingApp, normalizeBattlefieldBackground, routeFromHash } from "@/demo-poc/app";
import { clearDemoSession, getDemoSessionToken } from "@/demo-poc/demo-session";

describe("Demo Edition static client", () => {
  beforeEach(() => {
    window.location.hash = "#/";
    clearDemoSession();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ sessionToken: "x".repeat(43) }), { status: 200, headers: { "Content-Type": "application/json" } })));
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    window.location.hash = "";
    clearDemoSession();
  });

  it("shows the shared Start Game screen before the Demo notice and issues a memory-only session", async () => {
    render(<DemoPackagingApp />);
    expect(screen.getByRole("button", { name: "START GAME" })).toBeInTheDocument();
    // Packaging rewrites these root asset references exactly once for a nested ZIP host.
    expect(screen.getByRole("img", { name: "Legends of Champions Tactics" })).toHaveAttribute("src", "/game-images/Game_Logo/Game_Logo_01.png");
    expect(document.querySelector(".startup-background")).toHaveAttribute("src", "/game-images/Game_Startup/Game_Startup_01.png");
    expect(getDemoSessionToken()).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "START GAME" }));
    expect(await screen.findByText(/progress in this demo is temporary/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "PLAY FULL GAME" })).toHaveAttribute("target", "_top");
    expect(getDemoSessionToken()).toBeNull();
    expect(fetch).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "ENTER THE DEMO" }));
    await waitFor(() => expect(screen.getByTestId("stage-map")).toBeInTheDocument());
    expect(getDemoSessionToken()).toBe("x".repeat(43));
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("uses archive-safe hash routes for shared game and manual screens", () => {
    expect(routeFromHash("#/")).toEqual({ page: "splash" });
    expect(routeFromHash("#/notice")).toEqual({ page: "notice" });
    expect(routeFromHash("#/game?stage=warriors-barrack")).toEqual({ page: "game", stageId: "warriors-barrack" });
    expect(routeFromHash("#/manual/heroes")).toEqual({ page: "heroes" });
    expect(routeFromHash("#/manual/battle-instruction")).toEqual({ page: "instruction" });
  });

  it("returns to the fresh-session warning after session expiry", async () => {
    render(<DemoPackagingApp />);
    fireEvent.click(screen.getByRole("button", { name: "START GAME" }));
    await screen.findByRole("button", { name: "ENTER THE DEMO" });
    fireEvent.click(screen.getByRole("button", { name: "ENTER THE DEMO" }));
    await waitFor(() => expect(screen.getByTestId("stage-map")).toBeInTheDocument());
    act(() => window.dispatchEvent(new Event("loct-demo-session-ended")));
    expect(await screen.findByText(/temporary Demo session ended/i)).toBeInTheDocument();
    expect(getDemoSessionToken()).toBeNull();
  });

  it("resolves the CSS-variable battlefield URL against the archive document", () => {
    const battlefield = document.createElement("section");
    battlefield.className = "battlefield";
    battlefield.style.setProperty("--battle-background-image", 'url("./game-images/battle-scenes/backgrounds/Battle_Scene_BG03.png")');
    document.body.appendChild(battlefield);
    normalizeBattlefieldBackground();
    expect(battlefield.style.getPropertyValue("--battle-background-image")).toContain("/game-images/battle-scenes/backgrounds/Battle_Scene_BG03.png");
    expect(battlefield.style.getPropertyValue("--battle-background-image")).not.toContain('url("./game-images/');
  });

  it("normalizes a battlefield mounted after the shell", async () => {
    render(<DemoPackagingApp />);
    const battlefield = document.createElement("section");
    battlefield.className = "battlefield";
    battlefield.style.setProperty("--battle-background-image", 'url("./game-images/battle-scenes/backgrounds/Battle_Scene_BG03.png")');
    document.body.appendChild(battlefield);
    await waitFor(() => expect(battlefield.style.getPropertyValue("--battle-background-image")).not.toContain('url("./game-images/'));
  });

  it("reserves layout space for Demo identity instead of floating over shared controls", () => {
    const css = readFileSync(resolve(process.cwd(), "demo-poc/poc.css"), "utf8");
    expect(css).toContain(".demo-poc-shell.has-demo-identity{display:grid");
    expect(css).toContain("grid-template-rows:32px minmax(0,1fr)");
    expect(css).not.toMatch(/\.demo-identity\{[^}]*position:fixed/);
    expect(css).toContain("@media(max-width:800px){.demo-poc-shell .battle-header{grid-template-columns:100px minmax(0,1fr) 150px minmax(0,1fr) 100px}");
  });

  it("restores font variables for shared popup typography and aligns notice paragraphs", async () => {
    const css = readFileSync(resolve(process.cwd(), "demo-poc/poc.css"), "utf8");
    expect(css).toContain("--font-geist-mono:");
    expect(css).toContain(".demo-start-details{display:grid;gap:10px");
    render(<DemoPackagingApp />);
    fireEvent.click(screen.getByRole("button", { name: "START GAME" }));
    const notice = (await screen.findByRole("heading", { name: "Demo Edition" })).closest("section");
    expect(notice?.querySelectorAll(".demo-start-details p")).toHaveLength(3);
  });
});
