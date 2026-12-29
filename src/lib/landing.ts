import type { FAQItem } from "@/lib/data";

/* Search landing pages, served by src/app/[slug]/page.tsx.
   Adding an entry here also adds it to the footer and the sitemap. */

export interface LandingPageData {
  slug: string;
  /** Date the page content last changed (YYYY-MM-DD). Used in the sitemap. */
  updated: string;
  linkLabel: string;
  metaTitle: string;
  metaDescription: string;
  schemaType: "Service" | "SoftwareApplication";
  schemaName: string;
  eyebrow: string;
  heading: string;
  headingHighlight: string;
  lead: string;
  cta: string;
  offersHeading: string;
  offers: { title: string; desc: string }[];
  detailsHeading: string;
  details: { title: string; desc: string }[];
  /** Optional demo walkthrough. Also turns the main buttons into WhatsApp demo requests. */
  demo?: {
    heading: string;
    lead: string;
    steps: { title: string; desc: string }[];
    note: string;
    /** Message already filled in when WhatsApp opens. */
    message: string;
  };
  faqs: FAQItem[];
}

export const landingPages: LandingPageData[] = [
  {
    slug: "web-design-company-in-calicut",
    updated: "2026-12-25",
    linkLabel: "Web design in Calicut",
    metaTitle: "Web Design Company in Calicut (Kozhikode)",
    metaDescription:
      "B & Beyond is a web design and web development company in Calicut (Kozhikode). Custom business websites, online stores and web apps, designed from scratch.",
    schemaType: "Service",
    schemaName: "Web design and development",
    eyebrow: "Web Design · Kozhikode",
    heading: "Web design company in",
    headingHighlight: "Calicut",
    lead: "We design and build websites for businesses in Calicut and across Kerala. Every site is made from scratch for your brand, works well on phones, and is structured so Google can understand it.",
    cta: "Get a website quote",
    offersHeading: "Websites we design and build.",
    offers: [
      {
        title: "Business websites",
        desc: "A clear, fast site that explains what you do, shows your work and makes it easy for customers to call, message or visit you.",
      },
      {
        title: "E-commerce websites",
        desc: "Online stores with product pages, payments, inventory and order management connected in one place.",
      },
      {
        title: "Landing pages",
        desc: "A focused page for one service, offer or campaign, built around a single action you want visitors to take.",
      },
      {
        title: "Web applications",
        desc: "Customer portals, dashboards and SaaS platforms for when a website needs to do real work, not only show information.",
      },
      {
        title: "Website redesign",
        desc: "We modernise an existing site or move it to a faster setup, and keep the parts that already work for you.",
      },
      {
        title: "Maintenance & support",
        desc: "Updates, performance work and fixes after launch, so the site stays secure and useful.",
      },
    ],
    detailsHeading: "What you can expect from us.",
    details: [
      {
        title: "Designed for your business",
        desc: "We start with your customers and goals, then design the pages. We don’t reuse a stock theme with your logo on top.",
      },
      {
        title: "Built to load fast",
        desc: "We build with Next.js and React, optimise every image, and target a Lighthouse score of 95 or more.",
      },
      {
        title: "Ready for search",
        desc: "Clean page structure, titles, descriptions and schema markup are part of the build, not an extra added later.",
      },
      {
        title: "A local team",
        desc: "Our studio is in Kallai, Kozhikode. You deal directly with the people who design and build your site.",
      },
    ],
    faqs: [
      {
        question: "How much does a website cost in Calicut?",
        answer:
          "It depends on the number of pages, the design work and features such as payments or bookings. Tell us what you need and we’ll send a quote for that scope.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "A focused business website can launch in 2–4 weeks. Online stores and web applications take longer. You get a roadmap with milestones after discovery.",
      },
      {
        question: "Can you redesign my existing website?",
        answer:
          "Yes. We take on redesigns, speed improvements and migrations, and we keep what already works, including pages that bring you visitors from Google.",
      },
      {
        question: "Do you work with businesses outside Calicut?",
        answer:
          "Yes. We’re based in Kozhikode and work remotely with clients elsewhere in Kerala, the rest of India and abroad.",
      },
    ],
  },
  {
    slug: "software-company-in-calicut",
    updated: "2026-12-25",
    linkLabel: "Software company in Calicut",
    metaTitle: "Software Company in Calicut | Custom Software, ERP & CRM",
    metaDescription:
      "Software development company in Calicut (Kozhikode) building custom software, ERP, CRM, workflow automation and AI integrations around how your business works.",
    schemaType: "Service",
    schemaName: "Custom software development",
    eyebrow: "Software Development · Kozhikode",
    heading: "Software company in",
    headingHighlight: "Calicut",
    lead: "We build custom software for businesses that have outgrown spreadsheets, registers and disconnected apps. From one internal tool to a complete ERP, we shape it around the way your team already works.",
    cta: "Discuss your software",
    offersHeading: "Software we develop.",
    offers: [
      {
        title: "Custom business software",
        desc: "Internal tools and complete platforms built for one job: solving the problem your current system can’t.",
      },
      {
        title: "ERP software",
        desc: "Industry-specific ERP that brings operations, staff, billing and reports into one system.",
      },
      {
        title: "CRM software",
        desc: "Track enquiries, customers and follow-ups in a CRM that matches your sales process.",
      },
      {
        title: "Workflow automation",
        desc: "Remove repeated data entry and manual hand-offs by connecting the tools your team uses.",
      },
      {
        title: "AI integration",
        desc: "Add AI assistants and smart automation to everyday work where they save real time.",
      },
      {
        title: "SaaS product development",
        desc: "We design, build and support software products for founders, from first version to ongoing growth.",
      },
    ],
    detailsHeading: "How we build software that gets used.",
    details: [
      {
        title: "We learn the work first",
        desc: "Before writing code, we go through your process, your users and your constraints. That decides what gets built, and what doesn’t.",
      },
      {
        title: "You see it early",
        desc: "Work is split into milestones, so you can try the software and change direction before everything is finished.",
      },
      {
        title: "Built to grow",
        desc: "We use proven technology, including Next.js, Node.js, PostgreSQL and AWS, so the system can grow with your business.",
      },
      {
        title: "Support after launch",
        desc: "We stay on for maintenance, improvements and new features. Launch is not the end of the project.",
      },
    ],
    faqs: [
      {
        question: "What kind of software do you develop?",
        answer:
          "Custom business systems, ERP, CRM, workflow automation, web applications and SaaS products. Our own products include systems for auditoriums, architecture firms, madrasas and Hifz colleges.",
      },
      {
        question: "Should I buy ready-made software or build custom?",
        answer:
          "If a ready-made product covers your needs, it is usually the quicker choice. Custom software makes sense when your process doesn’t fit the product, or when you pay for several tools that don’t work together. We’ll tell you honestly which one suits you.",
      },
      {
        question: "How much does custom software cost?",
        answer:
          "Cost depends on the features, number of user roles and integrations. After a discovery conversation we give you a defined scope, a roadmap and a quote.",
      },
      {
        question: "Can you improve software we already use?",
        answer:
          "Yes. We modernise existing systems, fix performance problems, add integrations and migrate older software to a better setup.",
      },
    ],
  },
  {
    slug: "auditorium-management-software",
    updated: "2026-12-29",
    linkLabel: "Auditorium software",
    metaTitle: "Auditorium Management & Booking Software in Kerala",
    metaDescription:
      "Auditorium management software for halls and convention centres. Manage bookings, hall availability, payments, customers and reports from one dashboard.",
    schemaType: "SoftwareApplication",
    schemaName: "B & Beyond Auditorium Management Software",
    eyebrow: "Venue Software · Kerala",
    heading: "Auditorium management",
    headingHighlight: "software",
    lead: "Run your auditorium, marriage hall or convention centre from one dashboard. See which dates are free, record bookings, track payments and keep every customer’s details together.",
    cta: "Book a demo on WhatsApp",
    offersHeading: "Everything about a booking, in one place.",
    offers: [
      {
        title: "Booking management",
        desc: "Record every booking with its date, event and customer, and find it again in seconds.",
      },
      {
        title: "Hall availability",
        desc: "Check whether a date is free while the customer is still on the phone.",
      },
      {
        title: "Payment tracking",
        desc: "See what has been paid against each booking and what is still due.",
      },
      {
        title: "Customer management",
        desc: "Keep contact details and booking history together, instead of spread across diaries and phones.",
      },
      {
        title: "Reports",
        desc: "Understand your bookings and income without adding up a register by hand.",
      },
      {
        title: "Adapted to your venue",
        desc: "Need something specific to your hall? We built the software, so we can extend it for you.",
      },
    ],
    detailsHeading: "Why venues move off the booking diary.",
    details: [
      {
        title: "One source of truth",
        desc: "When dates live in a diary, a spreadsheet and someone’s memory, two families can be promised the same day. One shared calendar reduces that risk.",
      },
      {
        title: "Fewer payment disputes",
        desc: "Advances and balances are recorded against the booking, so your office and your customer can refer to the same record.",
      },
      {
        title: "Answers without the manager",
        desc: "Staff can check a date or a balance themselves, even when the person who usually knows is away.",
      },
      {
        title: "Support from Kozhikode",
        desc: "The team that builds the software is based in Kallai, Kozhikode, and supports it after you go live.",
      },
    ],
    demo: {
      heading: "See one booking from start to finish.",
      lead: "In the demo we follow a single booking the way your office would handle it, so you can judge whether the software suits your venue.",
      steps: [
        {
          title: "Check the date",
          desc: "A customer calls about a wedding. Look up the day and see whether the hall is free.",
        },
        {
          title: "Record the booking",
          desc: "Enter the event and the customer’s details, so the date is taken and everyone can see it.",
        },
        {
          title: "Add the advance",
          desc: "Record what the customer has paid and see the balance that is still due.",
        },
        {
          title: "Open the reports",
          desc: "Finish with the bookings and income view an owner would check.",
        },
      ],
      note: "Tell us your venue’s name, its location and how you take bookings today. We’ll use that to focus the demo on your work.",
      message:
        "Hi B & Beyond, I'd like a demo of your auditorium management software.\n\nVenue name:\nLocation:\nNumber of halls:\nHow we take bookings now:",
    },
    faqs: [
      {
        question: "Who is this auditorium software for?",
        answer:
          "Owners and managers of auditoriums, marriage halls, convention centres and similar venues that take bookings by date.",
      },
      {
        question: "Can it be customised for our hall?",
        answer:
          "Yes. If your venue has its own rules, packages or reports, tell us how you work and we’ll scope the changes.",
      },
      {
        question: "How much does auditorium management software cost?",
        answer:
          "The price depends on your venue and any custom features. Tell us how many halls you have, how you take bookings and what you need changed, and we’ll reply with a quote.",
      },
      {
        question: "Is this the same as hall booking software?",
        answer:
          "It covers hall booking and the work around it. Along with dates and availability, it keeps payments, customer details and reports in the same place.",
      },
      {
        question: "We already have bookings in a diary. Can we still switch?",
        answer:
          "Yes. Tell us how your upcoming bookings are kept, such as a diary or a spreadsheet, and we’ll agree with you how to bring them across before you start.",
      },
      {
        question: "Can we see it before deciding?",
        answer:
          "Yes. Message us on WhatsApp or send an enquiry to arrange a demo. We reply within 24 hours.",
      },
    ],
  },
  {
    slug: "ai-automation-company-in-kerala",
    updated: "2026-12-25",
    linkLabel: "AI automation in Kerala",
    metaTitle: "AI Automation Company in Kerala",
    metaDescription:
      "AI automation company in Kerala, based in Kozhikode. We build AI assistants, WhatsApp automation and workflow automation that connect to the tools you use.",
    schemaType: "Service",
    schemaName: "AI automation and integration",
    eyebrow: "AI Automation · Kerala",
    heading: "AI automation company in",
    headingHighlight: "Kerala",
    lead: "We help businesses in Kerala hand repeated work to software: answering common questions, sorting enquiries, entering data and preparing reports. Your team keeps control of the decisions that matter.",
    cta: "Get an AI quote",
    offersHeading: "Work we can automate for you.",
    offers: [
      {
        title: "AI assistants",
        desc: "An assistant that answers customer or staff questions using your own documents, prices and policies.",
      },
      {
        title: "WhatsApp automation",
        desc: "Reply to common enquiries, collect customer details and send reminders on WhatsApp, with a person taking over when needed.",
      },
      {
        title: "Enquiry & lead handling",
        desc: "Collect enquiries from your website and messages in one list, sort them and remind your team to follow up.",
      },
      {
        title: "Document & data entry",
        desc: "Read details from bills, forms and PDFs, and place them in your system for a person to check.",
      },
      {
        title: "Reports & summaries",
        desc: "Turn daily sales, bookings or project data into a short report, without someone building it by hand.",
      },
      {
        title: "AI in your current software",
        desc: "Add AI features to the ERP, CRM or web application you already run, or build a new system around them.",
      },
    ],
    detailsHeading: "How we keep AI useful and safe.",
    details: [
      {
        title: "Start with one task",
        desc: "We pick one job that takes up real hours, automate it and check the result with you before adding more.",
      },
      {
        title: "AI only where it helps",
        desc: "Many jobs need a simple rule, not AI. Where plain automation is cheaper and more reliable, we’ll tell you.",
      },
      {
        title: "People stay in charge",
        desc: "AI can make mistakes. We add approval steps for payments, promises to customers and anything else you can’t afford to get wrong.",
      },
      {
        title: "Your data, handled with care",
        desc: "Before we build, we agree which data the AI can see, where it is processed and who in your team has access.",
      },
    ],
    faqs: [
      {
        question: "What is AI automation?",
        answer:
          "It is software that does repeated work by combining ordinary automation with AI. Automation moves information between your tools, and AI handles the parts that need reading or writing, such as understanding a message or summarising a document.",
      },
      {
        question: "How much does AI automation cost in Kerala?",
        answer:
          "It depends on the task, the tools we connect and how much it is used. There is a cost to build it, and AI and WhatsApp services usually charge for usage too. We set out both in your quote.",
      },
      {
        question: "Can you automate our WhatsApp replies?",
        answer:
          "Yes. We can set up automatic replies, enquiry forms and reminders through the official WhatsApp Business Platform, and pass the chat to your staff when a person is needed.",
      },
      {
        question: "Will it work with the software we already use?",
        answer:
          "Usually, if your software has an API or a way to import and export data. We check this first and tell you what is possible before you commit.",
      },
      {
        question: "Do you work with small businesses?",
        answer:
          "Yes. A small business can start with a single task, such as enquiry replies or reminders. Our office is in Kallai, Kozhikode, and we work with businesses across Kerala.",
      },
    ],
  },
];
