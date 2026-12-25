/* ============================================================
   B & Beyond — Single Source of Truth Content Model
   Matching reference design exactly
   ============================================================ */

export const company = {
  name: "B & Beyond",
  tagline: "Building Beyond Expectations",
  eyebrow: "Building beyond expectations",
  description:
    "We’re a premium web solutions & custom software studio, engineering fast, scalable digital products for startups, businesses and institutions worldwide.",
  location: "Kattayattuparamba, Kallai, Kozhikode (Calicut), Kerala 673003",
  email: "bnbeyondtechnologies@gmail.com",
  phones: ["+91 62386 77530"],
  whatsapp: "https://wa.me/916238677530",
  url: "https://bnbeyond.in",
};

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#studio", label: "Studio" },
  { href: "/services", label: "Services" },
  { href: "/#products", label: "Products" },
  { href: "/#process", label: "Process" },
  { href: "/#contact", label: "Contact" },
];

export const countries = [
  "India",
  "Dubai",
  "Qatar",
  "Saudi Arabia",
  "United Kingdom",
  "United States",
];

export const heroStats = [
  { value: "6", label: "Countries served" },
  { value: "95+", label: "Lighthouse target" },
  { value: "8", label: "Step process" },
  { value: "24h", label: "Enquiry reply time" },
];

export const studioData = {
  eyebrow: "The Studio",
  heading: "Software that helps businesses",
  headingHighlight: "work smarter.",
  lead: "We’re a Kozhikode-based studio building premium digital products for startups, businesses, institutions and enterprises across six countries.",
  mission: {
    index: "01 — Mission",
    title: "Make world-class software accessible to every business.",
    desc: "From a first-time founder to an established enterprise, we engineer products with craft, performance and care.",
  },
  vision: {
    index: "02 — Vision",
    title: "The studio the region trusts when the work has to be exceptional.",
    desc: "Fast, scalable, secure and beautiful, built to last far beyond launch day.",
  },
  valuesLabel: "What we stand for",
  values: [
    "Premium UI",
    "Performance",
    "Scalability",
    "Clean Code",
    "Security",
    "SEO",
    "Responsive Design",
    "Long-term Support",
  ],
};

export interface ServiceItem {
  href?: string;
  index: string;
  /** URL slug of the service page at /services/[slug] */
  slug: string;
  title: string;
  desc: string;
  tags: string[];
}

export const servicesData: ServiceItem[] = [
  {
    index: "01",
    slug: "custom-software-development",
    title: "Custom Software",
    href: "/software-company-in-calicut",
    desc: "Purpose-built software that solves real business problems — from internal tools to complex business platforms.",
    tags: [
      "Business Systems",
      "CRM",
      "Workflow Automation",
      "Enterprise Software",
      "Integrations",
    ],
  },
  {
    index: "02",
    slug: "ai-integration-automation",
    title: "AI Integration & Automation",
    desc: "Bring AI into everyday business workflows to reduce repetitive work, improve decisions, and help people get more done.",
    tags: [
      "AI Assistants",
      "Smart Automation",
      "AI Workflows",
      "Business Intelligence",
    ],
  },
  {
    index: "03",
    slug: "ai-native-systems",
    title: "AI-Native Systems",
    desc: "Build business systems designed to work with AI from the ground up — making company data, workflows, and operations easier for AI to understand and act on.",
    tags: [
      "AI-Ready Architecture",
      "Intelligent Workflows",
      "Context-Aware Systems",
      "AI Integrations",
    ],
  },
  {
    index: "04",
    slug: "website-development",
    title: "Websites & Web Applications",
    href: "/web-design-company-in-calicut",
    desc: "Fast, modern digital experiences that communicate your value, connect with customers, and support business growth.",
    tags: [
      "Business Websites",
      "Web Apps",
      "SaaS Platforms",
      "Portals & Dashboards",
    ],
  },
  {
    index: "05",
    slug: "erp-crm-saas-development",
    title: "Digital Products & Platforms",
    desc: "Transform industry-specific needs into complete software products that help businesses manage their operations in one place.",
    tags: [
      "Industry-Specific ERP",
      "CRM",
      "Management Software",
      "SaaS Products",
      "Product Development",
    ],
  },
  {
    index: "06",
    slug: "ui-ux-design",
    title: "UI/UX & Product Design",
    desc: "Make complex systems feel simple, intuitive, and human — designing digital experiences around how people actually think and work.",
    tags: [
      "Product Strategy",
      "UI/UX Design",
      "Prototyping",
      "Design Systems",
    ],
  },
  {
    index: "07",
    slug: "ecommerce-development",
    title: "E-commerce Solutions",
    desc: "Create seamless online shopping experiences with connected storefronts, payments, inventory, and order management.",
    tags: [
      "Online Stores",
      "Payments",
      "Inventory",
      "Integrations",
    ],
  },
  {
    index: "08",
    slug: "maintenance-support",
    title: "System Evolution & Support",
    desc: "Keep digital products secure, scalable, and useful through continuous improvement, integrations, and AI adoption.",
    tags: [
      "Modernization",
      "Performance",
      "Maintenance",
      "AI Upgrades",
    ],
  },
];

