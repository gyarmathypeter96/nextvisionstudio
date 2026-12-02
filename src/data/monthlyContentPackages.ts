// Monthly production and managed packages approved on 2 December 2026.
export const euro = (amount: number) => `€${amount.toLocaleString("en-IE")}`;

export const monthlyContentPackages = [
  {
    id: "starter",
    name: "Starter Video",
    price: 490,
    videos: 4,
    filming: "Filming at your business",
    description: "A focused start for your business on social media.",
    cta: "Choose Starter",
    featured: false,
  },
  {
    id: "monthly",
    name: "Full Monthly Content",
    price: 790,
    videos: 8,
    filming: "Half day filming at your business",
    description: "A steady flow of content, without planning every post yourself.",
    cta: "Choose Monthly Content",
    featured: true,
  },
  {
    id: "growth",
    name: "Growth Video",
    price: 990,
    videos: 12,
    filming: "Half day filming at your business",
    description: "More videos to share more of what your business does.",
    cta: "Choose Growth",
    featured: false,
  },
] as const;

export const managedSocialPackages = [
  { name: "Starter", price: 790, videos: 4, photos: 4, posts: 8, strategy: false },
  { name: "Grow", price: 1090, videos: 8, photos: 8, posts: 16, strategy: false },
  { name: "Full House", price: 1390, videos: 12, photos: 8, posts: 20, strategy: true },
] as const;
