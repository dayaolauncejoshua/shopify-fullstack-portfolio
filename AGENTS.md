# Launce Portfolio

## Scope and source of truth

This is an independent application. Do not edit or import application code from
`../lusion-clone/`. Professional content comes from `../references/DAYAO RESUME.pdf`
and `../references/Projects.docx`. Visual inspiration comes from
`../references/lusion.co-DESIGN.md`, interpreted critically.

This project's direction supersedes parent rules about preserving the clone's
Tailwind, fonts, or components. Do not add Tailwind or a component system by default.
Use the parent's selected No Slop UI guardrails, not upstream's dependency preferences.

## Architecture

- Astro owns static routes, metadata, navigation, and all important content.
- React owns the isolated Working Form experience; keep essential UI outside it.
- One typed content source and one dynamic route serve all project entries.
- CSS custom properties define the visual system. Extend existing tokens.
- GSAP coordinates scene/scroll values. CSS handles simple UI feedback.
- Do not install competing motion, rendering, or component libraries.
- No backend, deployment, analytics, or public publishing without an actual requirement.

## Content integrity

- Title: Shopify Specialist & Full-Stack Developer. Do not claim professional
  WebGL specialization, seniority, or architecture credentials from this site's visuals.
- 20+ Shopify stores and leadership of 10 people are resume claims.
- Distinguish complete builds from work on existing stores and team contributions.
- No fabricated screenshots, outcomes, clients, testimonials, dates, or metrics.
- Typographic project studies are placeholders, explicitly labeled as such.
- Do not infer functioning subscriptions for ISSUE NO. or invent private app URLs.

## Creative and implementation standards

- Current approved overhaul: cool off-white, black, cobalt blue, medium-weight
  geometric typography, expansive media and restrained rounded media corners.
- Keep the shell uncapped with responsive gutters. The Interface Field uses
  individually animated matte page/code/node tiles; visible idle motion is
  explicitly requested. Preserve pause, offscreen stopping and static fallbacks.
- Avoid glass panels, card wrappers everywhere, glows, decorative gradients,
  automatic carousels and scroll interception. The requested pointer ripple field
  is allowed; never replace the native cursor or obscure essential content.
- Keep native anchors and semantic navigation. No animation may gate content.
- Do not add decorative ordinal labels such as 01/02 to menus, projects or sections.
  Use descriptive titles; reserve numbers for real content such as dates and counts.
- Preserve visible, reversible native-scroll choreography for section titles,
  project rows and developer artwork; keep the middle of each viewport pass readable.
  Use shared label tokens rather than returning metadata to miniature thin type.
- Title reveals animate individual characters; background routes draw and retract
  along their paths. Keep the transparent header, stable Menu/Close trigger,
  animated dot orientation, current-page indicator and real Resume action.
- Use installed `../.agents/skills/animate/SKILL.md` for relevant motion work and
  `../.agents/skills/review-animations/SKILL.md` for requested motion review.
- Respect reduced motion and fine-pointer gating. Pause rendering offscreen or
  when hidden. Provide static fallback and context-error recovery.
- Dispose owned GPU resources and cancel observers, listeners, and animation work.
- Never run global ScrollTrigger cleanup from an individual component.
- Test meaningful changes; distinguish automated checks from actual device checks.

## Documentation

Maintain PROJECT_STATUS.md, DESIGN_SYSTEM.md, PROJECT_CONTENT.md, and
TECHNICAL_DECISIONS.md when implementation or important decisions change.
Do not mark later phases complete without evidence.
