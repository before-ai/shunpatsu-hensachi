#!/usr/bin/env node
// index.html(正本。アーティファクト用の形)から、GitHub Pages 用の docs/index.html を書き出す。
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const URL_ = "https://before-ai.github.io/shunpatsu-hensachi/";
const DESC = "早押し4択10問・約2分。正解と速さで偏差値が動く。友だちに挑戦リンクを送れる。";
const src = readFileSync(join(here, "index.html"), "utf8");

const marker = 'const SITE = "";';
const cut = src.indexOf("</style>") + "</style>".length;
if (src.split(marker).length !== 2 || cut < "</style>".length) throw new Error("index.html の形が想定とちがいます");
const head = src.slice(0, cut).replace(/<meta name="claude:[^>]*>\n/, "")
  .replace("<style>", "<style>\n  [hidden] { display: none !important; }\n  :root { padding-top: env(safe-area-inset-top, 0px); padding-bottom: env(safe-area-inset-bottom, 0px); }");
const body = src.slice(cut).replace(marker, `const SITE = ${JSON.stringify(URL_)};`);

mkdirSync(join(here, "docs"), { recursive: true });
writeFileSync(join(here, "docs", "index.html"), `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="${DESC}">
<meta property="og:title" content="瞬発偏差値">
<meta property="og:description" content="${DESC}">
<meta property="og:type" content="website">
<meta property="og:url" content="${URL_}">
<meta property="og:image" content="${URL_}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${head}
</head>
<body>${body}</body>
</html>
`);
console.log("docs/index.html を書き出しました");
