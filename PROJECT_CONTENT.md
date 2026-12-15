# About skill emphasis and temporary collaboration visibility

2026-12-16: the user requested hiding the Collaboration note on ROMY and Senior
Care Essentials for now. Retain the RAD wording in the typed project data and
set showAttribution=false on these two entries; omit the whole row from rendered
HTML. Contribution lists and existing-storefront/subscription scopes remain
unchanged. This user preference supersedes earlier visible-attribution notes.

About toolkit skill names are enlarged and use the main text color so visitors
can scan them easily. Existing categories and skill content are unchanged.

# Deployment setup

The user approved Cloudflare hosting connected to the existing public GitHub
repo so main-branch pushes can rebuild and deploy. Site content is unchanged.
Repository configuration is ready and the first Cloudflare deployment succeeded
at https://portfolio.launce-dayao.workers.dev after the user-requested personal
URL rename. The existing Worker identity/deployment is preserved. GitHub
integration is now active: GitHub reports a successful Workers Builds: portfolio
check on main. Future changes should be checked against the corresponding build.

# Portfolio implementation credit

2026-12-15: added a shared footer line identifying this site's actual stack:
Astro, React, TypeScript, Three.js (React Three Fiber) and GSAP. These technologies
are confirmed by package.json and the implementation. Keep this separate from
the broader personal skills; do not imply this Astro site uses Shopify/Tailwind.

# Repository preparation

Only the standalone portfolio application is intended for the requested GitHub
push. The sibling source references and old clone are excluded by folder scope.
No personal material from external profile pages is added. The supplied resume
remains unchanged; its existing integrity test now uses the original's recorded
hash so the private reference directory is not needed in a checkout.

# Homepage skills update

2026-12-15: added the user-requested Shopify CLI skill to the commerce capability.
The shared source renders it in both the homepage skills and About toolkit.
Enlarged homepage skill labels without adding proficiency levels or claims.

# Professional profile links

2026-12-15: the user supplied their GitHub, Upwork and OnlineJobs profile URLs.
Add them alongside the existing LinkedIn profile on About and in the shared
footer. Preserve the exact supplied destinations, including the Upwork share
query. No external profile biography, rates, account status or other personal
information is imported. Email remains the main contact action.

# About - user interview

Profile photo: the user supplied 27e3603f-32f2-47b5-b6f8-3c875dcf5646.png for their
portrait. It replaces the About initials graphic. Use the complete square image
without retouching or inferred personal details. The original remains unchanged;
the local source is src/assets/launce-dayao.png.

Education follow-up: the user confirms 2021-2025 for BS Information Technology
Major in Mobile and Web Technologies, Pangasinan State University - Urdaneta City
Campus. The About entry uses these exact degree/campus names. The date separator
uses an HTML en-dash entity to avoid shell encoding changing it to a question mark.
The degree appears under a separate Education heading after work experience.

2026-12-15: rewrote the About introduction and story using the user's answers.
Publish the professional path from finding programming difficult to enjoying
building software, the initial interest in cybersecurity (not a credential),
direct Shopify client work, research/documentation before implementation,
occasional AI explanations for unfamiliar concepts, and open communication as
both a lead and member. The user values the effort put into every project and
wants to deepen existing skills while learning useful tools. Gaming since
childhood and travel are the only added personal interests.

Keep sensitive background circumstances out of public copy and avoid expanding
the interview into private biographical details. The page works for employers,
clients and collaborators without claiming availability or specific job targets.
Existing resume-based roles, dates, education and toolkit remain. The About
leadership statistic is replaced by concrete teamwork behaviors. No new
credentials, outcomes, employment history or elapsed-experience claim is added.

# General homepage experience wording

2026-12-15: the user requested removing the 20+ stores and 10-person leadership
callouts in favor of general language. The homepage now says: "I've built Shopify
stores across different niches and contribute as both a team lead and a team
member." The delivery capability also describes lead/member contributions
without a numeric team-size claim. The supplied resume and project-specific
responsibilities are unchanged. All 13 supplied storefront card previews now
show equally sized 16:10 opening viewports, with original source/crop provenance
recorded in public/projects/homepage-thumbnails.sources.json.

# Bionova Florida - user-confirmed contribution

