"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-py relative border-t border-white/10">
      <div className="container-x grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <SectionLabel index="10">FAQ</SectionLabel>
          <h2
            data-reveal
            className="mt-8 text-balance font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
          >
            Questions,{" "}
            <span className="serif-em gradient-text">answered</span>.
          </h2>
          <p data-reveal className="mt-6 max-w-sm text-pretty text-muted">
            Still curious? We reply to every enquiry within 24 hours.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f, idx) => {
            const isOpen = open === idx;
            return (
              <div key={f.q} data-reveal>
                <button
                  data-cursor
                  onClick={() => setOpen(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-lg font-medium tracking-tight md:text-xl">
                    {f.q}
                  </span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 transition-all duration-300 ${
                      isOpen ? "rotate-45 border-cyan text-cyan" : "text-muted"
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className="grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-pretty leading-relaxed text-muted">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
