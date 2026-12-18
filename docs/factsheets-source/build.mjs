import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import fs from "node:fs";
import path from "node:path";
import { sheets } from "./content.mjs";

const dir = path.dirname(new URL(import.meta.url).pathname);
const outDir = process.argv[2] || path.join(dir, "out");
const only = process.argv[3];
fs.mkdirSync(outDir, { recursive: true });
const pfaedis = JSON.parse(fs.readFileSync(path.join(dir, "pfaedis.json"), "utf8"));
const qr = fs.readFileSync(path.join(dir, "qr.svg"), "utf8").replace(/<\?xml[^>]*>/, "").replace(/width="25mm" height="25mm"/, 'width="100%" height="100%"');

const logo64 = fs.readFileSync(path.join(dir, "img/logo-purple.png")).toString("base64");
const footerTemplate = `<div style="width:100%;margin:0 15mm;padding-top:2.5mm;border-top:1px solid #ece6f2;display:flex;align-items:center;gap:8px;font-family:Poppins,sans-serif;font-size:6.8pt;color:rgba(31,26,46,.55);-webkit-print-color-adjust:exact"><img src="data:image/png;base64,${logo64}" style="height:11px"><span>Finpath GmbH · Sägereistrasse 24 · 8152 Glattbrugg</span><span style="margin-left:auto">+41 76 495 31 13 · info@finpath.ch · finpath.ch · Seite <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Small diagrams for the four variants of a term life insurance (Finpath colours).
const variantSvg = {
  konstant: `<path d="M8 10 H112 V58 H8Z" fill="#efe8f6"/><path d="M8 58 H112 V70 H8Z" fill="#f2c359"/>`,
  einjaehrig: `<path d="M8 10 H112 V52 L8 64Z" fill="#efe8f6"/><path d="M8 64 L112 52 V70 H8Z" fill="#f2c359"/>`,
  abnehmend: `<path d="M8 10 L112 34 V58 H8Z" fill="#efe8f6"/><path d="M8 58 H112 V70 H8Z" fill="#f2c359"/>`,
  rente: `<path d="M8 10 H112 V58 H8Z" fill="#efe8f6"/><path d="M8 58 H112 V70 H8Z" fill="#f2c359"/><g fill="#542778">${[0, 1, 2, 3, 4].map((i) => `<rect x="${118 + i * 7}" y="${44 - i * 0}" width="4" height="26" rx="1"/>`).join("")}</g>`,
};
const variant = (key) => `<svg viewBox="0 0 160 76" class="variant-svg">${variantSvg[key]}<line x1="112" y1="4" x2="112" y2="72" stroke="#1f1a2e" stroke-width="1.5"/>${key === "rente" ? "" : `<rect x="114" y="10" width="10" height="60" rx="2" fill="#542778"/>`}<text x="60" y="36" text-anchor="middle" font-size="8" fill="#542778">Versichertes Kapital</text><text x="60" y="67.5" text-anchor="middle" font-size="7" fill="#3d1c58">Prämien</text></svg>`;

function item(it) {
  if (Array.isArray(it)) return `<li><b>${esc(it[0])}:</b> ${esc(it[1])}</li>`;
  return `<li>${esc(it)}</li>`;
}

function block(b) {
  const brk = b.breakBefore ? " break" : "";
  switch (b.t) {
    case "h2": return `<h2 class="${brk}">${esc(b.text)}</h2>`;
    case "h3": return `<h3>${esc(b.text)}</h3>`;
    case "p": return `<p>${esc(b.text)}</p>`;
    case "small": return `<p class="small">${esc(b.text)}</p>`;
    case "note": return `<div class="note">${esc(b.text)}</div>`;
    case "list": return `<ul class="dots">${b.items.map(item).join("")}</ul>`;
    case "img": return `<div class="side"><div class="side-text">${b.label ? `<h3>${esc(b.label)}</h3>` : ""}<p>${esc(b.p)}</p></div><figure style="width:${b.width}px"><img src="img/${b.src}" alt=""></figure></div>`;
    case "steps": return `<ol class="steps${b.cols ? " two" : ""}">${b.items.map(([n, l, t]) => `<li><span class="num">${esc(n)}</span><div><b>${esc(l)}</b><p>${esc(t)}</p></div></li>`).join("")}</ol>`;
    case "cols": return `<div class="grid g${b.cols.length}">${b.cols.map(([title, items]) => `<div class="card"><h4>${esc(title)}</h4><ul class="dots">${items.map(item).join("")}</ul></div>`).join("")}</div>`;
    case "cards": return `<div class="grid g${Math.min(b.items.length, 3)}">${b.items.map(([title, rows]) => `<div class="card"><h4>${esc(title)}</h4>${rows.map(([l, t]) => `<p>${l ? `<b>${esc(l)}:</b> ` : ""}${esc(t)}</p>`).join("")}</div>`).join("")}</div>`;
    case "facts": return `<div class="grid g4 facts">${b.items.map(([v, l, s]) => `<div class="card fact"><div class="fv">${esc(v)}</div><div class="fl">${esc(l)}</div>${s ? `<div class="fs">Quelle: ${esc(s)}</div>` : ""}</div>`).join("")}</div>`;
    case "variants": return `<div class="grid g2">${b.items.map(([k, title, text]) => `<div class="card variant">${variant(k)}<h4>${esc(title)}</h4><p>${esc(text)}</p></div>`).join("")}</div>`;
    case "offer": return `<div class="offer"><div class="eyebrow light">Unser Angebot</div><p>${esc(b.text)}</p></div>`;
    default: throw new Error("unknown block " + b.t);
  }
}

function html(s) {
  const pf = pfaedis[s.pfaedi];
  if (!pf) throw new Error("missing pfaedi " + s.pfaedi);
  return `<!DOCTYPE html><html lang="de-CH"><head><meta charset="utf-8"><title>${esc(s.title)} – Factsheet Finpath</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=block">
<link rel="stylesheet" href="style.css"></head><body>
<div class="lines"><i></i><i></i><i></i><i></i><i></i></div>
<header class="hero"><div class="band"></div><div class="logo"><img src="img/logo-purple.png" alt="Finpath"></div><div class="pf">${pf}</div></header>
<main>
<div class="eyebrow">Factsheet</div>
<h1>${esc(s.title)}</h1>
<p class="lead">${esc(s.intro)}</p>
${s.blocks.map(block).join("\n")}
<section class="cta"><div class="cta-text"><h2>${esc(s.cta)}</h2><p>Buche dein <b>kostenloses Erstgespräch</b>: 15 Minuten per Videocall, unverbindlich.</p><p class="contact">+41 76 495 31 13 · info@finpath.ch</p><p class="disclaimer">Stand Dezember 2026. Diese Übersicht dient der allgemeinen Information und ersetzt keine persönliche Beratung. Angaben ohne Gewähr.</p></div><div class="qr">${qr}<span>finpath.ch/contact</span></div></section>
</main></body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const s of sheets) {
  if (only && s.slug !== only) continue;
  const file = path.join(dir, `${s.slug}.html`);
  fs.writeFileSync(file, html(s));
  await page.goto("file://" + file, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(outDir, `${s.slug}.pdf`), format: "A4", printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate });
  console.log("ok", s.slug);
}
await browser.close();
