# Design refresh — working notes

Goal: make classroomtools.io read as one family with Reflow
(reflow.classroomtools.io) and Cadence (lms.classroomtools.io), using the same
Cadence design system, and make the site marketable with real product
screenshots.

## Approved direction for every tool: one quiet family (28 December 2026)

This is the direction to build on for the homepage and all eleven tools. It
grew out of the Reflow app, after an earlier round was rejected as bold and
garish: keep it elegant and restrained. The approval came with two notes, "a
tiny bit more color and shading" and "distinguish sections a little bit
better". After the second round: "tone down or remove the drop shadows" and
"a bit more color, maybe some shaded sections or section headers". After the
third: "go a little lighter". The fourth round, with the colors below, is
approved, with two additions: Curate goes back to plain white, with no lines
and no rounded corners, and every tool has a dark mode.

**On hold.** These are mockups only, and no app has been changed. Other work on
the tools is still in progress; do not start applying this until the owner says
that work is finished.

Mockups (private link): https://claude.ai/artifact/AjJR7jiw5Qen1R5w2Nt5wh

- **One bar everywhere.** Tool symbol and name, a divider, what is open, then
  actions on the right. Navigation goes in a left sidebar, notes and details in
  a right panel.
- **At most one filled button per screen.** The strong blue is for the next step
  and for whatever is selected.
- **Sections are white cards** with a fine outline and a shaded header strip.
  No drop shadows anywhere; outlines and shading do the separating.
- **Each homepage group lends its tools a soft color:** blue for looking at
  images, amber for reading and watching, green for exams, violet for planning.
  It shades the section headers, and more lightly the top bar and side panels.
  The working area and the ground behind artworks stay neutral.
- **Curate stays white, with no lines and no rounded corners:** no rules between
  the bar, search area, works and "Your room", no outlines around works or
  controls, and square corners on everything. Space does the separating, and
  controls have a soft grey fill. In dark it is the plain dark page color. Only
  its homepage group is blue.
- **Shading can carry meaning, always with a word.** In ExamLock a question's
  header turns green and says "Answered".
- **Labels are pale tints with darker text**, always with a word.
- **The strongest color comes from the artworks.** No solid color grounds and no
  decorative gradients.
- **Type** is the device's own font in light, regular and medium. A serif is
  only for texts students read.
- **Every tool has a dark mode** that follows the device's setting, with the same
  layout and the dark colors below. Scene Notes is always dark, and the homepage
  is always light.
- **The homepage keeps its four groups**, described below. In these mockups the
  Cadence section is pale violet instead of a solid color.

| Part | Light | Dark |
| --- | --- | --- |
| Card | `#ffffff` | `#1b1d21` |
| Page | `#f7f8fa` | `#131417` |
| Behind pictures | `#e9ecf2` | `#0e0f12` |
| Text | `#1c1f26` | `#f1f2f5` |
| Second text | `#50555f` | `#b0b4bd` |
| Blue | `#3866b8` | `#88aaec` |

| Group color | Header | Header text | Bar and side panels | Homepage panel |
| --- | --- | --- | --- | --- |
| Blue | `#e8eef9` | `#2a4f87` | `#f4f7fc` | `#e7eefa` |
| Amber | `#f9f0df` | `#6b4910` | `#fdfaf3` | `#f9f2e2` |
| Green | `#e5f1e9` | `#2b5a40` | `#f4f9f6` | `#e6f1ea` |
| Violet | `#ede9f8` | `#4f4389` | `#f8f6fc` | `#eeeaf8` |
| Blue, dark | `#202835` | `#b4cdf1` | `#17191f` | `#1c2230` |
| Amber, dark | `#29261f` | `#ebcb93` | `#181716` | `#24211b` |
| Green, dark | `#1e2a25` | `#acd9be` | `#161917` | `#1b2621` |
| Violet, dark | `#262438` | `#cbc2ec` | `#18181f` | `#221f32` |

## Approved homepage: by what you are doing (28 December 2026)

Doğan chose this over a refined index and a wall of screenshots. It replaces
Index and Spotlight on the homepage and keeps its palette, type and dialogs.

- Four tinted sections group the tools by classroom activity.
- Cadence LMS has the only solid color. It is introduced beside the lesson tools
  at the top; the full section comes after the groups, once a visitor has seen
  what it brings together.
- White cards with soft shadows sit on tinted grounds. The three depths are
  `--shade-1` to `--shade-3` in `app/globals.css`.
- The research angle is retired from the homepage, navigation, tool pages and
  page descriptions. `/research` forwards to the homepage. The research fields
  in `data/tools.ts` are unchanged but no longer shown.
- `tool_preview` and `tool_open` keep their names, properties and placements.

## Earlier homepage: Index and Spotlight (15 November 2026)

Doğan selected Index and Spotlight from the Emil Design Engineering studies.
The homepage now uses its split hero, compact searchable rows and sticky
feature panel, with Cadence LMS initially selected and Reflow and Constellation
Board available as tabs. On mobile the feature comes before the list in both
visual and document order. The existing research and suggestion destinations
remain available; tool facts and screenshots still come from `data/tools.ts`.

