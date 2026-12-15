# 2026-12-16 - Attribution visibility and About skills

Add an optional showAttribution flag, defaulting to visible, to the typed Project
model. Set it false only for ROMY and Senior Care Essentials per the user's
temporary-hide request. The case template omits the complete Collaboration row
while retaining the source attribution and all responsibility/scope data.
Update the existing content-integrity test to validate the visibility flag.

Use page-scoped About toolkit typography overrides so the homepage skill sizes
and other project metadata are unaffected. Increase size/weight/contrast, keep
native text wrapping and stack the groups on mobile. Motion behavior is unchanged.

# 2026-12-15 - Personal hosting URL

Rename the existing Worker through the partial-update API by immutable UUID,
rather than deploying a new Worker, so settings and deployment identity remain.
Use Worker name portfolio and account subdomain launce-dayao for the URL
portfolio.launce-dayao.workers.dev. Verified the account contains only this
Worker before replacing the account subdomain. Cloudflare rejected an in-place
subdomain PUT because a subdomain was already registered; the documented
delete/create operations registered the available replacement. Application
code/assets and the GitHub repo are unchanged; wrangler.jsonc now targets the
renamed Worker. Keep the browser-based GitHub auto-deploy step separate.

# 2026-12-15 - Cloudflare Workers Builds

The user now authorizes GitHub-connected deployment. Use an assets-only Worker
with no runtime entrypoint, database, paid bindings or Astro SSR adapter.
wrangler.jsonc points to dist, uses force-trailing-slash to match Astro output,
and serves 404.html with a real 404 status. Keep workers.dev enabled and Wrangler
metrics disabled. Pin Wrangler 4.173.1 and a Node version supported by the
Cloudflare build image (24.22.1), avoiding the older default-runtime risk.

Cloudflare's production build command is npm run build:cloudflare and its deploy
command is npm run deploy. Build once: there is no Wrangler custom build command.
The Worker name must match the checked-in config. Keep Cloudflare account IDs,
credentials and Git integration outside source control; authorize only this
repository from the dashboard. Local CLI sign-in requests account/user access
and Worker deployment scopes, without billing or unrelated service permissions.
The checked-in config prevents autoconfig pull requests; no GitHub Actions
workflow or notification-setting change is needed.

Wrangler dry-run and local-runtime HTTP/browser validation precede public
deployment. Keep account authorization, a live URL and push-triggered deployment
verification as distinct completion steps; local success alone proves none of
those external states.

# 2026-12-15 - Portfolio stack and hosting guidance

Render an accurate implementation credit in the shared Footer rather than
changing the broader professional skills. Confirm the listed technologies from
package.json/source. The Astro output is static, including client-side React/3D;
production hosting does not require a running Node server or database.

Current official hosting docs favor Workers Static Assets for new static sites;
recommend Cloudflare's free static hosting, with GitHub Pages as an alternative
requiring path/domain setup for this project's root-relative links. Record the
reviewed sources in README. No provider connection, hosting configuration or
deployment is authorized by a recommendation request, and none is added.

# 2026-12-15 - Portable repository checks

Use the verified SHA-256 of the original resume in the integrity test instead
of reading a private sibling file. This keeps the same byte-integrity guarantee
while allowing tests to run in an independent checkout. README documents included
delivery assets, optional media-authoring inputs and existing Git exclusions.
The Node minimum follows the locked Astro package (>=22.23.4). Remote URL/history
must be inspected before any push; do not force-push or create PRs/issues as part
of this request. The user asked to avoid unnecessary email notifications.

The user chose a public repository on dayaolauncejoshua. Verify the authenticated
GitHub CLI account before creation; do not use a ChatGPT GitHub connector. The
new shopify-fullstack-portfolio repository starts with main and the user-supplied
description. Keep Git identity local to this repo, using the verified account's
no-reply email. Mark PDF/image/font assets binary in .gitattributes so their
original bytes survive staging and cross-platform checkouts.

# 2026-12-15 - Skill labels

Add Shopify CLI to the existing commerce skills array in profile.ts, keeping
homepage/About content synchronized. Increase skill-inline label size and gaps
in scroll-experience.css, including its mobile override. This is a typography
and content change; shared motion and other metadata scales remain unchanged.

# 2026-12-15 - Shared professional links

Store the four labels/destinations in profileLinks in profile.ts and render one
ProfileLinks Astro component in About and Footer. Use a labelled native nav,
standard anchors, target=_blank with noopener/noreferrer, and screen-reader
new-tab text. No JavaScript or icon dependency is needed. Move LinkedIn out of
the footer utility row to avoid duplication there. Preserve email/Resume actions.

# 2026-12-15 - About interview integration

Profile photo follow-up: import the supplied 1254px square PNG from src/assets
through Astro Image. Deliver quality-90 WebPs at 480, 768 and 1254px with srcset,
sizes, explicit intrinsic dimensions, lazy loading and meaningful alt text.
Keep the original image byte-identical (SHA-256
7e5cd9bde00b7a076d77059cf59b84c6c75aeaf5a4a89b4d01fe408ae24bed07).
Use a static about-portrait figure instead of the decorative about-monogram
class so the portrait does not inherit its rotation or aria-hidden attribute.
Astro strips EXIF/XMP/IPTC metadata from delivery assets; no photo edit is made.

Follow-up: separate Education from work experience in its own labelled section;
reuse the dated-entry styles and retain the confirmed degree, campus and dates.

Keep the interview-derived copy in the static About route alongside its existing
resume content. Reuse SiteLayout, ActionLink, the monogram, section-top labels,
typography and responsive two-column conventions. Page-scoped CSS handles the
new learning/teamwork and interests text, stacking below 700px. Existing title
and section motion continues without changes to its implementation. Keep the
resume download and general professional metadata. Do not turn personal
background into published content beyond the relevant career story and the
gaming/travel interests the user chose to share.

