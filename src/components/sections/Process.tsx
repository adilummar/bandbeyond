"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { process } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;

    const anim = gsap.fromTo(
      fill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: list,
          start: "top 60%",
          end: "bottom 70%",
          scrub: true,
        },
      }
    );
    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

  return (
    <section id="process" className="section-py relative">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <SectionLabel index="05">Process</SectionLabel>
          <h2
            data-reveal
            className="mt-8 text-balance font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.03] tracking-[-0.03em]"
          >
            A clear path from{" "}
            <span className="serif-em gradient-text">idea</span> to impact.
          </h2>
          <p data-reveal className="mt-6 max-w-md text-pretty text-muted">
            Eight deliberate steps. No black boxes — you always know exactly
            where your project stands and what happens next.
          </p>
        </div>

        <ol ref={listRef} className="relative pl-8">
          <span className="absolute left-[3px] top-2 h-[calc(100%-1rem)] w-px bg-white/10" />
          <span
            ref={fillRef}
            className="absolute left-[3px] top-2 h-[calc(100%-1rem)] w-px origin-top gradient-brand"
          />
          {process.map((step) => (
            <li
              key={step.index}
              data-reveal
              className="relative pb-10 last:pb-0"
            >
              <span className="absolute -left-8 top-1.5 h-1.5 w-1.5 rounded-full bg-cyan ring-4 ring-base" />
              <div className="flex items-baseline gap-4">
                <span className="font-display text-sm text-cyan tabular-nums">
                  {step.index}
                </span>
                <h3 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2 max-w-lg text-pretty leading-relaxed text-muted">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
