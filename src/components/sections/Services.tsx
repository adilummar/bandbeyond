"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { services, type Service } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

function ServiceCard({ s }: { s: Service }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, {
      rotateY: px * 10,
      rotateX: -py * 10,
      duration: 0.5,
      ease: "expo.out",
      transformPerspective: 900,
    });
    gsap.to(el.querySelector(".svc-glow"), {
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      opacity: 1,
      duration: 0.4,
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.7, ease: "expo.out" });
    gsap.to(el.querySelector(".svc-glow"), { opacity: 0, duration: 0.4 });
  };

  return (
    <div data-reveal className="[perspective:1000px]">
      <article
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-surface/60 p-8 transition-colors duration-500 hover:border-white/25 [transform-style:preserve-3d]"
      >
        <div
          className="svc-glow pointer-events-none absolute h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{
            background:
              "radial-gradient(circle, rgba(123,92,255,0.25), transparent 70%)",
          }}
        />
        <div className="flex items-start justify-between">
          <span className="font-display text-sm text-cyan tabular-nums">
            {s.index}
          </span>
          <span className="text-muted transition-all duration-500 group-hover:translate-x-1 group-hover:text-ink">
            ↗
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl font-medium tracking-tight md:text-[1.7rem]">
            {s.title}
          </h3>
          <p className="mt-3 text-pretty text-[0.95rem] leading-relaxed text-muted">
            {s.desc}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {s.tags.map((t) => (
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
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="section-py relative">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index="03">Services</SectionLabel>
            <h2
              data-reveal
              className="mt-8 max-w-3xl text-balance font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
            >
              Everything you need to{" "}
              <span className="serif-em gradient-text">ship</span> and grow.
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-pretty text-muted">
            One studio, end to end — from a single landing page to a full custom
            platform, designed and engineered in-house.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.index} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
