import { readFile, writeFile, mkdir, cp, readdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { decorate, maintenancePage } from "../lib/site.mjs";
import { composeHomeOverview } from "../lib/home-overview.mjs";
import { cases } from "../lib/cases.mjs";
import { renderCase, renderDirectory } from "../lib/case-views.mjs";
import { JOURNAL_ENABLED, PAUSED_SECTIONS } from "../lib/features.mjs";
if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const templates = {
  home: composeHomeOverview(await readFile("index.html", "utf8")),
  journal: await readFile("journal/index.html", "utf8"),
  article: await readFile(
    "journal/translation-beyond-language/index.html",
    "utf8",
  ),
};
await mkdir("lib", { recursive: true });
await writeFile(
  "lib/generated-templates.mjs",
  `export default ${JSON.stringify(templates)};\n`,
);
await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
for (const item of [
  "assets",
  "about",
  "contact",
  "privacy",
  "work",
  "robots.txt",
  "sitemap.xml",
])
  await cp(item, `dist/${item}`, { recursive: true });
// The old category sources are retained as evidence. The public category URLs
// redirect to the three tabs in this one Services document.
await mkdir("dist/services", { recursive: true });
await cp("services/index.html", "dist/services/index.html");
const workShell = await readFile("work/index.html", "utf8");
const publishedCases = cases.filter(record => record.status === "published");
await writeFile("dist/work/index.html", renderDirectory(workShell));
for (const record of publishedCases) {
  const folder = `dist/work/${record.slug}`;
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/index.html`, renderCase(workShell, record));
}
async function decorateDir(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = `${dir}/${entry.name}`;
    if (entry.isDirectory()) await decorateDir(p);
    else if (p.endsWith(".html")) {
      await writeFile(p, decorate(await readFile(p, "utf8")));
    }
  }
}
for (const dir of ["about", "contact", "privacy", "services", "work"])
  await decorateDir(`dist/${dir}`);
const holding = maintenancePage(await readFile("contact/index.html", "utf8"));
for (const path of PAUSED_SECTIONS) {
  await rm(`dist${path}`, { recursive: true, force: true });
  await mkdir(`dist${path}`, { recursive: true });
  await writeFile(`dist${path}index.html`, holding);
}
const sitemap = await readFile("dist/sitemap.xml", "utf8");
await writeFile(
  "dist/sitemap.xml",
  sitemap.replace("</urlset>", publishedCases.map(({slug}) =>
    `  <url><loc>https://www.zeemanculture.com/work/${slug}/</loc></url>\n`).join("") + "</urlset>")
    .replace(/\s*<url>\s*<loc>https:\/\/www\.zeemanculture\.com(\/[^<]*)<\/loc>\s*<\/url>/g, (entry, path) =>
    PAUSED_SECTIONS.some((p) => path.startsWith(p)) ? "" : entry,
  ),
);
if (JOURNAL_ENABLED) {
const result = spawnSync(
  "node_modules/.bin/sanity",
  ["build", "dist/studio", "--yes"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      SANITY_STUDIO_PROJECT_ID:
        process.env.SANITY_STUDIO_PROJECT_ID ||
        process.env.SANITY_API_PROJECT_ID,
      SANITY_STUDIO_DATASET:
        process.env.SANITY_STUDIO_DATASET || process.env.SANITY_API_DATASET,
    },
  },
);
if (result.status !== 0) process.exit(result.status || 1);
}
console.log(JOURNAL_ENABLED ? "Website and connected Journal Studio built." : "Website built. Journal and Studio are paused.");
