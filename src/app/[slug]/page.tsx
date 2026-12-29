import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { company } from "@/lib/data";
import { landingPages } from "@/lib/landing";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) return {};

  const title = `${page.metaTitle} | B & Beyond`;
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: "B & Beyond Technologies" }];
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      type: "website",
      url: `/${slug}`,
      siteName: "B & Beyond",
      title,
      description: page.metaDescription,
      locale: "en_IN",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.metaDescription,
      images: ["/og.png"],
    },
  };
}

export default async function LandingPage({ params }: Props) {
  const { slug } = await params;
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) notFound();

  const url = `${company.url}/${slug}`;
  const demoHref =
    page.demo && `${company.whatsapp}?text=${encodeURIComponent(page.demo.message)}`;
  const provider = { "@id": `${company.url}/#organization` };
  const subject =
    page.schemaType === "Service"
      ? {
          "@type": "Service",
          name: page.schemaName,
          description: page.metaDescription,
          url,
          provider,
          areaServed: ["Kozhikode", "Kerala", "India"],
        }
      : {
          "@type": "SoftwareApplication",
          name: page.schemaName,
          description: page.metaDescription,
          url,
          applicationCategory: "BusinessApplication",
          publisher: provider,
        };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      subject,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: company.url },
          { "@type": "ListItem", position: 2, name: page.linkLabel, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="hero">
        <div className="w">
          <div className="eyebrow">{page.eyebrow}</div>
          <h1 className="h1-sm">
            {page.heading} <span className="hl">{page.headingHighlight}</span>
          </h1>
          <p className="lead mut">{page.lead}</p>
          <div className="cta">
            {demoHref ? (
              <>
                <a className="btn p" href={demoHref} target="_blank" rel="noopener noreferrer">
                  {page.cta} →
                </a>
                <Link className="btn g" href="#demo">
                  What you’ll see
                </Link>
              </>
            ) : (
              <>
                <Link className="btn p" href="#contact">
                  {page.cta} →
                </Link>
                <Link className="btn g" href="/#work">
                  View our work
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <section className="light">
        <div className="w">
          <h2>{page.offersHeading}</h2>
          <div className="grid">
            {page.offers.map((offer) => (
              <div key={offer.title} className="card">
                <h3>{offer.title}</h3>
                <p>{offer.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {page.demo && (
        <section id="demo" className="sage">
          <div className="w">
            <h2>{page.demo.heading}</h2>
            <p className="demo-text">{page.demo.lead}</p>
            <ol className="demo-steps">
              {page.demo.steps.map((step, i) => (
                <li key={step.title} className="card">
                  <span className="num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
            <p className="demo-text">{page.demo.note}</p>
            <a className="btn demo-btn" href={demoHref} target="_blank" rel="noopener noreferrer">
              {page.cta} →
            </a>
          </div>
        </section>
      )}

      <section>
        <div className="w">
          <h2>{page.detailsHeading}</h2>
          <div className="list2">
            {page.details.map((detail) => (
              <div key={detail.title} className="detail">
                <h3>{detail.title}</h3>
                <p className="mut">{detail.desc}</p>
              </div>
            ))}
          </div>
          <div className="related">
            <span className="mut">Also from B &amp; Beyond:</span>
            {landingPages
              .filter((p) => p.slug !== slug)
              .map((p) => (
                <Link key={p.slug} href={`/${p.slug}`}>
                  {p.linkLabel} ↗
                </Link>
              ))}
          </div>
        </div>
      </section>

      <FAQ items={page.faqs} />
      <Contact />
      <WhatsAppButton />
    </main>
  );
}
