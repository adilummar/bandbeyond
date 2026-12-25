import Image from "next/image";
import Link from "next/link";
import { servicesData, mascots } from "@/lib/data";

export default function Services() {
  return (
    <section id="services">
      <div className="w">
        <div className="eyebrow">Services</div>
        <h2>Everything you need to ship and grow.</h2>

        <Image
          src={mascots.services.src}
          alt={mascots.services.alt}
          width={mascots.services.width}
          height={mascots.services.height}
          className="mas abs"
          style={{ height: "auto" }}
        />

        <div className="rows" id="svc">
          {servicesData.map((service) => (
            <div key={service.index} className="card">
              <span className="num">{service.index} ↗</span>
              <h3>
                <Link href={service.href ?? `/services/${service.slug}`}>
                  {service.title}
                </Link>
              </h3>
              <p>{service.desc}</p>
              <div className="tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="svc-all">
          <Link href="/services" className="btn g">
            See all services →
          </Link>
        </p>
      </div>
    </section>
  );
}