2026-12-15: the user supplied bionovaflorida.com_.png and identified their role as
fixing mobile responsiveness on iOS across sections that were compatible with
Android. Publish this as targeted work on an existing storefront, without
inferring complete authorship, particular code changes, a platform or measurable
results. Link to https://bionovaflorida.com/. The supplied desktop screenshot
provides visual context rather than an iOS before-and-after demonstration.
Three selected views show the homepage opening, best sellers and catalog; source
hashes and crop rectangles are in public/projects/bionova-florida/sources.json.

At the user's request, homepage featured work now contains ROMY, Senior Care
Essentials, Solenne Living and Montreal Peptides. CRM stays in All Projects and
retains its labeled study until app screenshots are available. Thirteen
storefronts now have supplied homepage previews; earlier 12-store notes below
describe the preceding revision.

# Project-card imagery update

All 12 storefronts with supplied imagery use their homepage opening as the preview, with accurate homepage alt text. Each thumbnail fills its natural-ratio frame edge to edge with no added padding. ROMY cards use the actual homepage instead of the Ardent campaign. Other former artwork/detail covers are replaced by complete opening compositions. No responsibilities, achievements or gallery ordering change. Projects without supplied screenshots retain their labeled typographic studies.

# Project content

## Lexar Peptides - supplied Lexar Ontario screenshots

2026-12-15: the user identified these four lexarontario.com captures as Lexar
Peptides project imagery: homepage, All Products collection, Benzyl Alcohol
product options and AOD-9604 with its cart open. Selected crops replace the
project's typographic placeholder in the index and case. The gallery shows
product options and cart together, then collection browsing. Keep the existing
documented responsibilities: existing cart/storefront UX improvements and
promotional elements including a free product on every order. No new complete
build, laboratory verification, review, discount-mechanics or performance claim
is inferred from the screenshots. Exact input files and delivery crops are
recorded in public/projects/lexar-peptides/sources.json.

## Rollout directory - supplied stores and corrected destinations

2026-12-14: the user supplied 79 paired store names and domain links. Together
with Montreal, the case-study store, these form the 80-store rollout directory.
All 80 store identities/domains are unique. Preserve PC/ARL labels as supplied.
The user corrected San Francisco (initially pointing to Chicago) to
https://sanfranciscopeptides.com/ and Rochester (initially a Shopify subdomain)
to rochesterpeptides.com, linked using HTTPS. Raw initial destinations remain in
the source data for those two entries but are not used as visitor links.

The Montreal case now includes a collapsed, alphabetized domain directory with
store-name context and no extra screenshots or invented individual project
descriptions. No additional responsibilities, results or brand ownership are
inferred. The existing 80-store leadership claim remains user-confirmed.
This supersedes the earlier recommendation/pending-URL notes below.

## Montreal Peptides - user-confirmed scope and supplied media

Follow-up: the promotional contribution specifically covers the free
reconstitution solution included with every order. The contribution and cart
caption now identify this feature. A compact rollout section with selected store
links and an expandable complete directory is recommended; URLs have not yet
been supplied, so no store list or additional rollout UI is published.

2026-12-14: the user confirms developing the peptides calculator and contact page,
and leading a completed shared Shopify theme rollout across 80 stores. Published
wording: "Led the adaptation and rollout of a shared Shopify theme across 80
stores." This supplements Projects.docx and keeps the existing-storefront scope.
It does not claim 80 distinct designs, original theme authorship or sole delivery.
Shopify is confirmed by this user update; no additional implementation library,
calculator formula, sales outcome or technical validation is inferred.

All six supplied Montreal screenshots are represented by focused crops: homepage,
calculator, contact, product, cart drawer and first collection row. Supporting
calculator/contact and product/cart views are paired; collection stays wide.
Exact filenames, original hashes, dimensions, crops and responsive variants are
in public/projects/montreal-peptides/sources.json. Originals remain unchanged.
Storefront prices, product/laboratory statements and reviews are captured image
content. CRM, AI media and Lexar remain the entries awaiting supplied imagery.


## Compact screenshot presentation

User update on 2026-12-14: use ROMY's mixed full/paired screenshot layout across
the newer project cases. Oltan, Kervo, Merrow, Maison Vera, Aven & Co. and ISSUE NO.
now pair supporting screens, retaining selected full-width compositions. Maison
and ISSUE NO. reorder supporting screens to form coherent pairs. All supplied
images, crops, captions, contribution claims and larger-image links are preserved;
this is a presentation change only. Existing ROMY, SCE, Solenne and Veldan pairs
remain. Mobile keeps the existing single-column reading order.

