"use client";

import Image from "next/image";
import Link from "next/link";
import type { RefObject } from "react";

const STARTUP_BACKGROUND = "/game-images/Game_Startup/Game_Startup_01.png";
const GAME_LOGO = "/game-images/Game_Logo/Game_Logo_01.png";

/** The shared visual entry screen; account and save-slot work stays with StartupScreen. */
export function StartupSplash({
  onStart,
  startRef,
  privacyHref,
}: {
  onStart: () => void;
  startRef?: RefObject<HTMLButtonElement | null>;
  privacyHref?: string;
}) {
  return <main className="startup-screen">
    <Image
      className="startup-background"
      src={STARTUP_BACKGROUND}
      alt=""
      aria-hidden="true"
      fill
      priority
      sizes="100vw"
      unoptimized
    />
    <div className="startup-content">
      <h1 className="startup-title">
        <Image
          className="startup-logo"
          src={GAME_LOGO}
          alt="Legends of Champions Tactics"
          width={1536}
          height={1024}
          priority
          unoptimized
        />
      </h1>
      <button ref={startRef} className="startup-action" type="button" onClick={onStart}>
        <span>START GAME</span>
      </button>
      {privacyHref ? <footer className="startup-footer"><Link href={privacyHref}>Privacy Policy</Link></footer> : null}
    </div>
  </main>;
}
