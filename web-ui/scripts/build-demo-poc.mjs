import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const root = resolve(scriptDirectory, "..");
const outputRoot = join(root, "outputs", "demo-poc");
const siteRoot = join(outputRoot, "site");
const archivePath = join(outputRoot, "loct-demo-packaging-poc.zip");
const iframeHarnessPath = join(outputRoot, "iframe-harness.html");
const viteCli = join(root, "node_modules", "vite", "bin", "vite.js");
const ITCH_LIMITS = Object.freeze({
  extractedFiles: 1000,
  extractedBytes: 500 * 1024 * 1024,
  fileBytes: 200 * 1024 * 1024,
  pathCharacters: 240,
});

function includeRuntimeAsset(sourcePath) {
  const path = relative(join(root, "public"), sourcePath);
  const parts = path.split(sep);
  const lowerParts = parts.map((part) => part.toLowerCase());
  return !lowerParts.includes("backup")
    && !lowerParts.includes("backups")
    && !lowerParts.includes("hero_image_origin")
    && !lowerParts.includes(".ds_store")
    && !lowerParts.includes(".gitkeep");
}

async function run(command, args, options = {}) {
  await new Promise((resolveRun, rejectRun) => {
    const child = spawn(command, args, { stdio: "inherit", ...options });
    child.once("error", rejectRun);
    child.once("exit", (code, signal) => code === 0
      ? resolveRun()
      : rejectRun(new Error(`${command} failed (${signal ?? `exit ${code}`}).`)));
  });
}

async function filesBelow(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await filesBelow(path));
    else files.push(path);
  }
  return files;
}

async function rewriteArchiveRelativeUrls() {
  for (const file of await filesBelow(siteRoot)) {
    const extension = extname(file);
    if (extension !== ".js" && extension !== ".css") continue;
    const content = await readFile(file, "utf8");
    if (extension === ".js") {
      await writeFile(file, content
        .replaceAll("/game-images/", "./game-images/")
        .replaceAll("/game-assets/", "./game-assets/")
        .replaceAll("/game-audio/", "./game-audio/"));
      continue;
    }
    let rewritten = content;
    for (const directory of ["game-images", "game-assets", "game-audio"]) {
      for (const quote of ['"', "'"]) {
        rewritten = rewritten
          .replaceAll(`url(${quote}/${directory}/`, `url(${quote}../${directory}/`)
          .replaceAll(`url(${quote}./${directory}/`, `url(${quote}../${directory}/`);
      }
      rewritten = rewritten
        .replaceAll(`url(/${directory}/`, `url(../${directory}/`)
        .replaceAll(`url(./${directory}/`, `url(../${directory}/`);
    }
    await writeFile(file, rewritten);
  }
}

function hasRootRelativeGameAsset(content) {
  return ["game-images", "game-assets", "game-audio"].some((directory) => [
    `"/${directory}/`,
    `'/${directory}/`,
    `url(/${directory}/`,
    `url("/${directory}/`,
    `url('/${directory}/`,
  ].some((needle) => content.includes(needle)));
}

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });
await run(process.execPath, [viteCli, "build", "--config", join(root, "vite.demo-poc.config.ts")], { cwd: root });
for (const directory of ["game-images", "game-assets", "game-audio"]) {
  await cp(join(root, "public", directory), join(siteRoot, directory), {
    recursive: true,
    filter: includeRuntimeAsset,
  });
}
await cp(join(root, "public", "favicon.svg"), join(siteRoot, "favicon.svg"));
await rewriteArchiveRelativeUrls();

const index = await readFile(join(siteRoot, "index.html"), "utf8");
if (!index.includes('src="./assets/') || index.includes('src="/')) {
  throw new Error("Demo index does not use archive-relative script paths.");
}
const outputFiles = await filesBelow(siteRoot);
for (const file of outputFiles.filter((item) => [".js", ".css", ".html"].includes(extname(item)))) {
  const content = await readFile(file, "utf8");
  if (hasRootRelativeGameAsset(content)) {
    throw new Error(`Root-relative game asset remains in ${relative(siteRoot, file)}.`);
  }
}
const outputEntries = await Promise.all(outputFiles.map(async (file) => ({
  file,
  archivePath: relative(siteRoot, file).split(sep).join("/"),
  bytes: (await stat(file)).size,
})));
for (const entry of outputEntries) {
  if (entry.bytes > ITCH_LIMITS.fileBytes) {
    throw new Error(`itch.io per-file limit exceeded: ${entry.archivePath} is ${entry.bytes} bytes.`);
  }
  if (entry.archivePath.length > ITCH_LIMITS.pathCharacters) {
    throw new Error(`itch.io path limit exceeded: ${entry.archivePath.length} characters in ${entry.archivePath}.`);
  }
}
const totalBytes = outputEntries.reduce((sum, entry) => sum + entry.bytes, 0);
if (outputFiles.length > ITCH_LIMITS.extractedFiles || totalBytes > ITCH_LIMITS.extractedBytes) {
  throw new Error(`itch.io limits exceeded: ${outputFiles.length} files, ${totalBytes} bytes.`);
}
const harnessRevision = Date.now().toString(36);
await writeFile(iframeHarnessPath, `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>LoCT Demo PoC iframe harness</title><style>html,body{height:100%;margin:0;background:#111}iframe{display:block;width:100%;height:100%;border:0}</style></head>
<body><iframe title="LoCT Demo packaging proof" src="./site/index.html?build=${harnessRevision}#battle" allow="fullscreen"></iframe></body></html>\n`);
await rm(archivePath, { force: true });
await run("zip", ["-q", "-r", archivePath, "."], { cwd: siteRoot });
const archiveBytes = (await stat(archivePath)).size;
console.log(JSON.stringify({
  siteRoot,
  archivePath,
  iframeHarnessPath,
  extractedFiles: outputFiles.length,
  extractedBytes: totalBytes,
  archiveBytes,
  largestFileBytes: Math.max(...outputEntries.map((entry) => entry.bytes)),
  longestPathCharacters: Math.max(...outputEntries.map((entry) => entry.archivePath.length)),
}, null, 2));
