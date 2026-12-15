import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './bionova-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const bionovaPreview: ProjectMedia = {
  ...thumbnails['bionova-florida'], type: 'image',
  alt: 'Bionova Florida homepage opening with navigation and a coastal blue product banner.',
};

export const bionovaMedia: ProjectMedia[] = [
  { ...assets.hero, type: 'image', layout: 'full', headerTone: 'light',
    alt: 'Bionova Florida homepage with announcement bars, navigation and the coastal product banner.',
    caption: 'Homepage / Existing storefront' },
  { ...assets.bestsellers, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Bionova homepage best-seller section with four product previews and purchase options.',
    caption: 'Homepage / Best-seller layout' },
  { ...assets.catalog, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Bionova homepage catalog section with search, two rows of products and a View all action.',
    caption: 'Homepage / Catalog layout' },
];
