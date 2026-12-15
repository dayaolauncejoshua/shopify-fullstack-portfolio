import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './romy-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const romyPreview: ProjectMedia = {
  ...thumbnails['romy'], type: 'image',
  alt: 'ROMY homepage opening with storefront navigation and its landing-page composition.',
};

export const romyMedia: ProjectMedia[] = [
  {
    ...assets.hero, type: 'image',
    alt: 'ROMY Ardent campaign page: the storefront navigation above a wide red editorial image.',
    caption: 'Ardent campaign page', layout: 'full',
  },
  {
    ...assets.cover, type: 'image',
    alt: 'The opening of the Ardent campaign, showing a wide banner followed by two editorial panels.',
    caption: 'Ardent / Campaign layout', layout: 'half',
  },
  {
    ...assets['forever-campaign'], type: 'image',
    alt: 'The Forever campaign page with a woodland banner and a paired-image editorial section.',
    caption: 'Forever / Campaign layout', layout: 'half',
  },
  {
    ...assets.campaigns, type: 'image',
    alt: 'ROMY Campaigns & Films archive displaying Forever, its short film and Ardent entries.',
    caption: 'Campaigns & films archive', layout: 'half',
  },
  {
    ...assets.stories, type: 'image',
    alt: 'ROMY Stories archive with four editorial entries and their introductory descriptions.',
    caption: 'Stories archive', layout: 'half',
  },
  {
    ...assets['founder-notes'], type: 'image',
    alt: 'Notes from the Founder archive with its seven captured entries arranged in an editorial grid.',
    caption: 'Founder Notes / Editorial archive', layout: 'full',
  },
  {
    ...assets['mega-menu'], type: 'image',
    alt: 'The open OUR WORLD mega menu with editorial navigation and four visual previews.',
    caption: 'OUR WORLD / Mega menu', layout: 'full',
  },
  {
    ...assets.film, type: 'image',
    alt: 'The Forever short-film page with a landscape player poster and film credits, captured as a screenshot.',
    caption: 'Forever / Film page screenshot', layout: 'full',
  },
  {
    ...assets.homepage, type: 'image',
    alt: 'ROMY homepage capture showing the seasonal campaign banner, storefront navigation and product grid.',
    caption: 'Homepage / Storefront context', layout: 'half',
  },
  {
    ...assets.location, type: 'image',
    alt: 'Location-based ROMY browsing prompt with delivery-country selection and a continue-browsing action.',
    caption: 'Location-based browsing / Captured prompt', layout: 'half',
  },
];
