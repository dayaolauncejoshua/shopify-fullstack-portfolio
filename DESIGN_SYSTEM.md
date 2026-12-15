# About toolkit readability

The About toolkit uses 20-30px skill names (clamp(20px, 1.25vw, 30px)), weight 550,
1.5 line height and the primary ink color. Group headings use 24-36px at weight
600. Keep the plain list layout with 8px vertical item padding and 48px row gaps.
Retain four wide-screen columns, two at the existing tablet breakpoint and one
below 700px so long skill names fit without truncation. No cards, badges or
proficiency ratings are added.

# Deployment behavior

The personal hosting URL is portfolio.launce-dayao.workers.dev. URL naming does
not introduce any design/content change.

Cloudflare serves the same static design and client-side 3D experience. Keep
Astro's trailing-slash routes, the authored 404 page, responsive media and all
static/reduced-motion fallbacks. No hosting badges, provider branding or new
interface elements are added by deployment setup.

# Portfolio stack credit

A plain text line beneath the footer profile links lists the site's stack.
Use the existing label scale (14px minimum), inherited footer color, 1.7 line
height and a 32px top margin. Allow natural wrapping; keep it separate from the
copyright/Resume/Back to top utility row. No new badges, icons or controls.

# Homepage skill readability

Skill labels below the homepage projects use clamp(18px, 1.4vw, 28px), weight 500
and line height 1.5. Keep the existing mono font and section color tokens. Labels
wrap naturally with 12px row/24px column gaps and a 24px gap below the description.
The mobile size is 18px, replacing the previous 13px override.

# Professional profile links

Use shared text links with external-link arrows under the About introduction
and footer email. Keep names visible, clear keyboard focus and 44px minimum
link heights. The desktop row wraps; below 700px use a simple two-column grid.
Inherit the surrounding theme colors and existing label typography. Keep Resume
and Back to top in the footer utility row, separate from professional profiles.

# About narrative layout

Education has its own semantic section and visible heading after work experience,
reusing the existing dated-entry layout and section spacing.

Retain the large About page heading and two-column portrait/story composition.
The supplied profile photo replaces the initials graphic: full square framing,
natural colors, no inset, no zoom or rotation, and the existing 16px media radius.
The photo stacks above the story below 700px, preserving its square proportions.
Follow the story with two plain text columns describing learning and teamwork;
stack them at the existing 700px breakpoint. Use the established section-top
rules, shared ink/muted tokens and uncapped page gutters. A short interests row
follows the existing experience and toolkit. Narrative text is 18-26px with a
1.6 line height, 20px paragraph gaps and descriptive headings. No new cards,
decorative numbers or motion are introduced.

# Consistent project-card sizing

All card previews share a 16:10 frame at every breakpoint, including typographic
app studies. Supplied screenshots use matching full-width homepage viewports,
prepared from the originals: keep the top navigation and opening content, with
the lower viewport boundary determined by the shared ratio. Zero inset/padding,
contain fit and no extra zoom keep the preview flush and undistorted. Card links
fill their grid row; allow long titles and descriptions to wrap. Case-study
leads and galleries keep their own authored proportions. This supersedes the
earlier per-capture card frame rule below.

The homepage experience statement uses regular paragraph typography and a 24px
paragraph gap, replacing the two large numerical callouts.

# Bionova project composition

Bionova Florida reuses the existing screenshot layout: a complete homepage
opening followed by a half-width best-seller/catalog pair, stacked below 700px.
Preserve the captured blue/white storefront colors, natural proportions, readable
captions and keyboard-accessible larger-image links. The card uses the homepage
opening edge to edge with zero padding, following the approved preview framing.
No new shared styles or motion are introduced.

# Homepage preview framing

Supplied project-card imagery uses a prepared 16:10 homepage viewport, zero inset and zero padding. Contain the matching viewport so it fills the frame edge to edge without distortion, letterboxing or zoom. Use the landing-page opening rather than a full long webpage or isolated artwork detail. Preserve native storefront colors. Whole-card entrance/exit choreography and title/arrow hover feedback remain. Screenshot scaling and inner parallax are disabled. Pointer springs move the screenshot together with its clipping frame at scale 1, keeping the image flush. Typographic studies retain fine-pointer spring movement. Touch and reduced-motion previews remain static.

