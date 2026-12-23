export const BLOG_CATEGORIES = [
  "WordPress Development",
  "Frontend Development",
  "JavaScript & React",
  "Web Design & UI/UX",
  "Website Performance",
  "SEO & Digital Experience",
  "Developer Tools",
  "Tutorials & Guides",
  "Personal Developer Journey",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  codeBlock?: {
    language: string;
    filename: string;
    code: string;
  };
  callout?: {
    title: string;
    text: string;
  };
}

export interface BlogPost {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  publishedAt: string;
  readingTime: string;
  featured: boolean;
  isDraftSample: boolean;
  coverImage: string;
  coverAccent: string;
  author: {
    name: string;
    role: string;
    location: string;
  };
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "bilingual-multi-currency-shopify-architecture",
    index: "01",
    title: "Architecting Bilingual & Multi-Currency Shopify Storefronts",
    subtitle:
      "Practical patterns for English/Arabic RTL layouts, regional currency formatting, and clean collection navigation.",
    excerpt:
      "Lessons from building UAE fragrance storefronts with English and Arabic versions, AED/QAR/SAR/USD pricing, and frictionless product discovery.",
    category: "Web Design & UI/UX",
    tags: ["Shopify", "Multi-Language", "RTL", "E-commerce", "UI/UX"],
    publishedAt: "2026-11-18",
    readingTime: "6 min read",
    featured: true,
    isDraftSample: true,
    coverImage: "/images/islands/alabasta.jpg",
    coverAccent: "#f59e0b",
    author: {
      name: "Dheeraj Kumar",
      role: "Web & Shopify Developer",
      location: "Bengaluru, India",
    },
    sections: [
      {
        id: "direction-aware-layout",
        heading: "1. Direction-Aware CSS Logical Properties",
        paragraphs: [
          "When supporting both English (LTR) and Arabic (RTL) inside a single Shopify theme, physical properties like margin-left or text-align: left quickly break alignment across product cards, drawers, and breadcrumbs.",
          "Using CSS logical properties ensures spacing, border accents, and directional chevrons mirror cleanly whenever <html dir=\"rtl\"> is active.",
        ],
        codeBlock: {
          language: "css",
          filename: "theme-logical-layout.css",
          code: `.product-card__badge {
  inset-inline-start: 0.875rem;
  inset-block-start: 0.875rem;
  padding-inline: 0.75rem;
  border-inline-start: 2px solid var(--brand-gold);
}

.cart-drawer__close {
  margin-inline-start: auto;
}`,
        },
      },
      {
        id: "currency-clarity",
        heading: "2. Multi-Currency Clarity Without Layout Shift",
        paragraphs: [
          "Shoppers browsing in AED, QAR, SAR, or USD expect prices to remain readable and aligned inside collection grids regardless of character width.",
          "Applying tabular numerals (font-variant-numeric: tabular-nums) alongside explicit currency codes prevents jumpy price columns during quick currency switches.",
        ],
        callout: {
          title: "Storefront Principle",
          text: "Always place the language and currency selector in a predictable header or utility slot and test checkout drawers on 360px mobile viewports.",
        },
      },
      {
        id: "collection-hierarchy",
        heading: "3. Structuring Discovery Collections",
        paragraphs: [
          "Grouping catalogues around how customers actually shop—such as signature perfumes, oud, bakhoor, home fragrances, and discovery sets—reduces navigation depth and guides visitors straight to checkout.",
        ],
      },
    ],
  },
  {
    slug: "wordpress-elementor-performance-clean-handoff",
    index: "02",
    title: "Keeping Custom WordPress & Elementor Builds Fast & Maintainable",
    subtitle:
      "How disciplined section architecture, lean asset loading, and clear editor guardrails prevent bloated CMS sites.",
    excerpt:
      "A structured approach to building WordPress and Elementor sites that marketing teams can edit confidently without sacrificing speed.",
    category: "WordPress Development",
    tags: ["WordPress", "Elementor", "CMS", "Speed Optimization"],
    publishedAt: "2026-11-04",
    readingTime: "5 min read",
    featured: false,
    isDraftSample: true,
    coverImage: "/images/islands/water-7.jpg",
    coverAccent: "#22d3ee",
    author: {
      name: "Dheeraj Kumar",
      role: "WordPress & Frontend Developer",
      location: "Bengaluru, India",
    },
    sections: [
      {
        id: "global-design-tokens",
        heading: "1. Lock Typography & Color Tokens Globally",
        paragraphs: [
          "Most Elementor slowdowns and visual inconsistencies happen when every heading and button carries inline overrides instead of inheriting global theme styles.",
          "Defining a strict global scale for display headings, body copy, and spacing keeps DOM depth shallow and empowers non-technical editors to add pages safely.",
        ],
      },
      {
        id: "selective-asset-dequeue",
        heading: "2. Dequeue Unused Frontend Styles Safely",
        paragraphs: [
          "Auditing which plugin stylesheets are actually needed on landing pages versus blog or form routes eliminates render-blocking CSS.",
        ],
        codeBlock: {
          language: "php",
          filename: "functions-cleanup.php",
          code: `add_action('wp_enqueue_scripts', function () {
  if (!is_admin() && is_front_page()) {
    // Example: remove unused block library CSS when building pure custom templates
    wp_dequeue_style('wp-block-library-theme');
  }
}, 100);`,
        },
      },
      {
        id: "cms-handover",
        heading: "3. Structured CMS Handover",
        paragraphs: [
          "A great WordPress build ends with documentation: naming reusable templates clearly, optimizing media uploads to WebP, and setting up automated backups and security hardening.",
        ],
      },
    ],
  },
  {
    slug: "scroll-choreography-requestanimationframe-performance",
    index: "03",
    title: "Smooth Horizontal Scroll Choreography Without Layout Thrashing",
    subtitle:
      "Using GPU-composited transforms, rAF interpolation, and reduced-motion fallbacks for cinematic web experiences.",
    excerpt:
      "How to translate vertical wheel input into fluid horizontal storytelling on desktop while keeping mobile natively vertical and accessible.",
    category: "JavaScript & React",
    tags: ["JavaScript", "React", "Scroll Animation", "Performance"],
    publishedAt: "2026-10-22",
    readingTime: "7 min read",
    featured: false,
    isDraftSample: true,
    coverImage: "/images/islands/enies-lobby.jpg",
    coverAccent: "#ef4444",
    author: {
      name: "Dheeraj Kumar",
      role: "Frontend Developer",
      location: "Bengaluru, India",
    },
    sections: [
      {
        id: "gpu-compositing",
        heading: "1. Animate Transform, Never Left or Width",
        paragraphs: [
          "Animating layout properties like left, margin-left, or width forces the browser to recalculate layout on every frame. Translating a horizontal track with translate3d keeps work on the GPU compositor thread.",
        ],
        codeBlock: {
          language: "typescript",
          filename: "useHorizontalTrack.ts",
          code: `const tick = () => {
  currentProgress += (targetProgress - currentProgress) * 0.12;
  const tx = currentProgress * maxTranslate;
  if (trackEl) {
    trackEl.style.transform = \`translate3d(\${-tx}px, 0, 0)\`;
  }
  rafId = window.requestAnimationFrame(tick);
};`,
        },
      },
      {
        id: "desktop-vs-mobile",
        heading: "2. Separate Desktop & Mobile Ergonomics",
        paragraphs: [
          "Horizontal scroll-linked stages shine on wide desktop viewports where a mouse wheel drives a panoramic scene, whereas narrow touch viewports feel much more natural with vertical storytelling and snap-ready carousels.",
        ],
      },
      {
        id: "reduced-motion",
        heading: "3. Honor prefers-reduced-motion Always",
        paragraphs: [
          "Check window.matchMedia('(prefers-reduced-motion: reduce)') and replace interpolated camera sweeps with immediate state updates so every visitor retains complete navigation access.",
        ],
      },
    ],
  },
  {
    slug: "from-ux-wireframes-to-semantic-frontend",
    index: "04",
    title: "Bridging UX Wireframes and Production Frontend Code",
    subtitle:
      "Why planning user flows and information hierarchy before writing CSS saves weeks of rework.",
    excerpt:
      "How a UX Design & Development background shapes responsive grids, accessible contrast, and conversion-ready component systems.",
    category: "Frontend Development",
    tags: ["UI/UX", "HTML5", "CSS3", "Responsive Design", "Wireframes"],
    publishedAt: "2026-10-08",
    readingTime: "5 min read",
    featured: false,
    isDraftSample: true,
    coverImage: "/images/islands/dawn-island.jpg",
    coverAccent: "#38bdf8",
    author: {
      name: "Dheeraj Kumar",
      role: "Web Developer & UI/UX Designer",
      location: "Bengaluru, India",
    },
    sections: [
      {
        id: "structure-first",
        heading: "1. Content Hierarchy Before Visual Polish",
        paragraphs: [
          "Before picking colors or motion curves, map the primary action a visitor needs to take on each screen—whether exploring services, inspecting a case study, or sending an inquiry.",
        ],
      },
      {
        id: "semantic-landmarks",
        heading: "2. Semantic HTML Landmarks as Design Scaffolding",
        paragraphs: [
          "Using <header>, <nav>, <main>, <article>, and proper heading levels (h1 -> h2 -> h3) naturally enforces clear visual hierarchy while giving screen readers and search engines unambiguous structure.",
        ],
        codeBlock: {
          language: "html",
          filename: "semantic-section.html",
          code: `<section aria-labelledby="service-heading">
  <header>
    <p class="eyebrow">02 — Expertise</p>
    <h2 id="service-heading">Shopify &amp; CMS Development</h2>
  </header>
  <p>End-to-end custom storefronts and maintainable content structures.</p>
</section>`,
        },
      },
    ],
  },
  {
    slug: "technical-seo-structured-data-checklist",
    index: "05",
    title: "Technical SEO & JSON-LD Checklist for Business Websites",
    subtitle:
      "Clean URLs, canonical tags, Open Graph metadata, and Schema.org structured data that search engines actually understand.",
    excerpt:
      "Essential on-page SEO engineering practices every developer should bake into launch workflows for service businesses and portfolios.",
    category: "SEO & Digital Experience",
    tags: ["SEO", "JSON-LD", "Schema.org", "Metadata", "Accessibility"],
    publishedAt: "2026-09-25",
    readingTime: "6 min read",
    featured: false,
    isDraftSample: true,
    coverImage: "/images/islands/ohara.jpg",
    coverAccent: "#d4a64a",
    author: {
      name: "Dheeraj Kumar",
      role: "Web Developer",
      location: "Bengaluru, India",
    },
    sections: [
      {
        id: "canonical-discipline",
        heading: "1. Never Ship Unresolved Placeholders in Metadata",
        paragraphs: [
          "Verify every canonical URL, Open Graph image, sitemap.xml entry, and robots.txt directive resolves to an absolute, real domain rather than template placeholders.",
        ],
      },
      {
        id: "blogposting-schema",
        heading: "2. Implementing Clean BlogPosting & Service Schemas",
        paragraphs: [
          "Structured JSON-LD connects your author profile, organization or service area, and published articles cleanly for rich search understanding.",
        ],
        codeBlock: {
          language: "json",
          filename: "blogposting-schema.json",
          code: `{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Technical SEO & JSON-LD Checklist",
  "author": {
    "@type": "Person",
    "name": "Dheeraj Kumar"
  },
  "inLanguage": "en-IN"
}`,
        },
      },
    ],
  },
  {
    slug: "core-web-vitals-checklist-before-launch",
    index: "06",
    title: "Pre-Launch Website Performance & Core Web Vitals Checklist",
    subtitle:
      "Practical checks for LCP, CLS, font loading, and responsive image sizing before taking any client website live.",
    excerpt:
      "A repeatable pre-launch audit covering image compression, explicit aspect ratios, font-display: swap, and script deferral.",
    category: "Website Performance",
    tags: ["Performance", "Core Web Vitals", "LCP", "CLS", "QA"],
    publishedAt: "2026-09-10",
    readingTime: "5 min read",
    featured: false,
    isDraftSample: true,
    coverImage: "/images/islands/zou.jpg",
    coverAccent: "#34d399",
    author: {
      name: "Dheeraj Kumar",
      role: "Web Developer",
      location: "Bengaluru, India",
    },
    sections: [
      {
        id: "prevent-layout-shift",
        heading: "1. Eliminate Cumulative Layout Shift (CLS)",
        paragraphs: [
          "Always reserve explicit width/height or aspect-ratio containers for hero banners, project cards, and embedded widgets so content never jumps while assets load.",
        ],
      },
      {
        id: "prioritize-above-fold",
        heading: "2. Prioritize Above-the-Fold Media",
        paragraphs: [
          "Mark the primary hero artwork with priority loading while lazy-loading offscreen island plates and gallery frames only when needed.",
        ],
        codeBlock: {
          language: "tsx",
          filename: "ResponsiveHeroImage.tsx",
          code: `<Image
  src="/images/islands/dawn-island.jpg"
  alt="Dawn Island coastal harbor"
  fill
  priority
  sizes="(max-width: 768px) 100vw, 1440px"
  className="object-cover"
/>`,
        },
      },
    ],
  },
  {
    slug: "developer-qa-workflow-cross-device-testing",
    index: "07",
    title: "Cross-Device QA: Testing Every Breakpoint From 360px to 1920px",
    subtitle:
      "A practical workflow for catching overflow bugs, touch target issues, and keyboard traps before client handover.",
    excerpt:
      "How systematic browser testing across mobile, tablet, and desktop viewports keeps production websites dependable.",
    category: "Tutorials & Guides",
    tags: ["QA", "Responsive Design", "Accessibility", "Developer Tools"],
    publishedAt: "2026-08-28",
    readingTime: "4 min read",
    featured: false,
    isDraftSample: true,
    coverImage: "/images/islands/marine-hq.jpg",
    coverAccent: "#60a5fa",
    author: {
      name: "Dheeraj Kumar",
      role: "Web Developer",
      location: "Bengaluru, India",
    },
    sections: [
      {
        id: "overflow-check",
        heading: "1. Catching Horizontal Overflow Programmatically",
        paragraphs: [
          "One stray 100vw element or un-wrapped preformatted code block can cause unwanted horizontal scrolling on 360px phones. Checking scrollWidth against innerWidth during QA catches these immediately.",
        ],
        codeBlock: {
          language: "javascript",
          filename: "check-overflow.js",
          code: `const hasOverflow =
  document.documentElement.scrollWidth > window.innerWidth;
console.log({ hasOverflow, scrollWidth: document.documentElement.scrollWidth });`,
        },
      },
      {
        id: "keyboard-focus",
        heading: "2. Keyboard Tab Order & Modal Escape Behavior",
        paragraphs: [
          "Verify every interactive drawer, accordion, lightbox, and map overlay opens cleanly, restores or moves focus logically, and dismisses when pressing Escape.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAdjacentBlogPosts(slug: string): {
  prev: BlogPost | null;
  next: BlogPost | null;
} {
  const idx = BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? BLOG_POSTS[idx - 1] : null,
    next: idx < BLOG_POSTS.length - 1 ? BLOG_POSTS[idx + 1] : null,
  };
}

export function getAllBlogTags(): string[] {
  const set = new Set<string>();
  for (const post of BLOG_POSTS) {
    for (const tag of post.tags) set.add(tag);
  }
  return Array.from(set).sort();
}