## ISSUE NO. supplied media

User update on 2026-12-14: theissueno.com_ (1).png and
theissueno.com_cart_country=CA.png now supply the ISSUE NO. preview and gallery.
The long homepage is divided into its captured opening, Monthly Edit, approach,
texture, purchase presentation, field notes and details/FAQ sections. The cart
shows one item and its complete open guide. Displayed prices, region and purchase
choices reflect the captured state. No new subscription-development, tested
recurring-billing, checkout, AI-imagery or chat claim is inferred. Existing build
and subscription-inspired concept responsibilities stay unchanged. Source hashes,
dimensions, exact crops and variants are in public/projects/issue-no/sources.json;
original files remain unchanged.

## Aven & Co. supplied media

User update on 2026-12-14: three supplied Aven & Co. screenshots now populate
the preview and case gallery. Homepage opening, editorial and hoodie spotlight
crops share the supplied long-filename homepage capture. The collection shows
its first complete row and filtering controls. The cart is explicitly an empty
bag with the captured style assistant. These images add no chat-development,
checkout, AI-imagery or outcome claims; existing structure/visual contributions
remain unchanged. Exact source filenames, dimensions, hashes and crop records
are retained in public/projects/aven-and-co/sources.json. Originals are untouched.

## Maison Vera supplied media

2026-12-14: five user-supplied homepage, collection, cart, point-of-view and contact
captures now supply the Maison Vera preview and case gallery. Homepage/editorial
crops emphasize visual implementation; collection, story, bag and contact crops
show the documented storefront. The open guide is shown as captured, not a new
chat-implementation claim. Existing complete-build/theme/imagery responsibilities
stay unchanged. Exact source filenames (including maison-veyra in the collection
filename), hashes and crop bounds are retained in public/projects/maison-vera/sources.json.

## Current personal mark

2026-12-14: user approved either LJD or LJ and supplied a geometric-logo style
reference. The implemented symbol uses LJ. The user specified the existing
website palette: cobalt, charcoal and off-white, with no reference colors. Removed the LJD / The Join nickname
from the loader and current SVG labels; the loader has no visible text. Launce
Joshua Dayao remains the full professional identity, with the existing role and
project claims unchanged. This is a personal mark, not a new company or credential.

## Current loader copy

2026-12-14: removed numerical loading text and the Skip animation action at the
user's request. Visible loader copy is limited to LJD / The Join. Screen-reader
preparation status remains; no progress percentage is presented or calculated.
This change adds no professional claims and supersedes earlier count descriptions.

## Loader presentation update

2026-12-14: user requested slower, more readable loader motion. The LJD identity
now receives a longer first-load assembly and reveal; route changes stay shorter.
Ready and its count still represent settled preparation units, not a timer or
claimed download measurement. This presentation change adds no professional claims.

## Source of truth

- `../references/DAYAO RESUME.pdf`: both pages inspected.
- `../references/Projects.docx`: all project text inspected.
- `../references/lusion.co-DESIGN.md`: visual reference only.
- The attached master instructions establish the project brief.
- User update on 2026-12-13: Veldan's background color selector contribution and
  six storefront screenshots (black, white, red, collection, About, contact/chat).
- User update on 2026-12-14: six Oltan storefront screenshots and removal of the
  repeated third-person screenshot-credit paragraph from the galleries.
- User update on 2026-12-14: five Kervo storefront screenshots, page-navigation
  animation and shared button refinements. These UX changes add no work claims.
- User update on 2026-12-14: four Merrow Supply screenshots and a personal LJD
  identity/loader request. No additional project responsibilities were supplied.

## Profile

Launce Joshua Dayao — Shopify Specialist & Full-Stack Developer.
La Union, Philippines. Supporting strengths: technical leadership, AI integrations,
ecommerce UX, application development, and AI-assisted workflows.

Resume claims: 20+ Shopify stores built and launched; leadership of a 10-person
team. Do not add financial, conversion, traffic, or performance metrics.

Experience is listed as freelance/agency-based Shopify Specialist / Technical
Lead (September 2025–Present), and freelance/team-based Full Stack Developer /
AI-Assisted Software Engineer (July 2025–Present). These dates reproduce the resume;
confirm ongoing status before launch. Education: BSIT, Pangasinan State University;
completion status and dates are unspecified.