# Design system — Working Form

## Screenshot gallery composition

Lexar Peptides uses a full homepage opening, a product/cart pair and one wide
collection row. The complete homepage opening supplies the index
preview, with its frame following the image ratio. Preserve the
captured storefront's colors in light/dark portfolio themes. Reuse the existing
700px single-column breakpoint and natural image ratios; omit long review lists
and repeated footers rather than presenting full-page screenshot walls.

The implemented 80-store rollout directory is a compact, alphabetized domain
list inside a collapsed native disclosure in the Montreal case. Each row shows
its domain, original store name and an SVG external-link arrow. Use shared ink,
paper, line, muted and focus tokens; no separate card backgrounds or imagery.
Three columns become two below 1100px and one below 700px. Keep links at least
44px tall and allow long domains to wrap. The plus becomes a minus when open;
disclosure and content work without JavaScript or animation. Avoid an additional
screenshot wall or separate project cases for every rollout store.

Montreal Peptides follows this composition: homepage opening, calculator/contact
pair, product/cart pair and a wide collection crop. Put the user's specific
development contributions first among the supporting screens. Preserve supplied
red/white/green colors in both themes, authored image ratios and larger-image
links. Crop repeated headers and footers without rebuilding screenshot content.

ROMY is the approved composition reference across project cases. Lead with one
prominent homepage capture; arrange supporting screens in pairs using existing
half-width media. Reserve full-width rows for deliberate wide artwork, dense
workflows or a final unpaired screen. Avoid defaulting a new gallery to a long
series of full-width screenshots. Pair related screens and similar proportions
where possible; retain natural ratios and inspect-detail links. At 700px and
below, use the existing single-column stack. Preserve readable captions and
keyboard focus. This supersedes earlier full-width sequence choices.

## ISSUE NO. imagery

Preserve the supplied red, cream and charcoal styling. Use the overshirt detail
for the index and the campaign opening for the case. Divide the long homepage
into its own editorial, approach, texture, purchase, field-note and FAQ sections,
keeping whole compositions and readable larger-image links. Retain the full open
guide in the shopping-bag crop. Source-image step numbers remain part of the
storefront screenshot; do not introduce decorative numbered portfolio labels.
Reuse existing responsive delivery, native ratios, captions and keyboard focus.

## Aven & Co. imagery

Preserve the storefront's peach, black and white palette. Use the model/tee detail
for the Work index and the full Off Duty opening for the case. Follow with
collection filters and first-row products, the peach editorial composition,
hoodie spotlight and empty-bag/support view. Keep complete text and controls at
crop boundaries. Existing in-image marquee clipping is part of the captured
storefront, not portfolio text. Reuse responsive images, native aspect ratios,
readable captions and keyboard-accessible larger-crop links.

## Maison Vera imagery

Preserve the supplied gray/cream/charcoal styling and yellow storefront actions.
Use the homepage model/bag detail for the index and its full opening for the case.
Show the complete first collection row and labels, then the full-width editorial
section, brand-story copy, shopping bag and contact view. Keep breathing room
around cropped text and controls; exclude repeated footers where practical. The
contact image keeps the open guide as captured. Use existing responsive image
ratios, readable captions and keyboard-accessible larger-crop links.

## Current brand symbol

Use the compact LJ monogram: nested angular forms, consistent negative-space
channels, small corner cuts and an offset upper terminal. Base and terminal
follow ink/paper; the J return uses the website's existing cobalt #164dff.
The user explicitly excluded the reference palette. Use flat fills, without
shadows or gradients. The reference guides geometry only; the paths are original.

The loader contains the symbol only: no LJD / The Join, nickname, percentage or
controls. Preserve the approved motion pacing and automatic recovery. Header
mark is 36 x 36 px, scaling to 52 x 52 on wide screens; keep the existing mobile
name/control layout. The favicon and transparent SVGs share the geometry. Prior
LJD and nickname specifications below are superseded.

