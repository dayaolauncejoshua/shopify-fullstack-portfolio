# Current revision - About skills and Collaboration notes

2026-12-16: temporarily hid the Collaboration row for ROMY and Senior Care
Essentials, retaining the attribution text behind showAttribution=false in
source. Existing contribution/scope wording is unchanged. Enlarged About skills
to 20-30px with stronger weight and primary text color, larger group headings,
and one-column mobile layout. No new motion or dependencies.

The full Cloudflare build passes: 19 pages, zero type diagnostics, all 16 tests;
the existing large-chunk warning remains. Edge checks pass at 2448px dark mode,
1440px reduced motion, 820px tablet, 390px touch/dark mode and 320px with JavaScript
disabled. All 17 skills use at least 20px primary-color text without overflow;
both cases omit the Collaboration row and retain every contribution. Reviewed
screenshots/results are in outputs/about-skills/. Mobile checks are emulated.
GitHub now shows a successful Workers Builds: portfolio check on main, confirming
that the Cloudflare GitHub connection is active. Publish this revision through
the connected build and verify its result.

# Previous revision - Personal portfolio URL

2026-12-15: renamed the existing Cloudflare Worker to portfolio and its sole
account subdomain to launce-dayao, as requested. The public address is now:
https://portfolio.launce-dayao.workers.dev
Worker UUID 879aeb6b120542baad9ec0124dfe366f is preserved, retaining its deployed
content/settings. Updated wrangler.jsonc and the setup guide. The GitHub repo
name remains shopify-fullstack-portfolio; future deployments target portfolio.
The old workers.dev address is replaced. GitHub auto-deploy connection is still
unconfirmed and must not be described as working without verification.

Validation: Cloudflare confirms the new Worker/subdomain with the same UUID;
Wrangler dry run accepts all 521 assets, and redeployment succeeds as version
daacf9ff-3df9-4883-aab2-5e8d6e98e8ea without changing any asset files. HTTPS
provisioning completed after the initial handshake failure. Desktop/mobile Edge
checks pass at the new URL: home/About, portrait, education, resume, case route,
404 handling, no console errors or horizontal overflow. Results/screenshots are
in outputs/cloudflare-rename/.

# Previous revision - Cloudflare deployment setup

2026-12-15: prepared the user's requested GitHub-connected Cloudflare deployment.
Added an assets-only Wrangler config for shopify-fullstack-portfolio, with
trailing-slash routing and custom 404 responses. Pinned Wrangler 4.173.1 and
Node 24.22.1. Added build:cloudflare (check/build/test), deploy and local preview
commands; excluded Wrangler state and development secrets from Git. README
records the exact main-branch build settings and repository-only authorization.
The checked-in config avoids Cloudflare's automatic framework-config PRs.

Validation: the full deployment build passes (19 pages, zero type diagnostics,
all 16 tests; existing large-chunk warning). Wrangler dry run accepts 521 assets.
Cloudflare local runtime checks pass for homepage, About, Work and selected case
routes, bundled assets, resume download, trailing-slash redirects and custom
404 status. Edge checks pass on desktop and emulated mobile: page rendering,
project navigation, portrait decoding, education content and no page/console
errors or horizontal overflow. Results are in outputs/cloudflare-preview/.

Cloudflare sign-in and the first manual deployment succeeded. Production URL:
https://shopify-fullstack-portfolio.launce-portfolio.workers.dev
Version: 9981fe88-5d24-4f00-bac1-3ee615c30bcd. GitHub authorization in Cloudflare
and push-triggered redeployment are still pending. Public Edge checks pass on
desktop, emulated mobile dark mode and with JavaScript disabled: page loading,
project navigation, portrait, education dates, resume download, trailing-slash
redirect and real 404 responses, with no console errors or horizontal overflow.
Results are in outputs/cloudflare-live/. The deployment configuration is on
GitHub main. GitHub checks/statuses currently contain no Cloudflare build; local
Wrangler authorization does not establish a GitHub-to-Cloudflare connection.
Dependency audit reports
four moderate advisories in Astro's dependency tree; the suggested automatic
remedy is a major-version change, so no unrelated forced migration is applied.

# Previous revision - Portfolio implementation credit

2026-12-15: added a footer line naming Astro, React, TypeScript, Three.js (React
Three Fiber) and GSAP. README explains the actual implementation stack and
current free hosting options. No hosting account or public deployment is set up.
Recommend Cloudflare Workers Static Assets for the static build; free plans can
change and are not a guarantee of permanent service.

Build passes (19 pages; existing large-chunk warning), all 16 tests pass, and
Astro check reports zero diagnostics across 95 files. Edge checks pass on desktop,
mobile dark mode, 320px width and with JavaScript disabled: accurate credit,
readable wrapping, no horizontal overflow, preserved profile links and keyboard
focus on Resume. Reviewed screenshots/results are in outputs/portfolio-stack/.
Mobile verification uses emulation.

# Previous revision - GitHub preparation

2026-12-15: prepared the standalone application's initial main-branch snapshot
for the public dayaolauncejoshua/shopify-fullstack-portfolio repository,
described as "My Shopify and Full stack portfolio." Created the repository after
verifying the local GitHub CLI account is dayaolauncejoshua. No ChatGPT connector
is used. Commit metadata uses that account's GitHub no-reply address. The upload
uses a normal main-branch push; pull requests, issues, workflows and notification
setting changes are outside this operation.

The app's existing ignore rules exclude dependencies, dist, local review outputs,
environment files and Astro cache. The source/assets total about 26 MB. Replaced
the resume test's dependency on the private sibling references directory with
the verified original SHA-256; all 16 tests pass. Updated README media descriptions
and its Node minimum to match the locked Astro package. Binary attributes keep
the staged resume byte-identical and prevent text normalization of images/fonts.
Previous build/type and browser checks remain applicable; preparation changes
affect repository metadata, docs and the portable test only.

# Previous revision - Homepage skills

2026-12-15: enlarged the homepage capability skills to 18-28px, with more room
between labels and natural wrapping. Added Shopify CLI alongside Shopify/Liquid;
the shared source also supplies the About toolkit. No new layout or motion is
introduced. Build passes (19 pages; existing large-chunk warning), all 16 tests
pass and Astro check has zero diagnostics across 95 files. Edge checks pass on
desktop, mobile dark mode, 320px width, reduced motion and with JavaScript
disabled: all four skill groups use at least 18px labels, wrap within the screen
and contain Shopify CLI in the commerce list. The About toolkit also includes
the new skill. Reviewed screenshots/results are in outputs/skills-size/.
Mobile checks use browser emulation.

