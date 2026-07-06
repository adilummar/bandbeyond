"use client";

import { countries, trustStats } from "@/lib/data";
import Marquee from "@/components/ui/Marquee";
import StatCounter from "@/components/ui/StatCounter";

export default function TrustedBy() {
  return (
    <section className="relative border-y border-white/10 py-16 md:py-24">
      <div className="container-x mb-10 flex items-center justify-between">
        <span className="eyebrow" data-reveal>
          Trusted by teams across
        </span>
        <span className="eyebrow hidden md:block" data-reveal>
          6 countries
        </span>
      </div>

      <Marquee
        items={countries}
        duration={38}
        separator="✦"
        render={(c) => (
          <span className="font-display text-[clamp(2rem,6vw,5rem)] font-medium tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)] transition-colors">
            {c}
          </span>
        )}
      />

      <div className="container-x mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
        {trustStats.map((s) => (
          <div key={s.label} data-reveal className="flex flex-col gap-2">
            <StatCounter
              value={s.value}
              suffix={s.suffix}
              className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold tracking-tight gradient-text"
            />
            <span className="text-sm text-muted">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
