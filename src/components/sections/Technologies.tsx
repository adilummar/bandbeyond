"use client";

import { technologies } from "@/lib/data";
import Marquee from "@/components/ui/Marquee";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Technologies() {
  const half = Math.ceil(technologies.length / 2);
  const rowA = technologies.slice(0, half);
  const rowB = technologies.slice(half);

  return (
    <section id="tech" className="section-py relative overflow-hidden border-t border-white/10">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index="08">Technologies</SectionLabel>
            <h2
              data-reveal
              className="mt-8 max-w-2xl text-balance font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.03] tracking-[-0.03em]"
            >
              Built on a{" "}
              <span className="serif-em gradient-text">modern</span> stack.
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-pretty text-muted">
            We choose proven, scalable tools — the same technologies powering the
            world&rsquo;s best products.
          </p>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-4">
        <Marquee
          items={rowA}
          duration={30}
          separator="/"
          render={(t) => (
            <span className="font-display text-[clamp(1.6rem,4vw,3.2rem)] font-medium tracking-tight text-ink/85">
              {t}
            </span>
          )}
        />
        <Marquee
          items={rowB}
          duration={34}
          reverse
          separator="/"
          render={(t) => (
            <span className="font-display text-[clamp(1.6rem,4vw,3.2rem)] font-medium tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)]">
              {t}
            </span>
          )}
        />
      </div>
    </section>
  );
}
