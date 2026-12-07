// Deterministic marketing diagram from existing LoCT art and audited mechanics.
// Run from the repository with: node docs/Marketing/Stage_6_1/WP4_1_Image_Pack/WP5_2_Interlocking_Battle_States_Review/build-thunder-pot-showcase.mjs
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, "../../../../..");
const require = createRequire(pathToFileURL(join(repo, "web-ui/package.json")));
const sharp = require("sharp");
const images = join(repo, "web-ui/public/game-images/heroes");
const previous = join(here, "../WP5_2_Formation_Tactics_Review/loct-formation-showcase-c1-tactical-1920x1080.png");

const sources = {
  warrior: "Warrior-Defence/portraits/Avatar_Warrior_Defence.png",
  mage: "Mage-Comprehensiveness/portraits/Avatar_Mage_Comprehensiveness.png",
  rogue: "Rogue-Comprehensiveness/portraits/Avatar_Rogue_Comprehensiveness.png",
  priest: "Priest-Discipline/portraits/Avatar_Priest_Discipline.png",
  thunder: "Warrior-Defence/skills/Warrior_Defence_Thunder_Pot_128x128.png",
};

async function embedded(path, width, height) {
  const bytes = await sharp(join(images, path)).resize(width, height, { fit: "cover", position: "centre" }).png().toBuffer();
  return `data:image/png;base64,${bytes.toString("base64")}`;
}

function hero({ x, y, image, name, detail, side, glowing = false, threatened = false, protectedAlly = false, scoff = false }) {
  const edge = glowing ? "#efc578" : threatened ? "#d86564" : protectedAlly ? "#78dca5" : side === "friendly" ? "#5cbbe7" : "#d77570";
  const halo = glowing || threatened || protectedAlly
    ? `<rect x="${x - 8}" y="${y - 8}" width="212" height="240" rx="12" fill="none" stroke="${edge}" stroke-width="13" opacity=".65" filter="url(#glow)"/>`
    : "";
  return `<g>
    ${halo}
    <rect x="${x}" y="${y}" width="196" height="224" rx="7" fill="#070c14" stroke="${edge}" stroke-width="${glowing ? 5 : 3}"/>
    <image href="${image}" x="${x + 5}" y="${y + 5}" width="186" height="175" preserveAspectRatio="xMidYMid meet"/>
    <rect x="${x + 5}" y="${y + 180}" width="186" height="39" fill="#07101cf2"/>
    <text x="${x + 98}" y="${y + 208}" text-anchor="middle" fill="${edge}" font-family="Arial,sans-serif" font-size="26" font-weight="800">${name}</text>
    <text x="${x + 98}" y="${y + 248}" text-anchor="middle" fill="#bfcbd3" font-family="Arial,sans-serif" font-size="23">${detail}</text>
    ${scoff ? `<rect x="${x + 147}" y="${y - 19}" width="60" height="60" rx="8" fill="#4b2026" stroke="#f28b81" stroke-width="3"/><text x="${x + 177}" y="${y + 28}" text-anchor="middle" fill="#ffe1c8" font-family="Arial,sans-serif" font-size="48" font-weight="900">!</text>` : ""}
  </g>`;
}

