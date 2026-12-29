import Image from "next/image";
import Link from "next/link";
import { company, heroStats, mascots } from "@/lib/data";

export default function Hero() {
  return (
    <div className="hero">
      <div className="w">
        <div className="eyebrow">{company.eyebrow}</div>

        <h1 className="h1-sm">
          Websites, software &amp; AI, built in{" "}
          <span className="hl">Kozhikode</span>
        </h1>

        <p className="lead mut">
          {company.description}
        </p>

        <div className="cta">
          <Link className="btn p" href="#contact">
            Start a project →
          </Link>
          <Link className="btn g" href="#work">
            View our work
          </Link>
        </div>

        {/* Mascot - absolute on desktop (floats on the right), flows naturally after the CTA on mobile */}
        <div className="hm">
          <Image
            src={mascots.hero.src}
            alt={mascots.hero.alt}
            width={mascots.hero.width}
            height={mascots.hero.height}
            className="mas"
            priority
            style={{ height: "auto" }}
          />
        </div>

        <div className="stats">
          {heroStats.map((stat, i) => (
            <div key={i}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