# Previous revision - Professional profile links

2026-12-15: added GitHub, Upwork and OnlineJobs alongside LinkedIn on About and
in the shared footer. The same component/source supplies both locations, with
visible labels, external-link arrows and accessible new-tab announcements.
Desktop links wrap; phones use a two-column grid. Email remains the main contact
action; Resume and Back to top remain in the footer utility row.

Production build passes (19 pages; existing large-chunk warning), all 16 tests
pass, and Astro check reports zero diagnostics across 95 files. Edge checks pass
on desktop, mobile dark mode, 320px width, reduced motion and with JavaScript
disabled: exact supplied destinations, four links per group, new-tab attributes,
44px targets, keyboard focus/Tab order and no horizontal overflow or console
errors. Email and Resume remain intact. Reviewed screenshots/results are in
outputs/profile-links/. Mobile checks use emulation. Checks verify portfolio
anchors, not external account access or availability.

# Previous revision - Profile photo

2026-12-15: added the user's supplied square profile photo to About, replacing
the initials graphic. Preserve the entire 1254px square composition, original
colors and source file. Astro creates three responsive WebPs (480/768/1254px),
with explicit image dimensions and alt text. The portrait stays static and
stacks above the story on mobile.

Build passes (19 pages; existing large-chunk warning) and Astro check reports
zero diagnostics across 94 files. Edge verification passes on desktop, mobile
dark mode, 320px width, reduced motion and with JavaScript disabled: decoded
responsive images, square proportions, sufficient source resolution, no
rotation/filter or horizontal overflow, accessible alt text and no page errors.
Delivered WebPs contain no EXIF/XMP/IPTC metadata. Screenshots and results are in
outputs/profile-photo/. Mobile checks are emulated.

# Previous revision - About story

Education follow-up: the entry now reads BS Information Technology Major in
Mobile and Web Technologies at Pangasinan State University - Urdaneta City Campus,
2021-2025. Corrected a literal question-mark separator using an HTML dash entity;
verification checks the rendered separator by Unicode code point.
The degree now sits in its own Education section after the two work roles.

2026-12-15: replaced generic About copy with a user-confirmed professional story,
Shopify/client motivation, learning approach and lead/member teamwork behaviors.
Added a short gaming/travel section. Sensitive background circumstances are
omitted. Resume-based experience, education, toolkit and the working resume link
remain. The About leadership statistic is removed in favor of concrete behaviors.
The page retains its existing art direction and uses readable two-column text
that stacks at 700px, with no new dependencies or animation behavior.

Build passes (19 pages; existing large-chunk warning), all 16 tests pass, and
Astro check reports zero errors, warnings or hints across 94 files. Edge checks
pass on desktop, mobile dark mode, 320px width, reduced motion and with JavaScript
disabled. All six About sections remain readable without horizontal overflow;
interview-derived wording and sensitive-background omissions are verified, as
are visible keyboard focus and the working resume download. No console errors.
Reviewed desktop and mobile screenshots in outputs/about-story/. Mobile checks
use browser emulation, not a physical device.

# Previous revision - Consistent cards and general experience wording

2026-12-15: all project-card previews now use one 16:10 frame, including app
studies. Regenerated all 13 storefront homepage thumbnails as full-width opening
viewports from unchanged originals; zero padding, responsive quality-92 images,
no horizontal crop or extra magnification. Case-study image ratios are unchanged.
Card links stretch to their row height while titles and scope text wrap naturally.
Removed the homepage's 20+/10 statistics block and replaced it with prose about
building Shopify stores across different niches and contributing as a team lead
and team member. The delivery capability uses the same general team wording.

Validation: production build passes (19 pages; existing large-chunk warning),
Astro check has zero diagnostics across 94 files, and all 16 tests pass. Edge
checks cover all 19 card appearances on desktop, tablet, mobile dark mode, 320px
width, JavaScript disabled and normal motion. Shared frame dimensions, decoded
homepage images, zero padding, no horizontal overflow, updated text, keyboard
focus and touch navigation pass without console errors. Browser screenshots and
results are in outputs/card-consistency/. Mobile checks are emulated.

# Previous revision - Bionova Florida and featured work

2026-12-15: added Bionova Florida as existing-storefront work focused on fixing
mobile responsiveness across multiple sections on iOS that displayed correctly
on Android. The scope comes from the user; no full-build or unconfirmed technical
claims are added. One supplied homepage capture provides a full opening and two
compact supporting views. The original remains unchanged. Twelve responsive
gallery variants and four homepage-thumbnail variants preserve source resolution.
Montreal Peptides replaces CRM in homepage featured work. CRM remains in the
project index and keeps its existing case page pending app screenshots.

Build passes (19 routes; existing large-chunk warning), Astro check reports zero
diagnostics across 94 files, and all 16 unit tests pass. Edge checks pass for
Bionova and Montreal on desktop, mobile dark mode, reduced motion and with
JavaScript disabled: decoded images, natural ratios, no horizontal overflow,
accurate contribution text, keyboard focus and larger-image links. Desktop and
mobile homepage checks confirm the four selected projects, zero thumbnail
padding, edge-to-edge containment, and CRM/Bionova retained in the project index.
Results and screenshots are in outputs/project-media/. Portfolio mobile checks
use browser emulation; they do not independently verify the original storefront's
fixes on physical iOS devices.

# Current revision - Homepage project thumbnails

All 12 supplied storefronts now use full-width homepage openings on project cards, including the actual ROMY homepage. Frames match each capture's natural proportions, with zero padding or letterboxing: the complete homepage opening fills the card edge to edge. New quality-92 WebP candidates retain up to the original 1600-1975 pixel widths without upscaling. Removed screenshot scroll magnification and hover enlargement; whole-card scroll reveals and link/title/arrow hover feedback remain. Pointer feedback moves the screenshot and its clipping frame together at scale 1, preserving edge-to-edge coverage. Typographic studies retain their existing inner pointer springs. Case-study galleries retain their approved compact layouts.

Validation: production build passes (18 pages; existing large-chunk warning), Astro check reports zero diagnostics across 92 files, and all 16 unit tests pass. Edge checks cover 15 card appearances across desktop, mobile dark mode, reduced motion and JavaScript disabled: zero padding, decoded responsive homepage images, matching frame proportions, no extra zoom or horizontal overflow, and working keyboard navigation. All four hover scenarios pass, including live reduced-motion reset and touch navigation, with no console errors. Results and screenshots are in outputs/homepage-thumbnails/ and outputs/hover/local/. Mobile checks use browser emulation.

