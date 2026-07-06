"use client";

import { useEffect, useState } from "react";
import { nav, company } from "@/lib/data";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollTo(`#${id}`, { offset: -10 });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[900] transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div
          className={`container-x flex items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? "glass !mx-auto max-w-[1200px] px-5 py-2.5"
              : "bg-transparent"
          }`}
        >
          <button
            onClick={() => scrollTo(0)}
            data-cursor
            className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight"
          >
            <span className="grid h-7 w-7 place-items-center rounded-md gradient-brand text-[13px] font-bold text-black">
              B
            </span>
            <span className="hidden sm:inline">
              B<span className="text-muted">and</span>Beyond
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                data-cursor
                className="group flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-ink"
              >
                <span className="text-[10px] text-cyan/70 tabular-nums">
                  {item.index}
                </span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 text-xs text-muted xl:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              Available for work
            </span>
            <MagneticButton
              onClick={() => go("contact")}
              className="btn btn-primary hidden !px-5 !py-2.5 !text-sm md:inline-flex"
            >
              Start a project
            </MagneticButton>
            <button
              onClick={() => setOpen((v) => !v)}
              data-cursor
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full glass lg:hidden"
            >
              <div className="flex flex-col gap-1.5">
                <span
                  className={`h-px w-5 bg-ink transition-all duration-300 ${
                    open ? "translate-y-[3.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-px w-5 bg-ink transition-all duration-300 ${
                    open ? "-translate-y-[3.5px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[899] flex flex-col justify-center bg-base/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="container-x flex flex-col gap-2">
          {nav.map((item, i) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className="group flex items-baseline gap-4 border-b border-white/10 py-4 text-left"
              style={{
                transform: open ? "translateY(0)" : "translateY(20px)",
                opacity: open ? 1 : 0,
                transition: `all .5s cubic-bezier(.16,1,.3,1) ${i * 0.05}s`,
              }}
            >
              <span className="text-xs text-cyan tabular-nums">{item.index}</span>
              <span className="font-display text-4xl font-medium tracking-tight text-ink">
                {item.label}
              </span>
            </button>
          ))}
          <a
            href={`mailto:${company.email}`}
            className="mt-8 text-sm text-muted"
          >
            {company.email}
          </a>
        </nav>
      </div>
    </>
  );
}
