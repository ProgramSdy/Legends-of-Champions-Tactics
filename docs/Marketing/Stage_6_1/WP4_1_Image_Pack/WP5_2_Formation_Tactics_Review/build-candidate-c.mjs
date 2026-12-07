// Deterministic marketing composition from existing LoCT images and audited rules.
// Run with: node docs/Marketing/Stage_6_1/WP4_1_Image_Pack/WP5_2_Formation_Tactics_Review/build-candidate-c.mjs
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, "../../../../..");
const require = createRequire(pathToFileURL(join(repo, "web-ui/package.json")));
const sharp = require("sharp");
const gameImages = join(repo, "web-ui/public/game-images");
const WIDTH = 1920;
const HEIGHT = 1080;

const heroes = {
  warrior: "heroes/Warrior-Weapon-Master/portraits/Avatar_Warrior_Weapon_Master.png",
  mage: "heroes/Mage-Comprehensiveness/portraits/Avatar_Mage_Comprehensiveness.png",
  priest: "heroes/Priest-Comprehensiveness/portraits/Avatar_Priest_Comprehensiveness.png",
  paladin: "heroes/Paladin-Protection/portraits/Avatar_Paladin_Protection.png",
  rogue: "heroes/Rogue-Comprehensiveness/portraits/Avatar_Rogue_Comprehensiveness.png",
  discipline: "heroes/Priest-Discipline/portraits/Avatar_Priest_Discipline.png",
};

const xml = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const rgb = { blue: "#66c8f8", red: "#f27f78", gold: "#e4bc6f", green: "#7be3a0" };

async function portraitData(path) {
  const buffer = await sharp(join(gameImages, path))
    .resize(360, 360, { fit: "cover", position: "centre" })
    .png()
    .toBuffer();
  return `data:image/png;base64,${buffer.toString("base64")}`;
}

function portraitCard({ id, x, y, size, side, role, name, img, selected = false, cinematic = false }) {
  const accent = rgb[side];
  const footer = 50;
  const border = selected ? rgb.gold : accent;
  const halo = selected
    ? `<rect x="${x - 9}" y="${y - 9}" width="${size + 18}" height="${size + footer + 18}" rx="12" fill="none" stroke="#f5c65b" stroke-width="8" opacity=".62" filter="url(#softGlow)"/>`
    : cinematic ? `<rect x="${x - 5}" y="${y - 5}" width="${size + 10}" height="${size + footer + 10}" rx="10" fill="none" stroke="${accent}" stroke-width="5" opacity=".42" filter="url(#softGlow)"/>` : "";
  return `<g>
    ${halo}
    <rect x="${x}" y="${y}" width="${size}" height="${size + footer}" rx="7" fill="#070b11" stroke="${border}" stroke-width="${selected ? 5 : 3}"/>
    <image href="${img}" x="${x + 5}" y="${y + 5}" width="${size - 10}" height="${size - 10}" preserveAspectRatio="xMidYMid meet"/>
    <rect x="${x + 5}" y="${y + size - 4}" width="${size - 10}" height="${footer - 2}" fill="#07101ce8"/>
    <text x="${x + size / 2}" y="${y + size + 31}" text-anchor="middle" fill="${selected ? rgb.gold : accent}" font-family="Arial,sans-serif" font-weight="800" font-size="${size >= 250 ? 29 : 25}" letter-spacing="1.4">${xml(role.toUpperCase())}</text>
    ${selected ? `<rect x="${x + 8}" y="${y + 8}" width="${size - 16}" height="38" rx="4" fill="#201605d8"/><text x="${x + size / 2}" y="${y + 35}" text-anchor="middle" fill="#ffe6a3" font-family="Arial,sans-serif" font-size="27" font-weight="800">ATTACKER</text>` : ""}
  </g>`;
}

function statusChip({ x, y, width, good, title }) {
  const tone = good ? rgb.green : rgb.red;
  return `<g><rect x="${x}" y="${y}" width="${width}" height="58" rx="7" fill="${good ? "#0b2619" : "#2a1217"}" stroke="${tone}" stroke-width="2.5"/>
    <circle cx="${x + 37}" cy="${y + 29}" r="21" fill="${tone}" opacity=".18" stroke="${tone}" stroke-width="2"/>
    <text x="${x + 37}" y="${y + 41}" text-anchor="middle" fill="${tone}" font-family="Arial,sans-serif" font-size="40" font-weight="900">${good ? "✓" : "×"}</text>
    <text x="${x + 72}" y="${y + 38}" fill="${tone}" font-family="Arial,sans-serif" font-size="31" font-weight="800">${xml(title)}</text></g>`;
}