# Project status

## Current revision - Lexar Peptides screenshots

2026-12-15: integrated all four supplied Lexar Ontario captures into the existing
Lexar Peptides case. A homepage opening leads the case; product options and the
open promotional cart form a compact pair, followed by a wide collection row.
The project index now uses the complete homepage opening (see current revision). Original files are unchanged. Five delivery assets produce
18 responsive WebP variants totaling 757,112 bytes; crop/source hashes are in
public/projects/lexar-peptides/sources.json. Existing contribution scope remains
unchanged; captured storefront claims are not independent portfolio claims.

Validation: production build passes with the existing large-chunk warning;
Astro check reports zero diagnostics (91 files), and all 16 existing tests pass.
Edge checks pass for desktop, mobile dark mode, reduced motion and JavaScript
disabled: image decoding, authored ratios, no horizontal overflow, contribution
text, keyboard focus and larger-screenshot links. Captures/results are in
outputs/project-media/lexar-peptides/. Browser emulation is not a physical-device test.

## Current revision - shared-theme store directory

2026-12-14: added the 79 supplied store names/domains plus the existing Montreal
store as an alphabetized, 80-entry directory in the Montreal case. A native
details/summary disclosure starts collapsed and works without JavaScript.
Expanded links use three columns, two below 1100px and one below 700px, with
readable labels, keyboard focus and at least 44px-high targets. No screenshots
or additional project cases were added. User corrections resolve San Francisco's
Chicago destination and Rochester's Shopify subdomain to their named domains.
Original mismatched destinations are retained only as source-data provenance.
This supersedes the earlier directory-pending notes below.

Verification: production build passes (18 routes; existing large-chunk warning),
Astro check reports zero diagnostics across 89 files, and all 16 existing tests
pass. Edge browser checks pass at desktop and mobile sizes, dark mode, reduced
motion and with JavaScript disabled: 80 entries/links, exact supplied destinations,
Enter/Space disclosure controls, focus, touch-sized links and no horizontal
overflow or console errors. Screenshots and results are in
outputs/rollout-directory/. Refreshing scroll ranges on disclosure toggle fixes
the following project's stale animation position after expansion. External store
availability was not tested.

## Current revision - Montreal Peptides imagery and confirmed contributions

Follow-up: replaced the generic promotion responsibility with the user-confirmed
free reconstitution solution included with every order, and made the cart caption
specific. No new gallery layout or store-directory UI. Rollout URLs are pending.

2026-12-14: added all six supplied Montreal Peptides captures as seven selected
assets: index detail, homepage opening, calculator, contact, product, cart drawer
and collection browsing. The calculator/contact and product/cart screens form
compact pairs following ROMY; the dense four-product collection stays wide.
Repeated navigation and footers are trimmed, with native ratios and larger-image
links preserved. Original Downloads files are unchanged; 28 responsive WebP
variants total 1,162,876 bytes. Exact sources, hashes and crops are in
public/projects/montreal-peptides/sources.json.

The user confirmed developing the calculator and contact page, and completing
leadership of a shared Shopify theme rollout across 80 stores. These are now
explicit contributions. The case remains existing-storefront work, without
implying 80 unique designs, sole implementation or original theme authorship.
This project now has supplied imagery; CRM, AI media and Lexar remain pending.

Production build (18 routes), type check (87 files) and all 16 existing tests
pass. Desktop, mobile dark, reduced-motion and no-JavaScript browser scenarios
pass, including image decoding/ratios, overflow, contribution rendering, index
preview, keyboard focus and larger-image links, with no console/page errors.
Desktop and mobile captures were visually reviewed; no physical devices tested.
Captures: outputs/project-media/montreal-peptides/. The existing deferred 3D
bundle size warning remains. No shared styling, motion or dependency changes.


## Current revision - compact galleries following ROMY

2026-12-14: the user preferred ROMY's mixed screenshot layout to the newer
full-width sequences. Reuse its existing paired-image grid for Oltan, Kervo,
Merrow, Maison Vera, Aven & Co. and ISSUE NO. Keep the opening image prominent;
pair supporting screens, with selected wide compositions spanning the gallery.
Maison groups collection/cart and story/contact around its wide editorial.
ISSUE NO. pairs editorial/texture, purchase/field notes and FAQ/cart around the
wide approach strip. Existing paired ROMY, SCE, Solenne and Veldan layouts remain.

All crops, source images, larger-image links, captions and documented contributions
are preserved. Narrow screens retain the existing single-column layout and
native image proportions. No shared CSS, animation or dependencies changed.
This revision supersedes prior full-width presentation choices for these images.

Production build, type check and all 16 existing tests pass. All six affected
cases pass desktop, mobile-dark, reduced-motion and no-JavaScript browser checks
(24 scenarios), including image decoding/ratios, overflow, documented content,
keyboard focus and larger-image links, with no console/page errors. Updated
captures are in outputs/project-media/<slug>/. Desktop pairs and mobile stacking
were visually reviewed. Physical devices were not tested. The existing deferred
3D bundle size warning remains.

## Current revision - ISSUE NO. supplied imagery

2026-12-14: divided two supplied ISSUE NO. screenshots into a garment-detail
index preview and eight case views: homepage opening, Monthly Edit editorial,
approach, fabric texture, Everyday Edit purchase interface, field notes,
details/FAQ and shopping bag. Crops follow actual section boundaries, retaining
complete text and controls. The cart keeps the full captured guide and launcher;
its overlapping newsletter is retained and repeated footer links are omitted.

Nine assets use 35 responsive WebP variants, 1,874,098 bytes combined. Original
Downloads files remain unchanged. The source manifest records exact filenames,
hashes, dimensions, crops and delivery variants. Existing complete-storefront and
subscription-inspired brand-concept contributions remain unchanged; captured
subscription choices do not establish tested recurring billing or checkout.
No shared layout, animation or dependency changes.

Type check (85 files), production build (18 routes) and all 16 existing tests pass.
Desktop, mobile dark, reduced-motion and no-JavaScript browser scenarios pass:
all images decode, authored ratios and viewport widths hold, documented
contributions render once, keyboard focus and larger-image links work, and the
index uses the new preview. No console/page errors were reported. Captures are in
outputs/project-media/issue-no/. These are browser checks, not physical-device
tests. The existing deferred 3D bundle size warning remains.

## Current revision - Aven & Co. supplied imagery