export interface ProductItem {
  href?: string;
  index: string;
  category: string;
  name: string;
  desc: string;
  tags: string[];
}

export const productsData: ProductItem[] = [
  {
    index: "01",
    category: "Venue Operations",
    name: "Auditorium Management",
    href: "/auditorium-management-software",
    desc: "Run bookings, availability, payments and customers from one calm, powerful dashboard.",
    tags: [
      "Booking Management",
      "Hall Availability",
      "Payment Tracking",
      "Customer Management",
      "Reports",
    ],
  },
  {
    index: "02",
    category: "Practice Management",
    name: "Architectural Firm Suite",
    desc: "From first sketch to final invoice — track every project, site and client in one place.",
    tags: [
      "Project Tracking",
      "Client Management",
      "Site Progress",
      "Staff",
      "Documents",
      "Billing",
    ],
  },
  {
    index: "03",
    category: "Education",
    name: "Hifzul Quran College",
    desc: "A complete management system for Hifz colleges, with a dedicated portal for parents.",
    tags: [
      "Students",
      "Attendance",
      "Fees",
      "Exams",
      "Parent Portal",
      "Reports",
    ],
  },
  {
    index: "04",
    category: "Education",
    name: "Madrasa Management",
    desc: "Everything a madrasa needs — teachers, parents and students connected through one app.",
    tags: [
      "Teacher Portal",
      "Attendance",
      "Fees",
      "Exams",
      "Results",
      "Parent App",
      "Homework",
    ],
  },
];

export interface ProcessItem {
  index: string;
  title: string;
  desc: string;
}

export const processData: ProcessItem[] = [
  {
    index: "01",
    title: "Discovery",
    desc: "We listen first — goals, users, constraints and the outcome that matters.",
  },
  {
    index: "02",
    title: "Research",
    desc: "Market, competitors and technical landscape, distilled into a clear direction.",
  },
  {
    index: "03",
    title: "Planning",
    desc: "Architecture, scope and a realistic roadmap with milestones you can see.",
  },
  {
    index: "04",
    title: "Design",
    desc: "Premium UI and UX — wireframes to polished, responsive design systems.",
  },
  {
    index: "05",
    title: "Development",
    desc: "Clean, scalable, secure code built with modern, battle-tested tooling.",
  },
  {
    index: "06",
    title: "Testing",
    desc: "Rigorous QA across devices, performance, accessibility and security.",
  },
  {
    index: "07",
    title: "Deployment",
    desc: "Smooth, monitored launch on reliable cloud infrastructure.",
  },
  {
    index: "08",
    title: "Support",
    desc: "Long-term maintenance, optimization and growth — we stay in it with you.",
  },
];

export interface WhyItem {
  index: string;
  title: string;
  desc: string;
}

export const whyChooseData: WhyItem[] = [
  {
    index: "01",
    title: "Craft over templates",
    desc: "Every product is designed and built from scratch for your brand — never a recycled theme.",
  },
  {
    index: "02",
    title: "Performance obsessed",
    desc: "We target 95+ Lighthouse, fast loads and buttery interactions as a baseline, not a bonus.",
  },
  {
    index: "03",
    title: "Built to scale",
    desc: "Architecture that holds up from your first user to your ten-thousandth without a rewrite.",
  },
  {
    index: "04",
    title: "Secure by default",
    desc: "Security, data protection and best practices baked in from the first commit.",
  },
  {
    index: "05",
    title: "Global delivery",
    desc: "Trusted by clients across India, the Gulf, the UK and the US — remote, on time.",
  },
  {
    index: "06",
    title: "Here for the long run",
    desc: "We don’t disappear at launch. Maintenance and support keep you moving forward.",
  },
];

