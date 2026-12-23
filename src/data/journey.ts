export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  company: string;
  current?: boolean;
  details: string;
  technologies: string[];
}

export interface EducationRecord {
  id: string;
  period: string;
  qualification: string;
  institution: string;
  description: string;
  skills: string[];
}

export interface Testimonial {
  index: string;
  author: string;
  role: string;
  company: string;
  quote: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: "bova-technologies",
    period: "2026 – Present",
    role: "Web Developer",
    company: "Bova Technologies (KlipIt)",
    current: true,
    details:
      "Building and shipping web experiences for KlipIt, with a focus on clean, responsive interfaces and reliable performance.",
    technologies: ["Web Development", "Responsive UI", "Performance"],
  },
  {
    id: "shopamarketing",
    period: "2023 – 2025",
    role: "WordPress Developer",
    company: "Shopamarketing",
    details:
      "Built and maintained conversion-focused WordPress websites, custom Elementor layouts, and responsive client experiences.",
    technologies: ["WordPress", "Elementor", "Responsive Design"],
  },
  {
    id: "buzzzcraft",
    period: "2022 – 2023",
    role: "Web Developer",
    company: "Buzzzcraft",
    details:
      "Designed and developed user-friendly, visually engaging brand platforms aligned with client business goals.",
    technologies: ["Web Development", "UI/UX Design", "Brand Platforms"],
  },
  {
    id: "brandshark",
    period: "2021 – 2022",
    role: "Web Developer",
    company: "Brandshark",
    details:
      "Delivered front-end web interfaces, UI/UX enhancements, and responsive layouts across client projects.",
    technologies: ["HTML5", "CSS3", "JavaScript", "UI/UX"],
  },
];

export const EDUCATION: EducationRecord[] = [
  {
    id: "bsc-ux-design-dev",
    period: "University Degree",
    qualification: "Bachelor of Science (BSc UX Design & Development)",
    institution: "University Education",
    description:
      "Formal foundation in user experience design, visual systems, interface prototyping, and web engineering.",
    skills: [
      "User Experience Design",
      "Visual Systems",
      "Interface Prototyping",
      "Web Engineering",
      "Adobe XD",
      "Responsive Grids",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    index: "01",
    author: "Chaital Shah",
    role: "CEO",
    company: "Buzzzcraft",
    quote:
      "Working with Dheeraj was a game-changer for our online presence. His expertise and creativity transformed our website into a user-friendly, visually stunning platform that perfectly aligns with our brand. Exceptional work and timely delivery.",
  },
  {
    index: "02",
    author: "Ashok S",
    role: "WordPress Designer",
    company: "Shopamarketing",
    quote:
      "Working alongside Dheeraj has been an absolute pleasure. His dedication and work ethic are truly commendable. Not only is Dheeraj a hard worker, but his creativity shines through in every task he undertakes—swiftly grasping new concepts and elevating our collective work.",
  },
  {
    index: "03",
    author: "Bhargav",
    role: "Designer",
    company: "ABC Tech Solutions",
    quote:
      "Dheeraj surpassed our expectations in web development. His attention to detail, problem-solving skills, and commitment to excellence resulted in a sleek, responsive website that truly represents the quality of our products.",
  },
];

export const HOME_FAQS: FAQItem[] = [
  {
    id: "freelance-availability",
    question: "Are you available for freelance web development?",
    answer:
      "Yes. I take on freelance web development, Shopify and UI/UX projects. Send your requirements through the contact form, by email or by phone.",
  },
  {
    id: "bangalore-or-remote",
    question: "Do you only work with businesses in Bangalore?",
    answer:
      "No. I am based in Bengaluru and have built websites for clients in India, Australia and the UAE, working remotely.",
  },
  {
    id: "platforms-used",
    question: "Which platforms do you build websites on?",
    answer:
      "Shopify for online stores, WordPress (including Elementor) for content-managed sites, and HTML, CSS and JavaScript for custom builds.",
  },
  {
    id: "maintenance-existing",
    question: "Can you maintain or fix an existing website?",
    answer:
      "Yes. I handle content updates, plugin maintenance, backups, security and speed checks, including on sites I did not build.",
  },
];
