import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WorkCards } from "@/components/sections/CaseStudies";
import Contact from "@/components/sections/Contact";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { company } from "@/lib/data";
import { workItems } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return workItems.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = workItems.find((w) => w.slug === slug);
  if (!item) return {};

  const title = `${item.metaTitle} | B & Beyond`;
  return {
    title: item.metaTitle,
    description: item.metaDescription,
    keywords: null,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      url: `/work/${slug}`,
      siteName: "B & Beyond",
      title,
      description: item.metaDescription,
      locale: "en_IN",
      images: [{ url: item.ogImage, width: 1200, height: 630, alt: item.main.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: item.metaDescription,
      images: [item.ogImage],
    },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const item = workItems.find((w) => w.slug === slug);
  if (!item) notFound();

  const url = `${company.url}/work/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: `${item.client} website`,
        description: item.metaDescription,
        url,
        image: `${company.url}${item.ogImage}`,
        creator: { "@id": `${company.url}/#organization` },
        about: { "@type": "Organization", name: item.client, url: item.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: company.url },
          { "@type": "ListItem", position: 2, name: item.client, item: url },
        ],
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
          <div className="eyebrow">
            {item.client} · {item.place}
          </div>
          <h1 className="h1-sm">
            {item.heading} <span className="hl">{item.headingHighlight}</span>
          </h1>
          <p className="lead mut">{item.lead}</p>
          <div className="cta">
            <a className="btn p" href={item.url} target="_blank" rel="noopener">
              Visit live site ↗
            </a>
            <Link className="btn g" href="#contact">
              Start a project
            </Link>
          </div>
          <div className="tags">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="shot-frame shot-main">
            <Image
              src={item.main.src}
              alt={item.main.alt}
              width={item.main.width}
              height={item.main.height}
              sizes="(max-width: 1180px) 100vw, 1132px"
              preload
            />
          </div>
        </div>
      </div>

      <section className="light">
        <div className="w">
          <h2>What we built.</h2>
          <div className="grid">
            {item.built.map((b) => (
              <div key={b.title} className="card">
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
          <div className="shot-frame work-second">
            <Image
              src={item.second.src}
              alt={item.second.alt}
              width={item.second.width}
              height={item.second.height}
              sizes="(max-width: 1180px) 100vw, 1132px"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="w work-phone">
          <div className="shot-frame">
            <Image
              src={item.phone.src}
              alt={item.phone.alt}
              width={item.phone.width}
              height={item.phone.height}
              sizes="300px"
            />
          </div>
          <div>
            <h2>{item.phoneHeading}</h2>
            <p>{item.phoneText}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <h2>More of our work.</h2>
          <WorkCards items={workItems.filter((w) => w.slug !== slug)} />
        </div>
      </section>

      <Contact />
      <WhatsAppButton />
    </main>
  );
}
