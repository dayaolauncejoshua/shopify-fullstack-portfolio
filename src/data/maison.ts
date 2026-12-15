import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './maison-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const maisonPreview: ProjectMedia = {
  ...thumbnails['maison-vera'], type: 'image',
  alt: 'Maison Vera homepage opening with centered navigation and fashion campaign imagery.',
};

export const maisonMedia: ProjectMedia[] = [
  {
    ...assets.hero, type: 'image', layout: 'full', headerTone: 'light',
    alt: 'Maison Vera homepage opening with centered brand navigation, An everyday less ordinary typography and fashion imagery.',
    caption: 'Homepage / Opening composition',
  },
  {
    ...assets.collection, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'The considered edit collection with its introduction, sorting control and first row of clothing, bag and scarf products.',
    caption: 'Collection / The considered edit',
  },
  {
    ...assets.cart, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Shopping bag showing Column trousers, quantity controls, an order note, order summary and yellow checkout action.',
    caption: 'Shopping bag / Order summary',
  },
  {
    ...assets.editorial, type: 'image', layout: 'full', headerTone: 'dark',
    alt: 'The art of getting dressed homepage section pairing editorial typography with a model wearing black trousers and a cream shirt.',
    caption: 'Homepage / Editorial presentation',
  },
  {
    ...assets.about, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Our point of view page with the Maison Vera brand introduction and collection link.',
    caption: 'Our point of view / Brand story',
  },
  {
    ...assets.contact, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Maison Vera contact form with the open boutique guide panel, suggested topics and message controls as captured.',
    caption: 'Contact / Boutique guide',
  },
];
