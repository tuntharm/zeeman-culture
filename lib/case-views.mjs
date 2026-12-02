import { load } from "cheerio";
import { escapeHtml as e } from "./content.mjs";
import { cases } from "./cases.mjs";

const published = cases.filter((record) => record.status === "published");
const industries = ["Hospitality", "Retail", "Fashion", "Cultural Projects"];
const route = (record) => "/work/" + record.slug + "/";
const industryId = (name) => name.toLowerCase().replaceAll(" ", "-");
const origin = "https://www.zeemanculture.com";

function img(media, loading = "lazy") {
  return `<img src="${e(media.src)}" width="${media.width}" height="${media.height}" alt="${e(media.alt)}" loading="${loading}" style="object-position:${e(media.focus)}">`;
}

// The client's mark: round marks as they are, wordmarks on a tile.
function clientLogo(record, block, loading = "lazy") {
  const mark = record.logo;
  if (!mark) return "";
  const tone = mark.tone ? ` ${block}--${mark.tone}` : "";
  return `<span class="${block} ${block}--${mark.shape}${tone}"><img src="${e(mark.src)}" width="${mark.width}" height="${mark.height}" alt="${e(record.name)} logo" loading="${loading}"></span>`;
}

function card(record, home = false) {
  const phones = record.images.every((media) => media.kind === "phone");
  const summary = home ? record.homepage.summary : record.summary;
  const proof =
    record.cardResult ||
    [record.results[0].value, record.results[0].label].join(" ");
  // Homepage cards stay outside the reveal system; directory cards rise in.
  return `<article class="case-card${home ? "" : " reveal"}" data-case-slug="${record.slug}" data-tone="${industryId(record.industry)}">
    <a href="${route(record)}" class="case-card__media${phones ? " case-card__media--phones" : ""}" aria-label="View the ${e(record.name)} case study">${(phones ? record.images : record.images.slice(0, 1)).map((media) => img(media)).join("")}</a>
    <div class="case-card__body">${home ? "" : clientLogo(record, "case-card__logo")}<div class="case-card__meta"><span>${e(record.services.join(" · "))}</span>${home ? "" : "<span>" + e(record.topic) + "</span>"}</div>
      <h3>${e(record.name)}</h3><p>${e(summary)}</p>
      <p class="home-case__result"><strong>${e(proof)}</strong></p>
      <a class="text-link" href="${route(record)}" aria-label="View the ${e(record.name)} case study">View case</a>
    </div></article>`;
}

function addStyles($) {
  if (!$('link[href^="/assets/css/case-studies.css"]').length)
    $("head").append(
      '<link rel="stylesheet" href="/assets/css/case-studies.css?v=5">',
    );
}

export function renderHomeCaseCards() {
  return published
    .filter((record) => record.homepage?.featured)
    .map((record) => card(record, true))
    .join("");
}

export function renderDirectory(shellHtml) {
  const $ = load(shellHtml);
  addStyles($);
  const counts = industries.map((name) =>
    published.filter((record) => record.industry === name),
  );
  const caseCount = (n) => `${n} ${n === 1 ? "case" : "cases"}`;
  const links = industries
    .map(
      (name, i) =>
        `<a href="#${industryId(name)}" data-tone="${industryId(name)}">${name}<span>${counts[i].length}</span></a>`,
    )
    .join("");
  // The hero shows one tile per industry in its colour, with the first story's artwork.
  $("[data-industry-tiles]").html(
    industries
      .map((name, i) => {
        const lead = counts[i][0];
        const phones = lead.images.every((media) => media.kind === "phone");
        const artwork = (phones ? lead.images : lead.images.slice(0, 1))
          .map((media) => `<img src="${e(media.src)}" width="${media.width}" height="${media.height}" alt="" style="object-position:${e(media.focus)}">`)
          .join("");
        return `<a class="industry-tile" href="#${industryId(name)}" data-tone="${industryId(name)}"><span class="industry-tile__media${phones ? " industry-tile__media--phones" : ""}" aria-hidden="true">${artwork}</span><span class="industry-tile__name">${name}</span><span class="industry-tile__count">${caseCount(counts[i].length)}</span></a>`;
      })
      .join(""),
  );
  $("[data-industry-directory]").html(
    `<nav aria-label="Browse by industry" class="industry-nav">${links}</nav>` +
      industries
        .map(
          (
            name,
            i,
          ) => `<section class="industry-section" id="${industryId(name)}" data-industry="${name}" data-tone="${industryId(name)}" aria-labelledby="${industryId(name)}-title">
      <div class="industry-section__head"><h2 id="${industryId(name)}-title">${name}</h2><span class="industry-section__count">${caseCount(counts[i].length)}</span></div><div class="case-grid">${counts[i].map((record) => card(record)).join("")}</div></section>`,
        )
        .join(""),
  );
  return $.html();
}

