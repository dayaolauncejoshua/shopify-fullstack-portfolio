import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './issue-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const issuePreview: ProjectMedia = {
  ...thumbnails['issue-no'], type: 'image',
  alt: 'ISSUE NO. homepage opening with navigation and Good clothes. New perspective. campaign.',
};

export const issueMedia: ProjectMedia[] = [
  { ...assets.hero, type: 'image', layout: 'full', headerTone: 'dark',
    alt: 'ISSUE NO. homepage opening with red announcement bar, brand navigation and Good clothes. New perspective. campaign composition.',
    caption: 'Homepage / Good clothes. New perspective.' },
  { ...assets.editorial, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'The Monthly Edit editorial section with overshirt imagery and A wardrobe. A point of view. typography.',
    caption: 'Editorial / The Monthly Edit' },
  { ...assets.texture, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Texture. Form. Feeling. editorial section over a close view of charcoal fabric and pocket stitching.',
    caption: 'Inside the edit / Texture and form' },
  { ...assets.approach, type: 'image', layout: 'full', headerTone: 'light',
    alt: 'Cream A different rhythm section presenting the storefront steps: choose a plan, make it yours and receive your edit.',
    caption: 'The approach / Storefront explanation' },
  { ...assets.purchase, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'The Everyday Edit presentation with garment imagery, Canada region selector, one-time and monthly purchase options, quantity and add-to-cart control as captured.',
    caption: 'The Everyday Edit / Purchase interface' },
  { ...assets.field, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Made for the in between campaign section showing a model walking through a concrete architectural setting.',
    caption: 'Field notes / Clothing in context' },
  { ...assets.faq, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Storefront billing, delivery and terms copy followed by a closed FAQ list headed Good to know.',
    caption: 'Details / Frequently asked questions' },
  { ...assets.cart, type: 'image', layout: 'half', headerTone: 'dark',
    alt: 'Shopping bag with one Everyday Edit item, quantity and subtotal, plus the complete captured clothing and subscription guide panel.',
    caption: 'Shopping bag / Selection and guide' },
];
