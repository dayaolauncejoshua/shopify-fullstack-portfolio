# Hero stack marks

The hero displays documented tools and technologies, not endorsements or brand
partnerships. The tag shapes, simulation and layout are original project code.

- Simple Icons 16.40.0: Shopify, HTML5, CSS, JavaScript, TypeScript, React, Node.js,
  PostgreSQL, Tailwind CSS. https://github.com/simple-icons/simple-icons
- Lobe Icons static SVG 1.107.0: Claude Code, Codex, OpenAI.
  https://github.com/lobehub/lobe-icons

Only the selected SVG files are vendored in public/icons/stack/. No icon package
was installed as a runtime dependency. Exact per-icon sources, upstream metadata
and version records are in public/icons/stack/sources.json. Re-fetch intentionally
with scripts/fetch-stack-icons.mjs (network required).

Library license copies: public/licenses/simple-icons.txt (CC0),
public/licenses/lobe-icons.txt (MIT). Simple Icons' library license does not
override individual icon licenses or brand trademark rules. Per-icon metadata is
retained where supplied. Marks identify the tools used; ownership remains with
the respective brands. Original paths are preserved; monochrome rendering uses
contrasting ink on the matte tag faces.

The SVGs are decoded locally to a shared canvas texture atlas with high-resolution
marks and readable names. Geometry and texture are disposed on teardown. All
names also appear in accessible HTML. Reduced motion/mobile use the exported
matching scene poster, with no runtime icon requests required in static mode.