function renderGallery(images, name) {
  const phones = images.every((media) => media.kind === "phone");
  const single = images.length === 1;
  const frames = images
    .map(
      (media, i) =>
        `<figure class="case-frame case-frame--${media.kind}"><a href="${e(media.src)}" aria-label="Open original image: ${e(media.alt)}">${img(media, i < 2 ? "eager" : "lazy")}</a><figcaption>${e(media.caption)}</figcaption></figure>`,
    )
    .join("");
  const minWidth = Math.min(...images.map((media) => media.width));
  return `<div class="case-gallery${phones ? " case-gallery--phones" : ""}${single ? " case-gallery--single" : ""}" data-case-gallery style="--source-width:${minWidth}px">
    <div class="case-track" tabindex="0" role="region" aria-label="${e(name)} images">${frames}</div>
    ${single ? "" : `<div class="case-gallery-controls" hidden><button type="button" data-case-prev aria-label="Previous image">←</button><span data-case-position aria-live="polite"></span><button type="button" data-case-next aria-label="Next image">→</button></div>`}
  </div>`;
}

function results(items) {
  return `<dl class="case-results">${items.map((item) => `<div><dt>${e(item.label)}</dt><dd data-count-up>${e(item.value)}</dd><dd class="case-attribution">${e(item.attribution)}</dd></div>`).join("")}</dl>`;
}

export function renderCase(shellHtml, record) {
  if (record.status !== "published")
    throw new Error("A published case is required");
  const $ = load(shellHtml);
  addStyles($);
  $("body").removeClass("page--work").addClass("page--case");
  $("title").text(record.seo.title);
  $('meta[name="description"],meta[property="og:description"]').attr(
    "content",
    record.seo.description,
  );
  $('meta[property="og:title"]').attr("content", record.seo.title);
  $('meta[property="og:image"]').attr("content", origin + record.seo.ogImage);
  $('meta[property="og:url"]').attr("content", origin + route(record));
  $('link[rel="canonical"]').attr("href", origin + route(record));
  $("head").append(
    '<script defer src="/assets/js/case-gallery.js?v=1"></script>',
  );
  const position = published.findIndex((item) => item.slug === record.slug);
  const previous =
    published[(position + published.length - 1) % published.length];
  const next = published[(position + 1) % published.length];
  const activities = record.activities || [
    { story: record.story, images: record.images, results: record.results },
  ];
  const activeAttr = (activity) =>
    activity.id ? ` data-activity="${activity.id}"` : "";
  const switcher = record.activities
    ? `<nav class="activity-nav" aria-label="Case activities">${activities.map((a) => `<a href="#${a.id}" data-activity-link="${a.id}">${e(a.name)}</a>`).join("")}</nav>`
    : "";
  $("main")
    .replaceWith(`<main class="case-study" id="main-content" data-case="${record.slug}" data-tone="${industryId(record.industry)}">
    ${activities
      .filter((a) => a.id)
      .map(
        (a) =>
          `<span class="case-fragment" id="${a.id}" aria-hidden="true"></span>`,
      )
      .join("")}
    <nav class="case-crumb" aria-label="Breadcrumb"><a href="/work/">Cases</a><span aria-hidden="true">/</span><a href="/work/#${industryId(record.industry)}">${record.industry}</a></nav>
    <article class="case-layout" aria-labelledby="case-title">
      <header class="case-intro"><p class="case-kicker">${record.industry} · ${e(record.services.join(" · "))}</p><div class="case-title">${clientLogo(record, "case-logo", "eager")}<h1 id="case-title">${e(record.name)}</h1></div><p class="case-takeaway">${e(record.summary)}</p>${switcher}</header>
      <div class="case-media-stack">${activities.map((a) => `<div${activeAttr(a)}>${renderGallery(a.images, record.name + (a.name ? " " + a.name : ""))}</div>`).join("")}</div>
      <div class="case-details">${activities.map((a) => `<section${activeAttr(a)} aria-label="${e((a.name || record.name) + " story and results")}"><p class="case-story">${e(a.story)}</p>${a.results.length ? results(a.results) : ""}</section>`).join("")}</div>
    </article>
    <nav class="case-pagination" aria-label="Case navigation"><a href="${route(previous)}" rel="prev"><span aria-hidden="true">←</span> ${e(previous.name)}</a><a href="/work/">All cases</a><a href="${route(next)}" rel="next">${e(next.name)} <span aria-hidden="true">→</span></a></nav>
    </main>`);
  return $.html();
}