2026-12-14: added all three supplied Aven & Co. screenshots. The index preview
uses the homepage model/tee detail. The case opens with the Off Duty composition,
then shows the first collection row and filters, peach editorial section, hoodie
spotlight and empty shopping bag with its complete captured style-assistant panel.
Repeated navigation/footers are trimmed where practical. The cart retains the
newsletter and first footer row because the open panel extends across them.

Six assets use 23 responsive WebP variants, 1,024,476 bytes combined. Original
Downloads files remain unchanged; filenames, hashes and exact crops are recorded
in public/projects/aven-and-co/sources.json. Existing Shopify structure and visual
implementation contributions remain unchanged. No chat, checkout, AI-imagery or
outcome claim is added. Shared layouts, motion and dependencies remain unchanged.

Type check (83 files), production build (18 routes) and all 16 existing tests pass.
Desktop, mobile dark, reduced-motion and no-JavaScript browser checks pass,
covering image decoding, native ratios, overflow, contribution text, index media,
keyboard focus and larger-image links, with no console/page errors. Captures are
in outputs/project-media/aven-and-co/. These are browser checks, not physical-device
tests. The existing deferred 3D bundle size warning remains.

## Current revision - Maison Vera supplied imagery

2026-12-14: added all five supplied Maison Vera sources using selected crops. The
case opens with the homepage, followed by collection browsing, a full-width
editorial homepage section, brand story, shopping bag and the captured contact
interface with its open guide panel. The index preview uses the homepage's model
and shoulder bag. Repeated navigation/footers are omitted where practical, while
original content, colors and comfortable crop margins remain. Seven assets use
27 responsive WebP variants, 973,866 bytes combined. Original Downloads files
remain unchanged; hashes and exact crop records are in the source manifest.

Existing Shopify build, theme customization and product/store imagery claims are
unchanged. The screenshots add no responsibilities, outcomes, agency attribution
or independently verified chat functionality. No animation or layout system changed.

Type check, production build and all 16 existing tests pass. Desktop, mobile dark,
reduced-motion and no-JavaScript browser checks cover image decoding, aspect
ratios, overflow, contribution text, keyboard focus and larger-image links.
Updated captures are in outputs/project-media/maison-vera/. These are browser
checks, not physical-device tests.

## Current revision - geometric LJ symbol

2026-12-14: replaced the spelled-out LJD mark with an original compact LJ symbol
based on the user's supplied geometric-logo reference. Nested angular L/J forms,
an offset upper terminal, a cobalt return and small chamfer cuts create the
mark; base ink follows the current theme. The user clarified that reference
colors must not carry over: use the existing cobalt/ink/paper palette. The loader now shows only the symbol.
Removed the LJD / The Join label and its styles. The full professional name
remains in the header and portfolio content. The favicon and both standalone SVG
exports share the same new geometry. Existing ljd-mark SVG URLs remain stable.

The loading aperture now reads its size, expansion origin and safe clearance from
the shared brand data, preserving complete viewport coverage for the square mark.
Existing timing, reduced motion, native fallback and automatic recovery remain.
Type check, production build and all 16 existing tests pass. Brand previews and
light/dark header captures are in outputs/brand/. All six loader and eight
journey browser scenarios pass, covering mobile, keyboard, reduced motion, history,
native fallbacks and automatic recovery. Results and frames remain in their
existing outputs directories. Earlier identity notes are historical.

## Current revision - logo-only loading

2026-12-14: removed the numeric counter and Skip animation button from the loader,
including their markup, styles, event binding and progress calculations. The
centered LJD mark and small identity label remain; preparation status is available
to assistive technology without visible loading text. The slower approved pacing
is retained: roughly 2.2 seconds for a cached first load, shorter route changes.
Keyboard and reduced-motion bypasses remain automatic. A stalled route now
uncovers the existing page after four seconds while Astro continues fetching;
normal completion, cancellation and errors clear the recovery timer. The existing
first-load enhancement watchdog remains. No visitor action is required.

Type check, production build and all 16 existing tests pass. Six loader browser
scenarios pass, including automatic completion, no numbers/buttons, narrow layout,
keyboard/preference bypass and both blocked-enhancement/stalled-route recovery.
Updated desktop/mobile captures are in outputs/loader/checks/; journey results
are in outputs/journey/. Prior counter/Skip descriptions below are historical.

## Current revision - slower LJD pacing

2026-12-14: the user found the loader too fast. Local/cached resources reduce
readiness time, but the main issue was the 500 ms front-loaded opening curve.
Initial assembly now runs 800 ms with the existing 70 ms offsets, followed by a
280 ms completed-mark recognition beat and 1000 ms opening. The cached first
sequence lasts approximately 2.2 seconds after enhancement starts. Opening uses
the existing in-out morph curve so the recognizable logo survives longer. Route
closure remains 280 ms; route opening is 700 ms, without the longer first-load
assembly. Readiness digits remain tied to actual preparation, and display Ready
during the recognition beat. Skip, keyboard, reduced motion and the four-second
fail-safe remain. The recognition beat uses a cancellable animation handle.

Type check, production build and all 16 existing tests pass. Five loader browser
scenarios pass, including keyboard cancellation of the completed-mark beat, narrow
controls, reduced motion and blocked-enhancement recovery. All eight journey
scenarios also pass. Results and updated frames are recorded in outputs/loader/checks/ and outputs/journey/.
Earlier 500 ms reveal/280 ms closure descriptions below describe the prior revision.

## Current revision - Merrow imagery and the LJD identity

2026-12-14: added the four supplied Merrow Supply captures as five selected assets:
a homepage lead, editorial index detail, collection, About and support. Crops
remove repeated footer content while retaining the full open support panel.
Nineteen responsive WebP variants total 1,038,238 bytes. Originals are unchanged;
source hashes, crop bounds and delivery sizes are recorded. Existing complete
Shopify build and layout/visual contributions remain unchanged.

Created an original SVG LJD monogram, named The Join, for Launce Joshua Dayao.
The L and J share a return; the angular D carries the tag-like cut. One geometry
source drives the header, favicon, transparent light/dark exports and loader.
This is a personal identity concept, not a claim of worldwide trademark uniqueness.

Re-inspected Lusion in a private Edge context: black cover, rolling load digits,
assembling L and expanding logo aperture; menu navigation closes through a related
shape. Cold and route frames are in outputs/loader/reference/. The portfolio now
uses its own LJD aperture rather than the previous upward sheet/top progress line.
Astro still handles immediate fetching, cancellation, history and island lifecycles.
The persistent SVG cover closes in 280 ms and reveals in 500 ms. Geometric scale
interpolation keeps the aperture visible through the transition.