# 2026-12-15 - Shared project-card viewport

Use one 16:10 aspect ratio on project-card posters, including placeholders.
Regenerate homepage previews directly from each original screenshot using its
full width and a rounded width*10/16 height. This provides the same dimensions
without horizontally cropping or enlarging a shorter existing crop. Keep contain
fit, zero padding, responsive candidates and quality 92; preserve original hashes.
The gallery pipeline and case-study media are unchanged. Card links use a column
flex layout and fill their row, with text wrapping freely. This supersedes the
previous card-specific natural-ratio decision below.

Replace the homepage statistics markup with a second regular paragraph in the
existing statement body. Generalize the homepage delivery capability's team-size
wording as well. No motion behavior or dependencies change.

# 2026-12-15 - Bionova content and featured selection

Add Bionova through the shared typed project source and dynamic case route;
reuse ProjectPoster/ProjectGallery and the existing half-width media composition.
scripts/prepare-bionova-media.mjs crops the supplied desktop PNG into one opening
and two section views, produces quality-92 responsive WebPs without enlargement,
and verifies the original SHA-256 remains unchanged. Register its source manifest
in prepare-homepage-thumbnails.mjs for a matching edge-to-edge homepage preview.
No placeholder imagery, new dependency, layout or animation system is needed.
Switch featured flags from lead-automation to montreal-peptides, leaving both
projects' routes and index entries intact. Bionova's contribution is user supplied;
desktop media and portfolio browser tests do not establish physical iOS results.

# Homepage thumbnail decision

Project thumbnails identify the landing page rather than a cropped campaign or product detail. `scripts/prepare-homepage-thumbnails.mjs` derives full-width opening crops from supplied source manifests; ROMY explicitly selects ROMY Homepage.png. A separate hash/crop/variant manifest records the unchanged originals. Typed preview exports share the generated thumbnail data. Cards match the source image ratio with zero inset/padding and object-fit: contain, filling every edge without cropping or distortion. Image srcset sizes reflect the two-column desktop and single-column mobile layouts. Captured UI avoids the former 1.14 scroll scale and 1.04 hover scale; pointer feedback moves the screenshot together with its clipping frame at scale 1 to keep every edge filled. Existing title/arrow feedback and whole-card scroll choreography remain; typographic studies retain pointer springs. This preserves useful image resolution rather than manufacturing pixels.

# Technical decisions

## 2026-12-15 - Lexar supplied imagery

Reuse the typed preview/media fields and existing ProjectPoster/ProjectGallery
components. No shared layout or animation changes are needed. The case retains
its Lexar Peptides name while captions identify the supplied Lexar Ontario
storefront. The homepage lead includes its opening navigation and complete hero;
the index preview now shows the complete homepage opening. Pair the product and
cart views, with a wide collection row, following the approved ROMY composition.
Exclude long review lists and repeated footers. Keep native colors in both themes,
natural image ratios, responsive WebPs and keyboard-accessible larger-crop links.
Record the four original filenames/dimensions/SHA-256 hashes, crop rectangles
and variant sizes via scripts/prepare-lexar-media.mjs. Originals remain read only.
Screenshots establish visible UI, not new authorship, medical or commercial claims.

## 2026-12-14 - compact rollout directory

Add an optional typed rolloutStores field to project content and an isolated
RolloutDirectory component after the screenshot gallery. Keep names and domains
in montreal-rollout.ts, sorting a copy by store name at render time. The supplied
list has 79 unique stores; including the existing Montreal store gives 80 unique
domains. Preserve the user's PC/ARL labels without expanding their meanings.

Use native details/summary, collapsed by default, and plain domain links with
store-name context. Responsive grids avoid an 80-card image wall or nested
scrolling. Keyboard Enter/Space and touch need no scripts; new-tab links carry
noopener/noreferrer and accessible new-tab text. No motion library or dependency
is needed. Keep source protocols except the two user-corrected destinations:
San Francisco now uses https://sanfranciscopeptides.com/ and Rochester uses
https://rochesterpeptides.com/. Keep initial mismatches as suppliedUrl data only.
These are user-supplied project references, not a claim of live-site availability
or independent verification of every storefront. No external sites are crawled.

The existing experience coordinator listens to this disclosure's native toggle
event and refreshes ScrollTrigger ranges after its layout change. Its existing
AbortController removes the listener during route cleanup; it creates no new
animation. Browser verification reproduced the stale next-project fade before
this fix and confirmed readability after expansion on desktop and mobile.

## 2026-12-14 - Montreal media and rollout scope

The user's follow-up specifies the free reconstitution solution per order.
Replace the generic promotional contribution and label the existing cart crop
accordingly. Do not infer discount logic, automatic cart mechanics or additional
gift implementations. A rollout directory remains a recommendation until the
user supplies the store URLs; do not fabricate links or empty public sections.

Reuse the existing typed preview/lead/gallery contract and ROMY composition.
Prioritize the user-confirmed calculator and contact-page work in the first
supporting pair, then product/cart; keep collection browsing wide for four-column
legibility. Crop at content boundaries rather than displaying repeated full-page
footers. Preserve the captured sticky header and overlapping cart controls.
prepare-montreal-media.mjs hashes all six originals, checks them unchanged,
strips metadata and produces responsive WebP without upscaling.

The user's follow-up confirms the 80-store rollout was completed. Use: "Led the
adaptation and rollout of a shared Shopify theme across 80 stores." This describes
leadership and reuse, without asserting 80 bespoke designs, original theme
authorship, sole development or business outcomes. Keep existing-storefront scope.
The user also explicitly confirms calculator and contact-page development.
The calculator remains static supplied imagery; storefront laboratory, product
and review statements are not independently verified portfolio claims.


## 2026-12-14 - use ROMY's gallery composition for newer cases