## Content architecture

Dark mode is a site presentation preference, available from the header on every
route. It follows the device unless a visitor selects light/dark, then remembers
that choice. Project media and professional content do not change with the theme;
additional project imagery remains pending beyond the supplied ROMY, Senior
Care Essentials, Solenne Living, Veldan, Oltan, Kervo, Merrow Supply, Maison Vera, Aven & Co. and ISSUE NO. screenshots.

Merrow Supply uses four supplied homepage, collection, About and support captures.
Focused crops retain the main interfaces and the complete open support guide.
Existing complete Shopify build, layout and visual implementation contributions
are unchanged. No new AI-imagery, chat, outcomes or agency claim is inferred.
Source hashes/crops live in public/projects/merrow-supply/sources.json.

LJD / The Join is an original personal identity concept based on Launce Joshua
Dayao's initials. The name refers to connected strokes and development/integration;
it is not a separate company, professional credential or uniqueness guarantee.

Kervo uses all five supplied homepage, two collection, cart and support captures.
The two collection sources provide different crops. Homepage, collection browsing,
running apparel, order summary and the open support guide are visible. Existing
complete-storefront/customization and AI-generated visual-asset contributions
remain unchanged; no new chat implementation, outcome or agency claim is inferred.
Source hashes and crop records live in public/projects/kervo-collective/sources.json.

Oltan uses the six supplied homepage, collection, product, About, cart and support
screenshots. Crops prioritize the actual storefront interfaces and preserve the
open guide panel. Existing complete-storefront/theme/product-imagery scope stays
unchanged; the screenshots do not establish additional responsibilities.

Galleries no longer include the universal third-person screenshot-supplier note.
Keep public copy direct and descriptive. Actual contribution and collaboration
details remain in each case study; source hashes/crops are recorded in the media
manifests and internal documentation.

Veldan's user-confirmed contribution includes a background color selector with
black, white and red options. Six supplied sources support curated homepage,
collection, About and contact/chat crops. Gallery links open larger versions of
the chosen crops. Existing AI-generated product imagery and complete-build claims
stay unchanged. No additional responsibility for the captured guide is inferred.

Solenne Living uses four supplied captures: homepage, clothing collection, Our
story and shopping bag. Card and lead crops are derived from the homepage; the
gallery retains all four full pages. Existing scope includes a complete Shopify
storefront, theme customization and AI-generated product/brand imagery. No agency
attribution or additional achievements are inferred from these screenshots.

Senior Care Essentials uses six user-supplied captures: homepage, product selection,
contact form, monthly checkout, annual checkout and merchant purchase-option views.
Personal identity, email, shipping-address and cardholder regions are permanently
redacted. Captured amounts are historical screenshot content, not a current-price
claim. Screenshots illustrate the existing documented scope; no responsibilities,
outcomes or metrics are inferred from them. Brand imagery belongs to the storefront.

Project-card cursor feedback is a presentation enhancement on homepage/index
previews only. It changes no image pixels, captions, source attribution, project
claims or links. Card metadata remains outside the moving image layer; case-study
lead/gallery screenshots remain static and readable.

The menu exposes the existing source Resume PDF through a standalone Resume panel;
its contact panel links to the documented email address. There is no Labs claim
or newsletter signup. Character animation uses full accessible heading labels and
restores the original text in reduced motion; it changes no professional content.

Heading word masks are a reversible enhancement; authored text and whitespace
remain accessible, with original markup restored for reduced motion. Decorative
code brackets and routed connections express development/integration visually;
they are not screenshots, system diagrams or evidence of additional experience.
Missing project media remains explicitly labeled as pending. Larger categories and
disclosures do not change project scope or attribution.

`src/data/profile.ts` holds profile and capabilities. `src/data/projects.ts` holds
typed project records: slug, name, category, scope, description, responsibilities,
technologies, URL, attribution, media, and content status. Public copy is scoped to
documented contributions. `media` supports image/video dimensions, alt text, and
video posters, responsive sources, captions and gallery placement. ROMY, Senior
Care Essentials, Solenne Living, Veldan, Oltan, Kervo, Merrow Supply, Maison Vera, Aven & Co. and ISSUE NO. have supplied screenshots; other project
media arrays remain empty.

### ROMY image sources