First load assembles the mark while bounded font/image/paint readiness tasks run.
Digits count completed readiness units, not download bytes or an invented timer.
Optional WebGL never gates the reveal. Route loading uses indeterminate status
without a percentage. Skip animation, keyboard input, reduced motion, resize and
a four-second first-load enhancement watchdog prevent a persistent cover.
No-JavaScript anchors remain native. The user's explicit branded-loader request
is the reason for this bounded presentation exception to the earlier no-gating
motion guideline. Older sheet/progress-line descriptions below are historical.

Type check, production build and all 16 existing unit/content/media/physics tests
pass. Production Edge checks passed: five loader scenarios, eight journey/action
scenarios and four Merrow media scenarios. Theme/menu/scroll regression suites
also pass (6/4/4). Checked 320-2560 px layouts, dark mode, real slow navigation,
Back/Forward, native fallbacks, keyboard, reduced motion, Skip/resize and blocked
first-load enhancement. Source screenshots and all galleries were visually reviewed
in desktop/mobile emulation. Frame review caught CSS optimization converting ms
to seconds; unit-aware conversion and built-duration assertions now preserve the
actual 280/500 ms timings. No browser page/console errors in the journey/media
checks. Screens and frames: outputs/loader/, outputs/project-media/merrow-supply/.
Physical devices and other engines remain untested. The existing deferred 3D
chunk-size warning remains.

## Current revision - Kervo imagery and navigation experience

2026-12-14: added all five supplied Kervo screenshots using focused homepage,
collection, running apparel, cart and support crops. The support view retains its
complete open store-guide panel. Six assets have 23 responsive WebP variants,
about 0.74 MB combined. Originals remain unchanged; source hashes and crop bounds
are recorded. Existing contribution claims are unchanged.

Added Astro page transitions: a 200 ms outgoing movement and 280 ms incoming sheet,
with stable identity/action controls. Astro manages loading, history and island
lifecycles; anchors retain normal no-JavaScript behavior. Real navigation shows an
indeterminate top progress line;
there is no artificial delay or percentage. Keyboard activation and reduced
motion skip page movement. Hash links, downloads, external and cancelled links
retain their normal behavior. History restoration clears pending feedback. The
cross-document opt-in stays disabled after an intermittent Edge error reproduced;
the same-document Astro path replaces it, with an immediate API-absent fallback.

Tested Lusion's live Let's talk hover in an isolated interactive Edge window and
captured its resting, entering, hovered and leaving states. The portfolio adapts
its leading-arrow entrance, label shift, disappearing trailing mark and cobalt
hover through the shared ActionLink component. Tightened pill padding to 18 px
(menu: 16 px), enlarged the action dot to 6 px and menu dots to 5.5 px. Essential
labels remain single semantic text nodes; hover motion is fine-pointer only.

Type check, production build and all 16 existing content/media/physics tests pass.
Eight navigation/button browser scenarios and four Kervo media scenarios pass in
isolated Edge contexts. Theme, menu and scroll regression suites also pass (6,
4 and 4 scenarios). Checked transition snapshots, slow-response feedback,
cancelled/hash links, Back/Forward, keyboard/reduced motion, touch, 320-2560 px
layouts, image ratios, larger-image links, the 3D hero after history return,
no-JavaScript navigation and the View Transition API-absent fallback. Updated
captures in outputs/journey/ and outputs/project-media/kervo-collective/ were
visually reviewed. Physical devices and other browser engines remain untested;
the existing deferred 3D chunk-size warning remains.

## Current revision - Oltan screenshots and gallery copy

2026-12-14: added the six supplied Oltan screenshots as focused crops. The case
opens with the homepage; its gallery shows collection browsing, Field pocket tee
details, shopping bag, About and support with the full open guide panel. The
project index uses a homepage editorial image. Repeated footer/upsell content and
capture whitespace are cropped where practical. Seven assets have 27 responsive
WebP variants, about 0.87 MB combined. Original Downloads files remain unchanged.

Removed the repeated third-person screenshot-credit paragraph from every gallery
at the user's request. Contributions and actual agency attribution stay in the
case-study content; source provenance remains in manifests and internal docs.
No new Oltan responsibilities or chat implementation claims were added.

Type check, production build and all 16 content/media/physics tests passed. Four
isolated Edge scenarios passed: desktop, mobile dark mode, reduced motion and no
JavaScript. Checked the index preview, all gallery images, proportions, keyboard
focus, larger-crop links and overflow. The built routes confirm the removed
paragraph is absent and documented collaboration credits remain. Screenshots in
outputs/project-media/oltan/ were visually reviewed. The reusable image check now
allows normal CSS-pixel rounding for wide, shallow crops. Physical devices remain
untested; the existing deferred scene chunk-size warning remains.

## Current revision - Veldan screenshots and color-selector contribution

2026-12-13: added all six supplied Veldan sources as focused crops. The red
homepage introduces the case, white/black openings form a matching comparison,
and selected collection, About and contact/chat views complete the gallery. An
editorial homepage crop replaces its project-index placeholder. Repeated footer
content and blank/lazy image areas are excluded. Larger links open the selected
crop; full-page captures are not published. Originals stay unchanged in Downloads.

Added the user's confirmed black/white/red background selector to contributions.
The existing complete-storefront and AI imagery scope remains; no new chat-system
implementation claim, agency attribution or outcomes are inferred. This describes
Veldan's color selector and does not add a new palette switch to the portfolio.
Seven assets use 28 responsive WebP variants, about 1.47 MB combined.
Typed media now supports explicit dark screenshot surfaces for
the transparent header's existing contrast calculation.

Type check, production build and all 16 content/media/physics tests passed. Four
isolated Edge browser scenarios passed: desktop, mobile dark mode, reduced motion
and no JavaScript. Checked the new contribution text, project-index preview,
gallery proportions, image loading, keyboard focus, larger-crop links and
horizontal overflow. Captures in outputs/project-media/veldan/ were visually
reviewed. Physical devices remain untested; existing deferred scene chunk-size
warning remains.

## Current revision - Solenne Living supplied screenshots

2026-12-13: replaced Solenne Living's placeholder on the homepage and project index
with a detail of its supplied homepage imagery. The case opens with the homepage
composition and includes all four complete captures: homepage, collection, Our
story and shopping bag. Original Downloads files remain unchanged; six assets
have 23 responsive WebP delivery variants. Full gallery links preserve the entire
captured pages. Existing complete-build scope and AI-generated imagery credit
remain unchanged. No new agency attribution, achievements or functionality claims.