The user found the accumulated full-width screenshots too expansive and preferred
ROMY. Use existing ProjectMedia.layout values and the two-column gallery rather
than adding another layout system or reducing screenshot content. Oltan pairs
collection/product and cart/about, leaving support wide. Kervo pairs both browsing
views and cart/support. Merrow pairs collection/about before its wide support view.
Maison pairs collection/cart, keeps the wide editorial, then pairs story/contact.
Aven pairs collection/editorial and spotlight/cart. ISSUE NO. pairs similar-ratio
editorial/texture, purchase/field notes and FAQ/cart; the approach strip stays wide.

Keep DOM reading order coherent within each pair, preserve image ratios, and keep
existing larger-image links for inspecting small interface text. The current
700px breakpoint stacks pairs without hiding media. No new cropping, max-height
clipping, carousel, dependency or shared motion change. Existing ROMY, SCE,
Solenne and Veldan compositions already use the requested pattern.

## 2026-12-14 - ISSUE NO. section-based media

Reuse the typed project media contract. Split the 1600 x 8020 homepage at its
actual section boundaries rather than shrinking the whole page into one image.
Preserve its opening, Monthly Edit, approach, texture, purchase presentation,
field notes and combined small-print/FAQ sections. Use an overshirt detail from
the purchase composition for the index. Crop the cart after its complete open
guide/launcher, retaining the underlying newsletter and omitting footer links.

prepare-issue-media.mjs records both original filenames, source dimensions and
SHA256 hashes, checks unchanged originals, strips metadata and avoids upscaling.
The 1600-pixel originals cap full-size delivery. Per-image tones follow actual
surfaces; cream/red/charcoal screenshot colors remain unchanged in both themes.

Purchase options, numbered storefront steps and the guide are captured imagery,
not new portfolio controls or new contribution claims. Preserve the documented
subscription-inspired concept; screenshots do not verify operational subscriptions,
recurring billing, checkout completion or assistant functionality. No original
text, imagery or covered controls are reconstructed.

## 2026-12-14 - Aven & Co. selected screenshot crops

Use the existing typed preview/lead/gallery contract with six assets from three
supplied screenshots. Keep the complete Off Duty opening and use its model detail
for the index. Stop collection browsing after the first complete product row,
preserving all sidebar filters. Show the peach editorial and hoodie spotlight
as separate homepage compositions. Keep the original clipped marquee/model framing;
do not reconstruct storefront content.

The empty-cart crop includes the entire captured style-assistant panel and its
launcher. Retain the newsletter and first footer row where that panel overlaps
them, ending before the repeated footer link columns. Do not imply a populated
cart, successful checkout or independently tested assistant functionality.

prepare-aven-media.mjs preserves the exact long homepage source filename, hashes
and checks unchanged originals, strips metadata and never upscales. Generated
variants and crop bounds are recorded in sources.json. Screenshot colors remain
unchanged in both portfolio themes; per-image header tones follow each surface.
Existing documented development contributions remain the source of truth.

## 2026-12-14 - Maison Vera crop selection

Reuse the typed preview/lead/gallery contract with seven assets from five named
source captures. The homepage supplies the opening composition, editorial banner
and a model/bag detail for the index. Stop the collection after its complete first
row and labels. Crop navigation/footer repetition from story and cart while
keeping original horizontal margins and main content intact. The contact crop
retains the complete captured guide panel, including its existing clipped
conversation content; do not reconstruct or invent hidden text.
End that crop below the open panel and before the repeated footer label/launcher.

prepare-maison-media.mjs records exact filenames, source hashes/dimensions, crop
bounds and delivery variants, strips metadata, avoids upscaling and verifies
unchanged inputs. Larger-image links open selected crops. Light/dark header-tone
metadata follows each actual image surface; screenshots retain their own palette
in both portfolio themes. Existing documented contribution boundaries remain.
The media browser helper waits for the initial brand transition to finish before
capturing index previews, so the screenshot records the card rather than the loader.

## 2026-12-14 - original LJ monogram from the geometric reference

Use LJ rather than three separate LJD letters for a compact symbol. Draw the
paths directly in SVG: a surrounding L, a hooked J and an offset upper terminal.
This adapts the supplied reference's nested geometry, flat fills without reproducing a stock logo. Base and terminal fills use currentColor; the return uses the existing
cobalt #164dff. The user explicitly requested the website palette, not the
reference colors. No raster asset, new library or font.

brand.ts owns the 128-square viewBox, paths, fills and safe aperture point. Inline
mark, exports and favicon use that source. The loading mask deliberately uses
black silhouettes rather than the display colors. Its transform origin and full
expansion derive from the brand data, avoiding the former D-specific coordinates.
Header dimensions are square (36 px; 52 px on wide screens). The existing narrow
header rule preserves the full name and controls. Keep previous SVG URLs stable.
Remove the visible nickname entirely; standalone SVG accessible names say LJ
monogram. The personal name and documented professional identity remain unchanged.

## 2026-12-14 - remove loader controls and numerical reporting

The user requested a clean logo sequence with no numbers or Skip action. Remove
the complete digit/progress component and its calculations, rather than visually
hiding it. Retain only a screen-reader status alongside the decorative mark.
Preparation still awaits bounded fonts, primary-image decode and paint readiness.
Keep the approved assembly/hold/opening timings and shared curves. Keyboard input,
reduced motion and resize continue to bypass motion automatically.

With no dismiss control, add a four-second route watchdog that reveals the current
page if fetching stalls. Astro may still finish that request, or accept a new
navigation; an expired cover must not reappear when it completes. Clear the timer
on completion, cancellation, error or bypass, and replace it on a newer route.
This complements the existing independent first-load enhancement watchdog.

## 2026-12-14 - decouple readable brand pacing from network speed