Nine user-supplied screenshots from the ROMY storefront populate `src/data/romy.ts`
through the generated `romy-media.json`. Ardent supplies the project card and wide
case lead. Gallery crops cover Ardent/Forever campaigns, campaign and story
archives, Founder Notes, OUR WORLD navigation, the film page, homepage/product grid
and location prompt. Captions identify captured pages/features without implying
photography, design ownership, measured outcomes or additional development scope.
The Vimeo page is a static screenshot, not an embedded or downloaded film.

`public/projects/romy/sources.json` records original filenames, dimensions, hashes,
crop coordinates and responsive outputs. The PNG originals stay in Downloads;
only optimized WebP crops and the manifest ship with the site. All nine originals
are used. Screenshots can open at the largest supplied crop size in a new tab.

## Project records

| Project | Scope and technologies/disciplines | URL/status |
| --- | --- | --- |
| ROMY — The Brand | Editorial templates, reorderable blocks, campaigns, blog/archive/article pages, navigation/search, responsive media, Vimeo, regional purchase fixes. RAD collaboration. | https://romythebrand.com |
| Senior Care Essentials | Liquid/JavaScript sections, alarm + monthly/annual monitoring, Selling Plans, cart/terms, CAPTCHA, checkout/device QA, GA4/Search Console, staff guides. RAD collaboration. | https://seniorcareessentials.com.au |
| Solenne Living | Complete Shopify store, layout, product pages, customization, responsive delivery, AI-generated brand/product imagery. | https://solennelivingapparel.com |
| CRM / Lead Automation | Multi-tenant construction CRM; React/TypeScript/Vite, Node/Express, PostgreSQL/Drizzle, OpenAI/Anthropic, WhatsApp, real-time workflows, qualification, handoff, scheduling, follow-ups, analytics/admin. | No public URL documented |
| AI Media Generation | Configurable image/video applications, Remotion compositions, generative APIs including Google Veo 3, media processing/output management. | No public names or URLs documented |
| Veldan | Complete Shopify build; AI-generated product imagery. | https://shopveldan.com |
| Oltan | Complete Shopify build; layout, customization, product imagery. | https://shopoltan.com |
| Kervo Collective | Complete Shopify build; customization, AI-generated visuals. | https://kervocollective.com |
| Merrow Supply | Complete Shopify build; layout/visual implementation. | https://merrowsupply.com |
| Maison Vera | Complete Shopify build; customization, store/product imagery. | https://shopmaisonvera.com |
| Aven & Co. | Complete Shopify build; structure and visuals. | https://avencostandard.com |
| ISSUE NO. | Complete Shopify build; subscription-inspired clothing concept/direction. No functioning subscription integration claimed. | https://theissueno.com |
| Montreal Peptides | Existing Shopify storefront UI/UX, typography, spacing, responsive/promotional refinements; calculator and contact-page development; led shared-theme adaptation and completed rollout across 80 stores (user-confirmed 2026-12-14). | https://montrealpeptides.com |
| Lexar Peptides | Existing cart/storefront UX and free-product promotion refinements. Platform-specific technologies not supplied. | https://lexarontario.com/ |

All scopes are documented. ROMY, Senior Care Essentials, Solenne Living, Veldan,
Oltan, Kervo, Merrow Supply, Maison Vera, Aven & Co. and ISSUE NO. have supplied screenshots. Remaining project media
and measured outcome evidence remain pending. The live
websites have not been checked for current state or availability. A named domain
does not establish sole authorship. Do not duplicate the standalone CRM heading
in Projects.docx as a second application.

## Priority

Presentation uses descriptive titles and categories without decorative ordinal
labels in menus, project previews, case headers or capabilities. Actual dates,
documented professional metrics and project counts remain unchanged.

Featured: ROMY, Senior Care Essentials, Solenne Living, CRM. Supporting application:
AI media generation. Other commerce projects remain available in the full index.
Ranking reflects documented scope, not commercial success or verified aesthetics.

## Missing before public launch

- Screenshot/recording assets and descriptions for remaining projects, and final
  publication rights for project media.
- Project dates, agency attribution details, individual versus team ownership.
- Current URL availability, actual outcomes, and any approved measured evidence.
- Private app names/demo permissions and sanitized architecture material.
- Confirmation of current job dates, leadership wording, and education status.
- Final personal brand preferences, contact visibility, social share image, domain.

The supplied resume is available as a local PDF download. Confirm that its contact
information should remain public before deployment. No other personal documents
are exposed through the site.