Type check, production build and all 16 content/media/physics tests passed. Four
isolated Edge scenarios passed: desktop, mobile dark mode, reduced motion and no
JavaScript. Checked homepage/index previews, gallery proportions, loaded images,
keyboard focus, larger-image links and horizontal overflow. Captures in
outputs/project-media/solenne-living/ were visually reviewed. This is emulation,
not physical-device validation. Existing deferred scene chunk warning remains.

## Current revision - Senior Care Essentials supplied screenshots

2026-12-13: added all six supplied screenshots to Senior Care Essentials: homepage
lead/preview, product selection, call-back form, monthly and annual checkouts,
and the merchant draft-order purchase-option workflow. The homepage's blank
trailing capture area is cropped. Existing responsibilities/RAD attribution stay
unchanged; captured prices are not presented as current pricing.

Privacy: ten opaque masks erase account identity, shipping name/address entries,
cardholder names and both staff-name occurrences before any image is resized.
All 28 public WebP variants (about 1.29 MB combined) and full-size gallery links
use sanitized pixels. Only sanitized images and a provenance manifest are shipped.
Three lossless, full-resolution redacted PNGs are in outputs/sce/redacted/.
Original Downloads files remain unchanged. A pixel audit confirms every pixel
outside the masks is unchanged in those PNGs. ROMY and SCE now have actual media;
other entries retain their pending imagery disclosures.

The transparent header also recognizes these light screenshot surfaces so the
wordmark remains dark over them in dark mode. Type check and production build
passed, plus all 16 content/media/physics tests and the source pixel audit.
Four isolated Edge browser scenarios passed: desktop, mobile dark mode, reduced
motion and no JavaScript. Gallery images, direct sanitized full-size links,
keyboard focus, image proportions and overflow were checked; captures in
outputs/sce/ were visually reviewed. No physical-device claim. The existing
deferred scene chunk-size warning remains.

## Current revision - dark mode

2026-12-13: added an accessible sun/moon toggle beside the header actions. New
visitors follow their device color scheme; an explicit light/dark choice persists
in localStorage across pages/reloads and synchronizes across tabs. A head bootstrap
sets the saved/system theme before body paint. Storage denial does not break the
switch. Without JavaScript the CSS follows the system scheme and hides the control.

The dark palette uses charcoal, off-white text, brighter muted copy and cobalt
accents. Header controls, navigation panels, buttons, background routes, About
monogram, dividers, focus outlines and footer use theme-aware colors. Screenshots,
placeholder artwork and hero materials retain their authored colors. Header stays
transparent; reserved toggle space prevents hydration shifts, including 320px.
No new dependency, animation system, deployment or project imagery was added.

Check/build and 15 source/content/physics tests passed. Six focused visible Edge
scenarios passed: live device theme, explicit persistence, pre-paint saved theme,
cross-tab storage, dark surfaces and selected text contrast (at least 4.5:1),
mobile controls/menu stability, unavailable storage and no-JS system fallback.
Widths checked: 320, 390, 700, 768, 1440 and 2560px. Captures in outputs/theme/
were visually inspected. This is browser/emulation evidence, not physical-device
or screen-reader certification. Existing deferred scene chunk warning remains.

## Current revision - project card pointer response

2026-12-13: inspected the live Lusion project grid in an isolated visible Edge
context using native wheel input, pointer entry, sweeps, reversal and exit.
Reference captures in outputs/hover/reference/ show transient image distortion
and a fixed outer frame. This implementation interprets the feel with transforms;
it does not copy the reference renderer or claim identical shader distortion.

All homepage/index cards now have a separate pointer layer: images follow the
cursor, spring into position and flex briefly with movement velocity. The layer
settles back on leave; card geometry and metadata stay steady. Existing scroll
parallax owns its original child layer. Case leads/gallery screenshots stay still.
Touch/reduced-motion input stays static; keyboard focus clears pointer motion.
No added dependency. Frames run only during response/settling and stop when settled,
offscreen or hidden; page teardown removes listeners, observers and pending work.

Type check, build and 15 existing tests passed. Four dedicated visible Edge browser
scenarios passed: bidirectional cursor follow, transient flex, repeated reversals,
fixed frame/metadata, settling, keyboard link access, homepage wheel composition,
live reduced-motion toggle, touch emulation and no-JS navigation. Reviewed local
captures in outputs/hover/local/. Physical pointer/touch devices remain untested.

## Current revision - ROMY supplied screenshots

2026-12-13: replaced ROMY's typographic preview on the homepage and project index
with a crop of the supplied Ardent campaign screenshot. Its case page now opens
with a wide Ardent image and includes nine captioned screenshots: paired Ardent
and Forever layouts, Campaigns & Films, Stories, Founder Notes, OUR WORLD menu,
the film page, homepage/product grid, and a focused location prompt.

All nine supplied PNG sources are represented. Originals remain unchanged in
Downloads. Deterministic Sharp crops produce 38 responsive WebP variants across
ten assets (about 3.35 MB combined; browsers select suitable sizes). The source
manifest records original hashes, dimensions and crop coordinates. Only ROMY has
real project media; other projects retain their pending imagery disclosures.
Existing RAD attribution and development responsibilities are unchanged. The film
capture is a still image, and brand photography is not claimed as original work.

Type checking and production build passed, plus 15 source/content/physics tests.
Four focused Edge browser scenarios passed in isolated contexts: desktop card,
index and case images; all nine gallery links with keyboard focus/new-tab access;
mobile responsive image selection and layouts; reduced motion; and no JavaScript.
Widths checked: 320, 390, 700, 768, 1440 and 2560px. Visual captures were inspected
in outputs/romy/. These are browser/emulation checks, not physical-device tests.
The existing deferred 3D chunk warning remains. Nothing has been deployed.

## Current revision - character reveals, growing routes and stacked navigation

2026-12-13: inspected local and live reference menus using clicks/hover and wheel
input in fresh private, visible Edge windows. Before captures in
outputs/refinement/before/ confirm separate reference panels, an active-page dot,
a Close control and a clear backdrop. Exact reference timings were not measured.

Changed enhanced headings and project names to individual grapheme reveals with
perspective rotation, eased departure and smoother reverse-scroll tracking.
Intact accessible labels accompany decorative characters; original markup returns
under reduced motion. Background routes now draw longer with scroll and retract
on return. Connection nodes appear when the stroke reaches them. Whole-path
translation was removed. Fractional stroke offsets explicitly disable CSS rounding.