A local server explains quick readiness, not the fixed reveal speed. Following
user feedback, retain real readiness reporting while giving the identity its own
readable sequence: 800 ms assembly (70 ms offsets), 280 ms completed-mark beat,
1000 ms initial opening. No fake percentage interpolation or simulated network
wait is added. Use the existing in-out curve for logo morphing instead of the
front-loaded drawer curve. Keep route closure at 280 ms and use a shorter 700 ms
route reveal. These deliberate brand timings are the user's requested exception
to everyday UI timings; buttons/menu feedback do not change.

The recognition beat uses the same cancellable WAAPI handle as the aperture.
Skip, keyboard input, resize, preference changes and new navigation invalidate it
without a lingering timer. Resource budgets and the independent first-load
watchdog remain unchanged. Browser checks assert production durations and skip
during the completed-mark beat as well as during assembly.

## 2026-12-14 - LJD aperture and Merrow media

Use a hand-authored SVG monogram, The Join, built from Launce Joshua Dayao's
initials. src/data/brand.ts is the sole path source; BrandMark.astro inlines it,
and prepare-brand-assets.mjs generates the favicon and transparent SVG exports.
Do not use a raster logo, external font logo, copied Lusion mark or new library.
The name describes the joined L/J strokes and developer integration theme; no
trademark search or worldwide uniqueness guarantee has been made.

Adapt the observed Lusion loading grammar with our own SVG luminance mask. One
transition:persist cover survives Astro swaps. Web Animations drives only the
mask transform, with 25 geometric-scale samples; a linear scale ramp would fill
the viewport too early. The 500 ms brand reveal uses the installed animate skill's
drawer curve. Route closure uses 280 ms and an in-out curve. Initial path assembly
uses the shared ease-out curve and short 70 ms offsets. This is a user-requested
identity moment; everyday buttons keep their existing short feedback timings.
Normalize computed CSS time units before passing milliseconds to Web Animations:
production CSS can rewrite 500ms to .5s. Browser assertions verify 280/500 ms in
the built output, not just source tokens. SVG mask repainting is a deliberate small full-viewport tradeoff, independent of
WebGL; it introduces no textures, canvases or rendering dependencies.

Readiness units are DOM/module availability, document fonts, primary image decode
and two paint frames. Each has a 1200 ms upper budget; failures/timeouts release
that unit rather than trapping the visitor. Percentage means settled preparation
units, not bytes. These tasks run concurrently with mark assembly. Optional 3D
assets do not participate. A head-script watchdog clears the first-load cover
after four seconds if enhancement never starts. Native no-script content is
uncovered; reduced motion bypasses the first cover before first paint.

Astro starts fetching alongside route closure, then swaps behind the cover.
Remove the superseded root-snapshot animation and top progress line, preventing
a duplicate transition. Consume/skip the browser snapshot transition; Astro's
API-absent swap fallback still works. Preserve theme before replacement. Existing
page-owned cleanup and React hydration continue through Astro lifecycle events.
Revision guards cancel obsolete motion; abort/error, Skip, keyboard input, reduced
motion changes, viewport changes and history restoration release the cover.

Reuse the typed responsive media/gallery contract for Merrow. Five selected
assets derive from four supplied sources, without upscaling or altered content.
prepare-merrow-media.mjs records exact source names, hashes and crop bounds,
strips metadata and checks input hashes again. Dark screenshot surfaces preserve
header contrast. Captured chat UI adds no undocumented implementation claim.

Browser checks cover the actual aperture, initial readiness under delayed fonts,
Skip/resize, script-delay watchdog, route/history and existing navigation fallbacks.
Production results and remaining limits are recorded in PROJECT_STATUS.md.

## 2026-12-14 - Kervo crops, shared actions and Astro page transitions

Use the existing media/gallery contract for five Kervo source captures. The two
collection captures supply different crops: filters/first row and running apparel.
The homepage supplies the case lead and an athlete detail for the index. Cart
focuses on the order interface; support preserves the open guide panel. The
deterministic prepare-kervo-media.mjs pipeline records hashes and crop rectangles,
strips metadata, generates responsive WebP without upscaling and verifies unchanged
inputs. Screenshots establish visible interfaces, not additional responsibilities
or independently verified chat functionality.

ActionLink centralizes the repeated pill interaction without another dependency.
Actual Lusion hover inspection found a blue pill, entering leading arrow, shifting
label and disappearing trailing dot. Adapt that behavior with existing 200 ms UI,
160 ms feedback and ease-out tokens. Keep geometry fixed, a single accessible
label, visible focus and native anchors. Fine-pointer hover and reduced-motion
media queries govern movement. Shared usage covers header contact, work/approach,
resume, case website and 404 actions. Menu retains its distinct state/rotating dots.

Use the installed Astro ClientRouter and same-document View Transitions. Repeated
testing reproduced Edge's intermittent InvalidStateError with cross-document
navigation, matching the earlier recorded limitation. Keep that opt-in disabled.
Astro owns fetching, cancellation, history, route announcements, DOM replacement
and React island lifecycles; add no routing dependency. Standard anchors remain
functional without JavaScript. With no View Transition API, use Astro's immediate
swap fallback instead of a second animation implementation.

The root snapshot exits in 200 ms while the incoming page moves up in 280 ms;
identity/action snapshots stay stationary. Individual identity/actions avoid the
clipped wordmark or duplicate-header artifacts of a full padded-header capture.
Snapshot names apply only during a prepared transition and are removed when it
finishes, avoiding persistent text-layer artifacts in the fixed header.
Reuse existing easing. Mark swapped pages as arrivals so homepage entrance and
snapshot movement do not run twice. Dispose page-owned GSAP contexts, ripples,
navigation observers and hover work before each swap; initialize on astro:page-load.
The React scene hydrates/unmounts through Astro. Copy theme before swap to avoid a
palette flash, then rebind each page's controls.

The progress line starts with astro:before-preparation and follows actual loading;
clear it on swap, load, abort or a failed preparation. No minimum delay or invented
completion percentage. Astro preserves hash/external/modified/cancelled link
behavior; resume PDF links explicitly use full browser navigation. Keyboard
activation and reduced motion skip snapshot movement; reduced motion also removes
pending-track movement. Lifecycle listeners install once for the routed document.

