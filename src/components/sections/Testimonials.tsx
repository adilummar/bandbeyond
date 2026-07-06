"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { testimonials } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const animateTo = useCallback((next: number) => {
    const el = quoteRef.current;
    setI(next);
    if (el && !prefersReducedMotion()) {
      gsap.fromTo(
        el,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, ease: "expo.out", overwrite: true }
      );
    }
  }, []);

  const go = useCallback(
    (dir: number) => {
      animateTo((i + dir + testimonials.length) % testimonials.length);
    },
    [i, animateTo]
  );

  const restart = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (prefersReducedMotion()) return;
    timer.current = setInterval(() => {
      setI((prev) => {
        const next = (prev + 1) % testimonials.length;
        const el = quoteRef.current;
        if (el)
          gsap.fromTo(
            el,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.6, ease: "expo.out", overwrite: true }
          );
        return next;
      });
    }, 5500);
  }, []);

  useEffect(() => {
    restart();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [restart]);

  const t = testimonials[i];

  return (
    <section className="section-py relative border-t border-white/10">
      <div className="container-x">
        <SectionLabel index="09">Testimonials</SectionLabel>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div ref={quoteRef}>
            <p className="max-w-4xl text-balance font-display text-[clamp(1.6rem,4vw,3rem)] font-medium leading-[1.18] tracking-[-0.02em]">
              <span className="serif-em text-cyan">&ldquo;</span>
              {t.quote}
              <span className="serif-em text-cyan">&rdquo;</span>
            </p>
            <div className="mt-8 flex items-center gap-4">
              <span
                className="grid h-12 w-12 place-items-center rounded-full font-display font-semibold text-black"
                style={{ background: "linear-gradient(135deg,#3b6ef6,#24d3ee)" }}
                aria-hidden
              >
                {t.name.charAt(0)}
              </span>
              <div>
                <div className="font-display font-medium">{t.name}</div>
                <div className="text-sm text-muted">
                  {t.role} · {t.location}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between lg:flex-col lg:items-end lg:gap-8">
            <div className="flex items-center gap-3">
              <button
                data-cursor
                aria-label="Previous testimonial"
                onClick={() => {
                  go(-1);
                  restart();
                }}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition-colors hover:border-white/40"
              >
                ←
              </button>
              <button
                data-cursor
                aria-label="Next testimonial"
                onClick={() => {
                  go(1);
                  restart();
                }}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition-colors hover:border-white/40"
              >
                →
              </button>
            </div>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  onClick={() => {
                    animateTo(idx);
                    restart();
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === i ? "w-8 bg-cyan" : "w-1.5 bg-white/25"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
