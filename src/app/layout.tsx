import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import StyledJsxRegistry from "@/components/providers/StyledJsxRegistry";
import RevealSections from "@/components/providers/RevealSections";
import Analytics from "@/components/ui/Analytics";
import { company, socialLinks } from "@/lib/data";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// The home page targets the brand. "Web design company" and "software company in Calicut"
// belong to their own pages in lib/landing.ts, so keep those phrases out of here.
const siteTitle = "B & Beyond | Websites, Software & AI Studio in Kozhikode";
const siteDescription =
  "B & Beyond is a digital studio in Kozhikode (Calicut), Kerala. We build websites, custom software and AI automation for startups, businesses and institutions.";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: siteTitle, template: "%s | B & Beyond" },
  description: siteDescription,
  applicationName: "B & Beyond",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "B & Beyond",
    title: siteTitle,
    description: siteDescription,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "B & Beyond Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  // Keep this: removing it un-verifies the site in Google Search Console.
  verification: { google: "FqqsJGcDTue6JHtDYO5EmQY4ubPMy26ZUh1dkL33Meo" },
  icons: {
    icon: "/favicon.ico",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${company.url}/#organization`,
  name: "B & Beyond Technologies",
  alternateName: "B & Beyond",
  url: company.url,
  logo: `${company.url}/logo.svg`,
  image: `${company.url}/og.png`,
  description: siteDescription,
  email: company.email,
  telephone: company.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kattayattuparamba, Kallai",
    addressLocality: "Kozhikode",
    addressRegion: "Kerala",
    postalCode: "673003",
    addressCountry: "IN",
  },
  areaServed: ["India", "United Arab Emirates", "United Kingdom", "United States"],
  sameAs: socialLinks
    .map((s) => s.href)
    .filter((h) => h.includes("instagram.com/bnbeyond") || h.includes("linkedin.com/company/bnbeyond")),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0e2b19",
  colorScheme: "dark",
};

// Tapping a link, opening a #link, reloading or going back needs the full page height at once,
// so those skip the staged first load (see RevealSections).
const showAllScript = `(function(){var s=function(){document.documentElement.classList.add("all-shown")},n=performance.getEntriesByType("navigation")[0];if(location.hash||(n&&n.type!=="navigate"))s();else document.addEventListener("click",s,{capture:true,once:true})})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} wave`}>
        <script dangerouslySetInnerHTML={{ __html: showAllScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <symbol id="b" viewBox="0 0 40 60">
              <path
                fill="currentColor"
                d="M0 2a2 2 0 0 1 2-2h26a2 2 0 0 1 2 2v8h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-8v10h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-8v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zM10 10v10h20V10zm0 20v20h20V30z"
                fillRule="evenodd"
              />
            </symbol>
          </defs>
        </svg>
        <StyledJsxRegistry>
          <Navbar />
          {children}
          <Footer />
          <RevealSections />
          <Analytics />
        </StyledJsxRegistry>
      </body>
    </html>
  );
}