Navigation is now three panels: page links, a real email action, and Resume linking
to the existing source PDF. Panels rise in sequence and fall away on close; rapid
toggles retarget from the current state. The same fixed-width Menu/Close button
moves into the native dialog top layer; its original slot remains in place.
Stable scrollbar space prevents content shifts. Dot orientation animates on hover
and open. Route/section indicators include project detail pages and Contact.

The header stays transparent while scrolling, with no border or shrinking bar.
The wordmark switches contrast over dark surfaces. Native modal semantics, explicit
Tab boundaries, Escape, focus return and reduced-motion behavior are retained.
No new dependency, proprietary reference asset or professional claim was added.
Production build and 14 source/content/physics tests passed. Browser evidence and
final state checks are recorded in outputs/refinement/verified/ and
outputs/scroll/verified/. Existing scene chunk warning remains; physical-device,
Safari and screen-reader behavior still need dedicated review.

Final focused browser checks passed: stable trigger/content coordinates; rising
and falling panels; interrupted toggles; animated dots; route/Contact indicators;
Resume PDF access; Tab wrap/Escape/focus return; transparent scrolled header;
320/390/768/2560px menu layouts; and instant reduced motion. Four scroll scenarios
also passed with real fractional stroke progress and reversible length. Captures
include menu-open.png, menu-leave.png and menu-390.png in the refinement folder.

## Current revision - reversible scroll experience and readable labels

2026-12-13: inspected the local site and live Lusion using real wheel input in
fresh private, visible Edge contexts at 1440x1000, down and back up. Before captures
are in outputs/scroll/before/. Confirmed the local reveals ran only once; returning
to sections was static. Reference captures show a moving ribbon and transformed
reel composition; exact reference easing was not measured or reproduced.

Replaced one-time reveals with native-scroll GSAP timelines. Masked title words,
paired project entrances/exits, metadata reveals, artwork parallax, capability
rows and contact text now respond in both directions. Added original dimensional
SVG code brackets beside the profile statement and layered connection paths behind
home/project-index content. No new dependencies, copied assets, loaders or scroll
interception. Background geometry is decorative, not a project/architecture claim.

Shared label tokens replace miniature metadata. Project categories use DM Sans
600 at 16px/1440px and 24px/2560px; mobile 15px. General utility copy uses actual
self-hosted IBM Plex Mono 500 at 14-22px. Supporting disclosures/captions remain
12-18px and visible. Fixed artwork captions stay outside the parallax layer.
Project names now scale to 76px on wide screens with weight 550, rather than
remaining capped at 52px; mobile names use 30px.

Type checking, production build and 14 source/content/physics tests passed.
Dedicated wheel-scroll checks verify entry, exit, matching reverse states, title
movement, artwork/background movement and readable metadata. Responsive checks
cover 320, 390, 700, 768, 1024 and 2560px. Captures: outputs/scroll/verified/.
Reduced-motion media changes restore original text markup and static content;
keyboard focus forces linked project content visible. Static/no-JS behavior and
hero collision handling remain. Existing deferred scene chunk warning remains;
physical-device feel, Safari and screen-reader testing are still unverified.

Resolved an intermittent browser Back error after reduced-motion changes by
removing the earlier experimental cross-document CSS View Transition opt-in.
Native navigation and reversible GSAP section motion remain. No application
errors or browser diagnostics are filtered out of the dedicated scroll tests.
Final browser pass: all four scroll scenarios and all five existing overhaul
scenarios passed. The rendered hero-motion check also passed. Updated screenshots
include outputs/scroll/verified/projects-return.png and wide-labels.png.

## Current revision - tag collisions and simpler labels

2026-12-13: inspected the running site using pointer sweeps in a fresh private
Playwright context. Confirmed that center-based soft contact allowed rotated tag
edges and faces to overlap. Replaced it with projected convex silhouette contacts,
including rotation, thickness and perspective. Tags now separate, bounce, transfer
momentum and turn at off-center contact. Depth and tilt remain visual; collision
constraints share a plane so foreground tags do not hide other stack marks.
No physics dependency added. New layout is separated before its first frame.

Removed decorative ordinal labels from navigation, project cards, case headers,
home capabilities and the About toolkit. Removed their empty grid columns and
unused numbering data; retained actual professional metrics, dates and counts.
Recorded this preference in AGENTS.md.

Type check, production build and 14 tests passed. Collision tests cover independent
Three.js projection, head-on bounce, offset torque, different depth layers, and
field separation through idle/sweeps/scroll changes. Updated frame captures in
outputs/physics/ show separated tags during drift and sweeps. The existing large
deferred scene chunk warning remains; real-device performance is unverified.

The dedicated rendered-motion check and all five regression browser scenarios
passed with no page errors. Additional fresh private contexts at 1440, 2560 and
390px verified unnumbered navigation, categories, case headers and toolkit entries,
responsive capability columns and no horizontal overflow. Reviewed captures live
in outputs/collisions/after/. The separated scene poster was exported and rebuilt.

## Current revision - floating tag momentum

2026-12-13: increased independent idle translation, depth and rotation. Replaced
the tightly anchored pointer response with a bounded spring simulation: swipes
carry tags, rotational inertia follows through, and soft neighbor contact passes
movement through nearby tags. Larger tags respond with more inertia. A held
pointer parts the field; release coasts before returning to the moving anchors.
Labels remain front-facing. No new dependency or changes to professional content.

Type checking, production build and all 10 tests passed, including four new
simulation checks for frame-rate consistency, sweep/settling, repeated swipes,
and suspension/re-entry. Five browser regression scenarios passed for desktop,
mobile, navigation, hover/scroll, reduced motion, no-JS and layout boundaries.
The matching static poster was refreshed. Deferred scene chunk size warning
remains. Physical-device motion feel and performance still require review.

The dedicated rendered-motion check also passed with no console errors. Captures
in outputs/physics/ show idle, drift, sweep, coast and return; results.json records
pixel differences. These are actual canvas screenshots, not simulation mockups.

## Current revision — recognizable technology tags

2026-12-13: replaced generic interface/code/node artwork with 12 sourced stack
marks and names: Shopify, HTML, CSS, JavaScript, TypeScript, React, Node.js,
PostgreSQL, Claude Code, Codex, OpenAI, Tailwind CSS. Matte tags and all existing
idle/pointer/scroll behavior are preserved. Assets are local; source records and
licenses are included (ICON_SOURCES.md). Shared atlas replaces individual detail
meshes; no new runtime dependency. Accessible HTML includes all stack names.

