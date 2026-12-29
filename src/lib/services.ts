/* ============================================================
   Service pages: content for /services and /services/[slug]
   ============================================================ */

export interface ServiceSection {
  heading: string;
  body?: string;
  items?: { name: string; text: string }[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePage {
  slug: string;
  /** Short name used in cards and related links */
  name: string;
  /** One-line summary for the hub page */
  summary: string;
  /** <title> without the " | B & Beyond" suffix (added by the layout template) */
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: ServiceSection[];
  faqs: ServiceFaq[];
  related: string[];
}

/** Date the service page content last changed, for the sitemap. */
export const servicesUpdated = "2026-12-13";

export const servicePages: ServicePage[] = [
  {
    slug: "website-development",
    name: "Websites & Web Applications",
    summary:
      "Fast, SEO-ready business websites, web apps, SaaS platforms and dashboards.",
    seoTitle: "Website & Web App Development in Kozhikode",
    metaDescription:
      "Fast, SEO-ready business websites, web apps, SaaS platforms and dashboards, designed and built from scratch by B & Beyond in Kozhikode, Kerala.",
    h1: "Website and web application development in Kozhikode",
    intro:
      "Your website is often the first conversation a customer has with your business. We build fast, modern websites and web applications that explain what you do, connect you with customers and support your growth. Each one is designed and coded from scratch, with performance and search visibility built in from the start.",
    sections: [
      {
        heading: "What we build",
        items: [
          { name: "Business websites", text: "Company sites that make your value clear and turn visitors into enquiries." },
          { name: "Web apps", text: "Browser-based tools your customers or team use every day." },
          { name: "SaaS platforms", text: "Subscription software products, from first version to scale." },
          { name: "Portals and dashboards", text: "Client portals, admin panels and reporting views." },
        ],
      },
      {
        heading: "Built to be fast and found",
        body: "We target a Lighthouse score of 95 or more as a baseline, not a bonus. Pages load quickly on phones, work on every screen size and follow search engine best practices, so your site is ready to rank from launch day.",
      },
      {
        heading: "Our stack",
        body: "React and Next.js on the front end, Node.js, Supabase, PostgreSQL or MongoDB behind it, styled with Tailwind CSS and deployed on AWS with Docker.",
      },
      {
        heading: "How a website project runs",
        body: "Every project follows our 8-step process, from discovery and research through design, development, testing and a monitored launch, followed by ongoing support.",
      },
    ],
    faqs: [
      {
        question: "Will my website be fast and SEO-ready?",
        answer:
          "Always. We target 95+ Lighthouse scores, optimized images, semantic SEO-ready markup and schema so you’re fast, accessible and discoverable from day one.",
      },
      {
        question: "How long does a website take?",
        answer:
          "A focused website can launch in 2–4 weeks, while web apps and platforms run longer. After discovery we give you a clear roadmap with honest milestones.",
      },
      {
        question: "Do you work with clients outside India?",
        answer:
          "Yes. We serve clients across India, Dubai, Qatar, Saudi Arabia, the United Kingdom and the United States, with smooth remote collaboration across time zones.",
      },
    ],
    related: ["ui-ux-design", "ecommerce-development", "maintenance-support"],
  },
  {
    slug: "custom-software-development",
    name: "Custom Software",
    summary:
      "Purpose-built business systems, CRM, workflow automation and integrations.",
    seoTitle: "Custom Software Development in Kerala",
    metaDescription:
      "Purpose-built business software, CRM, workflow automation and integrations for startups, businesses and institutions, from B & Beyond in Kozhikode.",
    h1: "Custom software development for your business",
    intro:
      "Off-the-shelf software makes you work its way. Custom software works yours. We build purpose-built tools that solve real business problems, from small internal tools to complex business platforms, designed around how your team actually works.",
    sections: [
      {
        heading: "What we build",
        items: [
          { name: "Business systems", text: "The core tools your operations run on." },
          { name: "CRM", text: "Customer records, follow-ups and pipelines shaped to your sales process." },
          { name: "Workflow automation", text: "Repetitive steps handled by software, not spreadsheets." },
          { name: "Enterprise software", text: "Larger systems for organisations with many teams or locations." },
          { name: "Integrations", text: "Connecting your software with the tools you already use." },
        ],
      },
      {
        heading: "Built to scale and stay secure",
        body: "We design the architecture so it holds up from your first user to your ten-thousandth without a rewrite. Security and data protection are built in from the first commit.",
      },
      {
        heading: "From idea to working software",
        body: "We start by listening: your goals, your users, your constraints. Then we research, plan the architecture and a realistic roadmap with visible milestones, design, build, test across devices, and launch on reliable cloud infrastructure.",
      },
      {
        heading: "Example",
        body: "We built an auditorium booking platform that automates bookings end to end, from checking hall availability to confirming the event.",
      },
    ],
    faqs: [
      {
        question: "What kind of projects do you take on?",
        answer:
          "Everything from landing pages and business websites to e-commerce, SaaS platforms, CRM/ERP systems and fully bespoke custom software for startups, enterprises and educational institutions.",
      },
      {
        question: "Can you rescue or redesign an existing system?",
        answer:
          "Absolutely. We take on redesigns, performance rescues and migrations, modernizing what you have without losing what already works.",
      },
      {
        question: "Do you provide support after launch?",
        answer:
          "We do. Long-term maintenance, performance optimization and ongoing support are core to how we work.",
      },
    ],
    related: ["erp-crm-saas-development", "ai-integration-automation", "maintenance-support"],
  },
  {
    slug: "erp-crm-saas-development",
    name: "Digital Products & Platforms",
    summary:
      "Industry-specific ERP, CRM, management software and SaaS products.",
    seoTitle: "ERP, CRM & SaaS Product Development",
    metaDescription:
      "Industry-specific ERP, CRM, management software and SaaS products that help businesses run their operations in one place. Built by B & Beyond, Kerala.",
    h1: "Industry-specific ERP, CRM and SaaS products",
    intro:
      "Some industries need more than a single tool: they need one system that runs bookings, clients, staff, fees, documents and billing together. We turn industry-specific needs into complete software products that help businesses manage their operations in one place, and we help founders turn an idea into a SaaS product of their own.",
    sections: [
      {
        heading: "What we build",
        items: [
          { name: "Industry-specific ERP", text: "One system for an entire operation." },
          { name: "CRM and management software", text: "Clients, projects and teams in one view." },
          { name: "SaaS products", text: "Subscription software you can sell to others." },
          { name: "Product development", text: "From first version to a product that grows." },
        ],
      },
      {
        heading: "Products we’ve built",
        items: [
          { name: "Auditorium Management", text: "Bookings, hall availability, payments, customers and reports from one dashboard." },
          { name: "Architectural Firm Suite", text: "Project tracking, clients, site progress, staff, documents and billing." },
          { name: "Hifzul Quran College", text: "Students, attendance, fees, exams, reports and a parent portal." },
          { name: "Madrasa Management", text: "Teacher portal, attendance, fees, exams, results, homework and a parent app." },
        ],
      },
    ],
    faqs: [
      {
        question: "Can you adapt one of your products for my organisation?",
        answer: "Yes. Every product is customised for the organisation using it, so it fits how your team already works rather than the other way round.",
      },
      {
        question: "Can you build a SaaS product I sell to my own customers?",
        answer:
          "Yes. We design and build SaaS products from the first version onwards, and we can host and run the product for you after launch.",
      },
    ],
    related: ["custom-software-development", "ui-ux-design", "maintenance-support"],
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Solutions",
    summary:
      "Online stores with connected payments, inventory and order management.",
    seoTitle: "E-commerce Website Development in Kozhikode",
    metaDescription:
      "Online stores with connected payments, inventory and order management, built for conversion by B & Beyond, a web studio in Kozhikode, Kerala.",
    h1: "E-commerce website development",
    intro:
      "Selling online works best when your storefront, payments, stock and orders all talk to each other. We create seamless online shopping experiences with connected storefronts, payments, inventory and order management, designed to turn browsers into buyers.",
    sections: [
      {
        heading: "What’s included",
        items: [
          { name: "Online stores", text: "A custom storefront built for your brand and your products." },
          { name: "Payments", text: "Secure checkout built into your store." },
          { name: "Inventory", text: "Stock levels that stay accurate as orders come in." },
          { name: "Integrations", text: "Connections to shipping, accounting or the tools you already run." },
        ],
      },
      {
        heading: "Example",
        body: "We built an online store for a fashion brand, with a storefront designed to turn visitors into buyers.",
      },
    ],
    faqs: [
      {
        question: "Do you build on Shopify or fully custom?",
        answer:
          "Both. We build on Shopify when you want a proven platform you can manage easily, and fully custom stores when you need features or a design that a platform can’t offer.",
      },
      {
        question: "Will my store be fast on mobile?",
        answer:
          "Yes. We build every site to load quickly on phones and aim for a Lighthouse score of 95 or more.",
      },
    ],
    related: ["website-development", "ui-ux-design", "maintenance-support"],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX & Product Design",
    summary:
      "Product strategy, UI/UX design, prototyping and design systems.",
    seoTitle: "UI/UX & Product Design Studio in Kerala",
    metaDescription:
      "Product strategy, UI/UX design, prototyping and design systems that make complex software feel simple. B & Beyond, a design and software studio in Kozhikode.",
    h1: "UI/UX and product design",
    intro:
      "Good software feels simple, even when what it does is complex. We design digital experiences around how people actually think and work, from wireframes to polished, responsive design systems.",
    sections: [
      {
        heading: "What we do",
        items: [
          { name: "Product strategy", text: "Deciding what to build first, and why." },
          { name: "UI/UX design", text: "Screens and flows that are clear and easy to use." },
          { name: "Prototyping", text: "Clickable designs you can test before anything is built." },
          { name: "Design systems", text: "Consistent components so your product stays coherent as it grows." },
        ],
      },
      {
        heading: "Design and build in one studio",
        body: "Because our designers and developers work together, what you approve in design is what gets built, with no hand-off gaps between agencies.",
      },
    ],
    faqs: [
      {
        question: "Can you design only, without building?",
        answer:
          "Yes. We take design-only projects, from prototypes to complete design systems, and hand over files your own developers can build from. If you want us to build it later, the same team is ready.",
      },
      {
        question: "Can you redesign an existing product?",
        answer:
          "Absolutely. We take on redesigns, performance rescues and migrations, modernizing what you have without losing what already works.",
      },
    ],
    related: ["website-development", "erp-crm-saas-development", "custom-software-development"],
  },
  {
    slug: "ai-integration-automation",
    name: "AI Integration & Automation",
    summary:
      "AI assistants, smart automation and business intelligence in your workflows.",
    seoTitle: "AI Integration & Business Automation",
    metaDescription:
      "Bring AI into everyday workflows with AI assistants, smart automation and business intelligence that cut repetitive work. B & Beyond, Kozhikode.",
    h1: "AI integration and business automation",
    intro:
      "AI is most useful when it fits into the work your team already does. We bring AI into everyday business workflows to reduce repetitive work, improve decisions and help people get more done, in the systems you already use.",
    sections: [
      {
        heading: "What we build",
        items: [
          { name: "AI assistants", text: "Helpers that answer questions or draft work inside your tools." },
          { name: "Smart automation", text: "Routine steps handled automatically, with people in charge of the decisions." },
          { name: "AI workflows", text: "Multi-step processes that combine your data with AI." },
          { name: "Business intelligence", text: "Clearer reporting and insight from the data you already have." },
        ],
      },
      {
        heading: "Your data stays protected",
        body: "Your customer and business data is what keeps your company running, so we treat it that way. Every AI feature we build uses only the data it needs, follows rules you agree to before work starts, and keeps you in control of what is shared and what stays private.",
      },
    ],
    faqs: [
      {
        question: "Can you add AI to software we already have?",
        answer:
          "Yes. Integrating AI into existing systems is the focus of this service; for systems built around AI from the start, see AI-native systems.",
      },
      {
        question: "Is our data safe?",
        answer: "Yes. Protecting your data comes first. We plan every AI feature around the data it actually needs, agree with you up front what AI tools can and can’t see, and keep your business information under your control.",
      },
    ],
    related: ["ai-native-systems", "custom-software-development", "maintenance-support"],
  },
  {
    slug: "ai-native-systems",
    name: "AI-Native Systems",
    summary:
      "Business systems designed to work with AI from the ground up.",
    seoTitle: "AI-Native Business Software Development",
    metaDescription:
      "Business systems designed to work with AI from the ground up, so your data, workflows and operations are easy for AI to understand and act on.",
    h1: "AI-native business systems",
    intro:
      "Most software was built before AI, and adding it later has limits. We build business systems designed to work with AI from the ground up, making your company’s data, workflows and operations easier for AI to understand and act on.",
    sections: [
      {
        heading: "What this means",
        items: [
          { name: "AI-ready architecture", text: "Data and structure that AI can read and use reliably." },
          { name: "Intelligent workflows", text: "Processes that use AI at the steps where it helps." },
          { name: "Context-aware systems", text: "Software that understands where each task stands." },
          { name: "AI integrations", text: "Connections to the AI models and tools that suit your work." },
        ],
      },
    ],
    faqs: [
      {
        question: "How is this different from AI integration?",
        answer:
          "AI integration adds AI to systems you already have. AI-native systems are new systems designed around AI from the start.",
      },
    ],
    related: ["ai-integration-automation", "custom-software-development", "erp-crm-saas-development"],
  },
  {
    slug: "maintenance-support",
    name: "System Evolution & Support",
    summary:
      "Maintenance, performance, modernisation and AI upgrades after launch.",
    seoTitle: "Website & Software Maintenance and Support",
    metaDescription:
      "Keep your website or software secure, fast and useful with ongoing maintenance, modernisation, performance work and AI upgrades from B & Beyond.",
    h1: "Website and software maintenance and support",
    intro:
      "Launch day is the start, not the finish. We keep digital products secure, scalable and useful through continuous improvement, new integrations and AI adoption, so your investment keeps paying off.",
    sections: [
      {
        heading: "What’s included",
        items: [
          { name: "Maintenance", text: "Updates, fixes and monitoring." },
          { name: "Performance", text: "Keeping pages and systems fast as they grow." },
          { name: "Modernisation", text: "Bringing older systems up to date." },
          { name: "AI upgrades", text: "Adding AI features as your needs change." },
        ],
      },
    ],
    faqs: [
      {
        question: "Do you support sites you didn’t build?",
        answer:
          "Yes. We take on redesigns, performance rescues and migrations, modernizing what you have without losing what already works.",
      },
      {
        question: "How do support plans work?",
        answer: "They’re flexible. You can keep us on an ongoing plan for regular updates, monitoring and improvements, or come to us when you need something done. We agree the scope with you up front, so you always know what’s covered.",
      },
    ],
    related: ["website-development", "custom-software-development", "ai-integration-automation"],
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((s) => s.slug === slug);
}
