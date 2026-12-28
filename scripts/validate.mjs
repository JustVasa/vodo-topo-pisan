#!/usr/bin/env node
/**
 * Kontrola statického webu VODO–TOPO Milan Pišan bez externích závislostí:
 *  - interní odkazy, obrázky, fonty, CSS, JS, kotvy (#id) a přesměrování
 *  - duplicitní ID, alt texty, width/height, srcset, labely formulářů
 *  - metadata, canonical, Open Graph, JSON-LD, sitemap, robots, manifest
 *  - CSP a bezpečnostní hlavičky, nepřítomnost inline skriptů a stylů
 *  - galerie (kategorie, počty, data-full, popisky) a využití všech assetů
 *  - syntaxe JS a vyváženost CSS
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = "https://justvasa.github.io/vodo-topo-pisan";
const errors = [];
const warnings = [];

const walk = (dir, ext) => {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, ext));
    else if (!ext || entry.name.endsWith(ext)) out.push(full);
  }
  return out;
};

const htmlFiles = walk(root, ".html").sort();
const rel = (abs) => path.relative(root, abs).split(path.sep).join("/");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const existsFile = (file) => fs.existsSync(path.join(root, file)) && fs.statSync(path.join(root, file)).isFile();
const existsDir = (file) => fs.existsSync(path.join(root, file)) && fs.statSync(path.join(root, file)).isDirectory();

const resolveUrlPath = (urlPath) => {
  let p = urlPath.split("#")[0].split("?")[0];
  if (!p.startsWith("/")) p = "/" + p;
  p = p.replace(/^\/+/, "");
  if (p === "") return "index.html";
  if (p.endsWith("/")) return p + "index.html";
  if (existsDir(p)) return p + "/index.html";
  return p;
};

const idsByFile = new Map();
for (const abs of htmlFiles) {
  const file = rel(abs);
  const html = fs.readFileSync(abs, "utf8");
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  idsByFile.set(file, new Set(ids));
}

const usedAssets = new Set();

function checkRef(sourceFile, rawRef, kind) {
  const ref = rawRef.trim();
  if (!ref) {
    errors.push(`${sourceFile}: prázdný ${kind}`);
    return;
  }
  if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(ref)) return;

  let targetPath = sourceFile;
  let hash = "";
  if (ref.startsWith("/")) {
    const [beforeHash, afterHash] = ref.split("#");
    hash = afterHash || "";
    targetPath = resolveUrlPath(beforeHash);
    usedAssets.add(targetPath);
    if (!existsFile(targetPath)) {
      errors.push(`${sourceFile}: chybí cíl ${kind} -> ${ref}`);
      return;
    }
  } else if (ref.startsWith("#")) {
    hash = ref.slice(1);
    targetPath = sourceFile;
  } else {
    const [beforeHashRaw, afterHash] = ref.split("#");
    hash = afterHash || "";
    const beforeHash = beforeHashRaw.split("?")[0];
    const dir = path.posix.dirname(sourceFile);
    targetPath = path.posix.normalize(path.posix.join(dir === "." ? "" : dir, beforeHash));
    if (beforeHash.endsWith("/")) targetPath += "index.html";
    usedAssets.add(targetPath);
    if (!existsFile(targetPath)) {
      errors.push(`${sourceFile}: chybí cíl ${kind} -> ${ref}`);
      return;
    }
  }

  if (hash && !hash.startsWith("i-")) {
    const ids = idsByFile.get(targetPath);
    if (ids && !ids.has(hash)) {
      errors.push(`${sourceFile}: neexistující kotva #${hash} v ${targetPath}`);
    }
  }
}

const titles = new Map();
const indexablePages = [];

for (const abs of htmlFiles) {
  const file = rel(abs);
  const html = fs.readFileSync(abs, "utf8");
  const is404 = file === "404.html";

  if (!/<html[^>]+lang="cs"/i.test(html)) errors.push(`${file}: chybí lang="cs"`);
  if (!/<meta charset="utf-8">/i.test(html)) errors.push(`${file}: chybí meta charset`);
  if (!/<meta name="viewport"/i.test(html)) errors.push(`${file}: chybí meta viewport`);

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  if (!titleMatch) errors.push(`${file}: chybí <title>`);
  else {
    const t = titleMatch[1].trim();
    if (t.length < 15 || t.length > 80) warnings.push(`${file}: délka <title> je ${t.length} znaků (doporučeno 15–80)`);
    if (titles.has(t)) errors.push(`${file}: duplicitní <title> jako ${titles.get(t)}`);
    titles.set(t, file);
  }
  const descMatch = html.match(/<meta name="description" content="([^"]+)">/);
  if (!descMatch) errors.push(`${file}: chybí meta description`);
  else if (descMatch[1].length < 70 || descMatch[1].length > 185) {
    warnings.push(`${file}: délka meta description je ${descMatch[1].length} znaků (doporučeno 70–185)`);
  }

  if (is404) {
    if (!/<meta name="robots" content="noindex, follow">/.test(html)) errors.push(`${file}: 404 má mít noindex, follow`);
    if (/rel="canonical"/.test(html)) errors.push(`${file}: 404 nemá mít canonical`);
  } else {
    indexablePages.push(file);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)">/);
    if (!canonical) errors.push(`${file}: chybí canonical`);
    else if (!canonical[1].startsWith(SITE_URL + "/")) errors.push(`${file}: canonical neodkazuje na ${SITE_URL}: ${canonical[1]}`);
    for (const prop of ["og:title", "og:description", "og:image", "og:url", "og:type", "og:locale"]) {
      if (!new RegExp(`property="${prop}"`).test(html)) errors.push(`${file}: chybí ${prop}`);
    }
    if (!/name="twitter:card"/.test(html)) errors.push(`${file}: chybí twitter:card`);
    if (!/name="twitter:image"/.test(html)) errors.push(`${file}: chybí twitter:image`);
    const ogUrl = html.match(/property="og:url" content="([^"]+)"/);
    if (ogUrl && canonical && ogUrl[1] !== canonical[1]) errors.push(`${file}: og:url se neshoduje s canonical`);
  }

  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) errors.push(`${file}: očekáván právě jeden <h1>, nalezeno ${h1s.length}`);
  if (!/<main[\s>]/.test(html)) errors.push(`${file}: chybí <main>`);
  if (!/<header[\s>]/.test(html)) errors.push(`${file}: chybí <header>`);
  if (!/<footer[\s>]/.test(html)) errors.push(`${file}: chybí <footer>`);
  if (!/class="skip-link"/.test(html)) errors.push(`${file}: chybí skip link`);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const seenIds = new Set();
  const duplicates = new Set();
  ids.forEach((id) => {
    if (seenIds.has(id)) duplicates.add(id);
    seenIds.add(id);
  });
  if (duplicates.size) errors.push(`${file}: duplicitní ID: ${[...duplicates].join(", ")}`);

  // Interní odkazy, obrázky, skripty a styly.
  for (const m of html.matchAll(/\s(href|src)="([^"]*)"/g)) checkRef(file, m[2], m[1]);
  for (const m of html.matchAll(/<iframe\b[^>]*\ssrc="([^"]+)"/g)) {
    if (!/^https:\/\/www\.openstreetmap\.org\//.test(m[1])) errors.push(`${file}: iframe smí být jen OpenStreetMap přes HTTPS (${m[1]})`);
  }
  for (const m of html.matchAll(/<iframe\b[^>]*>/g)) {
    if (!/\stitle="[^"]+"/.test(m[0])) errors.push(`${file}: iframe bez title`);
    if (!/\sloading="lazy"/.test(m[0])) errors.push(`${file}: iframe bez loading="lazy"`);
  }

  // Odkazy do nové karty musí mít rel="noopener".
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    if (!/rel="[^"]*noopener/.test(m[0])) errors.push(`${file}: odkaz target="_blank" bez rel="noopener" -> ${m[0].slice(0, 90)}…`);
  }

  // Inline skripty a styly (CSP je zakazuje).
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1];
    if (/type="application\/ld\+json"/.test(attrs)) continue;
    if (!/\bsrc="[^"]+"/.test(attrs) || m[2].trim() !== "") {
      errors.push(`${file}: nalezen inline skript nebo skript bez src`);
    }
  }
  if (/<style[\s>]/i.test(html)) errors.push(`${file}: obsahuje <style> blok (CSP style-src 'self')`);
  for (const m of html.matchAll(/\sstyle="[^"]*"/g)) errors.push(`${file}: inline style atribut (${m[0].slice(0, 60)}…)`);
  for (const m of html.matchAll(/\son(?:click|load|error|mouseover|focus|submit|change|input)=/gi)) {
    errors.push(`${file}: inline obsluha události ${m[0]}`);
  }

  // Obrázky a srcset.
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    if (!/\salt="[^"]*"/.test(tag)) errors.push(`${file}: <img> bez alt: ${tag.slice(0, 90)}…`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) errors.push(`${file}: <img> bez width/height: ${tag.slice(0, 90)}…`);
    const srcset = tag.match(/\ssrcset="([^"]+)"/);
    if (srcset) {
      for (const part of srcset[1].split(",")) {
        const url = part.trim().split(/\s+/)[0];
        if (url) checkRef(file, url, "srcset");
      }
    }
    if (!/loading="lazy"/.test(tag) && !/fetchpriority="high"/.test(tag) && !/data-lightbox-img/.test(tag)) {
      warnings.push(`${file}: obrázek bez lazy-loading nebo fetchpriority: ${tag.slice(0, 70)}…`);
    }
  }

  // Galerie: každá položka musí mít kategorii, plnou verzi, popisek a aria-label.
  for (const m of html.matchAll(/<button\b[^>]*\sdata-lightbox(?=[\s>])[^>]*>/g)) {
    const tag = m[0];
    if (!/data-full="[^"]*assets\/img\/[^"]+\.webp"/.test(tag)) errors.push(`${file}: lightbox položka bez data-full`);
    if (!/data-caption="[^"]{5,}"/.test(tag)) errors.push(`${file}: lightbox položka bez data-caption`);
    if (!/aria-label="[^"]+"/.test(tag)) errors.push(`${file}: lightbox položka bez aria-label`);
  }

  // JSON-LD.
  let ldCount = 0;
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    ldCount += 1;
    try {
      const data = JSON.parse(m[1].trim());
      if (data["@context"] !== "https://schema.org") errors.push(`${file}: JSON-LD nemá @context schema.org`);
      const nodes = Array.isArray(data["@graph"]) ? data["@graph"] : [data];
      for (const node of nodes) {
        if (!node["@type"]) errors.push(`${file}: uzel JSON-LD bez @type`);
      }
      if (nodes.some((n) => n["@type"] === "FAQPage")) {
        const faq = nodes.find((n) => n["@type"] === "FAQPage");
        if (!Array.isArray(faq.mainEntity) || faq.mainEntity.length < 5) errors.push(`${file}: FAQPage má málo otázek`);
      }
      if (JSON.stringify(data).includes("undefined")) errors.push(`${file}: JSON-LD obsahuje undefined`);
    } catch (err) {
      errors.push(`${file}: neplatný JSON-LD (${err.message})`);
    }
  }
  if (!is404 && ldCount === 0) errors.push(`${file}: chybí JSON-LD`);
  if (/>\s*undefined\s*</.test(html)) errors.push(`${file}: v HTML je nevyplněná hodnota undefined`);

  // Formuláře.
  for (const m of html.matchAll(/<(input|select|textarea)\b[^>]*>/g)) {
    const tag = m[0];
    if (/type="(hidden|submit|button)"/.test(tag)) continue;
    const id = tag.match(/\sid="([^"]+)"/);
    if (!id) {
      errors.push(`${file}: pole formuláře bez id: ${tag.slice(0, 80)}…`);
      continue;
    }
    if (!new RegExp(`for="${id[1]}"`).test(html)) errors.push(`${file}: pole #${id[1]} nemá <label for>`);
    const errId = id[1] + "-error";
    if (/\srequired\b/.test(tag) && !new RegExp(`id="${errId}"`).test(html)) {
      errors.push(`${file}: povinné pole #${id[1]} nemá chybovou hlášku #${errId}`);
    }
  }

  // Zbytky po vývoji a cizí platformy.
  if (/lorem ipsum|TODO:|FIXME|XXXX/i.test(html)) errors.push(`${file}: obsahuje vývojový placeholder (lorem ipsum / TODO / FIXME)`);
  const htmlWithoutDj = html.replace(/djmilan\.webnode\.cz/g, "");
  if (/webnode|wix\.com/i.test(htmlWithoutDj)) errors.push(`${file}: obsahuje odkaz na Webnode/Wix`);
  if (/<img[^>]+src="https?:\/\//i.test(html)) errors.push(`${file}: externí obrázek (všechny obrázky mají být lokální)`);
  if (!/href="(?:\.\.\/)?ochrana-osobnich-udaju\/"/.test(html)) errors.push(`${file}: chybí odkaz na zásady ochrany osobních údajů`);
}

/* Povinné stránky ----------------------------------------------------------- */
for (const page of ["index.html", "sluzby/index.html", "pujcovna/index.html", "moje-prace/index.html", "o-mne/index.html", "reference/index.html", "kontaktujte-me/index.html", "ochrana-osobnich-udaju/index.html", "404.html"]) {
  if (!existsFile(page)) errors.push(`chybí povinná stránka ${page}`);
}

