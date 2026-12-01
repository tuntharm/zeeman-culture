import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { load } from "cheerio";
import templates from "../lib/generated-templates.mjs";
import { cases } from "../lib/cases.mjs";

const groups = {
  Hospitality: ["khao-soi", "sen-sen", "azuki-room", "lotus-realm"],
  Retail: ["dram5", "joybuy"],
  Fashion: ["hazzys"],
  "Cultural Projects": ["zoey-filigree", "fluid-civilization"],
};
const slugs = Object.values(groups).flat();
const site = "https://www.zeemanculture.com";

test("each published story has identifiable source imagery and attributed outcomes", () => {
  assert.equal(new Set(cases.map(record => record.slug)).size, cases.length);
  assert.deepEqual(cases.filter(record => record.status === "pending").map(record => record.slug),
    ["belly-bliss", "flying-fat-sheep"]);
  for (const record of cases.filter(record => record.status === "published")) {
    for (const activity of record.activities || [record]) {
      assert.ok(activity.story.trim().split(/\s+/).length <= 45, record.slug);
      assert.ok(activity.results.length <= 2, record.slug);
      for (const outcome of activity.results) {
        assert.ok(outcome.label && outcome.value && outcome.attribution.includes(record.name === "DRAM5 Whisky" ? "DRAM5" : record.name), record.slug);
      }
      for (const image of activity.images) {
        assert.ok(image.alt && image.width > 0 && image.height > 0, image.src);
      }
    }
  }
  const joybuy = cases.find(record => record.slug === "joybuy").activities;
  assert.equal(joybuy.find(a => a.id === "instagram").results.length, 0, "No aggregate Reel result was supplied");
  assert.ok(joybuy.find(a => a.id === "offline").results.some(r => r.value === "5M+"));
  const hazzys = cases.find(record => record.slug === "hazzys").activities;
  assert.ok(hazzys.find(a => a.id === "instagram").results.some(r => r.value === "86.5%" && r.attribution.includes("Roya")));
});

test("industry pages have independent canonical URLs, real media and case navigation", async () => {
  const sitemap = load(await readFile("dist/sitemap.xml", "utf8"), { xmlMode: true });
  const urls = sitemap("loc").map((_, el) => sitemap(el).text()).get();
  assert.equal(urls.filter(url => /\/work\/.+\/$/.test(url)).length, 9);
  assert.ok(!urls.includes(site + "/services/social-media-management/"));
  for (const [industry, cases] of Object.entries(groups)) {
    for (const slug of cases) {
      const path = "/work/" + slug + "/";
      const $ = load(await readFile("dist" + path + "index.html", "utf8"));
      assert.ok(urls.includes(site + path), path);
      assert.equal($('link[rel=canonical]').attr("href"), site + path);
      assert.equal($('meta[property="og:url"]').attr("content"), site + path);
      assert.ok($('meta[name=description]').attr("content"));
      assert.equal($("main h1").length, 1);
      assert.match($("main").text(), new RegExp(industry));
      assert.ok($('main a[href="/work/"]').length, path);
      const linkedCases = $("main a").map((_, el) => $(el).attr("href")).get();
      assert.ok(linkedCases.some(href => slugs.some(other => other !== slug && href === "/work/" + other + "/")), path);
      const images = $("main img");
      assert.ok(images.length >= 2, path);
      for (const el of images.toArray()) {
        assert.ok($(el).attr("alt")?.trim(), path);
        await access("dist" + $(el).attr("src"));
      }
      if (["joybuy","hazzys"].includes(slug)) {
        assert.equal($("#instagram").length, 1, path);
        assert.equal($("#offline").length, 1, path);
      }
      if (slug === "sen-sen") assert.match($("main").text(), /5 creators per month/i);
    }
  }
});

test("published pages link directly to case stories and omit pending cases", async () => {
  const paths = ["services", "work", "about", "contact", "privacy", ...slugs.map(slug => "work/" + slug)];
  const pages = [templates.home, ...await Promise.all(paths.map(path => readFile("dist/" + path + "/index.html", "utf8")))];
  for (const html of pages) {
    const $ = load(html);
    for (const el of $("a[href]").toArray()) {
      const href = $(el).attr("href");
      const url = new URL(href, site);
      if (url.pathname === "/services/") assert.ok(!slugs.some(s => url.hash === "#" + s || url.hash === "#" + s + "-instagram"), href);
      assert.doesNotMatch(url.pathname, /\/work\/(belly-bliss|flying-fat-sheep|bixdo)\//);
    }
  }
});
