/* Client case studies, served by src/app/work/[slug]/page.tsx.
   Adding an entry here also adds it to the home page and the sitemap.
   Only describe what can be seen on the client's live site. Add results or
   client quotes only when the client has confirmed them. */

export interface WorkImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface WorkItem {
  slug: string;
  /** Date the page content last changed (YYYY-MM-DD). Used in the sitemap. */
  updated: string;
  client: string;
  category: string;
  place: string;
  url: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  headingHighlight: string;
  summary: string;
  lead: string;
  tags: string[];
  main: WorkImage;
  second: WorkImage;
  phone: WorkImage;
  ogImage: string;
  built: { title: string; desc: string }[];
  phoneHeading: string;
  phoneText: string;
}

export const workItems: WorkItem[] = [
  {
    slug: "zain-foods",
    updated: "2026-12-26",
    client: "Zain Foods",
    category: "Food brand",
    place: "Iritty, Kannur",
    url: "https://zainfoods.in/",
    metaTitle: "Zain Foods Website: Food Brand Case Study",
    metaDescription:
      "How we designed and built the website for Zain Foods, a flour and spice brand in Iritty, Kannur: 21 products, Malayalam names and ordering on WhatsApp.",
    heading: "A food brand site that takes orders on",
    headingHighlight: "WhatsApp",
    summary: "21 products, with ordering on WhatsApp.",
    lead: "Zain Foods mills rice flours, spice powders and masalas in Iritty, Kannur. We designed and built a colourful website where customers can find a product and order it on WhatsApp.",
    tags: ["Web design", "Web development", "WhatsApp ordering"],
    main: {
      src: "/images/work/zain-foods.webp",
      alt: "Zain Foods home page with a stack of orotti and an order button",
      width: 1800,
      height: 1125,
    },
    second: {
      src: "/images/work/zain-foods-products.webp",
      alt: "Zain Foods product ranges: breakfast flours, spice powders and masala blends",
      width: 1800,
      height: 1125,
    },
    phone: {
      src: "/images/work/zain-foods-phone.webp",
      alt: "Zain Foods products on a phone, each with an Order button",
      width: 640,
      height: 1385,
    },
    ogImage: "/images/work/zain-foods-og.jpg",
    built: [
      {
        title: "A clear product range",
        desc: "21 products sorted into breakfast flours, spice powders and masala blends, so shoppers get to the right shelf quickly.",
      },
      {
        title: "Ordering on WhatsApp",
        desc: "The order button opens WhatsApp with the product name already written in the message.",
      },
      {
        title: "The quality story",
        desc: "A scrolling, illustrated section follows one batch through the mill, from the first test to the sealed pack.",
      },
    ],
    phoneHeading: "Easy to use in the kitchen, on a phone.",
    phoneText:
      "Product names appear in Malayalam and English, next to a picture of the pack. The order button is large and always close to the product.",
  },
  {
    slug: "zoro-perfumes",
    updated: "2026-12-26",
    client: "Zoro Perfumes",
    category: "Perfume manufacturer",
    place: "Kerala",
    url: "https://zoroperfumes.com/",
    metaTitle: "Zoro Perfumes Website: Manufacturer Case Study",
    metaDescription:
      "How we designed and built the website for Zoro Perfumes, a Kerala perfume manufacturer: private label services, a work gallery and a business enquiry path.",
    heading: "A luxury website for a",
    headingHighlight: "perfume maker",
    summary: "A luxury look, made for business buyers.",
    lead: "Zoro Perfumes makes perfumes for other brands, from private label bottles to corporate gifts. We designed and built a website that feels like a luxury product and speaks to business buyers.",
    tags: ["Web design", "Web development", "B2B website"],
    main: {
      src: "/images/work/zoro-perfumes.webp",
      alt: "Zoro Perfumes corporate gifting section with a row of perfume bottles",
      width: 1800,
      height: 1100,
    },
    second: {
      src: "/images/work/zoro-perfumes-services.webp",
      alt: "Zoro Perfumes private label and contract manufacturing services",
      width: 1800,
      height: 1125,
    },
    phone: {
      src: "/images/work/zoro-perfumes-phone.webp",
      alt: "Zoro Perfumes home page on a phone",
      width: 640,
      height: 1385,
    },
    ogImage: "/images/work/zoro-perfumes-og.jpg",
    built: [
      {
        title: "Services made simple",
        desc: "Private label, contract manufacturing, fragrance development and packaging, each explained in a few lines.",
      },
      {
        title: "Work on display",
        desc: "A moving gallery of client projects, plus a full gallery sorted by products, packaging, factory and events.",
      },
      {
        title: "A path for business buyers",
        desc: "A page for partners, and an enquiry button that stays in the menu on every page.",
      },
    ],
    phoneHeading: "The same luxury feel on a phone.",
    phoneText:
      "The dark, gold and green style carries over to small screens, with the main action within reach of the thumb.",
  },
  {
    slug: "clemmer-gymnastics",
    updated: "2026-12-26",
    client: "Clemmer Gymnastics Academy",
    category: "Sports academy",
    place: "Kozhikode & Tanur",
    url: "https://clemmergymnastics.com/",
    metaTitle: "Clemmer Gymnastics Website: Academy Case Study",
    metaDescription:
      "How we designed and built the website for Clemmer Gymnastics Academy in Kozhikode and Tanur: programs, achievements, news and free trial class bookings.",
    heading: "A gymnastics academy site built around the",
    headingHighlight: "free trial",
    summary: "Programs, achievements and free trial bookings.",
    lead: "Clemmer is a gymnastics school with academies in Kozhikode and Tanur. We designed and built a website that shows its achievements and leads parents to a free trial class.",
    tags: ["Web design", "Web development", "Trial bookings"],
    main: {
      src: "/images/work/clemmer-gymnastics.webp",
      alt: "Clemmer Gymnastics programs section with four coloured program cards",
      width: 1800,
      height: 1050,
    },
    second: {
      src: "/images/work/clemmer-gymnastics-programs.webp",
      alt: "Clemmer Gymnastics programs page: training for every age and level",
      width: 1800,
      height: 842,
    },
    phone: {
      src: "/images/work/clemmer-gymnastics-phone.webp",
      alt: "Clemmer Gymnastics programs on a phone",
      width: 640,
      height: 1385,
    },
    ogImage: "/images/work/clemmer-gymnastics-og.jpg",
    built: [
      {
        title: "Programs for each age",
        desc: "Artistic, acrobatic and body flex programs, with separate options for kids and adults.",
      },
      {
        title: "Achievements and news",
        desc: "Medals, Team India appearances and newspaper coverage collected in one place.",
      },
      {
        title: "Free trial first",
        desc: "A free trial button stays in the menu, and the home page explains how to get started in three steps.",
      },
    ],
    phoneHeading: "Made for busy parents.",
    phoneText:
      "On a phone, each program gets its own bold card. Parents can compare programs, find the nearest academy and ask for a trial without zooming.",
  },
];