export interface CaseStudyItem {
  href?: string;
  category: string;
  title: string;
  result: string;
  bg?: string;
  badgeBg?: string;
  badgeColor?: string;
  textColor?: string;
  minHeight: number;
}

export const caseStudiesData: CaseStudyItem[] = [
  {
    category: "Custom Software",
    title: "Auditorium Booking Platform",
    href: "/auditorium-management-software",
    result: "Bookings automated end-to-end",
    bg: "#17402a",
    badgeBg: "var(--mint)",
    badgeColor: "var(--forest)",
    textColor: "var(--mint)",
    minHeight: 340,
  },
  {
    category: "Web Application",
    title: "Architecture Practice Suite",
    result: "Projects & billing in one place",
    bg: "var(--mint)",
    badgeBg: "var(--forest)",
    badgeColor: "var(--mint)",
    textColor: "var(--forest)",
    minHeight: 250,
  },
  {
    category: "Education Platform",
    title: "Madrasa Management System",
    result: "Parents connected via mobile app",
    bg: "var(--lime)",
    badgeBg: "var(--forest)",
    badgeColor: "var(--mint)",
    textColor: "var(--forest)",
    minHeight: 380,
  },
  {
    category: "Business Website",
    title: "Premium Corporate Website",
    result: "3× faster, SEO-ready launch",
    bg: "var(--sage)",
    badgeBg: "var(--forest)",
    badgeColor: "var(--mint)",
    textColor: "var(--forest)",
    minHeight: 400,
  },
  {
    category: "E-commerce",
    title: "Fashion E-commerce Store",
    result: "Conversion-first storefront",
    bg: "#17402a",
    badgeBg: "var(--lime)",
    badgeColor: "var(--forest)",
    textColor: "var(--mint)",
    minHeight: 270,
  },
  {
    category: "Education Platform",
    title: "Hifz College Portal",
    result: "Attendance & results digitized",
    bg: "var(--mint)",
    badgeBg: "var(--forest)",
    badgeColor: "var(--mint)",
    textColor: "var(--forest)",
    minHeight: 300,
  },
];

export const technologiesData = [
  "React",
  "Next.js",
  "Node.js",
  "Supabase",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "AWS",
];

export const testimonialData = {
  quote:
    "“B & Beyond delivered a platform that felt years ahead of anything our competitors had. Fast, elegant, and rock solid.”",
  author: "Rashid A.",
  role: "Founder, Venue Group · Dubai",
};

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "Everything from landing pages and business websites to e-commerce, SaaS platforms, CRM/ERP systems and fully bespoke custom software for startups, enterprises and educational institutions.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. We serve clients across India, Dubai, Qatar, Saudi Arabia, the United Kingdom and the United States, with smooth remote collaboration across time zones.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A focused website can launch in 2–4 weeks, while custom software and platforms run longer. After discovery we give you a clear roadmap with honest milestones.",
  },
  {
    question: "Will my website be fast and SEO-ready?",
    answer:
      "Always. We target 95+ Lighthouse scores, optimized images, semantic SEO-ready markup and schema so you’re fast, accessible and discoverable from day one.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "We do. Long-term maintenance, performance optimization and ongoing support are core to how we work.",
  },
  {
    question: "Can you redesign or rescue an existing project?",
    answer:
      "Absolutely. We take on redesigns, performance rescues and migrations, modernizing what you have without losing what already works.",
  },
];

export const mascots = {
  hero: {
    src: "/images/mascot-1.webp",
    alt: "B & Beyond octopus mascot waving hello",
    width: 445,
    height: 371,
  },
  services: {
    src: "/images/mascot-2.webp",
    alt: "Octopus mascot working on a laptop with a B logo",
    width: 428,
    height: 352,
  },
  faq: {
    src: "/images/mascot-3.webp",
    alt: "Octopus mascot thinking",
    width: 411,
    height: 365,
  },
  contact: {
    src: "/images/mascot-4.webp",
    alt: "Octopus mascot celebrating",
    width: 441,
    height: 370,
  },
  studio: {
    src: "/images/mascot-5.webp",
    alt: "Calm octopus mascot",
    width: 882,
    height: 773,
  },
  why: {
    src: "/images/mascot-6.webp",
    alt: "Octopus mascot giving a thumbs up",
    width: 410,
    height: 382,
  },
};

export const socialLinks = [
  { label: "Instagram ↗", href: "https://www.instagram.com/bnbeyond.in/" },
  { label: "LinkedIn ↗", href: "https://www.linkedin.com/company/bnbeyond/" },
];
