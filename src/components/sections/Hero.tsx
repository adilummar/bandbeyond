"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText, prefersReducedMotion } from "@/lib/gsap";
import { company, countries } from "@/lib/data";
import MagneticButton from "@/components/ui/MagneticButton";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el.querySelectorAll("[data-hero]"), { opacity: 1, y: 0 });
      return;
    }

    let splits: SplitText[] = [];
    const ctx = gsap.context(() => {
      const headings = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
      splits = headings.map(
        (h) => new SplitText(h, { type: "words,chars", charsClass: "char" })
      );
      const chars = splits.flatMap((s) => s.chars);

      gsap.set(chars, { yPercent: 120 });
      gsap.set("[data-hero-fade]", { opacity: 0, y: 24 });

      const play = () => {
        const tl = gsap.timeline();
        tl.to(chars, {
          yPercent: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.014,
        }).to(
          "[data-hero-fade]",
          { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.1 },
          "-=0.7"
        );
      };

      if ((window as unknown as { __plDone?: boolean }).__plDone) play();
      else window.addEventListener("pl-complete", play, { once: true });

      // Orb parallax on pointer move
      const orbs = gsap.utils.toArray<HTMLElement>(".hero-orb");
      const onMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        orbs.forEach((o, i) => {
          const d = (i + 1) * 18;
          gsap.to(o, { x: x * d, y: y * d, duration: 1, ease: "power2.out" });
        });
      };
      window.addEventListener("mousemove", onMove);

      // Scroll parallax drift
      gsap.to(".hero-orb", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });

      return () => window.removeEventListener("mousemove", onMove);
    }, root);

    return () => {
      splits.forEach((s) => s.revert());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28"
    >
      {/* Background field */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="hero-orb orb h-[36vw] w-[36vw] left-[8%] top-[14%]"
          style={{ background: "#3b6ef6" }}
        />
        <div
          className="hero-orb orb h-[30vw] w-[30vw] right-[6%] top-[8%]"
          style={{ background: "#7b5cff" }}
        />
        <div
          className="hero-orb orb h-[26vw] w-[26vw] left-[40%] bottom-[2%]"
          style={{ background: "#24d3ee", opacity: 0.4 }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 40%, #000 30%, transparent 75%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, transparent, #050505 75%)",
          }}
        />
      </div>

      <div className="container-x">
        <div
          data-hero
          data-hero-fade
          className="mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
          </span>
          {company.industry} · {company.location.split(",")[0]}
        </div>

        <h1 className="font-display font-semibold leading-[0.92] tracking-[-0.035em] text-[clamp(2.75rem,8.5vw,9.5rem)]">
          <span data-hero-line className="block overflow-hidden pb-[0.1em]">
            Building
          </span>
          <span data-hero-line className="block overflow-hidden pb-[0.1em]">
            <span className="serif-em gradient-text">beyond</span> expectations
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p
            data-hero
            data-hero-fade
            className="max-w-xl text-pretty text-lg leading-relaxed text-muted"
          >
            We&rsquo;re a premium web solutions &amp; custom software studio,
            engineering fast, scalable digital products for startups, businesses
            and institutions worldwide.
          </p>

          <div
            data-hero
            data-hero-fade
            className="flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              onClick={() => scrollTo("#contact")}
              className="btn btn-primary"
            >
              Start a project
              <span aria-hidden>→</span>
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo("#products")}
              className="btn btn-ghost"
            >
              View our work
            </MagneticButton>
          </div>
        </div>

        <div
          data-hero
          data-hero-fade
          className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm text-faint"
        >
          <span className="text-muted">Trusted across</span>
          {countries.map((c) => (
            <span key={c} className="text-muted/80">
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-hero
        data-hero-fade
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-faint md:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-0 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-cyan" />
        </span>
      </div>
    </section>
  );
}