## Current loading presentation

Show the centered LJD mark and its small identity label only. Do not render a
percentage, rolling numbers, visible loading status or Skip animation button.
Keep the approved 800 ms assembly, 280 ms recognition beat and 1000 ms first
opening; routes use 280 ms closing and 700 ms opening. Keyboard and reduced motion
bypass the sequence automatically. Stalled loading must release its cover without
a visitor action. The earlier counter/Skip specifications below are superseded.

## Current loader pacing

The first-load mark assembles over 800 ms with 70 ms stroke offsets, holds complete
for 280 ms, then opens over 1000 ms. Use the existing in-out morph curve so the
logo remains recognizable before expanding. Cached first load is approximately
2.2 seconds; actual resource preparation runs concurrently. Ready represents
settled preparation even while the brand sequence finishes. Route changes use
280 ms closing and 700 ms opening, without replaying first-load assembly.
Keyboard/reduced motion bypass movement; Skip cancels every phase immediately.
These timings supersede the earlier 500 ms drawer reveal below.

## LJD / The Join

The personal brand remains Launce Joshua Dayao. Its LJD monogram is named The Join:
a connected L/J return and chamfered D, with the compact geometry of a developer
symbol. Use the shared SVG paths in src/data/brand.ts, currentColor in components,
and public/brand/ exports for standalone use. Dark ink and paper versions have
transparent backgrounds. The favicon uses a charcoal plate. Header mark: 41 x
32 px (59 x 46 at 2000 px and wider); omit the extra mark at 700 px and below so
the full name and controls keep their space.

Loader: charcoal #090b10, paper #f0f1fa, centered monogram, restrained mono name,
lower-left rolling readiness units, lower-right accessible Skip animation action.
Initial strokes rise 14 px with 70 ms offsets while resources prepare. The mark
opens into the destination through its own silhouette. Route closing is 280 ms;
opening is 500 ms with the drawer curve. Geometric scaling avoids a near-instant
screen wipe. Do not add a second page slide, fake progress timer or WebGL gate.
Reduced motion skips the cover; keyboard input and Skip clear it immediately.
At 600 px and below, stack the readiness label beneath its digits so it stays
separate from the 44 px Skip target even on a 320 px screen.

## Merrow imagery

Keep the supplied black, charcoal and neutral photography unchanged in both
portfolio themes. Homepage typography/navigation introduce the case; an editorial
image detail supplies the index preview. Collection and About crops focus on the
opening content; support retains the complete open guide panel. Existing captions,
responsive proportions and keyboard-accessible larger-image links apply.

## Shared action and page motion

Action pills use 18 px horizontal padding and a 14 px label/mark gap. The header
menu uses 16 px padding and a 12 px gap. Preserve their existing height, weight,
focus treatment and theme colors. The trailing action dot is 6 px; each menu dot
is 5.5 px. Compact widths retain adequate touch targets at narrow viewports.

For fine-pointer hover, a leading arrow enters as the label shifts 22 px and the
trailing dot/arrow leaves. The pill stays the same size. Use existing 200 ms UI,
160 ms feedback and ease-out tokens, with interruptible transitions and a subtle
press response. Reduced motion retains immediate color feedback and static text.
Apply through ActionLink to similar primary actions across the site.

Page changes use the LJD aperture described below. The previous upward page
sheet and thin top progress line are superseded. Native anchors remain the
navigation contract; keyboard and reduced-motion use immediate swaps.

## Kervo imagery

Preserve the screenshots' authored lime, charcoal and gray palette in both site
themes. The case opens with the complete homepage opening; the index uses an
athlete detail. Show collection filters and apparel, a closer running range,
shopping bag/order summary and the support page with its complete open guide.
Crop repeated footers and excess whitespace where useful. Use existing image
ratios, responsive variants, captions, focus and larger-image links.

## Light and dark palettes

