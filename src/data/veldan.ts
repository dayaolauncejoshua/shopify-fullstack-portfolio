import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './veldan-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const veldanPreview: ProjectMedia = {
  ...thumbnails['veldan'], type: 'image',
  alt: 'Veldan homepage opening in red with navigation, large wordmark and the opening product row.',
};

export const veldanMedia: ProjectMedia[] = [
  {
    ...assets.red, type: 'image', layout: 'full', headerTone: 'dark',
    alt: 'Veldan homepage in its red background option, showing the wordmark, color selector and opening product row.',
    caption: 'Homepage / Red background option',
  },
  {
    ...assets.white, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Matching Veldan homepage crop with its white background option and red typography.',
    caption: 'Background selector / White option',
  },
  {
    ...assets.black, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Matching Veldan homepage crop with its black background option, red wordmark and light utility text.',
    caption: 'Background selector / Black option',
  },
  {
    ...assets.collection, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Collection page crop showing category links, size and color filters, sort control and the first three clothing items.',
    caption: 'Collection / Filters and product row',
  },
  {
    ...assets.about, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'About page crop with the Familiar, reconsidered. heading, brand introduction and collection link.',
    caption: 'About / Brand introduction',
  },
  {
    ...assets.contact, type: 'image', layout: 'full', headerTone: 'dark',
    alt: 'Contact page crop with empty message fields and the open Veldan product-guide chat panel.',
    caption: 'Contact / Form and captured product guide',
  },
];
