"use client";

import { company, nav, socials } from "@/lib/data";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

export default function Footer() {
  const { scrollTo } = useSmoothScroll();
  const year = 2026;

  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-20">
      <div className="container-x">
        {/* Giant wordmark */}
        <div className="relative">
          <button
            onClick={() => scrollTo(0)}
            data-cursor
            aria-label="Back to top"
            className="group flex w-full items-center justify-between"
          >
            <span className="font-display text-[clamp(3rem,15vw,13rem)] font-semibold leading-none tracking-[-0.04em]">
              B&amp;Beyond
            </span>
          </button>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="eyebrow">Studio</span>
            <p className="mt-4 max-w-xs text-pretty text-muted">
              {company.tagline}. A web solutions &amp; custom software studio in{" "}
              {company.location}.
            </p>
          </div>

          <div>
            <span className="eyebrow">Navigate</span>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.id}>
                  <button
                    data-cursor
                    onClick={() => scrollTo(`#${n.id}`)}
                    className="text-muted transition-colors hover:text-ink"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="eyebrow">Social</span>
            <ul className="mt-4 space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor
                    className="text-muted transition-colors hover:text-ink"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="eyebrow">Get in touch</span>
            <ul className="mt-4 space-y-2 text-muted">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  data-cursor
                  className="transition-colors hover:text-ink"
                >
                  {company.email}
                </a>
              </li>
              {company.phones.map((p, i) => (
                <li key={p}>
                  <a
                    href={`tel:${company.phonesRaw[i]}`}
                    data-cursor
                    className="transition-colors hover:text-ink"
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-sm text-faint sm:flex-row sm:items-center">
          <span>
            © {year} {company.name}. All rights reserved.
          </span>
          <button
            data-cursor
            onClick={() => scrollTo(0)}
            className="flex items-center gap-2 transition-colors hover:text-ink"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
