export interface GeneratorItem {
  id: string;
  type: "comment" | "caption";
  title: string;
  description: string;
  artist: "PERTH" | "SANTA" | "DUO";
  category: string;
  brand: string;
  initials: string;
  badgeStyle: "black" | "red" | "light";
  url: string;
}

export interface SiteConfig {
  brandTitle: string;
  fullNames: string;
  heroSubtitle: string;
  heroImage: string;
  footerCredit: string;
  instagramUrl: string;
  twitterUrl: string;
}

export const SITE_CONFIG: SiteConfig = {
  brandTitle: "PERTHSANTA",
  fullNames: "PERTH TANAPON & SANTA PONGSAPAK",
  heroSubtitle: "A curated hub of Instagram comment and caption generators built to support Perth Tanapon & Santa Pongsapak.",
  heroImage: "/perthsanta-hero.jpg",
  footerCredit: "PERTHSANTA ENGAGEMENT HUB",
  instagramUrl: "",
  twitterUrl: "",
};

export const ARTISTS = ["ALL", "PERTH", "SANTA", "DUO"] as const;

export const CATEGORIES = [
  "ALL",
  "FASHION",
  "BEAUTY",
  "FOOD & BEVERAGE",
  "MEDIA & BRANDS",
  "SERIES",
];

export const GENERATORS: GeneratorItem[] = [
  {
    id: "1",
    type: "comment",
    title: "Perth Tanapon — Food & Beverage Campaign",
    description: "Supportive comments for Perth's food & drink brand posts.",
    artist: "PERTH",
    category: "FOOD & BEVERAGE",
    brand: "PERTH TANAPON",
    initials: "PT",
    badgeStyle: "black",
    url: "",
  },
  {
    id: "2",
    type: "comment",
    title: "Santa Pongsapak — Food & Beverage Campaign",
    description: "Sweet & energetic comments for Santa's food & drink posts.",
    artist: "SANTA",
    category: "FOOD & BEVERAGE",
    brand: "SANTA PONGSAPAK",
    initials: "SP",
    badgeStyle: "red",
    url: "",
  },
  {
    id: "3",
    type: "comment",
    title: "PerthSanta Duo — Series & Event Comments",
    description: "Engagement comments for joint appearances and series.",
    artist: "DUO",
    category: "SERIES",
    brand: "PERTHSANTA",
    initials: "PS",
    badgeStyle: "light",
    url: "",
  },
];
