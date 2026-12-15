import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './solenne-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const solennePreview: ProjectMedia = {
  ...thumbnails['solenne-living'], type: 'image',
  alt: 'Solenne Living homepage opening with navigation, editorial typography and layered clothing imagery.',
};

export const solenneMedia: ProjectMedia[] = [
  {
    ...assets.hero, type: 'image', layout: 'full', headerTone: 'light',
    alt: 'Solenne Living homepage opening with cream navigation, Good clothes. Better days. heading and layered apparel imagery.',
    caption: 'Homepage / Opening composition',
  },
  {
    ...assets.homepage, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Full Solenne Living homepage capture with editorial imagery, featured clothing, category links and footer.',
    caption: 'Homepage / Full storefront capture',
  },
  {
    ...assets.collection, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'The everyday uniform collection page with twelve clothing items, product details, refinement action and sort control.',
    caption: 'Collection / Product browsing',
  },
  {
    ...assets.story, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Our story page with the Clothes to make a little life in. heading, introductory copy and collection action.',
    caption: 'Our story / Brand page',
  },
  {
    ...assets.cart, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Shopping bag with an apparel item, quantity controls, order summary, optional order note and checkout action.',
    caption: 'Shopping bag / Cart and order summary',
  },
];
