"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { company } from "@/lib/data";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("is-loading");

    const finish = () => {
      html.classList.remove("is-loading");
      (window as unknown as { __plDone?: boolean }).__plDone = true;
      window.dispatchEvent(new Event("pl-complete"));
      setDone(true);
    };

    if (prefersReducedMotion()) {
      setCount(100);
      finish();
      return;
    }

    const state = { v: 0 };
    const tl = gsap.timeline();

    tl.to(state, {
      v: 100,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(state.v)),
    })
      .to(".pl-word", { yPercent: -110, duration: 0.7, ease: "expo.in", stagger: 0.05 }, "+=0.15")
      .to(".pl-meta", { opacity: 0, duration: 0.4 }, "<")
      .to(
        root.current,
        {
          yPercent: -100,
          duration: 1,
          ease: "expo.inOut",
          onComplete: finish,
        },
        "-=0.1"
      );

    return () => {
      tl.kill();
      html.classList.remove("is-loading");
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[10000] flex flex-col justify-between bg-base px-[var(--gutter)] py-8"
      aria-hidden
    >
      <div className="pl-meta flex items-center justify-between text-[0.7rem] uppercase tracking-[0.24em] text-muted">
        <span>Loading — v.01 / 26</span>
        <span>India · Worldwide</span>
      </div>

      <div className="overflow-hidden">
        <h1 className="flex flex-wrap gap-x-4 font-display text-[clamp(2.5rem,9vw,8rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
          <span className="pl-word inline-block">Building</span>
          <span className="pl-word serif-em inline-block gradient-text">Beyond</span>
        </h1>
      </div>

      <div className="pl-meta flex items-end justify-between">
        <span className="font-display text-sm text-muted">{company.name}</span>
        <span className="font-display text-[clamp(3rem,10vw,7rem)] font-medium leading-none tabular-nums">
          {String(count).padStart(3, "0")}
          <span className="text-cyan">%</span>
        </span>
      </div>
    </div>
  );
}