The approved palette refines the original Cadence colors for text emphasis:
blue actions, violet research references, amber discovery, slate archives,
and green availability. Light and dark values live in `app/globals.css`;
homepage components are scoped in `components/ToolIndex.module.css`.

| Before | After | Why |
| --- | --- | --- |
| The homepage led with a screenshot fan and a card grid. | A compact index sits beside a switchable product feature. | Apply the approved layout while keeping all eleven tools easy to find. |
| Filters were the only index control. | Search, result counts, reset, and `/` to focus search. | Find a tool by its name or classroom task. |
| Screenshots opened detail pages. | Native full-size previews include launch, source and detail links. | Inspect a tool without losing the current search or selected feature. |

Validation: production static export and TypeScript checks passed. Existing
tests passed (five passed; the opt-in painting API integration test was skipped).
Browser checks at 1440 × 1000 and 390 × 844 covered layout, feature tabs and
arrow keys, search, category filters, empty-state reset, Escape and focus return.
Mobile controls and the close button have touch targets of at least 44px;
the preview fits the screen without horizontal overflow. Public app code and
database configuration are unchanged.

## Tool and research pages

The approved Index and Spotlight visual system also covers all eleven tool
pages and the research page. These remain statically rendered server pages;
the existing feedback form supplies their only form interaction. Tool data,
research prose, source and launch links, and storage configuration are retained.

| Before | After | Why |
| --- | --- | --- |
| Tool pages used the earlier badges, card grid and smaller content frame. | The shared 1120px frame, quiet status labels, blue taglines and compact related-tool rows match the homepage. | Make the catalog feel like one site. |
| The research page used a separate serif heading and centered card sections. | A split heading, restrained colored emphasis and left-aligned sections use the approved typography and spacing. | Keep long-form reading coherent with the tool index. |
| Feedback forms retained the older buttons and fields. | Shared segmented controls, 9px button corners and at least 44px mobile touch targets. | Keep the interaction details consistent across destinations. |

Desktop and mobile browser checks cover Cadence LMS, Reflow, Painting Notes,
the source-only Travelling Image and the in-development Invigilation Clock,
alongside the research page. Screenshots fit their frames and none of these
pages overflow horizontally. The research questions and section destinations
are retained; feedback type selection updates its labels and placeholders.
Production export, TypeScript and the existing test suite are checked before
deployment. The opt-in painting API integration test is outside this styling
change and is skipped by the default test command.

## Original Cadence design system

Tokens and component patterns are lifted from the live source of both sibling
products, not re-invented:

- `ohwowgreat/reflow-site` → `public/index.html` (the marketing grammar:
  topbar, hero, chips, cards, stats, steps, quote, comparison)
- `ohwowgreat/cadence-lms` → `app/globals.css` (the same tokens in app form,
  light + dark)

Original rules: three greys per theme (`#fff / #f5f5f5 / #ebebeb`, dark
`#111 / #1a1a1a / #222`), alpha borders (7% / 14%), no shadows on anything
that sits in the page, 13px body on ~1.7 line-height, system font stack,
semibold ceiling on headings with tight tracking, mono for values, accent
`#3b82f6` (dark `#60a5fa`) used solid and at ~9–14% tints via `color-mix`,
status colours for Live / Testing / In development, and one hue per research
model (amber = with the feed, slate = against the feed).

## Sample directions

`samples/` holds the three homepage directions + tool page + dark proof that
were built as the design canvas (assembled from `bodies/*.html` +
`shared.css` by `build.mjs`). Direction identities:

- **A · Showcase** — Reflow's marketing anatomy applied to the suite.
- **B · Catalog** — the tool index is the page; filterable card grid.
- **C · Research-led** — leads with the research argument in the serif
  document voice; tools grouped under the two instructional models.

## Screenshots (`public/shots/`)

Named by tool slug. All are the real interfaces, captured at 1440×900@2x from
the tools running locally, seeded with classroom-plausible content
(public-domain artwork, original demo compositions, Vasari's 1568 Lives as
the close-reading text). `*-lg` = 960px wide, plain = 720px wide, `-dark` =
dark-theme variant where the product ships one. Cadence shots come from the
repo's own marketing set (`cadence-lms/public/marketing/`).

Scene Notes and Painting Notes previews show the standalone public apps at
1440×900 with explicitly fictional example content. Scene Notes uses a
fictional film notebook; Painting Notes shows example annotations on Vermeer's
*The Milkmaid* in projector view, with no active room code. The painting is
the existing public-domain course-library image (Rijksmuseum, Amsterdam).
Both apps offer these examples without mixing them with a visitor's own work.

The Lockdown Browser preview uses the actual StudentExam component from
`ohwowgreat/Lockdown-Browser` at `1cc22ea1c0b1965fbbbf68dfdaef468fee42a1ec`,
running locally in its existing teacher-preview mode. A temporary fixture
API supplies a fictional visual-analysis exam and sample answers. No real
exam, account, student record, or submission was used.

Card images are 720px wide; `*-lg` detail-page images are 960px wide.
The Scene Notes, Painting Notes, and Lockdown Browser filenames include a
content hash so refreshed previews replace older browser-cached images.