/* Galerie – počty a kategorie ------------------------------------------------- */
const galleryHtml = existsFile("moje-prace/index.html") ? read("moje-prace/index.html") : "";
const galleryButtons = [...galleryHtml.matchAll(/<button\b[^>]*data-gallery-item[^>]*>/g)].map((m) => m[0]);
if (galleryButtons.length !== 48) errors.push(`moje-prace: očekáváno 48 fotek v galerii, nalezeno ${galleryButtons.length}`);
const catCounts = {};
galleryButtons.forEach((tag) => {
  const cat = (tag.match(/data-category="([^"]+)"/) || [])[1];
  if (!cat) errors.push("moje-prace: položka galerie bez data-category");
  else catCounts[cat] = (catCounts[cat] || 0) + 1;
});
for (const m of galleryHtml.matchAll(/<button\b[^>]*data-filter="([^"]+)"[^>]*>.*?<span class="filter-btn__count">(\d+)<\/span><\/button>/g)) {
  const [, key, count] = m;
  const expected = key === "all" ? galleryButtons.length : catCounts[key] || 0;
  if (Number(count) !== expected) errors.push(`moje-prace: filtr "${key}" uvádí ${count}, ale položek je ${expected}`);
}
const usedCats = Object.keys(catCounts);
const filterKeys = [...galleryHtml.matchAll(/data-filter="([^"]+)"/g)].map((m) => m[1]).filter((k) => k !== "all");
for (const cat of usedCats) if (!filterKeys.includes(cat)) errors.push(`moje-prace: kategorie "${cat}" nemá tlačítko filtru`);
for (const key of filterKeys) if (!usedCats.includes(key)) errors.push(`moje-prace: filtr "${key}" nemá žádné položky`);

