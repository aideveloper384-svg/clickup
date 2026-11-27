# ClickUp public website replica

A static, multi-page replica of ClickUp’s public marketing website, built with HTML, Tailwind CSS, and vanilla JavaScript. The original repository homepage remains the visual baseline; shared navigation and footer destinations follow the current public reference checked on 2026-11-26.

This is a public website demonstration, not the authenticated ClickUp application. It has no backend and does not create accounts, send forms or email, process payments, run AI, import data, or connect integrations.

## Requirements and installation

- Node.js 22 or a compatible current Node.js release
- npm

Install exactly the locked dependencies:

```sh
npm ci
```

For browser QA, install Playwright’s Chromium browser once:

```sh
npx playwright install chromium
```

## Development

```sh
npm run dev
```

Open `http://127.0.0.1:3000`. This command builds the site, serves `dist/`, watches `src/`, the build scripts, Tailwind config, and `_redirects`, and rebuilds on changes. It is a real website server, not only a CSS watcher.

Set `PORT` to use a different development port.

## Production build

```sh
npm run build
```

The build cleans and generates `dist/`, copies local assets and JavaScript, renders every static route, and compiles minified Tailwind CSS used by all sources. No network request is needed during the build.

## Preview the built website

```sh
npm run build
npm run preview
```

Open `http://127.0.0.1:4173`. The preview server supports directory routes, direct navigation, refreshes, and a real HTTP 404 response with the custom 404 page.

## Browser QA

With the production preview running in another terminal:

```sh
npm run qa
```

The QA script:

- Opens and refreshes every generated route
- Checks 375, 768, 1024, and 1440 pixel widths for horizontal overflow
- Checks HTTP status, one `h1` per page, empty links, invalid rendered text, browser errors, and failed requests
- Captures desktop and mobile screenshots for every route
- Exercises dropdown keyboard behavior and dismissal, nested mobile navigation, tabs, pricing values, FAQs, carousel controls, filters, local detail links, demo forms, cookie preferences, visible focus, reduced motion, and the 404 route
- Crawls local `href` values and reports unresolved internal destinations

Set `QA_BASE_URL` to test another preview origin or `QA_DIR` to name the output under `qa/`. QA output and screenshots are intentionally ignored by Git.

## Source structure

- `src/layouts/base.html` — document shell, metadata, local fonts/CSS/JS, skip link
- `src/partials/header.html` — shared desktop and mobile navigation
- `src/partials/footer.html` — shared service bar and footer
- `src/partials/cta.html` — shared call-to-action block
- `src/pages/home.html` — baseline homepage composition
- `src/pages/404.html` — custom not-found content
- `src/js/main.js` — all client-side interactions
- `src/input.css` — fonts, Tailwind layers, shared controls, focus and reduced-motion behavior
- `src/data/navigation.js` — desktop dropdown, mobile menu, and footer destinations
- `src/data/features.js` — product page definitions
- `src/data/ai-pages.js` — Brain and agent page definitions
- `src/data/solutions.js` — team, industry, and AI solution definitions
- `src/data/collections.js` — resource indexes and collection relationships
- `src/data/details.json` — verified resource detail summaries and headings
- `src/data/comparisons.js` and `comparisons.json` — comparison routes and structured source tables
- `src/data/reference-pages.json` — local snapshot of checked public reference content
- `src/data/legal-content.json` — captured public legal text with authoritative source links
- `src/templates/` — reusable landing, collection, detail, comparison, company, and legal layouts
- `scripts/build.js` — static generation and route manifest
- `scripts/serve.js` — clean-route production preview and 404 handling
- `scripts/dev.js` — development build/watch/server
- `scripts/qa.js` — browser and route verification
- `src/assets/` — local fonts, logos, screenshots, integration icons, videos, and vendor assets

## Routing

Pages use clean directory routes such as `/pricing/`, `/brain/`, `/features/tasks/`, `/teams/marketing/`, `/resources/`, and `/compare/monday-vs-clickup/`.

Current reference paths are retained where practical, including:

- `/plans/enterprise/`
- `/contact/contact-sales/`
- `/features/project-time-tracking/`
- `/compare/vs/microsoft-teams/`

The preview and `_redirects` support aliases for `/enterprise/`, `/contact-sales/`, and `/solutions/`. The final `_redirects` rule sends unmatched routes to `/404.html` with a 404 status instead of silently showing the homepage.

To add or change a route, update the appropriate structured data and `scripts/build.js`. Rebuild and run QA; do not manually edit generated files in `dist/`.

## Updating content and collections

Edit the relevant data module rather than duplicating HTML. Feature, Brain, solution, article, template, integration, customer, comparison, company, and legal pages all use shared templates.

The local JSON snapshots make the build reproducible and document what was checked. They are not a live content feed. Recheck the official source before updating prices, customer claims, feature claims, legal terms, role availability, or event information.

`PAGE_INVENTORY.md` records page types, original URLs, local routes, priorities, required assets/interactions, implementation status, and batch QA results.

## Known limitations

- The existing homepage is intentionally preserved rather than replaced with the newer live homepage design.
- Login, signup, Contact Sales, demo, and newsletter forms provide validation and clearly labeled local demo feedback only.
- Large catalogs are representative local collections, not an exhaustive copy of every ClickUp article, template, integration, customer, event, or partner. Exact source links are provided.
- Article, template, integration, and customer detail pages are concise reusable previews, not complete copies of every article or gated/external experience.
- Comparison tables are captured from current public pages; icon-only empty cells are marked for source review instead of being inferred. Competitor details can change.
- Legal pages contain captured text for reference, with authoritative links. They are not legal advice and may become outdated.
- `/resources/` is a local aggregate; no current live ClickUp `/resources` page was verified.
- ClickUp’s `/terms/accessibility` returned its reference 404 page during inspection. The local accessibility statement is explicitly project-specific and is not presented as ClickUp legal text.
- Help Center, University, developer documentation, status, social sites, app stores, and other third-party services remain real external destinations.
- ClickUp branding and assets are used for the requested replica. No commercially reusable rights or trademark permissions are implied.
- Automated browser checks and screenshot review do not replace a full manual audit with screen readers and other assistive technologies.
