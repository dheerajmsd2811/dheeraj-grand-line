export type DestinationId =
  | "dawn-island"
  | "water-7"
  | "alabasta"
  | "marine-hq"
  | "enies-lobby"
  | "ohara"
  | "sabaody"
  | "library-of-ohara"
  | "zou"
  | "loguetown";

export type ShipEra = "merry" | "transformation" | "sunny";

export type TransitionStyle =
  | "ocean"
  | "blueprint"
  | "desert"
  | "fortress"
  | "enies-farewell"
  | "parchment"
  | "bubble"
  | "library"
  | "mist"
  | "sunrise";

export interface DestinationPalette {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentSecondary: string;
  seaTop: string;
  seaBottom: string;
  glow: string;
  border: string;
}

export interface Destination {
  id: DestinationId;
  order: number;
  islandName: string;
  portfolioLabel: string;
  route: string;
  sectionAnchor: string;
  showOnMap: boolean;
  era: ShipEra;
  subtitle: string;
  mapDescription: string;
  logPoseAngle: number;
  mapCoords: { x: number; y: number };
  artwork: string;
  transition: TransitionStyle;
  palette: DestinationPalette;
}

export const GOING_MERRY_ART = "/images/islands/going-merry.jpg";
export const THOUSAND_SUNNY_ART = "/images/ships/thousand-sunny.jpg";

