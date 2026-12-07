import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy · Legends of Champions Tactics",
  description: "How Legends of Champions Tactics handles player and game data.",
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <article className="privacy-content">
        <Link href="/">← Back to game</Link>
        <h1>Privacy Policy</h1>
        <p>Legends of Champions Tactics stores the information needed to let you play and recover your game. You can enter the game without accepting optional analytics.</p>

        <h2>Game and account data</h2>
        <p>When you create a player, we store your chosen player name, an internal player ID, a verifier for your Recovery Code, session records, save slots, unlocked heroes, progression and battle records. A Recovery Code is shown to you once; keep it private. Authentication uses secure same-site cookies. We do not ask for an email address to create a player.</p>

        <h2>Optional usage measurement</h2>
        <p>Public analytics is currently disabled. If enabled after a separate privacy review, it may use a random first-party browser identifier and local storage to measure visits, traffic source, game sessions, battles, errors and aggregate usage. It is not needed to play. We do not use advertising trackers or store Recovery Codes in analytics. Where consent is required for this storage or collection, it will remain off until a suitable choice mechanism is in place.</p>

        <h2>Storage, access and retention</h2>
        <p>Your browser may store a sound preference as well as authentication cookies. The service also processes connection details, such as IP address and request metadata, in operational logs. Player identity, saves and progression are retained until a deletion request is fulfilled. The approved target is to delete raw optional analytics after 90 days and operational logs after 30 days; periodic cleanup must be configured and verified before external testing. Truly anonymised aggregate statistics may be retained longer. Restricted operators may access data for support, security, backups and reporting. Backups may retain deleted data until their normal rotation; restored backups must be checked so a fulfilled deletion is not reintroduced.</p>

        <h2>Feedback and deletion requests</h2>
        <p>The optional Feedback &amp; Bug Report link opens an external service in a new tab, with that service&apos;s own privacy terms. Its destination is not yet configured. A direct, owner-approved contact channel for access and deletion requests will be published before external testing. Until then, please do not submit personal information through an unverified channel.</p>

        <p>This notice describes the current game and planned optional analytics. It will be reviewed before Public Alpha invitations or analytics activation.</p>
      </article>
    </main>
  );
}
