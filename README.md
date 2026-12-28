# classroomtools.io

A showcase site for free classroom tools, each built from a real classroom problem.

## Design

The site shares the **Cadence design system** with its sibling products,
[Reflow](https://reflow.classroomtools.io) and
[Cadence LMS](https://lms.classroomtools.io): three greys per theme, alpha
borders, no shadows, 13px body on a 1.7 line-height, system font stack, mono
for values, one accent used solid and at ~12% tints, light and dark from the
same tokens. Tokens live in `app/globals.css`; design notes and the original
direction samples live in `design/`.

Tool cards and pages use real product screenshots from `public/shots/`,
captured from each tool running with classroom-plausible content (see
`design/README.md` for how).

The homepage opens with two routes: search and four activity links for a lesson,
and Cadence LMS for a school. The tools follow, grouped by what a teacher is
doing, and the full Cadence section closes the page. Groups and the
featured tool are set in `lib/toolGroups.ts`; a tool added to `data/tools.ts`
without a group appears under **More tools**. Searching replaces the sections
with results, and `/` focuses search. Previews use native dialogs with Escape
and focus return. Homepage styles live in `components/ToolIndex.module.css`;
shared colors, including the section tints, are in `app/globals.css`.

Individual tool pages use the same visual system through
`components/ContentPages.module.css`. They pair the product overview with its
screenshot, followed by related tools from the same group. Shared status labels
and screenshots live in `components/ToolMeta.tsx`; feedback forms use
`components/FeedbackForm.module.css` throughout the site.

## Tools

All tools are listed in `data/tools.ts` — currently eleven. The tool
page at `/[slug]` is generated automatically from that file.

Scene Notes and Painting Notes are hosted in this repository.
Both apps run publicly on classroomtools.io, with no account or password:

- [Scene Notes](https://classroomtools.io/apps/scene-notes/) saves notebooks
  in the visitor's browser. Its fictional example uses separate local storage.
- [Painting Notes](https://classroomtools.io/apps/painting-notes/) supports
  shared rooms, student QR links, teacher controls, and board exports.
  Anyone with a room link can participate; a separate private teacher key
  protects moderation. The example board runs in the browser without writing
  to shared storage.

The original course-site apps and their data are unchanged. Public painting
rooms use a separate Cloudflare D1 database, accessed only by
`functions/api/painting-notes.ts`.

## Stack

- **Next.js 15** (App Router, static export)
- **TypeScript**
- **Tailwind CSS** (layout utilities; the design system itself is plain CSS tokens)
- **Cloudflare Pages** for hosting

## Development

```bash
npm install
npm run dev       # localhost:3000
npm run build     # generates out/
npm run db:local  # initializes local painting-room storage
npm run dev:apps  # complete app + API preview at localhost:8787
npm test
PAINTING_TEST_BASE_URL=http://127.0.0.1:8787 npm test  # include API integration check
```

## Adding a tool

Add an entry to `data/tools.ts` (include a `screenshot` under `public/shots/`,
720px wide, named by slug). The tool page and the homepage grid update
automatically, as do the stats.

## Storefront analytics

The public Umami Cloud embed ID lives in `components/StorefrontAnalytics.tsx`
so all static exports use the same configuration. Only `classroomtools.io`
and `www.classroomtools.io` load the script. To disable tracking everywhere,
set `websiteId` to an empty string and redeploy. No API key is needed.

In Umami's Events report, select `tool_preview` or `tool_open` and break down
by `tool` (display name), `slug` (stable identifier) or `placement` (featured,
list, preview, detail). Open counts clicks on app links. A visitor can skip
the preview, and the destination may fail to load. Exclude direct opens when
measuring preview conversion by filtering Open to the preview placement.

Pageviews cover the index and tool detail pages on the production domains.
Queries, fragments and referrer paths are removed. The standalone apps have
no tracker. To verify, preview one tool and open it from the dialog. Expect
one preview and one Open with matching slugs. A GitHub link should send neither.

## Deployment

Pushes to `main` deploy automatically via Cloudflare Pages.
Build command: `npm run build` — output directory: `out`

Run `npm run setup:storage` with the owner Cloudflare login for initial setup
and whenever a new database migration is added. It creates/reuses separate
production and preview databases, applies versioned migrations, and records
their non-secret IDs in `wrangler.jsonc`.

The deployment job runs `scripts/prepare-pages-deploy.mjs` without storage
credentials to check those bindings. Pages reads the standard `wrangler.jsonc`
directly, including its separate preview environment.
The existing CI token retains its Pages deployment permissions; it does not
need database administration access. Preview branches use a separate database.
Only `/api/painting-notes` invokes a Pages Function; the catalog and apps stay
static. `npm run deploy:cf` performs the same preparation for a manual deploy.

The Alibaba OSS deployment script publishes static files only; shared painting
rooms require the Cloudflare Pages deployment.