Browser checks instrument astro:before-swap snapshots and delay a real page request
to inspect pending feedback. Validation and captures are recorded in PROJECT_STATUS.md.

## 2026-12-14 - Oltan crops and direct portfolio voice

Reuse the existing image preview, case lead and gallery for the six supplied
Oltan sources. The homepage lead retains its navigation and opening composition;
collection stops after the first complete row. Product, cart and About crops
focus on their main content; support retains the entire open store-guide panel.
The preview uses the homepage editorial image. prepare-oltan-media.mjs records
source hashes, dimensions, crop rectangles and output sizes, verifies unchanged
inputs and never upscales. Larger-image links open the selected crop.

Remove the universal third-person screenshot-credit paragraph and its unused CSS.
It repeats information already covered by project-specific contribution content
and does not belong in the portfolio's public voice. Preserve actual collaboration
credits and source/provenance records. Tests now check that the removed paragraph
is absent while documented attribution remains. This change introduces no claims
of authorship beyond the documented work.

## 2026-12-13 - curated Veldan crops and contribution update

Use the existing responsive gallery without a carousel or a new interaction
system. Equal top crops make the red, white and black homepage states comparable;
the red state is the case lead. The index uses the homepage editorial section.
Collection imagery stops after the first complete row; About stops before the
footer; the wider contact crop preserves the entire captured guide panel. This
avoids repetitive footers and source captures with blank, unloaded image areas.
Every larger-image link opens the same intentional crop at its largest size.

prepare-veldan-media.mjs uses the six explicitly named inputs, records source
hashes/crop rectangles, strips metadata and verifies originals remain unchanged.
The user directly confirmed implementing the background color selector; record
black/white/red options as a contribution without inventing persistence behavior,
accessibility claims or other implementation details. The chat is shown as a
captured storefront interface, not independently verified functionality.

Extend the existing header-tone metadata to dark imagery so black/red captures
use a light wordmark in the transparent header. Shared browser media checks now
support non-featured projects and verify every stated contribution is rendered.

## 2026-12-13 - Solenne Living supplied-media delivery

Reuse the shared project poster/gallery and typed media structure. A homepage
detail supplies the card image; a separate wide homepage crop introduces the
case. The gallery retains all four complete supplied screenshots, including
native navigation/footer, with responsive WebP sizes and larger-image links.
prepare-solenne-media.mjs records source hashes/dimensions and exact crops, checks
that source files are unchanged, strips metadata and never upscales. Only the
four named inputs are read. No generated or reconstructed screenshot content.

Keep the source-documented AI imagery responsibility without adding RAD attribution
to this project. The rendering integrity test now checks attribution when the
project actually declares it, instead of assuming all projects with media are
agency work. A reusable browser media check accepts the project slug.

## 2026-12-13 - source-preserving screenshot privacy

Senior Care Essentials reuses the existing typed media, responsive preview and
accessible gallery architecture. prepare-sce-media.mjs takes only the six named
inputs; unrelated Downloads files are never included. Identity/address masks are
flattened into the original raster before crop/resize/WebP encoding. Opaque bars
erase the underlying details rather than relying on CSS or a weak blur. Metadata
is stripped, no original PNG is published, and all larger-image links are sanitized.

An image-editing tool draft changed the screenshot's geometry, so generated UI
was not used. Final masks are rasterized at verified source coordinates to keep
every non-redacted pixel intact in the lossless copies. verify-sce-privacy.mjs
checks original hashes and all pixels of the three sanitized PNGs; the media test
checks private regions in every public resolution and verifies gallery targets.
Do not restore private source images when replacing or regenerating this media.

Authored light screenshots carry a data-header-tone marker. The existing scoped
scroll/resize header contrast calculation uses it to keep the wordmark dark over
white imagery even when the surrounding site uses dark mode. No opaque header
backplate or competing animation mechanism is introduced.

## 2026-12-13 - system-aware persistent theme

Use root data-theme and semantic CSS custom properties, not page filters or new
dependencies. A small inline head bootstrap reads validated light/dark storage or
prefers-color-scheme before paint. theme.ts initializes the accessible toggle,
updates theme-color metadata, follows live device changes until explicitly chosen,
and handles cross-tab storage/reset events. AbortController integrates cleanup
with the existing pagehide/bfcache experience lifecycle.

Storage reads/writes can throw; the current page must still switch. With scripts
disabled, a media-query fallback supplies the same dark tokens and leaves the
inactive toggle hidden. Root color-scheme also themes native controls/scrollbars.
Theme CSS is loaded last and separates action/feature foregrounds from paper/ink,
so fixed dark feature sections do not inherit dark text after a theme change.
Native screenshots and scene rendering are unchanged. A reserved header slot
prevents late script initialization from shifting actions; <=380px spacing fits
the additional 44px control without overlapping the wordmark or menu.

tests/theme.browser.mjs verifies system changes, persistence across routes,
cross-tab sync, first-frame color, selected 4.5:1 text contrasts, stable menu
geometry, 320–2560px layouts, keyboard/touch, storage denial and no-JS fallback.

## 2026-12-13 - isolated project hover spring

Interpret the inspected reference's elastic image response using a lightweight
transform layer, not an additional WebGL renderer or motion library. The existing
GSAP scroll animation still owns .poster-visual; the parent .poster-pointer owns
pointer translation, bounded rotation/skew and overscan. Metadata and link geometry
do not move. Gallery/case leads never register for hover motion.

projectHover.ts uses the animate skill's mass 1, stiffness 100, damping 10 spring
with an exact underdamped step and a capped elapsed interval. Directional skew
depends on velocity and disappears when motion settles. There is no random noise,
looping shake or continuously running ticker. RequestAnimationFrame runs only for
active/settling cards, releasing will-change at rest. Re-entry retargets current
position and velocity while settling; movement after rest reads its current matrix.

