import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './kervo-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';
export const kervoPreview: ProjectMedia = {
  ...thumbnails['kervo-collective'], type: 'image',
  alt: 'Kervo homepage opening with lime navigation, running imagery and the Move with intent heading.',
};
export const kervoMedia: ProjectMedia[] = [
  { ...assets.hero, type: 'image', layout: 'full', headerTone: 'dark',
    alt: 'Kervo homepage with lime and charcoal navigation, running imagery and the Move with intent heading.',
    caption: 'Homepage / Active systems' },
  { ...assets.collection, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'All apparel collection with category links, size, color and availability filters, sort control and four products.',
    caption: 'Collection / Filters and apparel grid' },
  { ...assets.running, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'A closer collection crop showing running tops, shorts, a half-zip layer and a hooded shell.',
    caption: 'Collection / Running apparel' },
  { ...assets.cart, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Kervo shopping bag with a training T-shirt, quantity controls, order note and order summary.',
    caption: 'Shopping bag / Order summary' },
  { ...assets.contact, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Kervo support page with its open automated store-guide panel, suggested questions and message input.',
    caption: 'Support / Store guide' },
];
