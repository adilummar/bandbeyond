import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { company } from "@/lib/data";
import { getServicePage, servicePages } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};
  const path = `/services/${service.slug}`;
  return {
    title: service.seoTitle,
    description: service.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: `${service.seoTitle} | ${company.name}`,
      description: service.metaDescription,
      url: path,
      type: "website",
      siteName: "B & Beyond",
      locale: "en_IN",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "B & Beyond Technologies" }],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/og.png"],
      title: `${service.seoTitle} | ${company.name}`,
      description: service.metaDescription,
    },
  };
}

export default async function ServicePageRoute({ params }: Props) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();

  const url = `${company.url}/services/${service.slug}`;
  const related = service.related
    .map((s) => getServicePage(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  // FAQ answers still waiting on the owner are left out of the structured data.
  const answeredFaqs = service.faqs.filter((f) => !f.answer.includes("[Confirm"));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      serviceType: service.name,
      description: service.metaDescription,
      url,
      provider: {
        "@type": "ProfessionalService",
        name: company.name,
        url: company.url,
      },
      areaServed: ["India", "United Arab Emirates", "United Kingdom", "United States"],
    },
    {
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
        { "@type": "ListItem", position: 3, name: service.name, item: url },
      ],
    },
    ...(answeredFaqs.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: answeredFaqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <main id="top" className="svc-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section>
        <div className="w">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
            <Link href="/services">Services</Link>{" "}
            <span aria-hidden="true">/</span> <span>{service.name}</span>
          </nav>
          <div className="eyebrow">{service.name}</div>
          <h1 className="svc-h1">{service.h1}</h1>
          <p className="svc-intro mut">{service.intro}</p>
          <div className="cta svc-cta">
            <Link href="/#contact" className="btn p">
              Start a project →
            </Link>
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn g"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {service.sections.map((section, i) => (
        <section key={section.heading} className={i % 2 === 0 ? "light" : undefined}>
          <div className="w">
            <h2 className="svc-h2">{section.heading}</h2>
            {section.body && <p className="svc-body">{section.body}</p>}
            {section.items && (
              <div className="grid svc-grid">
                {section.items.map((item) => (
                  <div key={item.name} className="card">
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      {service.faqs.length > 0 && (
        <section className="sage">
          <div className="w">
            <div className="eyebrow">FAQ</div>
            <h2 className="svc-h2">Questions about {service.name.toLowerCase()}</h2>
            <div className="svc-faq">
              {service.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="w">
          <div className="eyebrow">Related services</div>
          <div className="grid svc-grid">
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}`} className="card svc-card">
                <h3>{r.name}</h3>
                <p>{r.summary}</p>
                <span className="svc-more">Learn more ↗</span>
              </Link>
            ))}
          </div>
          <div className="cta svc-cta">
            <Link href="/#contact" className="btn p">
              Talk to us about your project →
            </Link>
            <Link href="/services" className="btn g">
              All services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
