// DealBeacon entry for black-friday-deal-finder-01 (Node 22+, standard library only).
//
// The site is plain static files in app/ (index.html, styles.css, deals.js,
// finder.js) and its screenshots in screenshots/. This program hands the entry
// in: it copies both folders into the output directory and writes
// dossier.json there, using the vendored make.fun library to build the
// dossier exactly as the scorer expects. vendor/makefun-frontend.ts is the
// kit's copy, unchanged.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Every deal the site shows must be checkable: a store link, a named source,
// a shared check time, and prices that add up (sale below usual, so the
// discount on the card is real). Refuse to hand in a site that fails this,
// instead of shipping a deal a reviewer would call invented.
const { DEALS, CHECKED_ON } = await import(join(repoRoot, "app", "deals.js"));
if (!CHECKED_ON || typeof CHECKED_ON !== "string") {
  throw new Error("deals.js must export a CHECKED_ON check time for the deals");
}
const verdicts = new Set(["new-low", "strong", "routine"]);
for (const deal of DEALS) {
  const missing = ["id", "name", "store", "storeUrl", "category", "verdict", "evidence", "source", "sourceUrl"]
    .filter((key) => !deal[key]);
  if (missing.length) throw new Error(`deal ${deal.id ?? "?"} is missing: ${missing.join(", ")}`);
  if (!deal.storeUrl.startsWith("https://")) throw new Error(`deal ${deal.id} has no https store link`);
  if (!verdicts.has(deal.verdict)) throw new Error(`deal ${deal.id} has an unknown verdict: ${deal.verdict}`);
  if (!(deal.sale > 0 && deal.usual > deal.sale)) {
    throw new Error(`deal ${deal.id} has prices that do not add up: sale ${deal.sale}, usual ${deal.usual}`);
  }
}
console.log(`validated ${DEALS.length} deals, checked ${CHECKED_ON}`);

const shotNames = existsSync(join(repoRoot, "screenshots"))
  ? readdirSync(join(repoRoot, "screenshots")).filter((name) => !name.startsWith("."))
  : [];
if (shotNames.length < 3 || shotNames.length > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shotNames.length}`);
}

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Caps from the competition gate: at most 4 screenshots of 256 KiB each,
// app/ at most 993 files and 16 MiB, and the dossier text at most 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
