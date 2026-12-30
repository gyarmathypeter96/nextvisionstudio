export const SITE_NAME = "NextVision Studio";
export const SITE_URL = "https://www.nextvisionstudio.com";
export const CONTACT_EMAIL = "hello@nextvisionstudio.com";
export const CONTACT_PHONE = "+353 89 479 7055";
export const CONTACT_PHONE_E164 = "+353894797055";
export const GTM_CONTAINER_ID = "GTM-PL34N8WF";
// Meta dataset the "Solutions Engineering Team" ad account can use for ads.
// The GTM container separately loads pixel 657703057386611; GTM's
// fbq("track", ...) calls reach every initialised pixel, so both get events.
export const META_AD_PIXEL_ID = "663546966795433";
export const GA4_MEASUREMENT_ID = "G-KNFH3LFFLY";
export const ANALYTICS_HOSTS = ["www.nextvisionstudio.com", "nextvisionstudio.com"];
// Service coverage is not a claim that the business has an office in each town.
// Matches the service area on the Google Business Profile.
export const SERVICE_AREAS = ["Dublin", "North Dublin", "Balbriggan", "Swords", "Malahide", "Donabate", "Portmarnock"];
export const SERVICE_AREA_TEXT = "Serving Dublin and North Dublin, including Balbriggan, Swords and Malahide.";
export const AREA_SERVED_SCHEMA = SERVICE_AREAS.map((name) => ({ "@type": "Place", name }));
export const FOUNDER_NAME = "Peter Gyarmathy";
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const FOUNDER_ID = `${SITE_URL}/#peter-gyarmathy`;

// Google Maps listing, which shows the star rating and reviews.
// Official Ask for reviews link verified in the Business Profile on 25 Oct 2026.
export const GOOGLE_REVIEW_REQUEST_URL = "https://g.page/r/CeqNk_hiVaxOEBM/review";
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=5668999914518187498";
// Checked on the Business Profile on 30 December 2026. Update when reviews change.
export const GOOGLE_RATING = { value: "5.0", count: 4 };

// Official profiles of the business, used for schema.org sameAs and footer links.
export const SOCIAL_PROFILES = [
  { label: "Instagram", href: "https://www.instagram.com/nextvisionstudio/" },
  { label: "Facebook", href: "https://www.facebook.com/218946454645781" },
  { label: "TikTok", href: "https://www.tiktok.com/@gyarmathypter" },
  { label: "Google Maps", href: "https://www.google.com/maps?cid=5668999914518187498" },
];
