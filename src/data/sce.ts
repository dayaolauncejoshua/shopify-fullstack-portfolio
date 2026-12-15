import thumbnails from './homepage-thumbnails.json' with { type: 'json' };
import assets from './sce-media.json' with { type: 'json' };
import type { ProjectMedia } from './projects';

export const scePreview: ProjectMedia = {
  ...thumbnails['senior-care-essentials'], type: 'image',
  alt: 'Senior Care Essentials homepage opening with navigation, service introduction and caregiver imagery.',
};

export const sceMedia: ProjectMedia[] = [
  {
    ...assets.hero, type: 'image', layout: 'full', headerTone: 'light',
    alt: 'Senior Care Essentials homepage showing navigation, the personal alarm introduction and service feature summaries.',
    caption: 'Homepage / Storefront context',
  },
  {
    ...assets.product, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Tagger personal alarm product page with its image gallery, one-time product charge and monthly monitoring selection.',
    caption: 'Product / Alarm and monitoring selection',
  },
  {
    ...assets.contact, type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Request-a-call-back page with empty contact fields and information about calling hours.',
    caption: 'Contact / Call-back form',
  },
  {
    ...assets['checkout-monthly'], type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Captured checkout with a one-time alarm and recurring monthly monitoring. Personal details are redacted.',
    caption: 'Monthly monitoring / Checkout · personal details redacted',
  },
  {
    ...assets['checkout-annual'], type: 'image', layout: 'half', headerTone: 'light',
    alt: 'Captured checkout with a one-time alarm and recurring annual monitoring. Personal details are redacted.',
    caption: 'Annual monitoring / Checkout · personal details redacted',
  },
  {
    ...assets['subscriptions-admin'], type: 'image', layout: 'full', headerTone: 'light',
    alt: 'Two Shopify draft-order views showing the purchase-option menu and monthly monitoring plan. Staff identity is redacted.',
    caption: 'Merchant workflow / Draft-order purchase option · identity redacted',
  },
];
