/**
 * Portfolio media kit content — edit this file to update galleries and copy.
 * Media paths are relative to /public (e.g. "/portfolio/assets/lifestyle/prada.jpg").
 */

/** Click-to-play video for Lifestyle / Travel galleries (YouTube Shorts URL) */
export type PortfolioYoutubeVideoItem = {
  type: "youtube";
  /** Public YouTube Shorts link (e.g. https://youtube.com/shorts/VIDEO_ID) */
  url: string;
  title: string;
  subtitle: string;
  category: string;
  description?: string;
  /** Thumbnail shown until the user clicks play */
  poster: string;
  /** CSS object-position for the poster (e.g. keep bottom overlay text visible) */
  posterObjectPosition?: string;
  /** CSS filter brightness multiplier (1 = unchanged) */
  posterBrightness?: number;
  /** Play-state dim overlay opacity 0–1 (default 0.2 in the player) */
  posterOverlayOpacity?: number;
};

export type PortfolioImageItem = {
  type: "image";
  title: string;
  subtitle: string;
  category: string;
  description?: string;
  media: string;
};

export type PortfolioFileVideoItem = {
  type: "video";
  title: string;
  subtitle: string;
  category: string;
  description?: string;
  media: string;
  poster?: string;
};

export type PortfolioGalleryItem =
  | PortfolioYoutubeVideoItem
  | PortfolioImageItem
  | PortfolioFileVideoItem;

export type PhotosPortfolioItem = PortfolioImageItem & {
  gridSlot: "left" | "mid-top-left" | "mid-bottom" | "right";
};

export function isYoutubeVideoItem(
  item: PortfolioGalleryItem
): item is PortfolioYoutubeVideoItem {
  return item.type === "youtube";
}

export const portfolioAssets = {
  coverPhoto: "/portfolio/assets/cover-photo.png",
  whoWeArePhoto: "/portfolio/assets/who-we-are-photo.jpg",
  servicesPhoto: "/portfolio/assets/services-photo.jpg",
  processPhoto: "/portfolio/assets/process-photo.jpg",
  contactPhotoTopLeft: "/portfolio/assets/contact-photo-top-left.jpg",
  contactPhotoBottomRight: "/portfolio/assets/contact-photo-bottom-right.jpg",
  logo: "/logo.png",
} as const;

export const coverContent = {
  brand: "PASSAPORTERF",
  title: "Portfolio",
  eyebrow: "UGC CREATORS",
  year: "2027",
  category: "TRAVEL & LIFESTYLE",
  tagline: "Travel content, elevated.",
} as const;

export const whoWeAreContent = {
  heading: "WHO WE ARE",
  body:
    "We are a travel and lifestyle creator duo passionate about transforming exceptional experiences into captivating visual stories. Specializing in premium UGC, we create authentic, cinematic content for luxury hotels, destinations, and lifestyle brands that inspires audiences and elevates brand presence.",
  handle: "@PASSAPORTERF",
  signature: "RAFA & FÊ",
} as const;

export const whyPartnerContent = {
  statement:
    "Transforming exceptional experiences into authentic visual stories that inspire travelers and elevate brands.",
  heading: "WHY PARTNER WITH US",
  signature: "RAFA & FÊ",
} as const;

export const servicesContent = {
  leftHeading: "WHY\nPARTNER\nWITH US?",
  servicesHeading: "SERVICES",
  expertiseHeading: "OUR EXPERTISE",
  services: [
    "UGC Videos",
    "Drone Footage",
    "Hotel & Resort Content",
    "Reels & TikTok Videos",
    "Photography",
    "Voiceovers",
    "Scriptwriting",
    "Monthly Content Packages",
  ],
  expertise: [
    "Authentic storytelling",
    "Luxury-Inspired Visual Style",
    "Premium Content Production",
    "Travel Industry Expertise",
    "Efficient Content Delivery",
    "Multilingual Storytelling",
  ],
} as const;

/**
 * Lifestyle gallery — set `url` to a public YouTube Shorts link.
 */
export const lifestylePortfolio: PortfolioYoutubeVideoItem[] = [
  {
    type: "youtube",
    url: "https://youtube.com/shorts/6yP9dYkWPrY",
    title: "Prada",
    subtitle: "Unboxing",
    category: "FASHION",
    poster: "/portfolio/assets/lifestyle/prada.jpg",
  },
  {
    type: "youtube",
    url: "https://youtube.com/shorts/1Q0neFSIeXI",
    title: "WOW",
    subtitle: "Product Review",
    category: "BEAUTY",
    poster: "/portfolio/assets/lifestyle/wow.png",
  },
  {
    type: "youtube",
    url: "https://youtube.com/shorts/OjMDPfG5upQ",
    title: "Morena Rosa",
    subtitle: "Portuguese",
    category: "FASHION",
    poster: "/portfolio/assets/lifestyle/morena-rosa.png",
  },
  {
    type: "youtube",
    url: "https://youtube.com/shorts/DMGuMwDJD_0",
    title: "Dubai Perfume Shop",
    subtitle: "Product Showcase",
    category: "BEAUTY",
    poster: "/portfolio/assets/lifestyle/dubai-perfume-shop.png",
  },
];

/**
 * Travel gallery — set `url` to a public YouTube Shorts link.
 */
