import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { company } from "@/lib/data";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Preloader from "@/components/ui/Preloader";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/sections/Navbar";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const description =
  "B and Beyond is a premium web solutions & custom software development studio in Kozhikode, Kerala — building high-performance websites, web apps, SaaS, CRM, ERP and bespoke software for clients across India, the Gulf, the UK and the US.";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "B and Beyond — Building Beyond Expectations",
    template: "%s — B and Beyond",
  },
  description,
  keywords: [
    "web development Kozhikode",
    "custom software development Kerala",
    "web design company India",
    "SaaS development",
    "CRM ERP development",
    "e-commerce website",
    "Next.js development studio",
    "UI UX design",
    "software company Calicut",
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  applicationName: company.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: company.url,
    siteName: company.name,
    title: "B and Beyond — Building Beyond Expectations",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "B and Beyond — Building Beyond Expectations",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${company.url}/#organization`,
      name: company.name,
      alternateName: "B&Beyond",
      url: company.url,
      email: company.email,
      slogan: company.tagline,
      description,
      telephone: company.phones,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kozhikode",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      areaServed: [
        "India",
        "United Arab Emirates",
        "Qatar",
        "Saudi Arabia",
        "United Kingdom",
        "United States",
      ],
      sameAs: [
        "https://instagram.com",
        "https://linkedin.com",
        "https://behance.net",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${company.url}/#website`,
      url: company.url,
      name: company.name,
      description,
      publisher: { "@id": `${company.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "ProfessionalService",
      name: company.name,
      image: `${company.url}/og.png`,
      priceRange: "$$",
      url: company.url,
      areaServed: "Worldwide",
      makesOffer: [
        "Website Development",
        "Custom Software Development",
        "SaaS Platforms",
        "CRM & ERP Systems",
        "UI/UX Design",
        "E-commerce Development",
      ].map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s } })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="grain">
        <SmoothScroll>
          <Preloader />
          <CustomCursor />
          <Navbar />
          {children}
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
