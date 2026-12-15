import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './montreal-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const montrealPreview: ProjectMedia = {
  ...thumbnails['montreal-peptides'], type: 'image',
  alt: 'Montreal Peptides homepage opening with navigation and red molecular hero artwork.',
};

export const montrealMedia: ProjectMedia[] = [
  { ...assets.hero, type: 'image', layout: 'full', headerTone: 'light',
    alt: 'Montreal Peptides homepage opening with promotional announcements, navigation and red molecular hero artwork.',
    caption: 'Homepage / Storefront presentation' },
  { ...assets.calculator, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Peptides Calculator page showing selection controls, custom-value options and its captured numerical results.',
    caption: 'Peptides calculator / Selection and results interface' },
  { ...assets.contact, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Contact page with a red typographic panel alongside live-chat information and instructions for opening the contact widget.',
    caption: 'Contact / Support page development' },
  { ...assets.product, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'GHK-Cu product page with image thumbnails, variant options, captured promotional panel and add-to-cart controls.',
    caption: 'Product / Options and promotional presentation' },
  { ...assets.cart, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Open cart drawer over the product page with three captured items, quantity controls, promotion, totals and checkout action.',
    caption: 'Cart / Free reconstitution solution promotion' },
  { ...assets.collection, type: 'image', layout: 'full', headerTone: 'light',
    alt: 'All Products collection heading, availability and price filters, sorting and the first complete row of four products.',
    caption: 'Collection / Product browsing' },
];
