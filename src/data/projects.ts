export type ProjectScope = "Shopify" | "Development" | "UI/UX & Dev" | "Design";

export interface ProjectGalleryPlate {
  id: string;
  title: string;
  caption: string;
  layoutType: "desktop-hero" | "mobile-flow" | "architecture-grid";
}

export interface Project {
  slug: string;
  index: string;
  featured: boolean;
  archetype: string;
  title: string;
  shortCategory: ProjectScope;
  category: string;
  region: "UAE" | "India" | "Australia";
  accent: string;
  surfaceTint: string;
  domain: string;
  kicker: string;
  summary: string;
  description: string;
  tags: string[];
  liveUrl: string;
  status: string;
  galleryPlates: ProjectGalleryPlate[];
}

export const PROJECTS: Project[] = [
  {
    slug: "oud-alfaisal",
    index: "01",
    featured: true,
    archetype: "retail",
    title: "Oud Alfaisal",
    shortCategory: "Shopify",
    category: "Shopify Development",
    region: "UAE",
    accent: "#c9a24b",
    surfaceTint: "#1a150c",
    domain: "oudalfaisalll.com",
    kicker: "Oud & Fragrance E-commerce",
    summary:
      "Bilingual Shopify storefront for an oud and fragrance house, with multi-currency checkout and a rich product catalogue.",
    description:
      "Built the Oud Alfaisal Shopify store with English and Arabic versions, AED, QAR, SAR and USD pricing, and clearly organised collections for oud, perfumes, bakhoor, home fragrances, and gifting.",
    tags: ["Shopify", "E-commerce", "Multi-Language"],
    liveUrl: "https://oudalfaisalll.com/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Bilingual Storefront Architecture",
        caption: "English & Arabic storefront with AED, QAR, SAR and USD currency switching.",
        layoutType: "desktop-hero",
      },
      {
        id: "collections",
        title: "Fragrance Collection System",
        caption: "Curated category flows for oud, perfumes, bakhoor, home fragrances, and gifting.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Mobile Shopping Experience",
        caption: "Responsive product discovery and streamlined checkout flow across devices.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "house-of-favola",
    index: "02",
    featured: true,
    archetype: "creative",
    title: "House of Favola",
    shortCategory: "Shopify",
    category: "Shopify Development",
    region: "UAE",
    accent: "#d8a7a0",
    surfaceTint: "#1c1415",
    domain: "houseofavola.com",
    kicker: "Perfumery & Brand Storytelling",
    summary:
      "Story-led Shopify experience for a perfume house, pairing editorial brand pages with a smooth shopping flow.",
    description:
      "Developed the House of Favola Shopify site around its brand narrative, with dedicated pages for the perfumery, discovery sets, and upcoming collections alongside a streamlined cart experience.",
    tags: ["Shopify", "E-commerce", "Brand Storytelling"],
    liveUrl: "https://houseofavola.com/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Editorial Perfumery Showcase",
        caption: "Story-driven brand layout introducing signature fragrances and heritage.",
        layoutType: "desktop-hero",
      },
      {
        id: "collections",
        title: "Discovery Sets & Collections",
        caption: "Dedicated collection templates for discovery sets and upcoming releases.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Streamlined Cart Flow",
        caption: "Frictionless cart drawer and mobile product exploration.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "fifth-designs",
    index: "03",
    featured: true,
    archetype: "enterprise",
    title: "Fifth Designs",
    shortCategory: "Development",
    category: "Website Design & Development",
    region: "UAE",
    accent: "#8b5cf6",
    surfaceTint: "#15121f",
    domain: "fifthdesigns.com/ae",
    kicker: "Creative & Technology Agency",
    summary:
      "Agency website for Fifth Designs' UAE presence, presenting services, featured case studies, and client enquiry paths.",
    description:
      "Worked on the Fifth Designs UAE website, structuring its services, portfolio case studies, and contact flow into a clear, responsive experience for prospective clients.",
    tags: ["Web Development", "Agency", "Responsive"],
    liveUrl: "https://fifthdesigns.com/ae/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "UAE Agency Presence",
        caption: "Clear service positioning and interactive agency showcase for Fifth Designs UAE.",
        layoutType: "desktop-hero",
      },
      {
        id: "cases",
        title: "Case Study & Service Structure",
        caption: "Structured portfolio presentation paired with direct enquiry pathways.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Responsive Client Funnel",
        caption: "Mobile-ready navigation and consultation flow.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "sbl-corp",
    index: "04",
    featured: true,
    archetype: "enterprise",
    title: "SBL Corp",
    shortCategory: "UI/UX & Dev",
    category: "UI UX Design & Website Development",
    region: "India",
    accent: "#3b82f6",
    surfaceTint: "#0e1726",
    domain: "sblcorp.com",
    kicker: "Enterprise Digital Presence",
    summary:
      "End-to-end UI/UX architecture and corporate website built for clarity, enterprise credibility, and cross-device reach.",
    description:
      "Designed the complete visual structure and production website for SBL Corp, balancing clear corporate storytelling with an intuitive navigation flow across service divisions and inquiry touchpoints.",
    tags: ["UI/UX Design", "Website Development", "Responsive"],
    liveUrl: "https://sblcorp.com/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Enterprise Information Architecture",
        caption: "Unified corporate visual system across multi-division service offerings.",
        layoutType: "desktop-hero",
      },
      {
        id: "divisions",
        title: "Service Division Navigation",
        caption: "Intuitive pathway linking corporate capabilities to inquiry touchpoints.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Cross-Device Enterprise Reach",
        caption: "Consistent typography and responsive breakpoints across viewports.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "the-estates",
    index: "05",
    featured: true,
    archetype: "editorial",
    title: "The Estates",
    shortCategory: "Development",
    category: "Website Development",
    region: "India",
    accent: "#d97706",
    surfaceTint: "#19140f",
    domain: "theestates.in",
    kicker: "Luxury Real Estate Showcase",
    summary:
      "Custom real estate website crafted for architectural property presentation and qualified buyer inquiries.",
    description:
      "Created a structured, visually driven web experience for The Estates highlighting property listings, architectural atmosphere, and direct consultation forms.",
    tags: ["WordPress", "Elementor", "Web Design"],
    liveUrl: "https://theestates.in/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Architectural Property Showcase",
        caption: "Visual storytelling tailored for luxury residential and commercial listings.",
        layoutType: "desktop-hero",
      },
      {
        id: "listings",
        title: "Property Discovery & Consultation",
        caption: "Structured Elementor layouts connecting listings to direct buyer consultations.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Mobile Buyer Experience",
        caption: "Seamless property browsing and lead capture on smartphones.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "maharshi",
    index: "06",
    featured: true,
    archetype: "industrial",
    title: "Maharshi",
    shortCategory: "Development",
    category: "Website Development",
    region: "India",
    accent: "#10b981",
    surfaceTint: "#0e1a16",
    domain: "maharshi.com",
    kicker: "Industrial Systems & Brand",
    summary:
      "Responsive corporate platform structured for industrial product discovery and consistent global brand presentation.",
    description:
      "Developed and launched the Maharshi corporate web presence with clear information architecture, clean typography, and reliable mobile performance.",
    tags: ["Website Development", "HTML / CSS", "Responsive"],
    liveUrl: "https://maharshi.com/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Corporate Industrial Platform",
        caption: "Clear product discovery hierarchy and global brand credibility.",
        layoutType: "desktop-hero",
      },
      {
        id: "catalog",
        title: "Structured Information Architecture",
        caption: "Semantic HTML/CSS build engineered for durability and speed.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Reliable Mobile Performance",
        caption: "Fast-loading responsive templates tested across screens.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "firststage",
    index: "07",
    featured: true,
    archetype: "creative",
    title: "Firststage",
    shortCategory: "UI/UX & Dev",
    category: "UI UX Design & Website Development",
    region: "India",
    accent: "#ff5c28",
    surfaceTint: "#1d120f",
    domain: "firststage.in",
    kicker: "Modern Brand & Web Build",
    summary:
      "Modern UI/UX design and full website build giving Firststage an expressive, conversion-ready digital presence.",
    description:
      "Combined UX planning and front-end engineering to deliver an engaging, responsive web experience tailored to Firststage's audience.",
    tags: ["UI/UX Design", "Web Development", "JavaScript"],
    liveUrl: "https://firststage.in/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Expressive Brand Experience",
        caption: "End-to-end UX design paired with interactive JavaScript front-end engineering.",
        layoutType: "desktop-hero",
      },
      {
        id: "ux",
        title: "Conversion-Ready Flow",
        caption: "Structured layout hierarchy guiding visitors to take action.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Responsive UI System",
        caption: "Adaptive typography and fluid touch interactions.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "rs-dental-group",
    index: "08",
    featured: false,
    archetype: "healthcare",
    title: "RS Dental Group",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    accent: "#0ea5e9",
    surfaceTint: "#0f1a24",
    domain: "rsdentalgroup.com.au",
    kicker: "Clinical & Patient Care",
    summary:
      "Patient-centered website for RS Dental Group in Australia with clear service and booking pathways.",
    description:
      "Designed a welcoming, accessible dental practice website making treatments, clinic details, and appointment inquiries effortless for patients.",
    tags: ["WordPress", "Healthcare", "Web Design"],
    liveUrl: "https://rsdentalgroup.com.au/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Patient-Centered Clinical Portal",
        caption: "Welcoming dental practice interface with accessible appointment pathways.",
        layoutType: "desktop-hero",
      },
      {
        id: "treatments",
        title: "Treatments & Clinic Architecture",
        caption: "Clear WordPress content structure for dental services and team details.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Effortless Mobile Booking",
        caption: "Quick clinic lookup and mobile booking inquiry access.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "rolys-mobiles",
    index: "09",
    featured: false,
    archetype: "retail",
    title: "Roly's Mobiles",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    accent: "#ef4444",
    surfaceTint: "#201114",
    domain: "rolysmobiles.com.au",
    kicker: "Retail & Device Service",
    summary:
      "Conversion-oriented retail & mobile service website built for quick local browsing.",
    description:
      "Crafted a sharp, easy-to-navigate retail website highlighting devices, repair offerings, and store contact details.",
    tags: ["WordPress", "Retail", "Elementor"],
    liveUrl: "https://rolysmobiles.com.au/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Local Retail & Repair Hub",
        caption: "High-contrast retail presentation showcasing mobile devices and repair services.",
        layoutType: "desktop-hero",
      },
      {
        id: "catalog",
        title: "Service & Store Directory",
        caption: "Elementor-powered catalog for rapid local browsing and store contact.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "On-The-Go Customer Access",
        caption: "Fast mobile call, location, and repair inquiry touchpoints.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "1-heart-care",
    index: "10",
    featured: false,
    archetype: "healthcare",
    title: "1 Heart Care Services",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    accent: "#e11d48",
    surfaceTint: "#1f1118",
    domain: "1heartcare.com.au",
    kicker: "Disability & Community Care",
    summary:
      "Compassionate care services website focused on trust, readability, and accessible contact.",
    description:
      "Structured a warm, readable website helping families and clients explore support services and reach care coordinators.",
    tags: ["WordPress", "Accessibility", "Web Design"],
    liveUrl: "https://1heartcare.com.au/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Accessible Community Care",
        caption: "High-readability layout built around trust and clear care coordinator contact.",
        layoutType: "desktop-hero",
      },
      {
        id: "services",
        title: "Support Services Explorer",
        caption: "Structured WordPress navigation for families and support participants.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Accessible Mobile Layout",
        caption: "Clear contrast, legible scale, and touch-friendly navigation.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "beginnings-early-learners",
    index: "11",
    featured: false,
    archetype: "editorial",
    title: "Beginnings Early Learners",
    shortCategory: "Design",
    category: "Website Design",
    region: "Australia",
    accent: "#f59e0b",
    surfaceTint: "#1c170f",
    domain: "beginningsearlylearners.com.au",
    kicker: "Early Childhood Education",
    summary:
      "Warm, parent-friendly website design showcasing early learning programs and enrollment tours.",
    description:
      "Created an inviting layout highlighting curriculum, learning spaces, and straightforward enrollment inquiries for parents.",
    tags: ["Website Design", "UI/UX", "Responsive"],
    liveUrl: "https://beginningsearlylearners.com.au/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Inviting Early Learning Design",
        caption: "Warm visual system tailored for parents exploring curriculum and tours.",
        layoutType: "desktop-hero",
      },
      {
        id: "programs",
        title: "Curriculum & Spaces Overview",
        caption: "Clear breakdown of age-group programs and enrollment tour booking.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Parent-Friendly Mobile Flow",
        caption: "Quick access to tour inquiries on mobile devices.",
        layoutType: "mobile-flow",
      },
    ],
  },
  {
    slug: "complete-care-support",
    index: "12",
    featured: false,
    archetype: "industrial",
    title: "Complete Care Support Services",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    accent: "#14b8a6",
    surfaceTint: "#0f1c1b",
    domain: "completecaresupportservices.au",
    kicker: "Support Services Platform",
    summary:
      "Dedicated support services web platform built for clarity, accessibility, and fast mobile navigation.",
    description:
      "Developed a clean, responsive service website enabling visitors to review support options and contact the team smoothly.",
    tags: ["Website Development", "Responsive", "Accessibility"],
    liveUrl: "https://completecaresupportservices.au/",
    status: "Live Site",
    galleryPlates: [
      {
        id: "hero",
        title: "Support Services Web Platform",
        caption: "Clean, high-clarity web platform built for Australian community support.",
        layoutType: "desktop-hero",
      },
      {
        id: "options",
        title: "Accessible Care Pathways",
        caption: "Intuitive service review and team contact flows.",
        layoutType: "architecture-grid",
      },
      {
        id: "mobile",
        title: "Fast Mobile Navigation",
        caption: "Responsive, accessible layout across smartphones and tablets.",
        layoutType: "mobile-flow",
      },
    ],
  },
];

export const PROJECT_CATEGORIES: Array<{ id: "All" | ProjectScope; label: string }> = [
  { id: "All", label: "All" },
  { id: "Shopify", label: "Shopify" },
  { id: "Development", label: "Development" },
  { id: "UI/UX & Dev", label: "UI/UX & Dev" },
  { id: "Design", label: "Design" },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const safeIdx = idx === -1 ? 0 : idx;
  const prev = PROJECTS[(safeIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(safeIdx + 1) % PROJECTS.length];
  return { prev, next };
}