/* Půjčovna – 11 položek ------------------------------------------------------- */
const rentalHtml = existsFile("pujcovna/index.html") ? read("pujcovna/index.html") : "";
const toolButtons = [...rentalHtml.matchAll(/<button\b[^>]*class="tool-card__media"[^>]*data-lightbox[^>]*>/g)];
if (toolButtons.length !== 11) errors.push(`pujcovna: očekáváno 11 položek nářadí, nalezeno ${toolButtons.length}`);

/* CSS ---------------------------------------------------------------------- */
const cssFiles = fs.existsSync(path.join(root, "assets/css"))
  ? fs.readdirSync(path.join(root, "assets/css")).filter((f) => f.endsWith(".css"))
  : [];
for (const cssName of cssFiles) {
  const cssAbs = path.join(root, "assets/css", cssName);
  const css = fs.readFileSync(cssAbs, "utf8");
  let depth = 0;
  for (const ch of css) {
    if (ch === "{") depth += 1;
    if (ch === "}") depth -= 1;
    if (depth < 0) break;
  }
  if (depth !== 0) errors.push(`assets/css/${cssName}: nesouhlasné složené závorky (${depth})`);
  if (/@import\s/i.test(css)) errors.push(`assets/css/${cssName}: nepoužívejte @import`);
  for (const m of css.matchAll(/url\((["']?)([^"')]+)\1\)/g)) {
    const ref = m[2];
    if (/^(data:|https?:)/.test(ref)) continue;
    const targetAbs = path.resolve(path.dirname(cssAbs), ref.split("#")[0].split("?")[0]);
    if (!fs.existsSync(targetAbs)) errors.push(`assets/css/${cssName}: chybí soubor url(${ref})`);
    const targetRel = rel(targetAbs);
    usedAssets.add(targetRel);
  }
}

/* JS ----------------------------------------------------------------------- */
const jsFiles = fs.existsSync(path.join(root, "assets/js"))
  ? fs.readdirSync(path.join(root, "assets/js")).filter((f) => f.endsWith(".js"))
  : [];
for (const jsName of jsFiles) {
  const js = read(`assets/js/${jsName}`);
  try {
    new vm.Script(js, { filename: jsName });
  } catch (err) {
    errors.push(`assets/js/${jsName}: syntaktická chyba – ${err.message}`);
  }
  if (/\beval\s*\(|new Function\s*\(/.test(js)) errors.push(`assets/js/${jsName}: nepoužívejte eval/Function`);
  if (/\.innerHTML\s*=/.test(js)) errors.push(`assets/js/${jsName}: vyhněte se innerHTML`);
  if (/\.style\.[a-zA-Z]+\s*=/.test(js)) errors.push(`assets/js/${jsName}: inline styly v JS nejsou kvůli CSP vhodné`);
}

/* Sitemap, robots, manifest, hlavičky, přesměrování ------------------------ */
const sitemap = read("sitemap.xml");
const sitemapUrls = new Set();
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const loc = m[1];
  if (!loc.startsWith(SITE_URL + "/")) {
    errors.push(`sitemap.xml: adresa neodpovídá ${SITE_URL}/ -> ${loc}`);
    continue;
  }
  const urlPath = loc.slice(SITE_URL.length) || "/";
  sitemapUrls.add(urlPath);
  const target = resolveUrlPath(urlPath);
  if (!existsFile(target)) errors.push(`sitemap.xml: cesta neexistuje -> ${urlPath}`);
}
for (const file of indexablePages) {
  const urlPath = file === "index.html" ? "/" : "/" + file.replace(/index\.html$/, "");
  if (!sitemapUrls.has(urlPath)) warnings.push(`sitemap.xml: chybí stránka ${urlPath}`);
}

const robots = read("robots.txt");
if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) errors.push("robots.txt: chybí odkaz na Sitemap na správné domény");
if (/Disallow:\s*\/\s*$/m.test(robots)) errors.push("robots.txt: blokuje celý web");

try {
  const manifest = JSON.parse(read("site.webmanifest"));
  if (!Array.isArray(manifest.icons) || manifest.icons.length < 2) warnings.push("site.webmanifest: chybí ikony");
  for (const icon of manifest.icons || []) {
    if (!/^https?:/.test(icon.src) && !existsFile(icon.src.replace(/^\//, ""))) errors.push(`site.webmanifest: chybí ikona ${icon.src}`);
  }
  if (!manifest.name || !manifest.start_url) errors.push("site.webmanifest: chybí name nebo start_url");
} catch (err) {
  errors.push(`site.webmanifest: neplatný JSON (${err.message})`);
}

const headers = read("_headers");
for (const header of ["Content-Security-Policy:", "X-Content-Type-Options: nosniff", "X-Frame-Options:", "Referrer-Policy:", "Permissions-Policy:"]) {
  if (!headers.includes(header)) errors.push(`_headers: chybí hlavička ${header}`);
}
const cspLine = headers.split("\n").find((l) => l.trim().startsWith("Content-Security-Policy:"));
if (cspLine) {
  const csp = cspLine.slice(cspLine.indexOf(":") + 1).trim();
  if (!csp.includes("default-src 'self'")) errors.push("_headers: CSP nemá default-src 'self'");
  if (!/script-src 'self'(;|$)/.test(csp)) errors.push("_headers: CSP script-src má být pouze 'self'");
  if (!/style-src 'self'(;|$)/.test(csp)) errors.push("_headers: CSP style-src má být pouze 'self'");
  if (/unsafe-inline|unsafe-eval/.test(csp)) errors.push("_headers: CSP obsahuje unsafe-inline/unsafe-eval");
  if (!csp.includes("frame-src 'none'")) errors.push("_headers: CSP frame-src má být 'none' (web nevkládá žádné iframy)");
  if (!csp.includes("frame-ancestors 'none'")) errors.push("_headers: CSP nemá frame-ancestors 'none'");
}

const redirects = read("_redirects");
for (const line of redirects.split("\n")) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) continue;
  const [source, target, status] = trimmed.split(/\s+/);
  if (!source.startsWith("/") || !target.startsWith("/")) errors.push(`_redirects: neplatný řádek -> ${trimmed}`);
  if (!["301", "302", "303", "307", "308"].includes(status)) errors.push(`_redirects: neplatný status -> ${trimmed}`);
  if (source === target) errors.push(`_redirects: smyčka -> ${trimmed}`);
  if (!existsFile(resolveUrlPath(target))) errors.push(`_redirects: cíl neexistuje -> ${target}`);
}

/* Využití assetů (rekurzivně) ----------------------------------------------- */
for (const dir of ["assets/img", "assets/fonts"]) {
  for (const abs of walk(path.join(root, dir))) {
    const file = rel(abs);
    if (!usedAssets.has(file)) errors.push(`nepoužitý asset: ${file}`);
  }
}

/* Ikony v sprite vs. HTML -------------------------------------------------- */
const sprite = read("assets/img/icons.svg");
const definedIcons = new Set([...sprite.matchAll(/<symbol id="i-([a-z-]+)"/g)].map((m) => m[1]));
const usedIcons = new Set();
for (const abs of htmlFiles) {
  for (const m of fs.readFileSync(abs, "utf8").matchAll(/#i-([a-z-]+)/g)) usedIcons.add(m[1]);
}
for (const name of usedIcons) if (!definedIcons.has(name)) errors.push(`chybí ikona #i-${name} v icons.svg`);
for (const name of definedIcons) if (!usedIcons.has(name)) warnings.push(`nepoužitá ikona #i-${name} v icons.svg`);

console.log(`Zkontrolováno ${htmlFiles.length} HTML stránek, ${cssFiles.length} CSS a ${jsFiles.length} JS souborů.`);
if (warnings.length) {
  console.log(`\nVAROVÁNÍ (${warnings.length}):`);
  warnings.forEach((w) => console.warn(`  ! ${w}`));
}
if (errors.length) {
  console.error(`\nNALEZENO ${errors.length} CHYB:`);
  errors.forEach((e) => console.error(`  ✗ ${e}`));
  process.exit(1);
}
console.log("✓ Vše v pořádku – odkazy, assety, kotvy, metadata, JSON-LD, sitemap, manifest, CSP, galerie i využití assetů.");
