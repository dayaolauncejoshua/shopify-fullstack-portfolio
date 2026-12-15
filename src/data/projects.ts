import { romyMedia, romyPreview } from './romy.ts';
import { sceMedia, scePreview } from './sce.ts';
import { solenneMedia, solennePreview } from './solenne.ts';
import { veldanMedia, veldanPreview } from './veldan.ts';
import { oltanMedia, oltanPreview } from './oltan.ts';
import { kervoMedia, kervoPreview } from './kervo.ts';
import { merrowMedia, merrowPreview } from './merrow.ts';
import { maisonMedia, maisonPreview } from './maison.ts';
import { avenMedia, avenPreview } from './aven.ts';
import { issueMedia, issuePreview } from './issue.ts';
import { montrealMedia, montrealPreview } from './montreal.ts';
import { montrealRollout } from './montreal-rollout.ts';
import { lexarMedia, lexarPreview } from './lexar.ts';
import { bionovaMedia, bionovaPreview } from './bionova.ts';

export type ProjectCategory = 'Commerce' | 'Applications';
export interface RolloutStore {
  name: string;
  domain: string;
  url?: string;
  suppliedUrl?: string;
}
export interface ProjectMedia {
  src: string;
  alt: string;
  type: 'image' | 'video';
  width: number;
  height: number;
  poster?: string;
  captions?: string;
  srcSet?: string;
  fullSrc?: string;
  caption?: string;
  layout?: 'full' | 'half';
  headerTone?: 'light' | 'dark';
}
export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  scope: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  tone: 'sand' | 'green' | 'rose' | 'ink';
  featured?: boolean;
  url?: string;
  attribution?: string;
  showAttribution?: boolean;
  media: ProjectMedia[];
  preview?: ProjectMedia;
  mediaIntro?: string;
  rolloutStores?: RolloutStore[];
  contentStatus: 'documented-scope';
}

