/* ============================================================
   B and Beyond — Content Model
   Single source of truth for all site copy & data.
   ============================================================ */

export const company = {
  name: "B and Beyond",
  tagline: "Building Beyond Expectations",
  industry: "Web Solutions & Custom Software Development",
  location: "Kozhikode, Kerala, India",
  email: "bandbeyondofficial@gmail.com",
  phones: ["+91 9746117985", "+91 8086645733"],
  phonesRaw: ["+919746117985", "+918086645733"],
  url: "https://bandbeyond.com",
};

export const nav = [
  { id: "cases", label: "Work", index: "01" },
  { id: "about", label: "Studio", index: "02" },
  { id: "services", label: "Services", index: "03" },
  { id: "products", label: "Products", index: "04" },
  { id: "process", label: "Process", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
];

export const countries = [
  "India",
  "Dubai",
  "Qatar",
  "Saudi Arabia",
  "United Kingdom",
  "United States",
];

export const trustStats = [
  { value: 6, suffix: "", label: "Countries served" },
  { value: 40, suffix: "+", label: "Products shipped" },
  { value: 18, suffix: "+", label: "Industries" },
  { value: 99, suffix: "%", label: "Client retention" },
];

export const about = {
  eyebrow: "The Studio",
  story:
    "We are a Kozhikode-based web solutions and custom software studio building premium digital products for startups, businesses, educational institutions, and enterprises across six countries.",
  mission:
    "To give every business — from a first-time founder to an established enterprise — access to world-class digital products, engineered with the same craft, performance, and care usually reserved for the few.",
  vision:
    "To become the studio the region trusts when the work has to be exceptional: fast, scalable, secure, and beautiful, built to last far beyond launch day.",
  principles: [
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

export type Service = {
  index: string;
  title: string;
  desc: string;
  tags: string[];
};

export const services: Service[] = [
  {
    index: "01",
    title: "Websites",
    desc: "Landing pages, business, corporate, portfolio and static or dynamic sites — engineered to convert and built to scale.",
    tags: ["Landing Pages", "Business", "Corporate", "Portfolio", "Static", "Dynamic"],
  },
  {
    index: "02",
    title: "E-commerce",
    desc: "Fast, secure storefronts with seamless checkout, payments and inventory — designed to sell around the clock.",
    tags: ["Storefronts", "Payments", "Checkout", "Catalog"],
  },
  {
    index: "03",
    title: "Web Applications",
    desc: "Custom web apps, SaaS platforms, CRM and ERP systems tailored precisely to how your business actually runs.",
    tags: ["SaaS", "CRM", "ERP", "Dashboards"],
  },
  {
    index: "04",
    title: "Custom Software",
    desc: "Bespoke software built from the ground up — from internal tools to full platforms, owned entirely by you.",
    tags: ["Bespoke", "Automation", "Platforms", "Integrations"],
  },
  {
    index: "05",
    title: "UI/UX Design",
    desc: "Research-led interface and experience design that makes complex products feel effortless and premium.",
    tags: ["Research", "Wireframes", "Prototyping", "Design Systems"],
  },
  {
    index: "06",
    title: "Growth & Care",
    desc: "Redesigns, API integration, SEO, performance optimization and long-term maintenance that keep you ahead.",
    tags: ["Redesign", "API", "SEO", "Optimization", "Maintenance"],
  },
];

export type Product = {
  index: string;
  name: string;
  category: string;
  blurb: string;
  features: string[];
  accent: string; // gradient css
};

export const products: Product[] = [
  {
    index: "01",
    name: "Auditorium Management",
    category: "Venue Operations",
    blurb:
      "Run bookings, availability, payments and customers from one calm, powerful dashboard.",
    features: [
      "Booking Management",
      "Hall Availability",
      "Payment Tracking",
      "Customer Management",
      "Reports",
    ],
    accent: "linear-gradient(135deg,#3b6ef6,#7b5cff)",
  },
  {
    index: "02",
    name: "Architectural Firm Suite",
    category: "Practice Management",
    blurb:
      "From first sketch to final invoice — track every project, site and client in one place.",
    features: [
      "Project Tracking",
      "Client Management",
      "Site Progress",
      "Staff Management",
      "Documents",
      "Billing",
    ],
    accent: "linear-gradient(135deg,#7b5cff,#24d3ee)",
  },
  {
    index: "03",
    name: "Hifzul Quran College",
    category: "Education",
    blurb:
      "A complete management system for Hifz colleges, with a dedicated portal for parents.",
    features: [
      "Student Management",
      "Attendance",
      "Fees",
      "Exams",
      "Parent Portal",
      "Reports",
    ],
    accent: "linear-gradient(135deg,#24d3ee,#3b6ef6)",
  },
  {
    index: "04",
    name: "Madrasa Management",
    category: "Education",
    blurb:
      "Everything a madrasa needs — teachers, parents and students connected through one app.",
    features: [
      "Student Management",
      "Teacher Portal",
      "Attendance",
      "Fees",
      "Exams",
      "Result Publishing",
      "Parent App",
      "Homework",
      "Notifications",
    ],
    accent: "linear-gradient(135deg,#8b5cf6,#3b6ef6)",
  },
];

export type ProcessStep = {
  index: string;
  title: string;
  desc: string;
};

export const process: ProcessStep[] = [
  { index: "01", title: "Discovery", desc: "We listen first — goals, users, constraints and the outcome that matters." },
  { index: "02", title: "Research", desc: "Market, competitors and technical landscape, distilled into a clear direction." },
  { index: "03", title: "Planning", desc: "Architecture, scope and a realistic roadmap with milestones you can see." },
  { index: "04", title: "Design", desc: "Premium UI and UX — wireframes to polished, responsive design systems." },
  { index: "05", title: "Development", desc: "Clean, scalable, secure code built with modern, battle-tested tooling." },
  { index: "06", title: "Testing", desc: "Rigorous QA across devices, performance, accessibility and security." },
  { index: "07", title: "Deployment", desc: "Smooth, monitored launch on reliable cloud infrastructure." },
  { index: "08", title: "Support", desc: "Long-term maintenance, optimization and growth — we stay in it with you." },
];

export type WhyItem = { title: string; desc: string };

export const whyChooseUs: WhyItem[] = [
  { title: "Craft over templates", desc: "Every product is designed and built from scratch for your brand — never a recycled theme." },
  { title: "Performance obsessed", desc: "We target 95+ Lighthouse, fast loads and buttery interactions as a baseline, not a bonus." },
  { title: "Built to scale", desc: "Architecture that holds up from your first user to your ten-thousandth without a rewrite." },
  { title: "Secure by default", desc: "Security, data protection and best practices baked in from the first commit." },
  { title: "Global delivery", desc: "Trusted by clients across India, the Gulf, the UK and the US — remote, on time." },
  { title: "Here for the long run", desc: "We don't disappear at launch. Maintenance and support keep you moving forward." },
];

export const experienceStats = [
  { value: 40, suffix: "+", label: "Projects delivered" },
  { value: 95, suffix: "+", label: "Lighthouse target" },
  { value: 6, suffix: "", label: "Countries" },
  { value: 24, suffix: "/7", label: "Support" },
];

export type CaseStudy = {
  title: string;
  category: string;
  filter: string;
  result: string;
  tags: string[];
  accent: string;
};

export const caseFilters = ["All", "Web", "Software", "E-commerce", "Education"];

export const caseStudies: CaseStudy[] = [
  {
    title: "Auditorium Booking Platform",
    category: "Custom Software",
    filter: "Software",
    result: "Bookings automated end-to-end",
    tags: ["Next.js", "PostgreSQL", "Payments"],
    accent: "linear-gradient(135deg,#3b6ef6,#7b5cff)",
  },
  {
    title: "Architecture Practice Suite",
    category: "Web Application",
    filter: "Software",
    result: "Projects & billing in one place",
    tags: ["React", "Node.js", "Cloud"],
    accent: "linear-gradient(135deg,#7b5cff,#24d3ee)",
  },
  {
    title: "Madrasa Management System",
    category: "Education Platform",
    filter: "Education",
    result: "Parents connected via mobile app",
    tags: ["Next.js", "Supabase", "Mobile"],
    accent: "linear-gradient(135deg,#24d3ee,#3b6ef6)",
  },
  {
    title: "Premium Corporate Website",
    category: "Business Website",
    filter: "Web",
    result: "3× faster, SEO-ready launch",
    tags: ["Next.js", "Tailwind", "SEO"],
    accent: "linear-gradient(135deg,#3b6ef6,#24d3ee)",
  },
  {
    title: "Fashion E-commerce Store",
    category: "E-commerce",
    filter: "E-commerce",
    result: "Conversion-first storefront",
    tags: ["Commerce", "Stripe", "CMS"],
    accent: "linear-gradient(135deg,#8b5cf6,#3b6ef6)",
  },
  {
    title: "Hifz College Portal",
    category: "Education Platform",
    filter: "Education",
    result: "Attendance & results digitized",
    tags: ["React", "MongoDB", "Portal"],
    accent: "linear-gradient(135deg,#24d3ee,#7b5cff)",
  },
];

export const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "Supabase",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "AWS",
  "Cloud",
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  location: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "B and Beyond delivered a platform that felt years ahead of anything our competitors had. Fast, elegant, and rock solid.",
    name: "Rashid A.",
    role: "Founder, Venue Group",
    location: "Dubai",
  },
  {
    quote:
      "They understood our practice better than we expected and shipped software that our whole team actually enjoys using.",
    name: "Meera Nair",
    role: "Principal Architect",
    location: "Kozhikode",
  },
  {
    quote:
      "The website they built loads instantly and ranks. Enquiries genuinely doubled within the first quarter.",
    name: "James Whitlock",
    role: "Director",
    location: "United Kingdom",
  },
  {
    quote:
      "From design to deployment it was seamless. The parent app changed how our institution communicates.",
    name: "Abdul Kareem",
    role: "Administrator, Islamic College",
    location: "Qatar",
  },
];

export type FAQ = { q: string; a: string };

export const faqs: FAQ[] = [
  {
    q: "What kind of projects do you take on?",
    a: "Everything from landing pages and business websites to e-commerce, SaaS platforms, CRM/ERP systems and fully bespoke custom software for startups, enterprises and educational institutions.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We serve clients across India, Dubai, Qatar, Saudi Arabia, the United Kingdom and the United States, and we're set up for smooth remote collaboration across time zones.",
  },
  {
    q: "How long does a typical project take?",
    a: "A focused website can launch in 2–4 weeks, while custom software and platforms run longer. After discovery we give you a clear roadmap with honest milestones.",
  },
  {
    q: "Will my website be fast and SEO-ready?",
    a: "Always. We target 95+ Lighthouse scores, optimized images, semantic SEO-ready markup and schema so you're fast, accessible and discoverable from day one.",
  },
  {
    q: "Do you provide support after launch?",
    a: "We do. Long-term maintenance, performance optimization and ongoing support are core to how we work — we stay with you well beyond launch.",
  },
  {
    q: "Can you redesign or rescue an existing project?",
    a: "Absolutely. We take on redesigns, performance rescues and migrations, modernizing what you have without losing what already works.",
  },
];

export const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "X", href: "https://x.com" },
];
