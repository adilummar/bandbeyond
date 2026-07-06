"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { products, type Product } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

function ProductMock({ p }: { p: Product }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-black/40">
      <div
        className="absolute inset-x-0 top-0 h-9 border-b border-white/10"
        style={{ background: p.accent, opacity: 0.9 }}
      >
        <div className="flex h-full items-center gap-1.5 px-3">
          <span className="h-2 w-2 rounded-full bg-black/40" />
          <span className="h-2 w-2 rounded-full bg-black/30" />
          <span className="h-2 w-2 rounded-full bg-black/20" />
        </div>
      </div>
      <div className="absolute inset-0 top-9 flex">
        <div className="hidden w-1/4 flex-col gap-2 border-r border-white/10 p-3 sm:flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="h-2 rounded-full bg-white/10"
              style={{ width: `${70 - i * 8}%` }}
            />
          ))}
        </div>
        <div className="flex-1 p-3">
          <div className="mb-3 grid grid-cols-3 gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-md border border-white/10 bg-white/[0.03] p-2">
                <span className="block h-1.5 w-8 rounded-full bg-white/15" />
                <span
                  className="mt-2 block h-3 w-10 rounded-full"
                  style={{ background: p.accent, opacity: 0.7 }}
                />
              </div>
            ))}
          </div>
          <div className="flex h-[52%] items-end gap-1.5 rounded-md border border-white/10 bg-white/[0.02] p-3">
            {[40, 65, 45, 80, 55, 90, 70, 60].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-sm"
                style={{ height: `${h}%`, background: p.accent, opacity: 0.55 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductPanel({ p }: { p: Product }) {
  return (
    <article className="product-panel grid w-[88vw] max-w-[1080px] shrink-0 items-center gap-8 rounded-[28px] border border-white/10 bg-surface/50 p-6 md:w-[80vw] md:grid-cols-2 md:p-10 lg:w-[72vw]">
      <div className="order-2 md:order-1">
        <div className="flex items-center gap-3">
          <span className="font-display text-sm text-cyan tabular-nums">{p.index}</span>
          <span className="eyebrow">{p.category}</span>
        </div>
        <h3 className="mt-4 font-display text-[clamp(1.8rem,3.5vw,2.9rem)] font-semibold leading-[1.05] tracking-tight">
          {p.name}
        </h3>
        <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted">
          {p.blurb}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {p.features.map((f) => (
            <li
              key={f}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-muted"
            >
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="order-1 md:order-2">
        <ProductMock p={p} />
      </div>
    </article>
  );
}

export default function Products() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const sec = section.current;
    const tr = track.current;
    if (!sec || !tr) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const getScroll = () => tr.scrollWidth - window.innerWidth + 120;
      const tween = gsap.to(tr, {
        x: () => -getScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: () => `+=${getScroll()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="products" className="relative overflow-hidden py-24 lg:py-0">
      <div className="lg:flex lg:h-screen lg:flex-col lg:justify-center">
        <div className="container-x lg:mb-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel index="04">Software Products</SectionLabel>
              <h2
                data-reveal
                className="mt-8 max-w-3xl text-balance font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
              >
                Products we&rsquo;ve <span className="serif-em gradient-text">built</span> to
                run real businesses.
              </h2>
            </div>
            <span data-reveal className="hidden text-sm text-faint lg:block">
              Drag through ← scroll →
            </span>
          </div>
        </div>

        <div
          ref={track}
          className="mt-6 flex flex-col gap-6 px-[var(--gutter)] lg:mt-0 lg:flex-row lg:gap-8 lg:px-[var(--gutter)] lg:will-change-transform"
        >
          {products.map((p) => (
            <ProductPanel key={p.index} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
