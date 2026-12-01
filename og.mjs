// LINE などで URL を貼ったときに出る画像(docs/og.png、1200x630)を作る。使い方: node og.mjs
// Playwright が入れた画面なし Chrome で撮る。
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
let d = "";
for (let v = 20; v <= 80; v++) d += `${v === 20 ? "M" : "L"}${(v - 20) * 18} ${(250 - 230 * Math.exp(-(((v - 50) / 10) ** 2) / 2)).toFixed(1)}`;
const html = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap">
<style>
  body { margin: 0; width: 1200px; height: 630px; overflow: hidden; position: relative; background: #fbfcfe; color: #17233f; font-family: "Dela Gothic One", "Hiragino Sans", sans-serif; }
  .f { position: absolute; inset: 24px; border: 6px solid #17233f; }
  .t { position: absolute; left: 0; right: 0; top: 80px; text-align: center; font-size: 150px; line-height: 1.2; }
  .t span { color: #e0262d; }
  .s { position: absolute; left: 0; right: 0; top: 285px; text-align: center; font-size: 44px; }
  svg { position: absolute; left: 60px; top: 350px; }
</style>
<div class="f"></div><svg width="1080" height="256"><path d="${d}" fill="#c5cde0" stroke="#17233f" stroke-width="6"/></svg>
<div class="t">瞬発<span>偏差値</span></div><div class="s">早押し10問、君はいくつ?</div>`;

const tmp = mkdtempSync(join(tmpdir(), "og-"));
writeFileSync(join(tmp, "og.html"), html);
const cache = join(homedir(), "Library/Caches/ms-playwright");
const found = readdirSync(cache, { recursive: true }).find((f) => f.endsWith("/chrome-headless-shell"));
if (!found) throw new Error("画面なし Chrome が見つからない。npx playwright install chromium-headless-shell が必要");
execFileSync(join(cache, found), [
  "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", `--user-data-dir=${join(tmp, "profile")}`,
  "--window-size=1200,630", "--virtual-time-budget=8000", `--screenshot=${join(dir, "docs", "og.png")}`, pathToFileURL(join(tmp, "og.html")).href,
], { stdio: "pipe", timeout: 60000 });
console.log("docs/og.png を書き出した");