The header's circular sun/moon button toggles dark mode, with a stable accessible
name and aria-pressed state. Default to the system scheme and remember explicit
choices. Use theme.css semantic tokens: paper/ink, muted/line, control/control-ink,
panel, action/action-ink, dark-section colors, footer, route colors and focus.
Dark paper is #101114, ink #f0f1fa, muted #afb3c2 and panel #20232c. Keep charcoal
surfaces and cobalt rather than filtering/inverting the entire page. Buttons and
dark sections need independent foreground tokens; never assume paper is white.

Keep brand screenshots, typographic project artwork and the 3D scene in their
authored palettes. The About monogram uses theme control colors. Focus outlines
use a distinct blue, with white outlines on saturated/dark feature sections.
Theme changes are immediate and add no full-page transition. A fixed toggle slot
keeps header geometry stable while scripts initialize; all controls fit at 320px.

## Oltan imagery and gallery copy

Use the homepage editorial image for the index preview and the complete opening
composition for the case lead. Wide collection/product screenshots show the
storefront UI; cart/About details share a row and the support crop preserves its
open guide panel. Keep native cream, charcoal, moss and orange colors in both
themes. Existing image ratios, responsive sources, captions and keyboard links
apply. Remove the repeated third-person screenshot-credit paragraph across all
galleries; documented contributions and collaboration details carry that context.

## Veldan imagery

Use matched opening crops for the red, white and black background options, with
the red version as the case lead and the other two paired in the gallery. Preserve
native type/colors; no recoloring with the portfolio theme. Collection/About crops
remove repeated footer content, while the contact crop keeps the complete chat
panel. The index preview uses the editorial models and red section below. Larger
links open the selected crop. Existing responsive gallery, captions, keyboard
links and image hover conventions apply; no new animation or color switch is added.

## Solenne Living imagery

Keep Solenne Living's cream, forest green and navy palette within its supplied
screenshots in both themes. The card focuses on its layered apparel imagery; the
wide case lead retains the original homepage typography and navigation. All four
full-page captures remain available in the existing gallery, with native image
proportions and accessible larger-image links. Existing hover/scroll treatment
is inherited; no new motion, overlay title or generated mockup is introduced.

## Senior Care Essentials imagery

Senior Care Essentials uses native storefront imagery in the existing gallery
and preview components. Keep its teal/white/gold authored colors in both themes.
Privacy bars are opaque charcoal and baked into every file, including full-size
links; never apply redaction as a browser filter. Captions disclose redaction and
preserve readable, static case-study screenshots. No new motion system is added.

## Project card pointer feedback

Keep the card frame and descriptive copy fixed. Inside it, a separate pointer layer
follows normalized cursor position (up to 18px horizontal/12px vertical, responsive
to smaller cards). A mass-1/stiffness-100/damping-10 spring provides a short elastic
response. Velocity introduces at most 1.1deg/0.7deg directional skew and position
adds a small rotation; the image returns to neutral after exit. This is restrained
movement feedback, not a repeating vibration. A 4% overscan keeps edges covered.

Pointer response is limited to fine, hover-capable pointers without reduced motion.
Do not animate keyboard focus or touch activation. Keep case leads and gallery
images static. Scroll and pointer transforms must own separate nested layers.

## ROMY project imagery

Real supplied screenshots replace ROMY's typographic study in both project grids.
The card uses the red Ardent opening and its paired editorial images; the case
lead preserves its full wide screenshot ratio, including native website navigation.
No placeholder circle artwork or typography overlays real captures. Lead imagery
stays still so native interface edges are retained; card parallax is preserved.

The shared gallery pairs related campaigns and archives, with wider Founder Notes,
menu and film captures. Homepage/product-grid and focused location-prompt crops
complete the gallery. Images keep natural proportions, 14px corners (10px mobile),
and explicit dimensions; the gallery becomes one column at 700px. Captions use
DM Sans 550 at 17–24px. Each image is a keyboard-accessible full-crop link with a
visible focus outline and a new-tab label. No fabricated browser frames or players.

## Current refinement - letters, drawn routes and navigation

Section/project names reveal per character, with a restrained perspective unfold,
smooth departure and reversible scroll progress. Word wrappers exist only for
line wrapping; do not animate entire words in a wave. Keep the readable middle
still. Background connection paths grow along their curves as scroll advances,
retract on return and reveal their nodes at the appropriate path milestones.

