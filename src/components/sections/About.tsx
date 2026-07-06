"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { about } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

export default function About() {
  const statementRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = statementRef.current;
    if (!el || prefersReducedMotion()) return;

    const split = new SplitText(el, { type: "words" });
    gsap.set(split.words, { opacity: 0.16 });
    const anim = gsap.to(split.words, {
      opacity: 1,
      ease: "none",
      stagger: 0.5,
      scrollTrigger: {
        trigger: el,
        start: "top 78%",
        end: "bottom 55%",
        scrub: true,
      },
    });

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
      split.revert();
    };
  }, []);

  return (
    <section id="about" className="section-py relative">
      <div className="container-x">
        <SectionLabel index="02">The Studio</SectionLabel>

        <p
          ref={statementRef}
          className="mt-12 max-w-5xl text-balance font-display text-[clamp(1.6rem,4.2vw,3.4rem)] font-medium leading-[1.15] tracking-[-0.02em]"
        >
          {about.story}
        </p>

        <div className="mt-20 grid gap-6 lg:grid-cols-2">
          {[
            { label: "Mission", body: about.mission, accent: "#3b6ef6" },
            { label: "Vision", body: about.vision, accent: "#24d3ee" },
          ].map((b) => (
            <article
              key={b.label}
              data-reveal
              className="glass group relative overflow-hidden rounded-[28px] p-8 md:p-10"
            >
              <div
                className="orb absolute -right-16 -top-16 h-48 w-48 opacity-30 transition-opacity duration-500 group-hover:opacity-60"
                style={{ background: b.accent }}
              />
              <span className="eyebrow text-cyan">{b.label}</span>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-muted md:text-xl">
                {b.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14" data-reveal>
          <span className="eyebrow">What we obsess over</span>
          <div className="mt-5 flex flex-wrap gap-3">
            {about.principles.map((p) => (
              <span
                key={p}
                className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-sm text-muted transition-colors hover:border-white/30 hover:text-ink"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
