"use client";

import { whyChooseUs, experienceStats } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";
import StatCounter from "@/components/ui/StatCounter";

export default function WhyChooseUs() {
  return (
    <section id="why" className="section-py relative border-t border-white/10">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index="06">Why B and Beyond</SectionLabel>
            <h2
              data-reveal
              className="mt-8 max-w-3xl text-balance font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
            >
              Premium isn&rsquo;t a finish.{" "}
              <span className="serif-em gradient-text">It&rsquo;s the standard.</span>
            </h2>
          </div>
        </div>

        {/* Stats band */}
        <div
          data-reveal
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 md:grid-cols-4"
        >
          {experienceStats.map((s) => (
            <div key={s.label} className="bg-base p-8">
              <StatCounter
                value={s.value}
                suffix={s.suffix}
                className="font-display text-[clamp(2.4rem,4.5vw,3.6rem)] font-semibold tracking-tight"
              />
              <span className="mt-2 block text-sm text-muted">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Reasons */}
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((w, i) => (
            <article
              key={w.title}
              data-reveal
              className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-surface/50 p-8 transition-colors duration-500 hover:border-white/25"
            >
              <span className="font-display text-sm text-faint tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-display text-xl font-medium tracking-tight">
                {w.title}
              </h3>
              <p className="mt-2 text-pretty text-[0.95rem] leading-relaxed text-muted">
                {w.desc}
              </p>
              <span className="absolute inset-x-0 bottom-0 h-px scale-x-0 origin-left gradient-brand transition-transform duration-500 group-hover:scale-x-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