Keep the header transparent with stable geometry. The Menu control changes to
Close in the same position; horizontal dots rotate smoothly to vertical on fine
hover/open. The dropdown is a stack of separate rounded nav, contact and black
Resume panels. They rise into place and fall away on dismissal. No page blur,
decorative ordinal labels, or nonfunctional newsletter form. Current route/section
is indicated with a dot. Native focus, Escape, short-screen scrolling and static
reduced-motion states must remain usable.

## Scroll direction and typography revision

This revision supersedes the earlier once-only reveal and miniature metadata
settings. Titles reveal through word masks, projects arrive in coordinated rows,
and content transitions out near viewport edges. Scrolling back reverses the same
progress. Keep the middle of each viewport pass fully readable; motion must not
block links or focus. Use native scroll and smaller mobile movement. Reduced
motion keeps the static composition and original heading text.

Dimensional cobalt code brackets accompany the profile statement. Layered routed
connections move behind project content. These are original developer metaphors,
not another theme, proprietary reference assets, or claimed project diagrams.
Poster artwork moves inside its frame; labels keep their inset and remain readable.

Shared label tokens live in scroll-experience.css: utility 14-22px/500, secondary
12-18px/500, project categories 16-24px/600 (15px on mobile). Use genuine IBM Plex
Mono 500 for technical copy and DM Sans 600 for project categories. Do not shrink
disclosures to fit a single line; let them wrap. Decorative ordinals stay removed.
Project names scale to 76px/550 on wide displays and 30px on mobile, without the
previous 52px desktop cap.

## Floating tag motion

Tags must bump without covering each other's faces. Contacts use their projected
rotated outlines, with a small edge gap, mass-based bounce and off-center turn.
Retain 3D tilt/depth; do not let separate visual depth layers bypass collisions.
Shared dimensions and contact rules live in tagCollisions.ts.

The hero should visibly drift while idle, with independent position, depth and
rotation periods. Pointer sweeps carry the tags with momentum; local separation
creates a wake, and release coasts into a gradual spring return. Larger tags feel
heavier. Keep technology marks readable and avoid full flips, synchronized bobbing,
jitter and instant snap-back. All tuning lives in fieldPhysics.ts; UI timing tokens
remain separate. This motion is confined to the opted-in, visible creative scene.
Pause, reduced motion, static mobile and WebGL fallback remain available.

## Labels and hierarchy

Use descriptive headings and project categories. No decorative 01/02 ordinals in
navigation, capability rows, project previews, case headers or toolkit entries.
Capability rows use two desktop columns and one mobile column. Numbers remain
appropriate for actual dates, documented metrics and project counts.

## Technology tag artwork

Keep the approved matte tag forms and palette, with the motion described above. Faces carry
recognizable monochrome stack marks with text labels, from the sources recorded
in ICON_SOURCES.md. Dark ink on ivory; light ink on cobalt/charcoal. No emoji or
generic symbol substitutions. Stack names also exist in accessible HTML.

## Latest scale and material revision

- Uncapped viewport-width shell with 5vw gutters, including 2560px displays.
- Headings weight 500, wordmark 650, controls 550; supporting copy weight 450.
- Hero statement: 2.5vw within 36–72px desktop bounds; menu minimum height 52–68px.
- Larger readable utility text and controls; mobile uses separate constrained sizes.
- Signature visual is now the Interface Field (panels, brackets, connected nodes),
  with matte materials and individual idle/repulsion motion instead of a glossy loop.
- No large headline over the light 3D tiles; caption uses a dark backing for contrast.
- Idle motion is allowed only in the visible, opted-in creative scene. Reduced
  motion and mobile static mode retain a matching scene poster.

## Current direction: visual overhaul

This section supersedes the initial warm-paper/lime specification below. Current
tokens live in styles/overhaul.css, imported after the retained baseline styles.
The user explicitly requested closer Lusion proportions and a stronger site-wide
interaction system. Source observations and limits are in REFERENCE_COMPARISON.md.

