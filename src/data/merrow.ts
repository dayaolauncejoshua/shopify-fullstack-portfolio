import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './merrow-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';
export const merrowPreview: ProjectMedia = {
  ...thumbnails['merrow-supply'], type: 'image',
  alt: 'Merrow Supply homepage opening with navigation, headline and everyday goods imagery.',
};
export const merrowMedia: ProjectMedia[] = [
  { ...assets.hero, type: 'image', layout: 'full', headerTone: 'dark',
    alt: 'Merrow Supply homepage with Good goods. Every day. typography, editorial product imagery and category navigation.',
    caption: 'Homepage / Everyday goods' },
  { ...assets.collection, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Products collection with availability and price filters, sorting and the first row of everyday goods.',
    caption: 'Collection / Products and filtering' },
  { ...assets.about, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Our approach page pairing the brand introduction with a charcoal overshirt, bottle and bag composition.',
    caption: 'Our approach / Brand presentation' },
  { ...assets.contact, type: 'image', layout: 'full', headerTone: 'dark',
    alt: 'Merrow Supply chat support page with its complete open shopping assistant panel and message controls.',
    caption: 'Support / Shopping guide' },
];
