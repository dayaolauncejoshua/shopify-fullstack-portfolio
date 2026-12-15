import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './lexar-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const lexarPreview: ProjectMedia = {
  ...thumbnails['lexar-peptides'], type: 'image',
  alt: 'Lexar Ontario homepage opening with navigation, Peptides with a record heading and purple archive graphic.',
};

export const lexarMedia: ProjectMedia[] = [
  { ...assets.hero, type: 'image', layout: 'full', headerTone: 'dark',
    alt: 'Lexar Ontario homepage opening with promotional announcement, navigation and a purple graphic hero.',
    caption: 'Homepage / Storefront presentation' },
  { ...assets.product, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Benzyl Alcohol product page with image thumbnails, concentration options, quantity and bundle selection, promotional panel and add-to-cart action.',
    caption: 'Product / Options and bundle presentation' },
  { ...assets.cart, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Open cart drawer over the AOD-9604 product page, showing free items, quantity controls, discounts, shipping and checkout totals.',
    caption: 'Cart / Free items and promotional UX' },
  { ...assets.collection, type: 'image', layout: 'full', headerTone: 'light',
    alt: 'All Products collection heading, category filters and the first complete row of three products with pricing and purchase actions.',
    caption: 'Collection / Category and product browsing' },
];
