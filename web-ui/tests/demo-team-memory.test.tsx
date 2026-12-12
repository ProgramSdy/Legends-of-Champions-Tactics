import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { SoundPreferenceProvider } from "@/components/audio/SoundPreferenceProvider";
import { BattleScreen } from "@/components/battle/BattleScreen";
import {
  TemporaryTeamConfigurationProvider,
  useTemporaryTeamConfiguration,
} from "@/components/session/TemporaryTeamConfigurationContext";
import { ProgressPersistenceProvider } from "@/components/session/ProgressPersistenceContext";
import { createFormatFixture, MockBattleProvider } from "@/lib/battle/fixture";

const KEY = "stage.warriors-barrack.battle-1.learner";

function TeamRoute() {
  const store = useTemporaryTeamConfiguration(KEY);
  const remembered = store?.read(KEY);
  return <section>
    <output aria-label="team">{remembered?.playerTeam.join(",") ?? "empty"}</output>
    <button type="button" onClick={() => store?.write(KEY, {
      playerTeam: ["hero.warrior.weapon-master", "hero.mage.comprehensiveness"],
      playerDuoFormation: "front-rear",
      playerTrioFormation: "one-front-two-rear",
    })}>Remember team</button>
  </section>;
}

function RouteHarness() {
  const [visible, setVisible] = useState(true);
  return <TemporaryTeamConfigurationProvider>
    <button type="button" onClick={() => setVisible((current) => !current)}>Change route</button>
    {visible ? <TeamRoute /> : <p>Stage map</p>}
  </TemporaryTeamConfigurationProvider>;
}

describe("Demo temporary team memory", () => {
  afterEach(cleanup);

  it("survives shared route unmounts within one open Demo session", () => {
    render(<RouteHarness />);
    fireEvent.click(screen.getByRole("button", { name: "Remember team" }));
    fireEvent.click(screen.getByRole("button", { name: "Change route" }));
    expect(screen.getByText("Stage map")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Change route" }));
    expect(screen.getByLabelText("team")).toHaveTextContent("hero.warrior.weapon-master,hero.mage.comprehensiveness");
  });

  it("clears when the Demo root is reconstructed, as on a hard reload", () => {
    const first = render(<RouteHarness />);
    fireEvent.click(screen.getByRole("button", { name: "Remember team" }));
    first.unmount();
    render(<RouteHarness />);
    expect(screen.getByLabelText("team")).toHaveTextContent("empty");
  });

  it("offers the Full Version inside a temporary battle result without changing the normal result", async () => {
    const snapshot = createFormatFixture(1);
    snapshot.phase = "ended";
    snapshot.activeCombatantId = null;
    snapshot.legalActions = [];
    snapshot.outcome = { kind: "victory", winningSideId: "friendly" };
    const view = render(
      <SoundPreferenceProvider>
        <ProgressPersistenceProvider temporary fullGameUrl="https://loc-tactics.example/?source=itch.io">
          <BattleScreen provider={new MockBattleProvider(snapshot)} onReturnToBuilder={() => undefined} />
        </ProgressPersistenceProvider>
      </SoundPreferenceProvider>,
    );
    expect(await screen.findByRole("link", { name: "PLAY FULL GAME" })).toHaveAttribute("target", "_top");
    view.unmount();

    render(<SoundPreferenceProvider><BattleScreen provider={new MockBattleProvider(snapshot)} onReturnToBuilder={() => undefined} /></SoundPreferenceProvider>);
    expect(await screen.findByRole("dialog", { name: "YOUR TEAM VICTORIOUS" })).toBeVisible();
    expect(screen.queryByRole("link", { name: "PLAY FULL GAME" })).not.toBeInTheDocument();
  });
});
