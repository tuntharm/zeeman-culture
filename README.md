# Zeeman Culture

Zeeman is an English-first editorial website for a London–Shanghai creative marketing agency. It serves a public homepage, a Services guide, nine individual case studies, About Us and Contact. Its primary domain is `www.zeemanculture.com`.

## Run the public site

Use Node 22.12 or later. From the repository root, run:

```sh
npm ci
npm run build
node scripts/dev-server.mjs
```

Open http://127.0.0.1:8093/. Rebuild after changing a template, case record or feature switch, and restart the server. In a configured checkout, `npm run dev` starts the watching server and loads `.env.local`. The public site can run with Journal paused and without Sanity credentials.

## Where to make changes

| Surface | Source and behaviour |
| --- | --- |
| Home | `index.html` supplies the hero, proof figures, two partner rows, services and founders. The build fills the case carousel from the published case records. |
| Services | `services/index.html` contains the three methods. The homepage cards link directly to `/services/?service=influencer-marketing`, `social-media-management` or `offline-activations`. All three panels are readable with JavaScript disabled. The creator-network link opens `#creator-network`. |
| Cases | Edit `lib/cases.mjs`. The renderer in `lib/case-views.mjs` uses those records for the industry directory at `/work/`, individual `/work/<slug>/` pages and the four featured homepage cases. The build adds published case URLs to the sitemap. |
| About and Contact | Founders and agency information live in `about/index.html`. `lib/site.mjs` renders direct email and phone actions on Contact while the form endpoint is a placeholder. `/privacy/` contains the company’s draft notice. |
| Artwork and type | See the [current partner artwork register](assets/brand/partners/SOURCES-2026-12.md), [earlier asset and deck sources](assets/brand/partners/SOURCES-2026-10.md) and [font licences and regeneration instructions](assets/fonts/SOURCES.md). |

Keep each result beside its original activity. For HAZZYS and Joybuy, share `#instagram` or `#offline` on the brand's case page to open that activity. For example, `/work/joybuy/#instagram` opens the creator campaign. The old service-category paths redirect to the corresponding service. The browser maps the old case fragments to the dedicated case URLs. New case pages open directly with JavaScript disabled.

A pending case has a name, industry and status in the collection. Add approved copy, campaign media and source attribution before publishing it. Verify that the directory count, new route and sitemap agree after rebuilding.

## Checks

```sh
npm run build
npm test
python3 -m unittest discover -s tests
node tests/server.integration.mjs
```

With the local server running, also run:

```sh
TEST_ORIGIN=http://127.0.0.1:8093 node --test tests/services-overview.test.mjs
```

The branch review includes Chromium and WebKit at desktop and phone viewport sizes, keyboard and no-JavaScript navigation, reduced motion, text enlargement and complete screenshot framing. See the release handover for the immutable Preview, tested revisions, screenshots and measured results.

## Paused features and release

`JOURNAL_ENABLED` in `lib/features.mjs` controls Journal and Team login. While false, their public links and the homepage Journal rail are omitted, Journal and Studio URLs return 404, and the build skips the Studio. Authoring code, static samples and Sanity content are retained. To review a future restoration, enable the switch in a feature branch, provide the existing Sanity configuration and rebuild before testing the editor.

`PAUSED_SECTIONS` controls temporary maintenance for public sections independently of Journal. The redesign delivery branch is `redesign/v2-type-services-cases`. Pushes to `main` deploy to production. The v2 handover is a branch Preview for client review.