Fine-pointer/hover/reduced-motion gating is live. IntersectionObserver, visibility,
blur, resize, keyboard focus and AbortController teardown prevent stale motion.
Native wheel scrolling returns pointer state toward rest while preserving independent
scroll parallax. Browser evidence: tests/project-hover.browser.mjs and outputs/hover/.

## 2026-12-13 - deterministic ROMY screenshot media

Use supplied pixels instead of fetching replacement imagery. The read-only input
script `scripts/prepare-romy-media.mjs <source-directory>` crops nine PNG sources
into ten assets and encodes 480/768/1280/1920px WebP variants where the source
supports them; the 660px location crop stops at its native width. Never upscale.
Sharp is already supplied through Astro; no new dependency or image service.
The generated manifest records SHA-256 hashes, source bounds and each output.

Typed project records now support a separate card preview, responsive srcsets,
full-crop links, captions, gallery layout and introduction. ROMY's media module
imports generated JSON, while the shared dynamic case route and ProjectGallery
render it. Type-only imports avoid a runtime dependency cycle. Other projects keep
their existing explicit placeholder treatment and documented responsibilities.

Native image dimensions reserve space before load. Case lead is eager/high-priority;
cards and gallery are lazy, with sizes matching the one/two-column layout. No
gallery JavaScript, fetched film, faux playback controls or new animation system.
The source film-page controls remain pixels inside its clearly captioned still.
The actual screenshot lead skips decorative poster parallax to retain the full UI.

## 2026-12-13 - character motion, drawing strokes and modal panel stack

Replace word-level transforms with Intl.Segmenter grapheme spans (Array.from
fallback). Keep word wrappers for natural line wrapping, with perspective/rotation
on individual characters. Restore authored text and aria-labels when motion is
disabled. Decorative spans are aria-hidden; full heading labels remain available.
Scroll scrub is 0.5s; title entrances use power3.out and departures power3.inOut.
The readable middle of the viewport pass remains still. Project hover and scroll
transforms own separate layers.

Route paths use pathLength=1 and normalized strokeDashoffset from 1 to 0.
autoRound:false is required: rounding a normalized offset to whole CSS pixels
caused an on/off jump. A single section timeline draws both paths; node milestones
are located once with path sampling. Scroll reverses the same stroke length.
This deliberate SVG stroke paint is required for the requested drawing effect;
it is bounded to two simple paths per section, with no per-frame geometry reads.
Reduced motion/no-JS retain complete, static routes.

Keep the native dialog for inertness and Escape rather than adding a UI library.
An exact-coordinate dock places the original toggle in its top layer. A fixed
slot and stable scrollbar gutter preserve header/content geometry. Labels roll
Menu/Close and the dot pair rotates 90 degrees. Separate nav, contact and Resume
panels animate into place over 0.38s with 50ms offsets; close falls downward over
0.3s with bottom-first 40ms offsets. Current-state tweens interrupt smoothly.
Keyboard/reduced-motion toggles and Escape settle immediately. Tab/Shift-Tab wrap
at the modal's control boundaries and focus returns to the same trigger.

Astro supplies route current states; a footer observer temporarily marks Contact.
The original Resume PDF stays the source. Transparent header geometry remains
constant during scroll; a requestAnimationFrame-throttled surface check adjusts
wordmark contrast. Short menus scroll within the stack; otherwise animated panels
can travel outside the stack without being clipped. Listeners/observer/tweens and
the moved trigger are restored during page cleanup, including history navigation.
## 2026-12-13 - native scroll choreography and shared metadata scale

The user explicitly requests repeatable section motion in both scroll directions,
superseding the animation skill's generic once-only reveal recipe. Replace once
triggers with progress-driven GSAP timelines in motion/scrollExperience.ts. Native
page scroll, anchors and history remain in control; no transformed page scroller,
pinning library or additional animation dependency is introduced.

Each visual row has one coordinated timeline. The first 24-35% of its viewport
pass introduces content; the middle remains fully readable; the final 12-18%
provides a restrained departure near the viewport edge. Reverse scroll reverses
the same timeline. Scrub 0.32s smooths progress; larger background layers use
0.55s. These are storytelling ranges, not new UI timing tokens. On mobile,
translation is smaller and projects are single-row timelines.

Word masks are created only in enhanced headings; whitespace and authored breaks
remain intact. Media-query cleanup restores exact original markup. Hover feedback
owns the title row, scroll masks own child words, and media parallax owns a separate
poster-visual layer. Fixed poster labels and registration marks remain outside it.
Focus-within overrides concealment/transforms on linked content. Reduced motion
has no word masks or position/scale animations. Content is visible without JS.

Original SVG code-bracket geometry and routed connections extend the developer
identity beyond the WebGL hero, without another renderer. Their transforms follow
section progress; no extra idle loop or per-element scroll listener is needed.
GSAP matchMedia scopes all scroll triggers; cleanup never kills other components'
triggers. AbortController removes page event listeners. Back/forward cache restores
the experience on pageshow; font readiness refreshes geometry after layout settles.
Removed the earlier experimental cross-document CSS View Transition opt-in after
reproducing InvalidStateError on browser Back following motion-preference changes.
Consuming transition promises did not fix the browser failure. Native navigation
and scoped GSAP scroll motion remain; there is no click interception or global
error filtering. Reconsider cross-document snapshots only with reliable history
and reduced-motion behavior across the target browsers.

styles/scroll-experience.css is the current shared label/motion layer, imported
after the earlier overhaul. Real IBM Plex Mono Latin 500 is already installed via
Fontsource; import it rather than synthesizing bold. Project metadata uses DM Sans
600, with 16-24px desktop and 15px mobile categories; utility copy uses 14-22px,
secondary disclosures 12-18px. All labels retain actual documented content.

