"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { caseStudies, caseFilters } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

export default function CaseStudies() {
  const [filter, setFilter] = useState("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const items =
    filter === "All"
      ? caseStudies
      : caseStudies.filter((c) => c.filter === filter);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll(".case-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "expo.out",
        stagger: 0.06,
        overwrite: true,
      }
    );
  }, [filter]);

  return (
    <section id="cases" className="section-py relative">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="07">Selected Work</SectionLabel>
            <h2
              data-reveal
              className="mt-8 max-w-3xl text-balance font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
            >
              Case studies with{" "}
              <span className="serif-em gradient-text">real</span> outcomes.
            </h2>
          </div>

          <div data-reveal className="flex flex-wrap gap-2">
            {caseFilters.map((f) => (
              <button
                key={f}
                data-cursor
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                  filter === f
                    ? "border-transparent bg-white text-black"
                    : "border-white/12 text-muted hover:border-white/30 hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={gridRef}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((c) => (
            <article
              key={c.title}
              className="case-card group relative overflow-hidden rounded-[24px] border border-white/10 bg-surface/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{ background: c.accent, opacity: 0.85 }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_0%,transparent,rgba(5,5,5,0.55))]" />
                <span className="absolute left-5 top-5 rounded-full bg-black/30 px-3 py-1 text-xs text-white backdrop-blur">
                  {c.category}
                </span>
                <span className="absolute bottom-5 right-5 text-white/90 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                  View ↗
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-medium tracking-tight">
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-cyan">{c.result}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-[0.7rem] text-faint"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
