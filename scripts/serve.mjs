#!/usr/bin/env node
/**
 * Jednoduchý lokální statický server bez závislostí.
 * Použití: npm run dev  (nebo: node scripts/serve.mjs 5000)
 * Posílá stejnou CSP jako produkce (bez HSTS), aby případné porušení
 * pravidel bylo vidět už při vývoji.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.argv[2] || process.env.PORT || 4200);
const host = process.env.HOST || "127.0.0.1";

const FALLBACK_CSP = [
  "default-src 'self'",
  "img-src 'self' data:",
  "style-src 'self'",
  "script-src 'self'",
  "font-src 'self'",
  "frame-src 'none'",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

function loadCsp() {
  try {
    const prodHeaders = fs.readFileSync(path.join(root, "_headers"), "utf8");
    const line = prodHeaders.split("\n").find((l) => l.trim().startsWith("Content-Security-Policy:"));
    if (line) return line.slice(line.indexOf(":") + 1).trim();
  } catch {
    // použijeme výchozí
  }
  return FALLBACK_CSP;
}

const csp = loadCsp();

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad request");
    return;
  }

  if (pathname === "/index.html") {
    res.writeHead(301, { Location: "/" });
    res.end();
    return;
  }

  let filePath = path.join(root, pathname);

  if (!filePath.startsWith(root + path.sep) && filePath !== root) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  if (pathname.endsWith("/")) filePath = path.join(filePath, "index.html");

  fs.stat(filePath, (statErr, stat) => {
    if (!statErr && stat.isDirectory()) {
      if (!pathname.endsWith("/")) {
        res.writeHead(301, { Location: pathname + "/" });
        res.end();
        return;
      }
      filePath = path.join(filePath, "index.html");
    }

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        const notFound = path.join(root, "404.html");
        fs.readFile(notFound, (nfErr, nfData) => {
          res.writeHead(404, {
            "Content-Type": "text/html; charset=utf-8",
            "Content-Security-Policy": csp,
            "X-Content-Type-Options": "nosniff",
            "X-Frame-Options": "DENY",
          });
          res.end(nfErr ? "404 – stránka nenalezena" : nfData);
        });
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const headers = {
        "Content-Type": mime[ext] || "application/octet-stream",
        "Content-Security-Policy": csp,
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
        "Cache-Control": pathname.startsWith("/assets/") ? "public, max-age=3600" : "no-cache",
      };
      if (ext === ".webmanifest") headers["Content-Type"] = "application/manifest+json; charset=utf-8";
      res.writeHead(200, headers);
      res.end(data);
    });
  });
});

server.listen(port, host, () => {
  console.log(`VODO–TOPO Milan Pišan – web běží na http://${host}:${port}`);
});
