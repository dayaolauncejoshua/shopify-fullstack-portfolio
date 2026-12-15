import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './oltan-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const oltanPreview: ProjectMedia = {
  ...thumbnails['oltan'], type: 'image',
  alt: 'Oltan homepage opening with navigation, streetwear imagery and the Built off the standard heading.',
};

export const oltanMedia: ProjectMedia[] = [
  {
    ...assets.hero, type: 'image', layout: 'full', headerTone: 'light',
    alt: 'Oltan homepage with its search navigation, streetwear image, Built off the standard heading and clothing categories.',
    caption: 'Homepage / Opening layout',
  },
  {
    ...assets.collection, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'All clothing collection with category navigation, filter and sort controls, and the first four products.',
    caption: 'Collection / Browsing and product grid',
  },
  {
    ...assets.product, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Field pocket tee product page with a large garment image, size selector, quantity control, add-to-bag action and product details.',
    caption: 'Product / Field pocket tee',
  },
  {
    ...assets.cart, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Shopping bag containing a Splice long sleeve with quantity controls, subtotal and checkout action.',
    caption: 'Shopping bag / Cart summary',
  },
  {
    ...assets.about, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'About Oltan page with the Form follows movement introduction, fit information and collection link.',
    caption: 'About / Brand introduction',
  },
  {
    ...assets.contact, type: 'image', layout: 'full', headerTone: 'light',
    alt: 'Oltan support page with a contact section and an open store-guide panel showing its welcome message and input controls.',
    caption: 'Support / Contact and store guide',
  },
];
