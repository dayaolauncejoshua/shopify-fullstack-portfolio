# Live reference comparison — visual overhaul

## 2026-12-13 - menu and header refinement inspection

Used fresh private, visible Edge contexts at 1440x1000, exercised hover, open,
close and wheel scrolling on both sites, and captured intermediate states in
outputs/refinement/before/. Live reference captures confirm the stacked navigation,
newsletter and Labs panels, Home indicator, Close control and unblurred content.
The local comparison showed its earlier single blurred dialog and solid scrolled
header. Captures were not sampled at a guaranteed frame rate, so exact curves or
durations are not claimed. Our rise/fall choreography follows the user's described
feel with original GSAP timing. Contact and Resume replace the reference's
newsletter and Labs functionality for this professional portfolio.

## 2026-12-13 - scroll inspection

Used fresh private, visible Playwright/Edge contexts at 1440x1000 and actual wheel
input in both directions on https://lusion.co/ and the running local portfolio.
Captures in outputs/scroll/before/ show the reference's large cobalt ribbon and
skewed reel surface during the return scroll. The local project cards were static
on return because their entrance used once:true. Local metadata measured 11px,
weight 400, IBM Plex Mono before this revision.

Lusion's document reports window.scrollY=0 despite visibly changing compositions;
do not use that reading to claim it did not scroll. We observed transformed visual
content, not the implementation of its scrolling engine. Exact timings, shader
behavior and physical-device frame rate were not established. New local motion
uses native scroll, original SVG developer artwork and reversible GSAP timelines.

Inspected at 1440 x 1000 with Playwright/Edge. Local before screenshot and live
reference screenshots are in ignored `outputs/reference/`. Original clone untouched.

## What was verified

The first reference visit remained behind the preloader. A second visit waited
for natural clearance (45-second upper bound); the loader cleared without DOM
modification. Computed fonts: Aeonik, IBMPlexMono, LusionMono. Hero h1 at this
viewport: 36px, weight 400, line-height 39.6px, normal tracking, x=403px,
width=523px. The prior local h1 was 134px, weight 500, tracking about -10px.

Playwright exercised menu button clicks, pointer movement, homepage scrolling,
navigation to /projects, project scrolling and pointer hover. Captures confirm a
90%-width scene and project media, dark immersive imagery and cool light canvas.
The project hover capture shows the first thumbnail blurred. Timing curves were
not measured. Menu clicks ran but expanded-panel screenshots were inconsistent;
the supplied user screenshot is the evidence for its expanded composition.
No claim is made that the live trailing-water implementation was reverse engineered.

## Changes resulting from the comparison

- Replace the warm-paper/acid-lime, split oversized-title composition.
- Use the observed 5% side margins, much lighter heading weights, moderate hero
  statement scale, a wide dark media stage and larger subsequent section titles.
- Native accessible modal navigation with staggered links and compact contact area.
- Animate project titles/arrows and artwork scale on fine-pointer hover; scroll
  reveals and linked artwork parallax across the page, not only in the hero.
- Keep our own modular geometry; cobalt/ivory materials, stronger pointer response,
  and expanded scroll-driven rotation replace the small isolated lime sculpture.
- Add a low-resolution height-field ripple trail. It shades simulated surface
  normals on a transparent Canvas 2D overlay; it does not refract the DOM.

## Typography and licensing

No licensed Aeonik or LusionMono files are supplied. Do not extract their hosted
fonts for redistribution. DM Sans Variable is the chosen geometric alternative,
with IBM Plex Mono utility type (the latter is confirmed in Lusion's loaded fonts).
DM Sans's installed Fontsource license is SIL Open Font License 1.1. Licenses for
both distributed families are copied to public/licenses/. Manrope is no longer used.

References: https://lusion.co/ and https://github.com/googlefonts/dm-fonts

## Remaining evidence limits

Software WebGL/headless Chromium cannot establish physical-device performance or
Safari behavior. Project posters remain labeled studies until approved project
screenshots arrive. This is a substantial original adaptation, not a claim of
pixel equivalence or independently awarded design quality.
