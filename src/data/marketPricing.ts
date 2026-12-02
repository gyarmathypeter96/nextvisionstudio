import { euro, managedSocialPackages, monthlyContentPackages } from "./monthlyContentPackages";
import { sprint as express } from "./contentSprint";

// Alternative budgets are owner-supplied illustrations, not surveyed averages.
// Editing-only work must never be presented as filming plus account management.
export const nextVisionPrices = [
  {
    id: "monthly-videos",
    title: "Monthly short videos",
    price: `From ${euro(monthlyContentPackages[0].price)}`,
    vat: "",
    unit: "Per month",
    description: "Monthly planning, filming at your business and edited videos ready to post. Full Monthly Content and Growth Video include a half day shoot. You publish the videos.",
    tiers: monthlyContentPackages.map(plan => ({ name: plan.name, label: `${plan.videos} short videos`, price: euro(plan.price), featured: plan.featured })),
    href: "/#content-packages",
    linkLabel: "Compare production packages",
  },
  {
    id: "managed-social",
    title: "Monthly content with social media management",
    price: `From ${euro(managedSocialPackages[0].price)}`,
    vat: "",
    unit: "Per month",
    description: "Planning, filming, photography, captions, publishing and a monthly report. Full House also includes monthly strategy.",
    tiers: managedSocialPackages.map(plan => ({ name: plan.name, label: `${plan.videos} videos + ${plan.photos} photos · ${plan.posts} posts`, price: euro(plan.price), featured: false })),
    href: "/social-media-content-creation-dublin/#social-packages",
    linkLabel: "Compare managed social packages",
  },
  {
    id: "content-express",
    title: "Content Express",
    price: euro(express.price),
    vat: "",
    unit: "One-off",
    description: `${express.videos} videos and ${express.photos} photos from one morning at your Dublin business, delivered within 72 hours with captions and a posting calendar.`,
    href: "/content-express/",
    linkLabel: "Explore Content Express",
  },
  {
    id: "half-day",
    title: "Half day shooting",
    price: "€250",
    vat: "",
    unit: "Per filming session",
    description: "A half day filming session. Edited videos are priced separately.",
  },
  {
    id: "full-day",
    title: "Full day shooting",
    price: "€450",
    vat: "",
    unit: "Per filming day",
    description: "A full day filming session. Edited videos are priced separately.",
  },
  {
    id: "ad-creative",
    title: "4 short videos for ads",
    price: "€500",
    vat: "",
    unit: "Per video production package",
    description: "4 short videos created for paid social ads. Ad spend and campaign management are separate.",
  },
];

export const marketPricingExamples = [
  {
    item: "Half day shooting",
    price: "Approx. €500",
    unit: "Illustrative filming budget",
    nextvisionPrice: "€250",
    nextvision: "Half day shooting. Editing is separate.",
  },
  {
    item: "Full day shooting",
    price: "Approx. €900",
    unit: "Illustrative filming budget",
    nextvisionPrice: "€450",
    nextvision: "Full day shooting. Editing is separate.",
  },
  {
    item: "Monthly content: 8 short videos with basic editing",
    price: "Approx. €1,500 / month",
    unit: "Illustrative monthly content budget",
    nextvisionPrice: `${euro(monthlyContentPackages[1].price)} / month`,
    nextvision: "Full Monthly Content: content planning, a half day shoot and 8 edited short videos. Publishing and account management are separate.",
  },
  {
    item: "Full social media content and management",
    price: "Approx. €2,000 to €3,000 / month",
    unit: "Illustrative managed content budget",
    nextvisionPrice: `${euro(managedSocialPackages[2].price)} / month`,
    nextvision: "Full House includes monthly strategy, 12 videos and 8 photos, with captions, publishing and a monthly report.",
  },
];
