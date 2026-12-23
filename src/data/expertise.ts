export interface Discipline {
  index: string;
  title: string;
  summary: string;
  tools: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  index: string;
  id: string;
  slug: string;
  title: string;
  shortTagline: string;
  summary: string;
  deliverables: string[];
  dockyardStation: string;
  stationMetaphor: string;
  h1: string;
  lead: string;
  seoTitle: string;
  seoDescription: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  includedItems: string[];
  process: ProcessStep[];
  faqs: ServiceFAQ[];
  featuredProjectSlugs?: string[];
  relatedSlugs: string[];
}

export const DISCIPLINES: Discipline[] = [
  {
    index: "01",
    title: "UI/UX & Visual Systems",
    summary: "Information architecture, wireframes, and visual hierarchy designed before code.",
    tools: ["UI/UX Design", "Adobe XD", "Adobe Photoshop", "Responsive Grids"],
  },
  {
    index: "02",
    title: "Shopify & CMS Development",
    summary:
      "Shopify storefronts, custom themes, and intuitive content editing so teams can run their own sites.",
    tools: ["Shopify", "WordPress", "On-Page SEO", "CMS Handoff"],
  },
  {
    index: "03",
    title: "Frontend Engineering",
    summary: "Semantic markup, fluid typography, interactive UI components, and cross-device QA.",
    tools: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
  },
];