export const travelPortfolio: PortfolioYoutubeVideoItem[] = [
  {
    type: "youtube",
    url: "https://youtube.com/shorts/vjD1FgWtPuo",
    title: "Fire",
    subtitle: "Experience Storytelling",
    category: "RESTAURANT",
    poster: "/portfolio/assets/travel/dublin-fire.jpg",
    posterObjectPosition: "center bottom",
  },
  // Row 1 slots 2–4 — set `url` and `poster` when ready.
  {
    type: "youtube",
    url: "https://youtube.com/shorts/Q-aDjLFXuSg",
    title: "Grandior",
    subtitle: "Testimonial Video Content",
    category: "HOTEL",
    poster: "/portfolio/assets/travel/grandior-prague.png",
    posterObjectPosition: "50% 82%",
  },
  {
    type: "youtube",
    url: "https://youtube.com/shorts/4zdHrHSfRH0",
    title: "Omio",
    subtitle: "Voiceover Storytelling",
    category: "EXPERIENCE",
    poster: "/portfolio/assets/travel/omio.png",
  },
  {
    type: "youtube",
    url: "https://youtube.com/shorts/VLOkn8u691E",
    title: "Club Med",
    subtitle: "Experience Storytelling",
    category: "SKI HOTEL",
    poster: "/portfolio/assets/travel/club-med.png",
    posterObjectPosition: "50% 22%",
  },
  {
    type: "youtube",
    url: "https://www.youtube.com/shorts/u_xElmWrElE",
    title: "Royal Caribbean",
    subtitle: "Experience Storytelling",
    category: "CRUISE",
    poster: "/portfolio/assets/travel/royal-caribbean.jpg",
  },
  {
    type: "youtube",
    url: "https://youtube.com/shorts/b5uO55Ny6ss",
    title: "The Ivy",
    subtitle: "Testimonial Video Content",
    category: "RESTAURANT",
    poster: "/portfolio/assets/travel/the-ivy.png",
  },
  {
    type: "youtube",
    url: "https://www.youtube.com/shorts/K7R-xPlNl1U",
    title: "Acropolis",
    subtitle: "Voiceover Storytelling",
    category: "EXPERIENCE",
    poster: "/portfolio/assets/travel/acropolis.jpg",
  },
  {
    type: "youtube",
    url: "https://youtube.com/shorts/xGAJJ6eGhYM",
    title: "Steam Pier",
    subtitle: "Visual Storytelling",
    category: "HOTEL",
    poster: "/portfolio/assets/travel/steam-pier.png",
    posterObjectPosition: "58% 90%",
    posterBrightness: 1.22,
    posterOverlayOpacity: 0.08,
  },
];

/** Photos gallery — masonry layout slots match the PDF page */
export const photosPortfolio: PhotosPortfolioItem[] = [
  {
    type: "image",
    title: "Finn Lough",
    subtitle: "Luxury Stay",
    category: "Photography",
    media: "/portfolio/assets/photos/01.jpg",
    gridSlot: "right",
  },
  {
    type: "image",
    title: "Kiko Milano",
    subtitle: "Beauty",
    category: "Photography",
    media: "/portfolio/assets/photos/beauty-device.jpg",
    gridSlot: "mid-top-left",
  },
  {
    type: "image",
    title: "Rituals",
    subtitle: "Lifestyle",
    category: "Photography",
    media: "/portfolio/assets/photos/breakfast.jpg",
    gridSlot: "mid-bottom",
  },
  {
    type: "image",
    title: "Iunik",
    subtitle: "Fashion",
    category: "Photography",
    media: "/portfolio/assets/photos/budapest.jpg",
    gridSlot: "left",
  },
];

export const investmentGuideContent = {
  heading: "INVESTMENT\nGUIDE",
  intro:
    "Tailored content solutions designed to showcase your brand's unique story and create meaningful connections with your audience.",
  packages: [
    {
      title: "PHOTOGRAPHY",
      features: [
        "Lifestyle photography",
        "Product/property shots",
        "Edited high-resolution images",
      ],
    },
    {
      title: "VIDEO CREATION",
      features: [
        "UGC video",
        "Reels/TikTok format",
        "Script + filming + editing",
      ],
    },
    {
      title: "PREMIUM CONTENT PACKAGE",
      features: [
        "Video + Photography",
        "Multiple social assets",
        "Raw footage",
      ],
    },
    {
      title: "LUXURY STAY PACKAGE",
      features: [
        "Room tour",
        "Hotel/resort storytelling",
        "Amenities & experiences",
      ],
    },
    {
      title: "MONTHLY BRAND PARTNERSHIP",
      features: [
        "Recurring content creation",
        "Consistent social media assets",
        "Brand storytelling",
      ],
    },
  ],
} as const;

export const processContent = {
  heading: "PROCESS",
  steps: [
    "Brief",
    "Creative Concept",
    "Filming",
    "Editing",
    "Delivery",
  ],
} as const;

export const contactContent = {
  heading: "READY TO WORK WITH US?",
  subheading: "CONTACT",
  label: "EMAIL US AT",
  email: "PASSAPORTERF@GMAIL.COM",
  href: "mailto:passaporterf@gmail.com",
  social: [
    { label: "Instagram", href: "https://instagram.com/passaporterf.ugc" },
    { label: "TikTok", href: "https://tiktok.com/@passaporterf.ugc" },
    { label: "YouTube", href: "https://youtube.com/@passaporterf" },
    { label: "Email", href: "mailto:passaporterf@gmail.com" },
    { label: "Website", href: "https://passaporterf.com" },
  ],
} as const;

export function resolvePortfolioMedia(path: string): string {
  return path;
}