export const DESTINATIONS: Destination[] = [
  {
    id: "dawn-island",
    order: 0,
    islandName: "Dawn Island",
    portfolioLabel: "Home",
    route: "/",
    sectionAnchor: "act-dawn-island",
    showOnMap: true,
    era: "merry",
    subtitle: "Setting Sail · About & Origin",
    mapDescription:
      "Where the voyage begins with the Going Merry — Dheeraj Kumar's introduction, origin story, and design philosophy.",
    logPoseAngle: -82,
    mapCoords: { x: 9, y: 66 },
    artwork: "/images/islands/dawn-island.jpg",
    transition: "ocean",
    palette: {
      bg: "#071b2e",
      surface: "rgba(10, 32, 54, 0.8)",
      text: "#f4f8fc",
      muted: "#b2cde6",
      accent: "#f59e0b",
      accentSecondary: "#38bdf8",
      seaTop: "#0e5a8a",
      seaBottom: "#061629",
      glow: "rgba(56, 189, 248, 0.25)",
      border: "rgba(148, 197, 248, 0.25)",
    },
  },
  {
    id: "water-7",
    order: 1,
    islandName: "Water 7",
    portfolioLabel: "Skills",
    route: "/expertise",
    sectionAnchor: "act-water-7",
    showOnMap: true,
    era: "merry",
    subtitle: "Shipwright Workshops & Services",
    mapDescription:
      "Canal dockyards showcasing WordPress, Shopify, Frontend Engineering, UI/UX Design, Responsive & Management.",
    logPoseAngle: -60,
    mapCoords: { x: 20, y: 38 },
    artwork: "/images/islands/water-7.jpg",
    transition: "blueprint",
    palette: {
      bg: "#061e29",
      surface: "rgba(10, 41, 54, 0.84)",
      text: "#eefafc",
      muted: "#9ed7e3",
      accent: "#22d3ee",
      accentSecondary: "#fb923c",
      seaTop: "#0e5d75",
      seaBottom: "#051922",
      glow: "rgba(34, 211, 238, 0.26)",
      border: "rgba(34, 211, 238, 0.28)",
    },
  },
  {
    id: "alabasta",
    order: 2,
    islandName: "Alabasta",
    portfolioLabel: "Projects",
    route: "/work",
    sectionAnchor: "act-alabasta",
    showOnMap: true,
    era: "merry",
    subtitle: "12 Shipped Client Missions",
    mapDescription:
      "Golden sandstone kingdom showcasing 12 live websites and Shopify stores across India, Australia, and the UAE.",
    logPoseAngle: -36,
    mapCoords: { x: 32, y: 66 },
    artwork: "/images/islands/alabasta.jpg",
    transition: "desert",
    palette: {
      bg: "#1f150c",
      surface: "rgba(41, 27, 15, 0.85)",
      text: "#fcf5eb",
      muted: "#dec4a1",
      accent: "#f59e0b",
      accentSecondary: "#38bdf8",
      seaTop: "#6b4319",
      seaBottom: "#170f08",
      glow: "rgba(245, 158, 11, 0.28)",
      border: "rgba(245, 158, 11, 0.28)",
    },
  },
  {
    id: "marine-hq",
    order: 3,
    islandName: "Marine Headquarters",
    portfolioLabel: "Experience",
    route: "/experience",
    sectionAnchor: "act-marine-hq",
    showOnMap: true,
    era: "merry",
    subtitle: "Career Ranks & Teams",
    mapDescription:
      "Over 5 years of disciplined web engineering across Bova Technologies, Shopamarketing, Buzzzcraft, and Brandshark.",
    logPoseAngle: -14,
    mapCoords: { x: 43, y: 34 },
    artwork: "/images/islands/marine-hq.jpg",
    transition: "fortress",
    palette: {
      bg: "#0e1726",
      surface: "rgba(18, 30, 48, 0.86)",
      text: "#f3f6fb",
      muted: "#b5c6e0",
      accent: "#60a5fa",
      accentSecondary: "#f8fafc",
      seaTop: "#1c3b63",
      seaBottom: "#0a121f",
      glow: "rgba(96, 165, 250, 0.26)",
      border: "rgba(147, 197, 253, 0.26)",
    },
  },
  {
    id: "enies-lobby",
    order: 4,
    islandName: "Enies Lobby",
    portfolioLabel: "Ship Transformation",
    route: "/#enies-lobby",
    sectionAnchor: "act-enies-lobby",
    showOnMap: false,
    era: "transformation",
    subtitle: "The Final Voyage of Going Merry",
    mapDescription:
      "The emotional farewell to the Going Merry and the dawn arrival of the Thousand Sunny.",
    logPoseAngle: 4,
    mapCoords: { x: 51, y: 50 },
    artwork: "/images/islands/enies-lobby.jpg",
    transition: "enies-farewell",
    palette: {
      bg: "#161217",
      surface: "rgba(28, 22, 29, 0.86)",
      text: "#faf7f4",
      muted: "#d2c4c8",
      accent: "#ef4444",
      accentSecondary: "#fbbf24",
      seaTop: "#3d1e29",
      seaBottom: "#100c12",
      glow: "rgba(239, 68, 68, 0.28)",
      border: "rgba(239, 68, 68, 0.3)",
    },
  },
  {
    id: "ohara",
    order: 5,
    islandName: "Ohara",
    portfolioLabel: "Education",
    route: "/education",
    sectionAnchor: "act-ohara",
    showOnMap: true,
    era: "sunny",
    subtitle: "BSc UX Design & Development",
    mapDescription:
      "The Tree of Knowledge preserving Dheeraj's formal degree in UX Design & Development and core visual disciplines.",
    logPoseAngle: 24,
    mapCoords: { x: 56, y: 65 },
    artwork: "/images/islands/ohara.jpg",
    transition: "parchment",
    palette: {
      bg: "#0e1b14",
      surface: "rgba(18, 36, 26, 0.86)",
      text: "#f4f1e6",
      muted: "#bfd1c2",
      accent: "#d4a64a",
      accentSecondary: "#34d399",
      seaTop: "#173626",
      seaBottom: "#0a140f",
      glow: "rgba(212, 166, 74, 0.24)",
      border: "rgba(212, 166, 74, 0.28)",
    },
  },
  {
    id: "sabaody",
    order: 6,
    islandName: "Sabaody Archipelago",
    portfolioLabel: "Testimonials",
    route: "/testimonials",
    sectionAnchor: "act-sabaody",
    showOnMap: true,
    era: "sunny",
    subtitle: "The Crew & Endorsements",
    mapDescription:
      "Floating mangrove groves celebrating verified endorsements from clients, CEOs, and collaborating designers.",
    logPoseAngle: 44,
    mapCoords: { x: 67, y: 36 },
    artwork: "/images/islands/sabaody.jpg",
    transition: "bubble",
    palette: {
      bg: "#121926",
      surface: "rgba(23, 33, 49, 0.82)",
      text: "#f3f7ff",
      muted: "#b7c9e6",
      accent: "#38bdf8",
      accentSecondary: "#f472b6",
      seaTop: "#1f3a52",
      seaBottom: "#0e1522",
      glow: "rgba(167, 139, 250, 0.25)",
      border: "rgba(186, 230, 253, 0.24)",
    },
  },
  {
    id: "library-of-ohara",
    order: 7,
    islandName: "Library of Ohara",
    portfolioLabel: "Blogs",
    route: "/blog",
    sectionAnchor: "act-library-of-ohara",
    showOnMap: true,
    era: "sunny",
    subtitle: "Technical Archive & Manuscripts",
    mapDescription:
      "In-world engineering publication exploring WordPress, Shopify, Frontend, UI/UX, Performance, and Technical SEO.",
    logPoseAngle: 62,
    mapCoords: { x: 77, y: 62 },
    artwork: "/images/islands/ohara.jpg",
    transition: "library",
    palette: {
      bg: "#15120d",
      surface: "rgba(31, 25, 18, 0.88)",
      text: "#fbf6ec",
      muted: "#d7c8b0",
      accent: "#eab308",
      accentSecondary: "#38bdf8",
      seaTop: "#362a19",
      seaBottom: "#100d09",
      glow: "rgba(234, 179, 8, 0.25)",
      border: "rgba(234, 179, 8, 0.3)",
    },
  },
  {
    id: "zou",
    order: 8,
    islandName: "Zou",
    portfolioLabel: "FAQ",
    route: "/faq",
    sectionAnchor: "act-zou",
    showOnMap: true,
    era: "sunny",
    subtitle: "Questions Before Sailing",
    mapDescription:
      "Misty island citadel answering common questions on freelance collaboration, platforms, timelines, and support.",
    logPoseAngle: 78,
    mapCoords: { x: 86, y: 36 },
    artwork: "/images/islands/zou.jpg",
    transition: "mist",
    palette: {
      bg: "#121b18",
      surface: "rgba(21, 33, 29, 0.85)",
      text: "#f0f9f4",
      muted: "#b8d6c7",
      accent: "#34d399",
      accentSecondary: "#fbbf24",
      seaTop: "#1f4237",
      seaBottom: "#0c1411",
      glow: "rgba(52, 211, 153, 0.24)",
      border: "rgba(110, 231, 183, 0.25)",
    },
  },
  {
    id: "loguetown",
    order: 9,
    islandName: "Loguetown",
    portfolioLabel: "Contact",
    route: "/contact",
    sectionAnchor: "act-loguetown",
    showOnMap: true,
    era: "sunny",
    subtitle: "The Next Adventure Starts Here",
    mapDescription:
      "Sunrise harbor of beginnings & endings — direct contact channels, Bengaluru coordinates, and inquiry form.",
    logPoseAngle: 94,
    mapCoords: { x: 94, y: 58 },
    artwork: "/images/islands/loguetown.jpg",
    transition: "sunrise",
    palette: {
      bg: "#14101c",
      surface: "rgba(29, 22, 36, 0.85)",
      text: "#fff8ed",
      muted: "#e6ccb2",
      accent: "#fb923c",
      accentSecondary: "#fbbf24",
      seaTop: "#853a1d",
      seaBottom: "#0f0c18",
      glow: "rgba(251, 146, 60, 0.3)",
      border: "rgba(251, 191, 36, 0.32)",
    },
  },
];

export const MAP_DESTINATIONS = DESTINATIONS.filter((d) => d.showOnMap);

export function getDestinationById(id: DestinationId): Destination {
  return DESTINATIONS.find((d) => d.id === id) ?? DESTINATIONS[0];
}

export function getDestinationByPath(pathname: string): Destination {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/" || clean.startsWith("/about")) return getDestinationById("dawn-island");
  if (
    clean.startsWith("/expertise") ||
    clean.startsWith("/services") ||
    clean.startsWith("/freelance-web-developer")
  )
    return getDestinationById("water-7");
  if (clean.startsWith("/work") || clean.startsWith("/portfolio"))
    return getDestinationById("alabasta");
  if (clean.startsWith("/experience")) return getDestinationById("marine-hq");
  if (clean.startsWith("/education")) return getDestinationById("ohara");
  if (clean.startsWith("/testimonials")) return getDestinationById("sabaody");
  if (clean.startsWith("/blog")) return getDestinationById("library-of-ohara");
  if (clean.startsWith("/faq")) return getDestinationById("zou");
  if (clean.startsWith("/contact")) return getDestinationById("loguetown");
  return getDestinationById("dawn-island");
}