const STANDARD_PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We talk through your goals, audience, content and deadlines so the scope is clear before any work starts.",
  },
  {
    step: "02",
    title: "Plan & design",
    description:
      "I map the structure and key pages, then agree the look and feel before development begins.",
  },
  {
    step: "03",
    title: "Build & test",
    description:
      "I build the site, connect forms and integrations, and test on real devices and browsers.",
  },
  {
    step: "04",
    title: "Launch & support",
    description:
      "I take the site live, check everything in production and stay available for changes after launch.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTagline: "Flows, wireframes, prototypes",
    summary:
      "User-centered wireframes, interface systems, and visual prototypes crafted to guide visitors effortlessly.",
    deliverables: ["User Flows", "Wireframes", "Adobe XD Prototypes", "Visual Hierarchy"],
    dockyardStation: "Dock 01 · Drafting Loft",
    stationMetaphor: "Hull blueprints, user flow charts, and interactive prototypes.",
    h1: "UI/UX Design for Websites in Bangalore",
    lead: "User-centred wireframes, interface systems and visual prototypes designed to guide visitors towards the action you want them to take.",
    seoTitle: "UI/UX Design Services in Bangalore | Dheeraj Kumar",
    seoDescription:
      "User-centred UI/UX design in Bengaluru: user flows, wireframes and Adobe XD prototypes that guide visitors to take action on your website.",
    overviewHeading: "How I Approach UI/UX Design",
    overviewParagraphs: [
      "Good design starts with understanding who is using the site and what they need to do. I plan user flows and page structure first, then move into wireframes and visual design, so the final interface is clear, consistent and easy to use.",
      "I hold a BSc in UX Design and Development, so my designs are made with development in mind. That makes the handoff smooth and keeps the finished website true to the design.",
    ],
    includedItems: [
      "User flows and site structure",
      "Wireframes for key pages",
      "Adobe XD prototypes",
      "Visual hierarchy and layout systems",
      "Responsive layouts for mobile, tablet and desktop",
      "Design handoff ready for development",
    ],
    process: [
      {
        step: "01",
        title: "Understand",
        description: "We define your audience, goals and the main actions visitors should take.",
      },
      {
        step: "02",
        title: "Structure",
        description: "I map user flows and create wireframes to agree on layout before visual design.",
      },
      {
        step: "03",
        title: "Design",
        description: "I design the interface and build a prototype you can click through and review.",
      },
      {
        step: "04",
        title: "Refine & hand off",
        description: "I refine based on your feedback and prepare the design for development.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between UI and UX design?",
        answer:
          "UX design is about how a website works and flows for the user. UI design is how it looks. Good websites need both to work together.",
      },
      {
        question: "Will I get a prototype before development starts?",
        answer:
          "Yes. I can provide wireframes and a clickable prototype so you can review the experience before anything is built.",
      },
      {
        question: "Can the same person design and develop my website?",
        answer:
          "Yes. I do both, which keeps the finished website faithful to the design and avoids handoff problems.",
      },
    ],
    featuredProjectSlugs: ["sbl-corp", "firststage", "beginnings-early-learners"],
    relatedSlugs: ["web-development", "responsive-design", "shopify-development"],
  },
  {
    index: "02",
    id: "web-development",
    slug: "web-development",
    title: "Web Development",
    shortTagline: "Custom sites and web apps",
    summary:
      "Custom websites and web apps for businesses — corporate sites, landing pages, and CMS-driven platforms — engineered for speed, reliability, and clean maintainability.",
    deliverables: [
      "HTML5 / CSS3 / JS",
      "Interactive Components",
      "Form Workflows",
      "Clean Architecture",
    ],
    dockyardStation: "Dock 02 · Keel & Framing",
    stationMetaphor: "Semantic HTML5, CSS3, Bootstrap, and JavaScript ship framing.",
    h1: "Custom Web Development in Bangalore",
    lead: "Custom websites for businesses that need more than a template: corporate sites, landing pages, service platforms and content-driven websites that load fast and work on every device.",
    seoTitle: "Web Development Services in Bangalore | Dheeraj Kumar",
    seoDescription:
      "Custom website and web app development in Bengaluru: fast, responsive, SEO-ready builds for businesses in India, Australia and the UAE.",
    overviewHeading: "How I Approach Web Development",
    overviewParagraphs: [
      "I build websites around what your business actually needs to do: explain what you offer, build trust and make it easy for visitors to get in touch or buy. Each build starts from a clear page structure and clean, semantic code, so the site stays quick, accessible and easy to maintain.",
      "With 5+ years of experience and 100+ live websites for clients in India, Australia and the UAE, I handle the work from structure and design handoff through front-end development, forms, testing and launch. You deal with one person from first call to go-live.",
    ],
    includedItems: [
      "Custom HTML5, CSS3 and JavaScript builds",
      "Interactive components and navigation",
      "Contact and enquiry form workflows",
      "Search-friendly markup, titles and meta descriptions",
      "Performance, accessibility and cross-browser checks",
      "Clean, documented code that is easy to hand over",
    ],
    process: STANDARD_PROCESS,
    faqs: [
      {
        question: "How long does a website take to build?",
        answer:
          "It depends on the number of pages and features. A focused business website usually takes a few weeks, while larger platforms take longer. I confirm a timeline once I understand your requirements.",
      },
      {
        question: "Will my website be SEO friendly?",
        answer:
          "Yes. I use semantic HTML, fast-loading pages, clean URLs, proper page titles and descriptions, and structured data so search engines can understand your site.",
      },
      {
        question: "Do you work with clients outside India?",
        answer:
          "Yes. I have delivered websites for clients in India, Australia and the UAE and work remotely across time zones.",
      },
      {
        question: "Can I update the website myself after launch?",
        answer:
          "Where it makes sense, I set up an easy content workflow and hand the site over with guidance so you can make routine updates yourself.",
      },
    ],
    featuredProjectSlugs: ["fifth-designs", "maharshi", "complete-care-support"],
    relatedSlugs: ["shopify-development", "responsive-design", "website-management"],
  },
  {
    index: "03",
    id: "shopify-development",
    slug: "shopify-development",
    title: "Shopify Development",
    shortTagline: "Stores and custom themes",
    summary:
      "End-to-end Shopify stores and custom themes — from design to launch — built to showcase products and convert visitors into customers.",
    deliverables: [
      "Custom Theme Development",
      "Product & Collection Pages",
      "Multi-Language & Multi-Currency",
      "Store Setup & Launch",
    ],
    dockyardStation: "Dock 03 · Cargo & Commerce",
    stationMetaphor: "Custom Shopify themes rigged for multi-language & multi-currency trade.",
    h1: "Shopify Developer in Bangalore",
    lead: "End-to-end Shopify stores and custom themes, from design to launch, built to showcase your products and turn visitors into customers.",
    seoTitle: "Shopify Developer in Bangalore | Store & Theme Development",
    seoDescription:
      "Shopify developer in Bengaluru building custom stores and themes with multi-language and multi-currency support, from design to launch.",
    overviewHeading: "How I Approach Shopify Development",
    overviewParagraphs: [
      "A good Shopify store is more than a theme with products added. I set up the store structure, build or customise the theme, and shape product, collection and brand pages so shoppers can find what they want and check out without friction.",
      "I have built Shopify stores for fragrance brands in the UAE, including a bilingual English and Arabic store with multi-currency pricing. I can work from your design files or help shape the storefront from scratch.",
    ],
    includedItems: [
      "Custom Shopify theme development",
      "Product, collection and landing page design",
      "Multi-language and multi-currency setup",
      "Store setup, navigation and launch",
      "Mobile-first, fast-loading storefronts",
      "Search-friendly page structure for products and collections",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        description:
          "We cover your products, brand, markets and how you want customers to shop, so the store is planned around real needs.",
      },
      {
        step: "02",
        title: "Design & structure",
        description:
          "I plan collections, navigation and page layouts, or follow your approved design files.",
      },
      {
        step: "03",
        title: "Build the store",
        description:
          "I develop the theme, set up products and collections, and configure languages, currencies and key store settings with your business details.",
      },
      {
        step: "04",
        title: "Test & launch",
        description:
          "I test the full shopping journey on mobile and desktop, then take the store live.",
      },
    ],
    faqs: [
      {
        question: "Can you build a Shopify theme from my design?",
        answer:
          "Yes. I can turn an approved design into a custom Shopify theme and replicate each page as designed.",
      },
      {
        question: "Do you support Arabic and multiple currencies?",
        answer:
          "Yes. I have worked on a Shopify store with English and Arabic versions and pricing in several currencies.",
      },
      {
        question: "Do you set up products and collections?",
        answer:
          "Yes. I can structure collections and navigation and set up the store so it is ready for you to manage day to day.",
      },
      {
        question: "Can you work with an existing Shopify store?",
        answer:
          "Yes. I can improve or extend an existing store, such as new pages, layout changes or theme customisation.",
      },
    ],
    featuredProjectSlugs: ["oud-alfaisal", "house-of-favola"],
    relatedSlugs: ["web-development", "ui-ux-design", "website-management"],
  },
  {
    index: "04",
    id: "responsive-design",
    slug: "responsive-design",
    title: "Responsive Design",
    shortTagline: "Mobile-first layouts",
    summary:
      "Fluid, mobile-first layouts tested across desktops, tablets, and smartphones for seamless usability.",
    deliverables: [
      "Fluid Typography",
      "Mobile Navigation",
      "Touch Ergonomics",
      "Cross-Device QA",
    ],
    dockyardStation: "Dock 04 · Sea Trial Rigging",
    stationMetaphor: "Adaptive rigging calibrated for every viewport from 360px to 1920px.",
    h1: "Responsive, Mobile-First Web Design",
    lead: "Fluid, mobile-first layouts tested across desktops, tablets and smartphones, so your website works properly wherever visitors open it.",
    seoTitle: "Responsive Web Design Services | Dheeraj Kumar, Bangalore",
    seoDescription:
      "Mobile-first responsive web design from Bengaluru: fluid layouts tested across desktops, tablets and smartphones for smooth usability.",
    overviewHeading: "How I Approach Responsive Design",
    overviewParagraphs: [
      "Most visitors arrive on a phone, so I design and build for small screens first and scale up. Layouts, typography and navigation adapt smoothly, and touch targets are sized for real thumbs.",
      "I test across a range of devices and browsers before launch, and I can also fix responsive problems on an existing site that looks broken on mobile or tablet.",
    ],
    includedItems: [
      "Fluid typography and flexible layouts",
      "Mobile navigation and menus",
      "Touch-friendly buttons and forms",
      "Cross-device and cross-browser testing",
      "Fixes for existing sites that break on mobile",
      "Image and layout handling for faster mobile loading",
    ],
    process: STANDARD_PROCESS,
    faqs: [
      {
        question: "Can you make my existing website mobile friendly?",
        answer:
          "Yes. I can review your current site and fix layout, navigation and usability problems on phones and tablets.",
      },
      {
        question: "What does mobile-first mean?",
        answer:
          "It means designing for the smallest screens first and enhancing the layout for larger ones, which keeps mobile experiences fast and focused.",
      },
      {
        question: "Do you test on real devices?",
        answer: "Yes. I check layouts across common screen sizes and browsers before launch.",
      },
    ],
    featuredProjectSlugs: ["sbl-corp", "maharshi", "complete-care-support"],
    relatedSlugs: ["web-development", "ui-ux-design", "website-management"],
  },
  {
    index: "05",
    id: "cms-development",
    slug: "cms-development",
    title: "CMS Development",
    shortTagline: "WordPress and CMS builds",
    summary:
      "Tailored WordPress and other CMS-based websites with easy content management, speed optimization, and SEO readiness.",
    deliverables: [
      "Custom Theme Builds",
      "Theme Customization",
      "CMS Handover",
      "On-Page SEO Setup",
    ],
    dockyardStation: "Dock 05 · Modular Yard",
    stationMetaphor: "WordPress & Elementor systems engineered for effortless crew updates.",
    h1: "WordPress & CMS Website Development",
    lead: "Tailored WordPress and other CMS-based websites with easy content management, speed optimisation and SEO readiness.",
    seoTitle: "WordPress & CMS Development in Bangalore | Dheeraj Kumar",
    seoDescription:
      "WordPress and CMS website development in Bengaluru with easy content management, speed optimisation and SEO-ready setup.",
    overviewHeading: "How I Approach CMS Development",
    overviewParagraphs: [
      "If you want to update your own content without a developer, a CMS-based site is the right choice. I build WordPress websites, including custom Elementor layouts and theme customisation, so your team can edit pages confidently while the design stays consistent.",
      "I have delivered CMS-driven websites for real estate, healthcare, retail and care-service businesses. Each one is set up with a clean structure, sensible editing options and a proper handover.",
    ],
    includedItems: [
      "Custom WordPress builds, including Elementor",
      "Theme customisation",
      "Easy-to-edit content structure",
      "On-page SEO setup",
      "Speed optimisation",
      "CMS handover and guidance",
    ],
    process: STANDARD_PROCESS,
    faqs: [
      {
        question: "Will I be able to edit my own pages?",
        answer:
          "Yes. I build the site so common changes such as text, images and new pages are simple, and I walk you through it at handover.",
      },
      {
        question: "Do you customise existing WordPress themes?",
        answer:
          "Yes. I can customise a theme or build a bespoke layout depending on what your project needs.",
      },
      {
        question: "Can you make my WordPress site faster?",
        answer:
          "Yes. I can review and improve loading speed through lighter layouts, optimised images and cleaner setup.",
      },
    ],
    featuredProjectSlugs: ["the-estates", "rs-dental-group", "rolys-mobiles", "1-heart-care"],
    relatedSlugs: ["web-development", "website-management", "responsive-design"],
  },
  {
    index: "06",
    id: "website-management",
    slug: "website-management",
    title: "Website Management",
    shortTagline: "Updates, backups, security",
    summary:
      "Ongoing updates, backups, security hardening, and performance monitoring to keep your site running smoothly.",
    deliverables: [
      "Content Updates",
      "Plugin Maintenance",
      "Uptime & Backups",
      "Speed Checks",
    ],
    dockyardStation: "Dock 06 · Hull Maintenance",
    stationMetaphor: "Ongoing care, backups, security hardening, and speed checks.",
    h1: "Website Maintenance & Management",
    lead: "Ongoing updates, backups, security hardening and performance monitoring to keep your website running smoothly.",
    seoTitle: "Website Maintenance & Management Services | Dheeraj Kumar",
    seoDescription:
      "Ongoing website maintenance from Bengaluru: content updates, plugin maintenance, backups, security and speed checks to keep your site running smoothly.",
    overviewHeading: "How I Approach Website Management",
    overviewParagraphs: [
      "A website needs regular care to stay secure, fast and accurate. I take care of the routine work, including content updates, plugin and software updates, backups and performance checks, so you can focus on your business.",
      "Whether I built your site or not, I can review it, fix issues and set up a simple maintenance routine.",
    ],
    includedItems: [
      "Content and page updates",
      "Plugin and software maintenance",
      "Backups and uptime checks",
      "Security hardening",
      "Speed and performance checks",
      "Fixes for broken layouts or forms",
    ],
    process: [
      {
        step: "01",
        title: "Review",
        description:
          "I check your site's current state, including speed, security, backups and anything that is broken.",
      },
      {
        step: "02",
        title: "Fix & secure",
        description: "I fix issues and put backups and updates in place.",
      },
      {
        step: "03",
        title: "Maintain",
        description: "I handle updates and content changes as you need them.",
      },
      {
        step: "04",
        title: "Monitor",
        description: "I keep an eye on speed and availability and flag problems early.",
      },
    ],
    faqs: [
      {
        question: "Do you maintain websites you did not build?",
        answer:
          "Yes. I start with a review of the site and then take over routine maintenance.",
      },
      {
        question: "What does website maintenance include?",
        answer:
          "Typically content updates, plugin and software updates, backups, security checks and performance checks.",
      },
      {
        question: "Can you make small content changes quickly?",
        answer: "Yes. Text, image and page updates are part of ongoing management.",
      },
    ],
    featuredProjectSlugs: ["1-heart-care", "rs-dental-group"],
    relatedSlugs: ["cms-development", "web-development", "responsive-design"],
  },
];

