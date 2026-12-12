import { useEffect, useLayoutEffect, useState } from "react";
import { SoundPreferenceProvider } from "@/components/audio/SoundPreferenceProvider";
import { UiAudioBoundary } from "@/components/audio/UiAudioBoundary";
import { BattleExperience } from "@/components/battle/BattleExperience";
import { HeroGalleryExperience } from "@/components/manual/HeroGalleryExperience";
import { BattleInstructionExperience } from "@/components/manual/BattleInstructionExperience";
import { StageSelectionScreen } from "@/components/stages/StageSelectionScreen";
import { StartupSplash } from "@/components/startup/StartupSplash";
import { ProgressPersistenceProvider } from "@/components/session/ProgressPersistenceContext";
import { TemporaryTeamConfigurationProvider } from "@/components/session/TemporaryTeamConfigurationContext";
import { beginDemoSession, clearDemoSession } from "./demo-session";
import "@/app/globals.css";
import "./poc.css";

const FULL_GAME_URL = "https://loc-tactics.duckdns.org/?source=itch.io";

type DemoRoute =
  | { page: "splash" }
  | { page: "notice" }
  | { page: "stages" }
  | { page: "game"; stageId: string | null }
  | { page: "heroes" }
  | { page: "instruction" };

export function routeFromHash(hash = window.location.hash): DemoRoute {
  const raw = hash.slice(1) || "/";
  const [path, query = ""] = raw.split("?", 2);
  if (path === "/notice") return { page: "notice" };
  if (path === "/stages") return { page: "stages" };
  if (path === "/game") return { page: "game", stageId: new URLSearchParams(query).get("stage") };
  if (path === "/manual/heroes") return { page: "heroes" };
  if (path === "/manual/battle-instruction") return { page: "instruction" };
  return { page: "splash" };
}

export function normalizeBattlefieldBackground(root: ParentNode = document) {
  for (const battlefield of root.querySelectorAll<HTMLElement>(".battlefield")) {
    const property = "--battle-background-image";
    const value = battlefield.style.getPropertyValue(property).trim();
    const match = value.match(/^url\(["']?(\.\/(?:game-images|game-assets)\/[^"')]+)["']?\)$/);
    if (!match) continue;
    battlefield.style.setProperty(property, `url("${new URL(match[1], document.baseURI).href}")`);
  }
}

function useArchiveRelativeBattlefieldBackground() {
  useLayoutEffect(() => {
    normalizeBattlefieldBackground();
    const observer = new MutationObserver(() => normalizeBattlefieldBackground());
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"], childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
}

function FullGameLink({ compact = false }: { compact?: boolean }) {
  return <a className={compact ? "demo-full-game compact" : "demo-full-game"} href={FULL_GAME_URL} target="_top" rel="noopener noreferrer">PLAY FULL GAME</a>;
}

function DemoNotice({ busy, error, onStart }: { busy: boolean; error: string | null; onStart: () => void }) {
  return <main className="demo-start-screen">
    <section className="demo-start-card" aria-labelledby="demo-title">
      <small>LEGENDS OF CHAMPIONS TACTICS</small>
      <h1 id="demo-title">Demo Edition</h1>
      <p>Your progress in this demo is temporary and will not be saved. Play the full free version to save your progress and continue your adventure.</p>
      <div className="demo-start-details">
        <p>No account or Recovery Code is required.</p>
        <p>Progress and team choices last only for this open Demo session.</p>
        <p>Reloading this page starts a fresh adventure.</p>
      </div>
      {error ? <p className="demo-start-error" role="alert">{error}</p> : null}
      <div className="demo-start-actions">
        <button type="button" disabled={busy} onClick={onStart}>{busy ? "OPENING THE VALLEY…" : "ENTER THE DEMO"}</button>
        <FullGameLink />
      </div>
    </section>
  </main>;
}

export function DemoPackagingApp() {
  const [route, setRoute] = useState<DemoRoute>(() => routeFromHash());
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionGeneration, setSessionGeneration] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useArchiveRelativeBattlefieldBackground();

  useEffect(() => {
    const sync = () => setRoute(routeFromHash());
    const expired = () => {
      clearDemoSession();
      setSessionActive(false);
      setSessionGeneration((generation) => generation + 1);
      setError("Your temporary Demo session ended. Start a new session to continue.");
      window.location.hash = "/notice";
    };
    window.addEventListener("hashchange", sync);
    window.addEventListener("loct-demo-session-ended", expired);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("loct-demo-session-ended", expired);
    };
  }, []);

  const start = async () => {
    setBusy(true);
    setError(null);
    clearDemoSession();
    try {
      await beginDemoSession();
      setSessionGeneration((generation) => generation + 1);
      setSessionActive(true);
      window.location.hash = "/stages";
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The Demo service is unavailable.");
    } finally {
      setBusy(false);
    }
  };

  const content = !sessionActive && route.page !== "notice"
    ? <StartupSplash onStart={() => { window.location.hash = "/notice"; }} />
    : route.page === "splash"
      ? <StartupSplash onStart={() => { window.location.hash = "/notice"; }} />
      : route.page === "notice"
        ? <DemoNotice busy={busy} error={error} onStart={() => void start()} />
    : route.page === "stages"
      ? <StageSelectionScreen />
      : route.page === "game"
        ? <BattleExperience selectedStageId={route.stageId ?? undefined} />
        : route.page === "heroes"
          ? <HeroGalleryExperience />
          : <BattleInstructionExperience />;
  const showIdentity = sessionActive && route.page !== "splash" && route.page !== "notice";

  return <ProgressPersistenceProvider temporary fullGameUrl={FULL_GAME_URL}><TemporaryTeamConfigurationProvider key={sessionGeneration}><SoundPreferenceProvider><UiAudioBoundary>
    <div className={`demo-poc-shell${showIdentity ? " has-demo-identity" : ""}`} data-demo-page={route.page}>
      {showIdentity ? <aside className="demo-identity" aria-label="Demo Edition">
        <strong>DEMO EDITION</strong><span>Progress resets on reload</span><FullGameLink compact />
      </aside> : null}
      <div className="demo-content">{content}</div>
    </div>
  </UiAudioBoundary></SoundPreferenceProvider></TemporaryTeamConfigurationProvider></ProgressPersistenceProvider>;
}