- DM Sans Variable, weight 400; display tracking around -0.025 to -0.04em rather
  than the previous -0.075em. IBM Plex Mono is reserved for utility labels.
- Canvas #f0f1fa, ink #101114, cobalt #164dff, scene #10131b. No lime surfaces.
- 5vw gutters, hero statement 2.5vw/1.1 on desktop, expansive 52vw media stage.
- Native dialog navigation; pill controls, 12-18px media corners, no nested cards.
- SVG arrows, close marks, dots and registration marks. No emoji or text glyph icons.
- Entrance: 0.8/1.1s editorial sequences. Section reveals: 0.85s, power3.out,
  once per section. These are creative storytelling timings, not UI control delays.
- Menu: 250ms open, 200ms close, 50ms link stagger; CSS arrow feedback 200ms.
- Project hover: artwork scale and title/arrow movement; subtle scroll parallax.
- Pointer water shading uses a 192x108 damped height field with fine-pointer and
  reduced-motion gating. No interception of clicks or replacement of native cursor.
- Native links handle document navigation. Cross-document CSS View Transitions
  were removed after a reproduced history/preference error. GSAP owns section
  choreography; reduced motion disables movement.
- Current static art is working-form.jpg, an export of the redesigned live scene.

## Initial specification (historical, superseded)

## Direction

An editorial portfolio about connecting parts into useful experiences. Large,
deliberate typography and a modular sculpture carry the identity. Real work and
readable content remain the focus. Lusion informs precision and restraint, not
branding, layouts, proprietary assets, or exact interactions.

## Typography

- Manrope Variable: single sans family for display, headings, copy, and controls.
- IBM Plex Mono regular: restrained captions, section numbers, and metadata.
- Fonts are self-hosted through Fontsource; no Google Fonts runtime dependency.
- Display uses fluid sizes and negative tracking; prose uses 1.65 line-height.
- Uppercase is limited to short metadata. Long text remains sentence case.

## Color and surfaces

| Token | Value | Role |
| --- | --- | --- |
| paper | #f2f1eb | Main canvas |
| ink | #191b16 | Text, dark section |
| muted | #606257 | Supporting copy on paper |
| lime | #d2ff5a | Signature art and contact surface |
| line | #d1d2c8 | Structural separators |
| white | #fafaf6 | Reserved light surface |

Project studies use sand, muted green, rose, and dark ink. These are placeholder
art directions, not claims about the brands' official visual identities.

## Layout and spacing

- Maximum page width: 1800px. Gutters: fluid 22–80px.
- Section spacing: fluid 80–150px. Main breakpoint: 700px.
- Project index: two columns desktop, one mobile; no nested card shells.
- Header navigation stays visible at mobile sizes; no custom overlay menu.
- Corners are square by default. Pill treatment is reserved for primary actions.
- No scroll interception, global cursor effects, glows, or decorative backgrounds.

## Components and states

Header, footer, arrow, project poster, and project card are shared Astro components.
Navigation uses ordinary links; current pages use aria-current. Every page has a
skip link and visible focus. Contact uses mailto; no nonfunctional contact form.
External project links identify new tabs. Static study art remains when project
media is absent. 404 is a designed route.

## Motion policy

- Frequent interactions: instant state changes or 160ms color feedback.
- Named UI transition properties only; no transition: all.
- Shared ease-out: cubic-bezier(0.23, 1, 0.32, 1), from the installed animate skill.
- The signature sculpture explains modular assembly and responds to input; it
  does not spin perpetually. Pointer response is damped and interruptible.
- GSAP maps native scroll to sculpture orientation with a scrubbed value. This
  is a creative scene, not a UI entrance; it does not delay navigation or reading.
- No staged text reveals or route loaders in the foundation. Content is visible.
- Reduced motion uses a WebP export of the actual sculpture; simple UI feedback does not require
  movement. Coarse pointers get the static view with an opt-in 3D button.

## Validation still required

Physical touch devices, Safari, screen-reader review, project imagery, and final
scene feel/performance. Emulation is evidence of layout behavior, not device proof.
