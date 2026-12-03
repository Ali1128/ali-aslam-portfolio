// Renders the fictional K-TKD One mockups to images for the portfolio.
//   node scripts/mockups/ktkd-one/render.mjs
// Optional: KTKD_FONT_CSS=/path/to/fonts.css to render with specific web fonts.
// Requires Playwright with a Chromium browser. Writes PNGs to scripts/mockups/ktkd-one/.render/;
// then run `python3 scripts/mockups/ktkd-one/optimize.py` to write WebP copies to scripts/source-assets/images/ktkd-one/.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { css, screens, phone } from "./screens.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const workDir = join(here, ".render");
const outDir = workDir;
mkdirSync(workDir, { recursive: true });

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("Playwright is not installed; skipping render.");
  process.exit(1);
}

const fontLink = process.env.KTKD_FONT_CSS ? `<link rel="stylesheet" href="${pathToFileURL(process.env.KTKD_FONT_CSS).href}">` : "";
const page = (body) => `<!doctype html><html lang="en"><head><meta charset="utf-8">${fontLink}<style>${css}</style></head><body>${body}</body></html>`;

const jobs = [
  ["home", screens.home, 1440, 900],
  ["students", screens.students, 1440, 900],
  ["kiosk", screens.kiosk, 1280, 800],
  ["ids", screens.ids, 1440, 900],
  ["testing", screens.testing, 1440, 900],
  ["trials", screens.trials, 1440, 860],
  ["renewal", screens.renewal, 1440, 900],
  ["finance", screens.finance, 1440, 900],
  ["staff", screens.staff, 1440, 860],
  ["schedule", screens.schedule, 1440, 900],
  ["receptionist", screens.receptionist, 1440, 900],
  ["setup", screens.setup, 1440, 860],
  ["phone-home-ko", phone.homeKo, 390, 844, 2]
];

const only = process.argv.slice(2);
const browser = await chromium.launch();
for (const [name, build, width, height, scale = 1] of jobs) {
  if (only.length && !only.includes(name)) continue;
  const file = join(workDir, `${name}.html`);
  writeFileSync(file, page(build()));
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale });
  const tab = await context.newPage();
  await tab.goto(pathToFileURL(file).href);
  await tab.evaluate(() => document.fonts.ready);
  const overflow = await tab.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }));
  if (overflow.w > width + 1) console.warn(`${name}: horizontal overflow ${overflow.w}px`);
  if (overflow.h > height + 1) console.warn(`${name}: content is ${overflow.h}px tall (viewport ${height})`);
  await tab.screenshot({ path: join(outDir, `${name}.png`) });
  await context.close();
  console.log(`rendered ${name}`);
}
await browser.close();