Browser evidence uses wheel-driven intermediate states, screenshots, measured
transform/opacity reversibility, preference changes, focus and responsive bounds.
Automated software WebGL is not evidence of physical-device performance.
## 2026-12-13 - silhouette collision constraints and removal of ordinals

Supersedes the soft center-contact approach below. The user requested tags that
bump instead of overlapping. Full 3D box collisions would still allow one depth
layer to obscure another. Use contacts in the projection plane of the existing
fixed, front-facing camera, preserving 3D depth and tilt in the rendered artwork.

tagCollisions.ts projects all eight bounding corners, including the logo face,
with the same XYZ Euler order and camera depth as Three.js. A convex hull encloses
each rounded tag; SAT finds separating axes and minimum translation. Shared
tagShape dimensions are used by both rendering and collision code. Scroll depth
is included. The small conservative margin keeps marks and rounded edges clear.

Iterative inverse-mass position correction removes intersections after integration,
before rendering. Restitution 0.28 and friction 0.18 transfer contact momentum;
off-center impulses affect angular velocity. Contact constraints take priority
over soft anchor tethers. Initial packing resolves before first visibility.
Hull/axis buffers are reused, with AABB rejection before SAT. No new engine,
React state updates, textures or GPU resources are introduced.

The test suite checks projection against independently transformed Three corners,
head-on bounce and momentum, off-center rotation and zero silhouette intersections
through repeated sweeps and scroll depth changes. tests/field.browser.mjs checks
rendered motion; outputs/collisions/before records the observed previous overlaps.
The collision model intentionally prevents visual occlusion, rather than acting
as an unrestricted 3D pile of plates. Physical-device feel still needs review.

Remove decorative 01/02 ordinals rather than replacing them with new ornaments.
Project categories and descriptive headings carry the hierarchy. Capability
layouts now have two desktop columns and one mobile column, without number slots.
Actual resume metrics and dates are untouched.
## 2026-12-13 - momentum and local wake in the tag field

Keep the existing R3F renderer and matte logo tags. fieldPhysics.ts owns a small
deterministic floating-field simulation, independent of React and Three.js for
testing. This is soft center contact, not exact rigid-body collisions between
rotated tag edges. A full physics engine is unnecessary for 28 decorative tags.

Use substeps of at most 1/120s and cap resumed frames at 50ms. Simulation time
advances only while rendering, avoiding idle-phase jumps after visibility pauses.
Independent sine currents move the anchors on all three axes. Spring 2.6 and
linear drag 1.35 allow coasting; angular spring 7 and drag 2.8 allow tilt and roll
without perpetual flips. These world-unit dynamics are scene parameters, not
replacement timing tokens for the site's UI.

Pointer displacement contributes velocity-dependent force along its path as well
as radial repulsion. Interpolate input over substeps and project it to each tag's
depth. First entry adds no fabricated sweep velocity. Scale-squared inertia,
soft elliptical neighbor separation, progressive tethers, speed caps and travel
bounds control repeated swipes. Rotation stays within readable limits. Simulation
updates refs/mesh transforms; no per-frame React state or temporary Three vectors.

Reduced-motion/mobile static defaults, manual pause, hidden/offscreen stopping,
local SVG atlas and GPU cleanup are preserved. tests/field-physics.test.mjs checks
numeric stability and settling; tests/field.browser.mjs captures actual rendered
idle/sweep/coast/return frames. Software-rendered browser checks do not establish
real-device frame rate or subjective feel.

## 2026-12-13 — technology marks on existing tags

Use pinned Simple Icons and Lobe Icons SVGs; actual Codex and Claude Code marks
are available, so no improvised substitutions are needed. Vendor only the chosen
files, metadata and licenses. Source/brand ownership notes: ICON_SOURCES.md.

src/data/stack.ts defines the 12 tools from the supplied documentation. One
2048x1920 CanvasTexture packs dark/light variants of all marks and labels. Per-tag
UV geometry selects its atlas cell; one unlit transparent material keeps logos
legible without altering matte tag lighting. SVG root fill/dimensions are normalized
before image decoding, avoiding duplicate XML attributes and 1em raster resolution.
Atlas loading gates scene readiness; failures preserve the scene poster. Async
completion after unmount disposes resources instead of retaining GPU allocations.
The simulation, pointer damping, mobile defaults and manual pause are unchanged.

## Scale and scene response revision

The 1800px maximum width caused excessive margins at 2560px. Remove the cap and
keep viewport-relative 5% gutters. Raise heading weights to 500, wordmark to 650,
and scale controls/utility copy independently rather than requiring browser zoom.

The previous loop represented reusable components linked into a system. Its
meaning was too abstract and rotation of a single object did not match the
requested direct interaction. Replace it with an Interface Field: stylized page
panels (commerce/frontends), code brackets (development), and linked nodes
(integrations). These are procedural meshes, not emoji, model downloads, or
Lusion's proprietary geometry.

Each tile has its own stable anchor, idle phase, offset and velocity. Pointer
proximity adds outward force; spring return and exponential damping bring it
back. No external physics engine is required. Delta is capped after suspension.
Geometry and five matte materials are shared and explicitly disposed; no shadows,
textures or environment downloads. Roughness 0.83–0.9 and metalness 0 replace the
shiny material. Twenty-eight groups use a bounded number of simple draw calls.

Demand rendering is now kept invalidated while the visible idle scene is active,
and stops with frameloop=never offscreen/hidden. This deliberately trades the
previous completely idle renderer for the requested living visual. Static mobile,
reduced motion, manual pause and context-loss fallback remain. Actual GPU/battery
cost is not established by the software-rendered test browser.

The full field is the focal point; remove the large overlaid headline to preserve
contrast. The professional statement remains in semantic HTML above the canvas.

## 2026-12-12 — Visual and interaction overhaul

