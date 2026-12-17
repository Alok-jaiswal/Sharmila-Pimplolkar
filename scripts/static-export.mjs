/**
 * Frontend-only static export.
 *
 * Temporarily removes the server-only parts (API routes, admin panel, middleware, dynamic OG route)
 * and relaxes route config on the store-backed pages, runs `next build` with output: "export",
 * then restores everything. Output: ./out
 */
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const TMP = ".static-export-tmp";
const MOVES = [
  ["app/api", `${TMP}/app_api`],
  ["app/admin", `${TMP}/app_admin`],
  ["app/og", `${TMP}/app_og`],
  ["middleware.ts", `${TMP}/middleware.ts`],
];
/** Pages that are dynamic in server mode must be fully static in the export. */
const PATCHES = [
  "app/[lang]/news/page.tsx",
  "app/[lang]/events/page.tsx",
  "app/[lang]/gallery/page.tsx",
  "app/[lang]/development-works/page.tsx",
];

const moved = [];
const originals = new Map();
let exitCode = 0;

rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });

try {
  for (const [from, to] of MOVES) {
    if (existsSync(from)) {
      renameSync(from, to);
      moved.push([from, to]);
    }
  }
  for (const file of PATCHES) {
    const src = readFileSync(file, "utf8");
    originals.set(file, src);
    writeFileSync(file, src.replace('export const dynamic = "force-dynamic";', 'export const dynamic = "force-static";').replace("export const revalidate = 0;", ""));
  }
  // Metadata routes read the content store; mark them static for the export only.
  for (const file of ["app/robots.ts", "app/sitemap.ts"]) {
    const src = readFileSync(file, "utf8");
    originals.set(file, src);
    writeFileSync(file, `${src}\nexport const dynamic = "force-static";\n`);
  }

  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_STATIC_EXPORT: "true" },
    shell: process.platform === "win32",
  });
  exitCode = result.status ?? 1;

  if (exitCode === 0) {
    // With a custom distDir, Next writes the export into that directory instead of out/.
    // Normalise to ./out (the publish directory used by static hosts).
    const exportDir = existsSync("out/_next") ? "out" : ".next-static";
    if (exportDir !== "out") {
      rmSync("out", { recursive: true, force: true });
      renameSync(exportDir, "out");
    }

    // Root entry: remember the visitor's language choice, default to Marathi.
    writeFileSync(
      "out/index.html",
      `<!doctype html><html lang="mr"><head><meta charset="utf-8"><title>सौ. शर्मिला पिंपळोलकर | महापौर, ठाणे महानगरपालिका</title>
<meta name="robots" content="noindex"><link rel="alternate" hreflang="mr" href="/mr/"><link rel="alternate" hreflang="en" href="/en/">
<script>try{var c=document.cookie.match(/(?:^|; )NEXT_LOCALE=([^;]*)/);location.replace(c&&decodeURIComponent(c[1])==="en"?"/en/":"/mr/");}catch(e){location.replace("/mr/");}</script>
<meta http-equiv="refresh" content="0; url=/mr/"></head><body><a href="/mr/">मराठी</a> · <a href="/en/">English</a></body></html>`,
    );
    console.log("\nStatic site written to ./out");
  }
} finally {
  for (const [from, to] of moved.reverse()) renameSync(to, from);
  for (const [file, src] of originals) writeFileSync(file, src);
  rmSync(TMP, { recursive: true, force: true });
}

process.exit(exitCode);