function arrow({ fromX, fromY, toX, toY, bend = 0, color = "#e5736c", width = 8 }) {
  const midX = (fromX + toX) / 2;
  const midY = (fromY + toY) / 2 + bend;
  const angle = Math.atan2(toY - midY, toX - midX);
  const a = 24;
  const p1x = toX - a * Math.cos(angle - .58);
  const p1y = toY - a * Math.sin(angle - .58);
  const p2x = toX - a * Math.cos(angle + .58);
  const p2y = toY - a * Math.sin(angle + .58);
  return `<path d="M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}" fill="none" stroke="${color}" stroke-width="${width + 14}" opacity=".38" filter="url(#glow)"/><path d="M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/><path d="M ${p1x} ${p1y} L ${toX} ${toY} L ${p2x} ${p2y}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
}

function art(p) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  <defs>
    <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#07101d"/><stop offset=".5" stop-color="#080b13"/><stop offset="1" stop-color="#160b0c"/></linearGradient>
    <radialGradient id="blue"><stop stop-color="#1a628a" stop-opacity=".28"/><stop offset="1" stop-color="#1a628a" stop-opacity="0"/></radialGradient>
    <radialGradient id="red"><stop stop-color="#8e3736" stop-opacity=".24"/><stop offset="1" stop-color="#8e3736" stop-opacity="0"/></radialGradient>
    <filter id="glow" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="12"/></filter>
  </defs>
  <rect width="1920" height="1080" fill="url(#bg)"/>
  <ellipse cx="330" cy="540" rx="520" ry="500" fill="url(#blue)"/>
  <ellipse cx="1590" cy="540" rx="520" ry="500" fill="url(#red)"/>
  <rect x="30" y="28" width="1860" height="1024" rx="10" fill="none" stroke="#8c7148" stroke-width="2" opacity=".65"/>
  <text x="96" y="118" fill="#edc478" font-family="Georgia,serif" font-size="78" font-weight="700">INTERLOCKING BATTLE STATES</text>
  <text x="99" y="190" fill="#e6e4de" font-family="Arial,sans-serif" font-size="44" font-weight="600">States Create Strategy.</text>
  <path d="M 86 225 H 1834" stroke="#b19057" stroke-width="2" opacity=".7"/>
  <rect x="82" y="284" width="844" height="620" rx="12" fill="#07111ce3" stroke="#526781" stroke-width="2"/>
  <rect x="994" y="284" width="844" height="620" rx="12" fill="#0c111be3" stroke="#77605b" stroke-width="2"/>
  <text x="114" y="272" fill="#e8c07b" font-family="Georgia,serif" font-size="35" font-weight="700">BEFORE · ALLY UNDER THREAT</text>
  <text x="1805" y="272" text-anchor="end" fill="#e8c07b" font-family="Georgia,serif" font-size="35" font-weight="700">AFTER · THREAT REDIRECTED</text>
  <text x="503" y="325" text-anchor="middle" fill="#bccbd5" font-family="Arial,sans-serif" font-size="24" font-weight="700" letter-spacing="2">2v2 · SIDE BY SIDE · ALL FRONT</text>
  <text x="1415" y="325" text-anchor="middle" fill="#bccbd5" font-family="Arial,sans-serif" font-size="24" font-weight="700" letter-spacing="2">2v2 · SIDE BY SIDE · ALL FRONT</text>
  <text x="148" y="372" fill="#6bc8f5" font-family="Arial,sans-serif" font-size="25" font-weight="800">YOUR TEAM</text>
  <text x="851" y="372" text-anchor="end" fill="#ee928a" font-family="Arial,sans-serif" font-size="25" font-weight="800">ENEMY TEAM</text>
  <text x="1060" y="372" fill="#6bc8f5" font-family="Arial,sans-serif" font-size="25" font-weight="800">YOUR TEAM</text>
  <text x="1763" y="372" text-anchor="end" fill="#ee928a" font-family="Arial,sans-serif" font-size="25" font-weight="800">ENEMY TEAM</text>
  ${hero({x:160,y:404,image:p.mage,name:"MAGE",detail:"Vulnerable ally",side:"friendly",threatened:true})}
  ${hero({x:160,y:654,image:p.warrior,name:"WARRIOR",detail:"Defence",side:"friendly"})}
  ${hero({x:654,y:404,image:p.rogue,name:"ROGUE",detail:"Attacker",side:"enemy"})}
  ${hero({x:654,y:654,image:p.priest,name:"PRIEST",detail:"Second enemy",side:"enemy"})}
  ${arrow({fromX:646,fromY:508,toX:371,toY:508,bend:-45})}
  <text x="505" y="478" text-anchor="middle" fill="#ef9890" font-family="Arial,sans-serif" font-size="25" font-weight="800">LEGAL MELEE TARGET</text>
  ${hero({x:1072,y:404,image:p.mage,name:"MAGE",detail:"Not Rogue's target",side:"friendly",protectedAlly:true})}
  ${hero({x:1072,y:654,image:p.warrior,name:"WARRIOR",detail:"Defence",side:"friendly",glowing:true})}
  ${hero({x:1566,y:404,image:p.rogue,name:"ROGUE",detail:"Forced attacker",side:"enemy",scoff:true})}
  ${hero({x:1566,y:654,image:p.priest,name:"PRIEST",detail:"Also Scoffed",side:"enemy",scoff:true})}
  ${arrow({fromX:1557,fromY:516,toX:1288,toY:727,bend:-45})}
  <text x="1408" y="623" text-anchor="middle" fill="#ef9890" font-family="Arial,sans-serif" font-size="25" font-weight="800">FORCED TARGET</text>
  <rect x="1299" y="403" width="230" height="50" rx="6" fill="#123526" stroke="#79d9a1" stroke-width="2"/>
  <text x="1414" y="437" text-anchor="middle" fill="#8de6ad" font-family="Arial,sans-serif" font-size="26" font-weight="800">✓ PROTECTED*</text>
  <rect x="856" y="434" width="208" height="351" rx="14" fill="#131016" stroke="#dab365" stroke-width="4"/>
  <rect x="862" y="450" width="196" height="196" rx="7" fill="#080b13" stroke="#ecc573" stroke-width="2"/>
  <image href="${p.thunder}" x="870" y="458" width="180" height="180" preserveAspectRatio="xMidYMid meet"/>
  <text x="960" y="695" text-anchor="middle" fill="#ffe3a8" font-family="Georgia,serif" font-size="31" font-weight="700">THUNDER POT</text>
  <text x="960" y="738" text-anchor="middle" fill="#e9c37b" font-family="Arial,sans-serif" font-size="24" font-weight="800">APPLIES SCOFF</text>
  <text x="960" y="765" text-anchor="middle" fill="#c6ced4" font-family="Arial,sans-serif" font-size="21">(Taunt-type control)</text>
  <path d="M 872 608 L 838 608 M 1082 608 L 1114 608" stroke="#e6bc70" stroke-width="9" stroke-linecap="round"/>
  <rect x="101" y="935" width="1718" height="111" rx="9" fill="#1b1713" stroke="#b49259" stroke-width="2"/>
  <rect x="101" y="935" width="9" height="111" fill="#e6bb70"/>
  <text x="138" y="989" fill="#ffe0a2" font-family="Georgia,serif" font-size="48" font-weight="700">Control the Threat. Protect Your Allies.</text>
  <text x="139" y="1024" fill="#cbd2d3" font-family="Arial,sans-serif" font-size="22">*Successful, unblocked hit; illustrates Rogue's next forced attack while Scoff is active.</text>
  <text x="1790" y="1024" text-anchor="end" fill="#d6b274" font-family="Arial,sans-serif" font-size="21" font-weight="700">ILLUSTRATIVE TACTICAL EXAMPLE</text>
  </svg>`;
}