The user rejected the initial art direction. Preserve the Astro/React/R3F/content
architecture, but supersede earlier warm-paper/lime, no-overlay-navigation, and
minimal-motion decisions. No old clone application code or proprietary Lusion
assets were copied. REFERENCE_COMPARISON.md records actual live observations.

DM Sans replaces Manrope with local OFL font files. IBM Plex Mono remains; no
Aeonik or proprietary LusionMono files are redistributed. Public license copies
are included. Playwright is a development-only dependency for actual comparison
and regression coverage; no additional animation/rendering framework was added.

Shared GSAP module owns one-shot entrances and ScrollTriggers and cleans them on
pagehide. Native dialog supplies focus containment and Escape behavior; GSAP adds
staggered entry/exit. Browser-native cross-document View Transitions are optional
and removed in reduced motion. No synthetic loader percentages or content gate.

The water effect is an original CPU height-field surface-shading simulation at
192x108, capped near 30fps while active, sleeping when energy decays. Pointer
impulses are spread over a Gaussian neighborhood to avoid single-pixel noise.
It uses one transparent Canvas 2D overlay, not a second WebGL renderer. It does
not sample/distort the underlying DOM. Reduced motion and coarse pointers disable
it; preference changes and page teardown remove listeners and cancel frames.

The existing sculpture now occupies a wide dark scene with cobalt/ivory materials,
greater pointer response and scroll-linked rotation. It retains instancing,
demand rendering, manual pause, visibility controls, and context-error fallback.
The poster is exported from this scene, avoiding a mismatch on mobile/failure.

Validation: Astro check/build and static tests; existing browser regression suite;
new Playwright menu/focus, project hover, scroll reveal, ripple pixel, mobile,
reduced-motion, no-JS and boundary scenarios. Screenshots are in outputs/overhaul/.
No real-device performance or Safari claim. Initial moderate advisory findings
remain recorded below; offline package operations do not establish a fresh audit.

Motion review: approve this implementation scope after automated checks. Earlier
missing navigation/hover/section motion is now implemented; UI feedback stays
short, creative reveals can be longer, and reduced-motion removes movement.
Final artistic feel remains reviewable through the running local preview.

| Before | After | Why |
| --- | --- | --- |
| Only the hero responded | Scoped section/card reveals and artwork parallax in motion/experience.ts | Provides continuity through the browsing experience |
| Static text navigation | Native dialog with 250ms entry, 200ms exit, 50ms item stagger | Clear state changes with native focus containment and Escape support |
| No project interaction | Fine-pointer artwork scale and title/SVG movement in styles/overhaul.css | Identifies interactive work without moving reading content continuously |
| No pointer water effect | Sleeping height-field simulation in motion/ripples.ts | Requested visual feedback without a second WebGL context |

Verdict: Approve for the tested implementation scope. Physical-device feel,
Safari compatibility, and real GPU performance remain unverified.

## Initial decisions (historical; superseded where stated above)

## 2026-12-12 — Independent foundation

The new application is `launce-portfolio/`, separate from `lusion-clone/`. No clone
code or models are copied. The supplied resume is copied unchanged to public assets.

### Static content first

Astro renders home, about, work index, 14 case studies, and 404 as static HTML.
React hydrates only the hero experience via client:visible. No SPA router, client
content fetch, backend, database, global state library, or animated route loader.
This keeps navigation and work content available without JS or WebGL.

Official references:
- https://docs.astro.build/en/guides/integrations-guide/react/
- https://r3f.docs.pmnd.rs/api/canvas
- https://r3f.docs.pmnd.rs/advanced/scaling-performance
- https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/

### Dependency policy

Exact versions and lockfile, selected from registry at setup. Astro/React,
Three/R3F/Drei, GSAP, and two self-hosted font families. TypeScript and Astro check
provide diagnostics. No overlapping UI systems, Tailwind, Motion, Lenis,
postprocessing stack, or state manager. Drei supplies the camera helper.

### Signature experience

Working Form: one repeated rounded module arranged into a sculptural loop. It
references reusable components and connected systems rather than shopping bags,
floating technology logos, or the clone's astronaut. All geometry is procedural;
no model downloads, texture downloads, HDR network requests, or custom shader
are necessary for this prototype.

One canvas, one instanced sculpture, shared geometry/material, fixed lighting,
no real-time shadows, DPR capped at 1.5. Rendering is on demand and stops after
input settles. IntersectionObserver and page visibility pause the renderer.
Pointer and scroll values use refs, not React state per frame. Geometry is
disposed on teardown; R3F manages declarative material resources.

The heavy scene module is dynamically imported only when enabled. Mobile/coarse
input defaults to static with opt-in. Reduced motion stays static. WebGL creation
errors and context loss return to the existing WebP. A manual pause unmounts the
scene. HTML content is independent of every enhancement.

The static illustration is an export of the actual procedural sculpture, captured
with `scripts/capture-poster.mjs` from the local preview and isolated review browser.
It needs no model/texture bundle to display. Re-export it when the sculpture changes.

### Animation

Native scroll only. GSAP + ScrollTrigger owns the hero's progress value and scopes
cleanup with matchMedia. No global trigger cancellation. CSS feedback has named
properties and short durations. Long-form text and links never wait for motion.
The installed skills guide implementation/review; their generic Motion suggestions
do not override the agreed GSAP/R3F stack.

### Content and media

One typed data module and one template scale all case studies. Missing media is
represented by explicitly labeled typographic studies, not fabricated screenshots.
Data can gain media without new routes. No invented private-app links or metrics.
No canonical URL is emitted until a real deployment domain is supplied.

### Security audit

Initial npm audit reports four moderate findings in the Astro -> svgo -> css-select
-> css-what dependency chain. The suggested automatic fix downgrades Astro across
major versions. Do not apply --force or override parser majors without compatibility
validation. This static site has no user-supplied SVG processing endpoint. Track
the dependency issue before public deployment; audit/build findings are not hidden.