Type checking/build and five Playwright scenarios passed with the actual marks.
Updated screenshot: outputs/overhaul/home-desktop.png. Matching fallback poster
exported for mobile/reduced-motion; final build incorporates it.

## Current revision — wider scale and Interface Field

Updated 2026-12-13 (Asia/Manila).

Removed the inherited 1800px shell cap. Verified at 2560px: scene width 2304px
(5% gutters), hero statement 64px/weight 500, menu height approximately 68px;
at 1440px: scene width 1296px, statement 36px, menu height 52px. Supporting copy,
controls and headings are larger/heavier while mobile sizes remain constrained.

Replaced the single glossy abstract loop with 28 individually moving matte
interface/code/connection tiles. Gentle independent idle motion, pointer-local
repulsion, damped return and scroll depth shift run without React state per frame.
No idle work in reduced motion or static mobile view; manual pause unmounts the
scene and hidden/offscreen views stop rendering. Removed the large white scene
overlay so it does not obscure the field or lose contrast against light tiles.

Type check and first production build passed. Playwright wide-screen screenshots
and checks verified layout, idle image changes and pointer image changes without
page errors. Screenshots: outputs/scale/ and outputs/overhaul/. Final production
build, four static tests and five Playwright regression scenarios passed, covering
desktop interactions, menu/focus, mobile, reduced motion, no-JS, and layout bounds.
The large deferred scene bundle warning remains; physical-device performance is
not established by these software-rendered checks.

## Current delivery — visual overhaul

The initial art direction below is superseded. Implemented: DM Sans typography,
cool light canvas/cobalt scene, new hero composition, fixed navigation with
animated native dialog, project hover scale/title/arrow feedback, once-only scroll
reveals and parallax, ripple surface shading, stronger pointer/scroll 3D response,
SVG controls and optional cross-document transitions. All 14 content entries and
the separate original clone remain intact.

Verified: live reference inspected with Playwright at 1440x1000; comparable before
captures, live scroll/project hover captures, and updated desktop/mobile/menu/work
captures. See REFERENCE_COMPARISON.md for precise observations and limits.

Final production build/type check/static tests passed after the overhaul (zero
type diagnostics, 18 generated pages, four static tests). Six existing browser
scenarios and five new Playwright scenarios passed. The final Playwright pass
includes the fixed-header and ripple refinement and console-error monitoring;
no unexpected console errors or page exceptions were captured on monitored pages.
Evidence is under outputs/overhaul/. The deferred Three.js chunk warning remains.

Still pending: approved project screenshots, physical mobile/Safari testing,
measured device performance, final brand/content approval and production audit.
No deployment. Project imagery remains honestly labeled as typographic studies.

## Previous initial delivery record

Last updated: 2026-12-12 (Asia/Manila).

## Current phase

Foundation and editorial baseline implemented. Signature scene prototype and
reusable project presentations implemented; initial verification is complete. Later
creative refinement and production readiness are not complete.

## Completed implementation

- Independent Astro/TypeScript project; exact dependencies and lockfile.
- New project rules, design system, content inventory, and technical decisions.
- Shared accessible navigation/footer and visible content without JavaScript.
- Homepage, about, project index, 14 generated case studies, and 404.
- Typed content covering all supplied commerce and application entries.
- Scoped responsibilities, RAD attribution, no fabricated outcomes/private URLs.
- Self-hosted typography and responsive editorial layouts.
- Procedural instanced Working Form prototype with native scroll/pointer input.
- Static WebP exported from the actual scene, reduced-motion view, opt-in mobile 3D, manual pause, error boundary,
  context-loss recovery, visibility/offscreen pausing, and resource cleanup.
- Original resume PDF copied to the new public directory.

## Verification

- Astro check: passed, zero errors/warnings/hints (20 checked files).
- Production build: passed; 18 static pages generated. Vite warns about the
  deferred scene chunk (~923 kB minified/uncompressed). It is not downloaded in
  the tested default mobile or reduced-motion views. Further bundle work remains.
- Four static tests passed: all generated routes/internal assets, private-app
  link boundaries, contribution/placeholder integrity, and original resume hash.
- Six Edge/Chromium browser scenarios passed: live scene and pointer response;
  pause/resume and simulated context loss; mobile static default and case layouts;
  reduced motion and keyboard skip link; layout boundaries at 320/700/768/1024px;
  WebGL creation failure; and content/navigation with JavaScript disabled.
  (Related checks are grouped in six scenarios; desktop viewport is 1440px and
  mobile viewport is 390px.)
- Desktop homepage/work and mobile home/case screenshots inspected. A narrow
  phone title overflow was found and fixed before the successful boundary pass.
- Browser results/screenshots: ignored `outputs/` directory. Tests use an isolated
  headless Edge with software WebGL; no claim of physical GPU/device performance.
- npm audit: four moderate findings in Astro's transitive SVG processing tools;
  details and tradeoff in TECHNICAL_DECISIONS.md.

## Motion review

Applied the installed animate and review-animations skills and standards.

| Before | After | Why |
| --- | --- | --- |
| ScrollTrigger update invalidated the scene | Tween onUpdate invalidates the scene in WorkingForm.tsx | Numeric scrub keeps updating after physical scrolling stops; intermediate scene frames must follow the tween |
| Draft static art differed from live sculpture | WebP exported from the actual procedural scene | Static/loading/error views preserve the same visual concept |

Verdict: Approve for the initial scope. Motion serves spatial consistency and
explanation in one marketing scene. UI feedback is short and does not move.
Reduced motion, coarse pointer defaults, interruption, teardown and fallback
have automated coverage. Physical-device feel and frame timing remain open.

## In progress

No implementation task remains active in this initial delivery. The site is
available through the local preview; it has not been publicly deployed.

## Pending phases and known limitations

- Phase 3: scene art direction, poster consistency, adaptive quality measurements,
  and physical-device validation. Current DPR cap is fixed, not adaptive.
- Phase 4: replace labeled studies with approved screenshots/recordings, enrich
  case studies with approved challenge/decision/result material.
- Phase 5: refine choreography and transitions only where warranted by testing.
- Phase 6: Safari/physical devices, screen reader, deployed performance/SEO,
  dependency advisory resolution, final domain/social image, content permissions.
- Project dates/attribution details and outcome evidence are incomplete.
- External websites and mail delivery have not been verified.
- No deployment, analytics, contact backend, or newsletter integration is configured.

## Next recommended actions

Review the initial direction with the user, then refine the signature experience
and replace media as assets arrive. Do not change the
agreed art direction materially without asking.
