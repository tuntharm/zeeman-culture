import assert from "node:assert/strict";
import { load } from "cheerio";
import { JOURNAL_ENABLED } from "../lib/features.mjs";
const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:8093";
const primaryHost = "https://www.zeemanculture.com";
const sitemapResponse = await fetch(origin + "/sitemap.xml");
assert.equal(sitemapResponse.status, 200);
const sitemap = load(await sitemapResponse.text(), { xmlMode: true });
const publicPages = new Map();
for (const location of sitemap("loc").map((_, el) => sitemap(el).text()).get()) {
  const url = new URL(location);
  assert.equal(url.origin, primaryHost);
  const response = await fetch(origin + url.pathname, { redirect: "manual" });
  assert.equal(response.status, 200, "Sitemap must point directly to " + url.pathname);
  const $ = load(await response.text());
  assert.equal($("link[rel=canonical]").attr("href"), location);
  publicPages.set(url.pathname, $);
}
for (const [path, $] of publicPages) {
  for (const el of $("a[href]").toArray()) {
    const href = $(el).attr("href");
    const target = new URL(href, primaryHost + path);
    if (target.origin !== primaryHost || !target.pathname.startsWith("/work/")) continue;
    const destination = publicPages.get(target.pathname);
    assert.ok(destination, `${path} links to an unlisted case destination: ${href}`);
    if (target.hash) assert.equal(destination(`[id="${target.hash.slice(1)}"]`).length, 1, href);
  }
}
console.log(`Verified ${publicPages.size} canonical sitemap routes and incoming case links`);
const journalRoutes = ["/journal/", "/journal/translation-beyond-language/", "/journal/creator-brief-local-voice/", "/journal/london-pop-up-shared-story/", "/studio/", "/studio/structure/", "/studio/index.html"];
for (const route of [
  "/",
  ...(JOURNAL_ENABLED ? journalRoutes : []),
  "/work/",
  "/about/",
  "/contact/",
  "/privacy/",
  "/services/influencer-marketing/",
  "/services/social-media-management/",
  "/services/offline-activations/",
]) {
  const response = await fetch(origin + route);
  assert.equal(response.status, 200, route);
  const html = await response.text();
  assert.match(html, /<html/i);
  if (!JOURNAL_ENABLED) assert.doesNotMatch(html, /href="\/(?:journal|studio)\//);
  else if (!route.startsWith("/studio/")) assert.match(html, /href="\/studio\/"/);
  console.log(`OK ${route}`);
}
for (const route of [
  ...(!JOURNAL_ENABLED ? journalRoutes : []),
  "/.env.local",
  "/.git/config",
  "/deliverables/",
  "/lib/cms.mjs",
  "/package.json",
  "/journal/a-space-to-gather/",
  "/journal/missing/",
]) {
  const response = await fetch(origin + route);
  assert.equal(response.status, 404, route);
  console.log(`Hidden ${route}`);
}
for (const route of [
  "/journal",
  "/journal/translation-beyond-language",
  "/studio",
]) {
  const response = await fetch(origin + route, { redirect: "manual" });
  assert.equal(response.status, 308, route);
  console.log(`Canonical ${route}`);
}
