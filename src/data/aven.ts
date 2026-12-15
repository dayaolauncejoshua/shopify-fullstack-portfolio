import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './aven-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const avenPreview: ProjectMedia = {
  ...thumbnails['aven-and-co'], type: 'image',
  alt: 'Aven and Co. homepage opening with navigation, peach Off Duty panel and apparel model.',
};

export const avenMedia: ProjectMedia[] = [
  { ...assets.hero, type: 'image', layout: 'full', headerTone: 'dark',
    alt: 'Aven & Co. homepage opening with brand navigation, a peach Off Duty text panel and a model wearing a black tee.',
    caption: 'Homepage / Off Duty' },
  { ...assets.collection, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Find your rotation collection with sorting, category, size, colour, availability and price controls beside three apparel products.',
    caption: 'Collection / Products and filtering' },
  { ...assets.editorial, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Peach homepage editorial section with Outside looks good on you typography and images of a peach crewneck and olive cargo trousers.',
    caption: 'Homepage / Editorial presentation' },
  { ...assets.spotlight, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Nightshift Heavyweight Hoodie spotlight pairing model imagery with product copy, price and a peach action button.',
    caption: 'Product spotlight / Nightshift hoodie' },
  { ...assets.cart, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Empty shopping bag with a collection link, newsletter section and complete open style-assistant panel as captured.',
    caption: 'Shopping bag / Empty state and style assistant' },
];