export const REGIONAL_PAGES = {
  bangalore: {
    slug: "freelance-web-developer-bangalore",
    eyebrow: "Services — Freelance Web Developer in Bangalore",
    locationBadge: "Bengaluru · India · Australia · UAE",
    h1: "Freelance Web Developer in Bangalore",
    lead: "A Bengaluru-based freelance web developer for startups, small businesses and brands that want a fast, professional website without agency overhead.",
    seoTitle: "Hire a Freelance Web Developer in Bangalore | Dheeraj Kumar",
    seoDescription:
      "Hire a freelance web developer in Bangalore for business websites, Shopify stores and WordPress. Direct communication, clear timelines, 100+ sites delivered.",
    overviewHeading: "How I Approach Freelance Web Developer in Bangalore",
    overviewParagraphs: [
      "I'm based in Bengaluru and work directly with business owners, founders and marketing teams. You speak to the person who designs and builds your site, so decisions are quick, nothing gets lost in handoffs and you always know where the project stands.",
      "Hiring a freelancer rather than an agency usually means a smaller team, more direct communication and a more flexible way of working. It suits businesses that know what they need and want it built well, from a single-page launch site to a multi-page company website or an online store.",
      "With 5+ years of experience and 100+ live websites, I work across WordPress, Shopify and custom HTML, CSS and JavaScript, so I can recommend the platform that fits your budget and goals instead of forcing one approach. Every project is planned in clear stages, with scope and timeline agreed before work begins.",
    ],
    includedItems: [
      "Business websites and landing pages",
      "Shopify stores and theme customisation",
      "WordPress and CMS builds you can edit yourself",
      "UI/UX design and responsive layouts",
      "On-page SEO basics: titles, descriptions, clean URLs, structured data",
      "Maintenance and fixes for existing websites",
    ],
    featuredProjectSlugs: ["the-estates", "rs-dental-group", "sbl-corp"],
    faqs: [
      {
        question: "Do you work with businesses in Bangalore?",
        answer:
          "Yes. I'm based in Bengaluru and work with local startups, small businesses and professionals, as well as clients elsewhere in India and overseas. Most communication happens over calls, chat and email, which keeps projects moving quickly.",
      },
      {
        question: "Why hire a freelance web developer instead of an agency?",
        answer:
          "You work directly with the person building your site, which means faster answers and fewer layers between you and the work. Agencies can suit very large projects; for most business websites and online stores, a dedicated freelancer is a flexible and practical option.",
      },
      {
        question: "What affects the cost of a website?",
        answer:
          "Mainly the number of pages, the amount of custom design and functionality, whether you need e-commerce, and how much content is ready. I share a clear scope and quote after understanding your requirements, so there are no surprises.",
      },
      {
        question: "How long does a website take to build?",
        answer:
          "A focused business website usually takes a few weeks, while online stores and custom builds take longer. I confirm a timeline once the scope is agreed.",
      },
      {
        question: "Can you redesign or fix my existing website?",
        answer:
          "Yes. I can redesign, speed up or repair existing WordPress, Shopify and custom websites, and provide ongoing website management after launch.",
      },
    ],
    process: STANDARD_PROCESS,
  },
  india: {
    slug: "freelance-web-developer-india",
    eyebrow: "Services — Freelance Web Developer in India",
    locationBadge: "Bengaluru · India · Australia · UAE",
    h1: "Freelance Web Developer in India",
    lead: "Remote-first web development for businesses anywhere in India: custom websites, Shopify stores and WordPress, delivered by one dedicated developer.",
    seoTitle: "Hire a Freelance Web Developer in India | Dheeraj Kumar",
    seoDescription:
      "Freelance web developer in India for custom websites, Shopify stores and WordPress. Remote-friendly, serving clients across India, Australia and the UAE.",
    overviewHeading: "How I Approach Freelance Web Developer in India",
    overviewParagraphs: [
      "I work with clients across India from my base in Bengaluru, whether you're in Mumbai, Delhi NCR, Hyderabad, Chennai, Pune or a smaller city. Projects run online through calls, shared documents and regular progress updates, so location is never a barrier.",
      "Alongside Indian businesses, I've delivered websites for clients in Australia and the UAE, including a bilingual English and Arabic Shopify store with multi-currency pricing. That experience helps when your customers are international as well as local.",
      "You get one point of contact from first call to launch: planning, design, development, testing and handover. I build with WordPress, Shopify or custom code depending on what suits your business, and every site is responsive, fast and set up with a search-friendly structure from the start.",
    ],
    includedItems: [
      "Custom business and corporate websites",
      "Shopify stores for Indian and international customers",
      "WordPress websites with easy content editing",
      "Responsive, mobile-first design",
      "Search-friendly structure and structured data",
      "Post-launch support and website management",
    ],
    featuredProjectSlugs: ["oud-alfaisal", "rs-dental-group", "fifth-designs"],
    faqs: [
      {
        question: "Can you work with clients outside Bangalore?",
        answer:
          "Yes. Most of my work is done remotely, so I work with businesses across India and abroad. We stay in touch through video calls, chat and email, with clear milestones throughout.",
      },
      {
        question: "Do you build online stores?",
        answer:
          "Yes. I build Shopify stores, shaping the store structure, product pages and checkout experience around your customers, and connecting the payment and shipping options the platform supports.",
      },
      {
        question: "Which technologies do you use?",
        answer:
          "WordPress, Shopify, and custom HTML, CSS and JavaScript, chosen according to your goals, budget and how often you want to update content yourself.",
      },
      {
        question: "How do we get started?",
        answer:
          "Send a short brief through the contact form with what you need, your timeline and any reference websites you like. I'll reply with questions or a proposed scope and next steps.",
      },
      {
        question: "Do you also work with international clients?",
        answer:
          "Yes. I've worked with clients in Australia and the UAE and can adapt to different time zones.",
      },
    ],
    process: STANDARD_PROCESS,
  },
};

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
