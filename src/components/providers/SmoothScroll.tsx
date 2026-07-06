"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

type ScrollCtx = {
  scrollTo: (target: string | number, opts?: { offset?: number }) => void;
};

const LenisContext = createContext<ScrollCtx>({ scrollTo: () => {} });

export const useSmoothScroll = () => useContext(LenisContext);

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const root = document.documentElement;

    // Flag reveal system on (CSS hides [data-reveal] only now → no FOUC).
    root.classList.add("reveal-on");

    if (reduced) {
      // No smooth scroll, no motion — everything already visible via CSS.
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Global reveal — batches elements entering together with a soft stagger.
    const ctx = gsap.context(() => {
      gsap.set("[data-reveal]", { y: 42 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "expo.out",
            stagger: 0.09,
            overwrite: true,
          }),
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      ctx.revert();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo: ScrollCtx["scrollTo"] = (target, opts) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: opts?.offset ?? 0,
        duration: 1.3,
      });
    } else if (typeof target === "string") {
      document
        .querySelector(target)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <LenisContext.Provider value={{ scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}
