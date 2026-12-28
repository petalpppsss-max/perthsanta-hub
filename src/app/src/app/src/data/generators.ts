export interface GeneratorItem {
  id: string;
  type: "comment" | "caption";
  title: string;
  description: string;
  category: string;
  brand: string;
  initials: string;
  badgeStyle: "black" | "red" | "light";
  url: string;
}

export const SITE_CONFIG = {
  brandTitle: "PERTHSANTA",
  fullNames: "PERTH TANAPON & SANTA PONGSAPAK",
  heroSubtitle: "A curated hub of Instagram comment and caption generators built to support Perth Tanapon & Santa Pongsapak.",
  heroImage: "/perthsanta-hero.jpg",
  footerCredit: "PERTHSANTA ENGAGEMENT HUB",
  instagramUrl: "https://instagram.com",
  twitterUrl: "https://x.com",
};

export const CATEGORIES = [
  "ALL",
  "PERTH",
  "SANTA",
  "DUO / SERIES",
  "FASHION & BEAUTY",
  "FOOD & BEVERAGE",
  "MEDIA & BRANDS",
];

export const GENERATORS: GeneratorItem[] = [
  {
    id: "1",
    type: "comment",
    title: "Perth Tanapon — Solo IG Comment Generator",
    description: "Supportive & stylish comments for Perth's solo posts.",
    category: "PERTH",
    brand: "PERTH TANAPON",
    initials: "PT",
    badgeStyle: "black",
    url: "",
  },
  {
    id: "2",
    type: "comment",
    title: "Santa Pongsapak — Solo IG Comment Generator",
    description: "Energetic & sweet comments for Santa's solo updates.",
    category: "SANTA",
    brand: "SANTA PONGSAPAK",
    initials: "SP",
    badgeStyle: "red",
    url: "",
  },
  {
    id: "3",
    type: "comment",
    title: "PerthSanta Duo & Series — Comment Generator",
    description: "Engagement comments for joint appearances, events, and series.",
    category: "DUO / SERIES",
    brand: "PERTHSANTA",
    initials: "PS",
    badgeStyle: "light",
    url: "",
  },
  {
    id: "4",
    type: "caption",
    title: "PerthSanta Fashion & Magazine Caption Generator",
    description: "Instagram caption ideas for editorial shoots and brand events.",
    category: "FASHION & BEAUTY",
    brand: "PERTHSANTA",
    initials: "FB",
    badgeStyle: "black",
    url: "",
  },
];
