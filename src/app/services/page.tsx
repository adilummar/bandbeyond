import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/data";
import { servicePages } from "@/lib/services";

export const metadata: Metadata = {
  title: "Web Development & Software Services in Kozhikode",
  description:
    "Websites, custom software, ERP and CRM, e-commerce, UI/UX design and AI automation from B & Beyond, a web and software studio in Kozhikode, Kerala.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Web Development & Software Services | B & Beyond",
    description:
      "Websites, custom software, ERP and CRM, e-commerce, UI/UX design and AI automation from a studio in Kozhikode, Kerala.",
    url: "/services",
    type: "website",
    siteName: "B & Beyond",
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "B & Beyond Technologies" }],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: company.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: `${company.url}/services`,
    },
  ],
};

export default function ServicesHub() {
  return (
    <main id="top" className="svc-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section>
        <div className="w">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
            <span>Services</span>
          </nav>
          <div className="eyebrow">Services</div>
          <h1 className="svc-h1">
            Web development and software services in Kozhikode
          </h1>
          <p className="svc-intro mut">
            B &amp; Beyond is a web and software studio in Kallayi, Kozhikode.
            We design and build websites, web apps, custom business software and
            AI-powered tools for startups, businesses and institutions in Kerala,
            across India and abroad.
          </p>

          <div className="grid svc-grid">
            {servicePages.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="card svc-card"
              >
                <h2 className="svc-card-title">{service.name}</h2>
                <p>{service.summary}</p>
                <span className="svc-more">Learn more ↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="light">
        <div className="w">
          <div className="eyebrow">How we work</div>
          <h2>One studio, from idea to launch and beyond.</h2>
          <p className="svc-intro">
            Every project follows the same 8-step process: discovery, research,
            planning, design, development, testing, launch and ongoing support.
            You see a clear roadmap with honest milestones before any code is
            written.
          </p>
          <div className="cta svc-cta">
            <Link href="/#contact" className="btn p">
              Start a project →
            </Link>
            <Link href="/#process" className="btn g svc-btn-dark">
              See our process
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