async function main() {
  const p = Object.fromEntries(await Promise.all(Object.entries(sources).map(async ([key, path]) => [key, await embedded(path, key === "thunder" ? 256 : 420, key === "thunder" ? 256 : 420)])));
  const full = join(here, "loct-interlocking-battle-states-thunder-pot-1920x1080.png");
  await sharp(Buffer.from(art(p))).png().toFile(full);
  for (const width of [920, 460]) {
    await sharp(full).resize({ width }).png().toFile(join(here, `loct-interlocking-battle-states-thunder-pot-preview-${width}.png`));
  }
  const [formation, states] = await Promise.all([
    sharp(previous).resize(900, 506).toBuffer(),
    sharp(full).resize(900, 506).toBuffer(),
  ]);
  const labels = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1840" height="570"><text x="10" y="35" fill="#e6bd72" font="bold 28px Arial">Formation Matters · C1</text><text x="930" y="35" fill="#e6bd72" font="bold 28px Arial">Interlocking Battle States · Thunder Pot</text></svg>`);
  await sharp({ create: { width: 1840, height: 570, channels: 4, background: "#05080e" } })
    .composite([{ input: formation, left: 10, top: 52 }, { input: states, left: 930, top: 52 }, { input: labels, left: 0, top: 0 }])
    .png().toFile(join(here, "loct-interlocking-vs-formation-comparison-1840x570.png"));
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