function attackPill(x, label, selected = false) {
  const lines = label.split("|");
  return `<g><rect x="${x}" y="96" width="220" height="105" rx="8" fill="${selected ? "#3e2a0c" : "#0c141de8"}" stroke="${selected ? rgb.gold : "#60738a"}" stroke-width="${selected ? 4 : 2}"/>
    ${lines.map((line, i) => `<text x="${x + 110}" y="${lines.length === 1 ? 160 : 139 + i * 34}" text-anchor="middle" fill="${selected ? "#ffdfa1" : "#c6d0da"}" font-family="Arial,sans-serif" font-size="${lines.length === 1 ? 34 : 28}" font-weight="${selected ? 800 : 650}">${xml(line)}</text>`).join("")}</g>`;
}

function artworkSvg(portraits, cinematic) {
  const lit = cinematic ? "#f3d294" : "#e6bd72";
  const panelFill = cinematic ? "#07101acc" : "#08111be9";
  const panelStroke = cinematic ? "#aa8557aa" : "#42556e";
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="cleanBg" x2="1" y2="1"><stop stop-color="#07101d"/><stop offset=".55" stop-color="#05080e"/><stop offset="1" stop-color="#130b0a"/></linearGradient>
    <radialGradient id="blueMist"><stop stop-color="#1f77a2" stop-opacity=".25"/><stop offset="1" stop-color="#1f77a2" stop-opacity="0"/></radialGradient>
    <radialGradient id="redMist"><stop stop-color="#8e2e2e" stop-opacity=".24"/><stop offset="1" stop-color="#8e2e2e" stop-opacity="0"/></radialGradient>
    <filter id="softGlow" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="12"/></filter>
    <linearGradient id="foot" x2="0" y2="1"><stop stop-color="#201a11"/><stop offset="1" stop-color="#0b0c11"/></linearGradient>
  </defs>
  ${cinematic ? `<rect width="1920" height="1080" fill="#03070bc9"/>` : `<rect width="1920" height="1080" fill="url(#cleanBg)"/>`}
  <ellipse cx="370" cy="585" rx="570" ry="430" fill="url(#blueMist)"/>
  <ellipse cx="1550" cy="585" rx="570" ry="430" fill="url(#redMist)"/>
  <rect x="30" y="28" width="1860" height="1024" rx="10" fill="none" stroke="#8c7148" stroke-width="${cinematic ? 3 : 2}" opacity="${cinematic ? .72 : .48}"/>
  <path d="M 90 253 H 1830" stroke="#b19057" stroke-width="2" opacity=".62"/>
  <text x="105" y="126" fill="${lit}" font-family="Georgia,serif" font-weight="700" font-size="72" letter-spacing="2">FORMATION MATTERS</text>
  <text x="108" y="181" fill="#e5e2db" font-family="Arial,sans-serif" font-size="39" font-weight="600">Position your heroes. Protect your allies.</text>
  <text x="108" y="226" fill="#c9d1d7" font-family="Arial,sans-serif" font-size="39">Choose your targets wisely.</text>
  ${attackPill(1125, "Melee", true)}${attackPill(1358, "Ranged|Projectile")}${attackPill(1591, "Ranged|Instant")}
  <rect x="104" y="318" width="735" height="570" rx="14" fill="${panelFill}" stroke="${panelStroke}" stroke-width="2"/>
  <rect x="1081" y="318" width="735" height="570" rx="14" fill="${panelFill}" stroke="${panelStroke}" stroke-width="2"/>
  <text x="134" y="309" fill="${rgb.blue}" font-family="Arial,sans-serif" font-size="34" font-weight="900" letter-spacing="3">YOUR TEAM</text>
  <text x="1787" y="309" text-anchor="end" fill="${rgb.red}" font-family="Arial,sans-serif" font-size="34" font-weight="900" letter-spacing="3">ENEMY TEAM</text>
  <rect x="699" y="279" width="522" height="54" rx="7" fill="#1b160d" stroke="#a3844d" stroke-width="2"/>
  <text x="960" y="315" text-anchor="middle" fill="#f2d59b" font-family="Georgia,serif" font-size="29" font-weight="700">3v3 · ONE FRONT, TWO REAR</text>
  ${portraitCard({ id:"player-mage", x:160, y:354, size:203, side:"blue", role:"Rear", name:"Mage", img:portraits.mage, cinematic })}
  ${portraitCard({ id:"player-priest", x:160, y:622, size:203, side:"blue", role:"Rear", name:"Priest", img:portraits.priest, cinematic })}
  ${portraitCard({ id:"player-warrior", x:554, y:452, size:266, side:"blue", role:"Front", name:"Warrior", img:portraits.warrior, selected:true, cinematic })}
  ${portraitCard({ id:"enemy-paladin", x:1099, y:452, size:266, side:"red", role:"Front", name:"Paladin", img:portraits.paladin, cinematic })}
  ${portraitCard({ id:"enemy-rogue", x:1541, y:354, size:203, side:"red", role:"Rear", name:"Rogue", img:portraits.rogue, cinematic })}
  ${portraitCard({ id:"enemy-priest", x:1541, y:622, size:203, side:"red", role:"Rear", name:"Priest", img:portraits.discipline, cinematic })}
  <path d="M 834 573 C 912 552, 1007 552, 1080 573" fill="none" stroke="#e3b65e" stroke-width="18" opacity=".48" filter="url(#softGlow)"/>
  <path d="M 834 573 C 912 552, 1007 552, 1076 573" fill="none" stroke="#f2ca78" stroke-width="8" stroke-linecap="round"/>
  <path d="M 1066 548 L 1092 575 L 1059 593" fill="none" stroke="#f2ca78" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="959" y="535" text-anchor="middle" fill="#f2d596" font-family="Arial,sans-serif" font-size="31" font-weight="900" letter-spacing="3">MELEE</text>
  ${statusChip({x:1075,y:774,width:315,good:true,title:"100% DAMAGE"})}
  ${statusChip({x:1492,y:566,width:300,good:false,title:"PROTECTED"})}
  ${statusChip({x:1492,y:825,width:300,good:false,title:"PROTECTED"})}
  <rect x="105" y="918" width="1710" height="127" rx="10" fill="url(#foot)" stroke="#b69255" stroke-width="2"/>
  <rect x="105" y="918" width="9" height="127" fill="${lit}"/>
  <text x="142" y="977" fill="#ffe4aa" font-family="Georgia,serif" font-size="47" font-weight="700">A living front line protects rear heroes from melee attacks.</text>
  <text x="143" y="1019" fill="#c8d0d4" font-family="Arial,sans-serif" font-size="28">100% shows the formation modifier on direct damage, not final damage.</text>
  <text x="1790" y="1020" text-anchor="end" fill="#d2ad68" font-family="Arial,sans-serif" font-size="23" font-weight="700" letter-spacing="1">ILLUSTRATIVE FORMATION EXAMPLE</text>
  </svg>`;
}

async function render(portraits, cinematic, output) {
  const overlay = Buffer.from(artworkSvg(portraits, cinematic));
  let base;
  if (cinematic) {
    base = await sharp(join(gameImages, "battle-scenes/backgrounds/Battle_Scene_BG03.png"))
      .resize(WIDTH, HEIGHT, { fit: "cover", position: "centre" })
      .blur(2)
      .png()
      .toBuffer();
  } else {
    base = { create: { width: WIDTH, height: HEIGHT, channels: 4, background: "#080d15" } };
  }
  await sharp(base).composite([{ input: overlay, top: 0, left: 0 }]).png().toFile(join(here, output));
}

async function main() {
  const portraits = Object.fromEntries(await Promise.all(Object.entries(heroes).map(async ([key, path]) => [key, await portraitData(path)])));
  await render(portraits, false, "loct-formation-showcase-c1-tactical-1920x1080.png");
  await render(portraits, true, "loct-formation-showcase-c2-cinematic-1920x1080.png");
  for (const kind of ["c1-tactical", "c2-cinematic"]) {
    const original = join(here, `loct-formation-showcase-${kind}-1920x1080.png`);
    for (const width of [920, 460]) {
      await sharp(original).resize({ width }).png().toFile(join(here, `loct-formation-showcase-${kind}-preview-${width}.png`));
    }
  }
  const [b, c1, c2] = await Promise.all([
    sharp(join(here, "loct-formation-tactics-focused-native-1040x903.png")).resize(600, 522, { fit: "contain", background: "#05070a" }).toBuffer(),
    sharp(join(here, "loct-formation-showcase-c1-tactical-1920x1080.png")).resize(600, 338).toBuffer(),
    sharp(join(here, "loct-formation-showcase-c2-cinematic-1920x1080.png")).resize(600, 338).toBuffer(),
  ]);
  const labels = Buffer.from(`<svg width="1860" height="600" xmlns="http://www.w3.org/2000/svg"><style>text{font:700 26px Arial;fill:#e9c277}</style><text x="15" y="38">B · Native screenshot</text><text x="635" y="38">C1 · Tactical diagram</text><text x="1255" y="38">C2 · Cinematic showcase</text></svg>`);
  await sharp({ create: { width: 1860, height: 600, channels: 4, background: "#05070a" } })
    .composite([{ input: b, left: 10, top: 55 }, { input: c1, left: 630, top: 138 }, { input: c2, left: 1250, top: 138 }, { input: labels, left: 0, top: 0 }])
    .png().toFile(join(here, "loct-formation-showcase-b-c1-c2-comparison-1860x600.png"));
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