// Source: ../references/Projects.docx; CRM context also in DAYAO RESUME.pdf.
// Veldan background selector: confirmed by the user with supplied screenshots, 2026-12-13.
// Only supplied screenshots populate media. Empty entries retain labeled studies.
export const projects: Project[] = [
  {
    slug: 'romy', title: 'ROMY — The Brand', shortTitle: 'ROMY', category: 'Commerce',
    scope: 'Editorial experience · Existing storefront development',
    description: 'An editorial approach to commerce. Reusable publishing tools, considered navigation and responsive media for ROMY’s Shopify storefront.',
    responsibilities: ['Developed editable, reorderable editorial templates and campaign layouts.', 'Built blog archives and article templates, and refined typography, spacing and responsive layouts.', 'Developed the OUR WORLD mega menu and improved store search.', 'Optimized image and video delivery with lazy loading, media prioritization and device-specific delivery.', 'Implemented responsive Vimeo embeds, posters and viewport playback with reduced-motion support.', 'Fixed location-based purchase restrictions for eligible international customers.'],
    technologies: ['Shopify', 'Vimeo', 'Responsive media'], tone: 'sand', featured: true,
    url: 'https://romythebrand.com', attribution: 'Delivered through RAD. Responsibilities listed here describe my contribution.',
    showAttribution: false, // Temporarily hidden at the user's request; retain source context.
    preview: romyPreview, media: romyMedia,
    mediaIntro: 'Campaign layouts, editorial archives, navigation and location-based browsing from the existing ROMY storefront.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'senior-care-essentials', title: 'Senior Care Essentials', shortTitle: 'Senior Care\nEssentials', category: 'Commerce',
    scope: 'Subscriptions · Shopify development',
    description: 'A connected purchasing flow for a one-time alarm product and recurring monitoring. Development across product selections, subscriptions, forms and merchant handover.',
    responsibilities: ['Developed responsive Shopify sections in Liquid, JavaScript, HTML and CSS.', 'Implemented an alarm purchase flow with monthly and annual monitoring subscriptions using Shopify Selling Plans.', 'Worked on cart validation and subscription purchase terms.', 'Resolved conflicting contact-form submissions while preserving Shopify’s native CAPTCHA, and added inline disclaimers for mobile layouts.', 'Tested selections, cart totals, recurring charges and checkout on desktop, iPhone and Android.', 'Configured GA4 and Search Console, and prepared staff documentation for subscription orders through draft invoices and customer-completed checkout.'],
    technologies: ['Shopify Liquid', 'JavaScript', 'Selling Plans', 'GA4', 'Search Console'], tone: 'green', featured: true,
    url: 'https://seniorcareessentials.com.au', attribution: 'Delivered through RAD. Responsibilities listed here describe my contribution.',
    showAttribution: false, // Temporarily hidden at the user's request; retain source context.
    preview: scePreview, media: sceMedia,
    mediaIntro: 'Supplied captures of the storefront, product selection, call-back form, monthly and annual checkout, and merchant purchase-option workflow. Personal details are permanently redacted. Prices reflect the captured screens.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'solenne-living', title: 'Solenne Living', shortTitle: 'Solenne\nLiving', category: 'Commerce',
    scope: 'Complete Shopify storefront',
    description: 'A complete storefront implementation, bringing together store layout, product pages, theme customization and a responsive visual presentation.',
    responsibilities: ['Developed the complete Shopify storefront, including store layout and product pages.', 'Customized the theme and implemented responsive layouts.', 'Created AI-generated product and brand imagery.'],
    technologies: ['Shopify', 'Theme customization', 'AI-generated imagery'], tone: 'rose', featured: true,
    url: 'https://solennelivingapparel.com', preview: solennePreview, media: solenneMedia,
    mediaIntro: 'Supplied screenshots of the homepage, clothing collection, Our story page and shopping bag. Captures show the existing storefront; displayed prices reflect the captured screens.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'lead-automation', title: 'Multi-tenant CRM & Lead Automation', shortTitle: 'From inquiry\nto action.', category: 'Applications',
    scope: 'Full-stack development · AI integration',
    description: 'A multi-tenant construction CRM connecting lead capture, conversational AI, WhatsApp messaging and the workflows that follow an inquiry.',
    responsibilities: ['Built React and TypeScript interfaces with Vite, and backend functionality with Node.js and Express.', 'Worked with PostgreSQL and Drizzle ORM.', 'Integrated conversational AI for inquiry analysis, qualification and information extraction, with human handoff.', 'Developed real-time WhatsApp Business messaging, scheduling, automated follow-ups and reminders.', 'Worked on analytics, subscriptions and administrative tools.', 'Used Claude Code and Codex for development assistance while reviewing and testing generated code.'],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Drizzle', 'OpenAI', 'Anthropic', 'WhatsApp Business', 'WebSockets'],
    tone: 'ink', media: [], contentStatus: 'documented-scope',
  },
  {
    slug: 'ai-media', title: 'AI-Powered Media Generation', shortTitle: 'Media,\nprogrammed.', category: 'Applications',
    scope: 'Full-stack applications · Generative media',
    description: 'Web applications for configurable image and video generation, connecting frontend workflows, backend services and media output management.',
    responsibilities: ['Developed user-configurable AI image and video workflows.', 'Created reusable programmatic video compositions with Remotion.', 'Integrated generative AI services across frontend workflows and backend APIs.', 'Connected media processing and output management, including Google Veo 3 video generation.'],
    technologies: ['Remotion', 'Generative AI APIs', 'Google Veo 3'], tone: 'ink', media: [], contentStatus: 'documented-scope',
  },
  {
    slug: 'veldan', title: 'Veldan', shortTitle: 'Veldan', category: 'Commerce', scope: 'Complete Shopify storefront',
    description: 'A Shopify storefront built from scratch, including storefront development and AI-generated product imagery.',
    responsibilities: ['Built the Shopify storefront from scratch.', 'Created AI-generated product imagery.', 'Implemented a background color selector with black, white and red options.'], technologies: ['Shopify', 'AI-generated imagery'],
    url: 'https://shopveldan.com', tone: 'sand', preview: veldanPreview, media: veldanMedia,
    mediaIntro: 'Selected crops of the three homepage background options, collection browsing, About page and contact form with its captured product guide. The background color selector is part of my storefront contribution.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'oltan', title: 'Oltan', shortTitle: 'Oltan', category: 'Commerce', scope: 'Complete Shopify storefront',
    description: 'A Shopify storefront built from scratch, with store layout, theme customization and product imagery.',
    responsibilities: ['Built the storefront and store layout.', 'Customized the theme and implemented product imagery.'], technologies: ['Shopify', 'Theme customization'],
    url: 'https://shopoltan.com', tone: 'green', preview: oltanPreview, media: oltanMedia,
    mediaIntro: 'Homepage, collection browsing, product details, shopping bag and support pages from the Oltan storefront.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'kervo-collective', title: 'Kervo Collective', shortTitle: 'Kervo\nCollective', category: 'Commerce', scope: 'Complete Shopify storefront',
    description: 'A Shopify storefront built from scratch, with storefront customization and AI-generated visual assets.',
    responsibilities: ['Built and customized the Shopify storefront.', 'Created AI-generated visual assets.'], technologies: ['Shopify', 'AI-generated imagery'],
    url: 'https://kervocollective.com', tone: 'ink', preview: kervoPreview, media: kervoMedia,
    mediaIntro: 'Running imagery, apparel browsing, shopping bag and support pages from the Kervo storefront.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'merrow-supply', title: 'Merrow Supply', shortTitle: 'Merrow\nSupply', category: 'Commerce', scope: 'Complete Shopify storefront',
    description: 'A Shopify storefront built from scratch, including layout and visual implementation.',
    responsibilities: ['Built the Shopify storefront from scratch.', 'Implemented the layout and visual presentation.'], technologies: ['Shopify'],
    url: 'https://merrowsupply.com', tone: 'sand', preview: merrowPreview, media: merrowMedia,
    mediaIntro: 'Everyday goods, collection browsing, brand presentation and shopping support from the Merrow Supply storefront.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'maison-vera', title: 'Maison Vera', shortTitle: 'Maison\nVera', category: 'Commerce', scope: 'Complete Shopify storefront',
    description: 'A Shopify storefront built from scratch, including theme customization and product/store imagery.',
    responsibilities: ['Built the Shopify storefront and customized its theme.', 'Implemented product and store imagery.'], technologies: ['Shopify', 'Theme customization'],
    url: 'https://shopmaisonvera.com', tone: 'rose', preview: maisonPreview, media: maisonMedia,
    mediaIntro: 'Selected homepage compositions, collection browsing, brand story, shopping bag and contact views from the Maison Vera storefront.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'aven-and-co', title: 'Aven & Co.', shortTitle: 'Aven\n& Co.', category: 'Commerce', scope: 'Complete Shopify storefront',
    description: 'A Shopify storefront built from scratch, including storefront structure and visual implementation.',
    responsibilities: ['Built the Shopify storefront structure.', 'Implemented the visual presentation.'], technologies: ['Shopify'],
    url: 'https://avencostandard.com', tone: 'sand', preview: avenPreview, media: avenMedia,
    mediaIntro: 'Selected homepage compositions, collection filters, product presentation and empty shopping bag with its captured style assistant from the Aven & Co. storefront.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'issue-no', title: 'ISSUE NO.', shortTitle: 'ISSUE\nNO.', category: 'Commerce', scope: 'Complete Shopify storefront · Brand concept',
    description: 'A Shopify storefront built from scratch, with a clothing subscription-inspired concept and visual direction.',
    responsibilities: ['Built the Shopify storefront from scratch.', 'Developed a clothing subscription-inspired brand concept and visual direction.'], technologies: ['Shopify'],
    url: 'https://theissueno.com', tone: 'green', preview: issuePreview, media: issueMedia,
    mediaIntro: 'Campaign compositions, editorial sections, product presentation, FAQ and shopping bag from the ISSUE NO. storefront.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'montreal-peptides', title: 'Montreal Peptides', shortTitle: 'Montreal\nPeptides', category: 'Commerce', scope: 'Existing storefront · UI/UX refinement',
    description: 'UI refinements, calculator and contact-page development for an existing Shopify storefront, alongside leadership of a shared-theme rollout across 80 stores.',
    responsibilities: ['Developed the peptides calculator.', 'Developed the contact page.', 'Led the adaptation and rollout of a shared Shopify theme across 80 stores.', 'Refined typography, spacing, styling and page presentation.', 'Improved responsive behavior.', 'Implemented the free reconstitution solution promotion included with every order.'], technologies: ['Shopify', 'Ecommerce UX', 'Responsive design'],
    url: 'https://montrealpeptides.com', tone: 'sand', featured: true, preview: montrealPreview, media: montrealMedia,
    mediaIntro: 'Selected views of the existing storefront, with the calculator and contact page shown first among the supporting screens.',
    rolloutStores: montrealRollout,
    contentStatus: 'documented-scope',
  },
  {
    slug: 'lexar-peptides', title: 'Lexar Peptides', shortTitle: 'Lexar\nPeptides', category: 'Commerce', scope: 'Existing storefront · Cart UX',
    description: 'Cart and promotional UX refinements for an existing ecommerce storefront.',
    responsibilities: ['Improved the existing cart/storefront UX.', 'Worked on promotional elements, including a free product on every order.'], technologies: ['Ecommerce UX', 'Cart experience'],
    url: 'https://lexarontario.com/', tone: 'green', preview: lexarPreview, media: lexarMedia,
    mediaIntro: 'Selected views of the Lexar Ontario storefront, with product options and the promotional cart shown together.',
    contentStatus: 'documented-scope',
  },
  {
    slug: 'bionova-florida', title: 'Bionova Florida', shortTitle: 'Bionova\nFlorida', category: 'Commerce',
    scope: 'Existing storefront · iOS responsiveness',
    description: 'Targeted mobile layout fixes for an existing ecommerce storefront, addressing sections that displayed correctly on Android but had responsiveness issues on iOS.',
    responsibilities: ['Fixed mobile responsiveness issues across multiple sections of the existing storefront on iOS devices, resolving layout differences from Android.'],
    technologies: ['Responsive design', 'iOS compatibility'],
    url: 'https://bionovaflorida.com/', tone: 'ink', preview: bionovaPreview, media: bionovaMedia,
    mediaIntro: 'Selected homepage views from the existing storefront. These desktop captures provide project context; my contribution focused on iOS responsiveness.',
    contentStatus: 'documented-scope',
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
