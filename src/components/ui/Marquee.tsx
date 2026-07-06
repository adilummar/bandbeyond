"use client";

import type { ReactNode } from "react";

export default function Marquee({
  items,
  duration = 40,
  reverse = false,
  className = "",
  separator = "·",
  render,
}: {
  items: string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
  separator?: ReactNode;
  render?: (item: string) => ReactNode;
}) {
  const Row = () => (
    <div
      className={`marquee-track ${reverse ? "reverse" : ""}`}
      style={{ ["--duration" as string]: `${duration}s` }}
    >
      {[0, 1].map((dup) => (
        <span key={dup} className="flex items-center">
          {items.map((item, i) => (
            <span key={`${dup}-${i}`} className="flex items-center">
              {render ? render(item) : <span>{item}</span>}
              <span className="mx-6 text-faint md:mx-10" aria-hidden>
                {separator}
              </span>
            </span>
          ))}
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee w-full overflow-hidden ${className}`}>
      <Row />
    </div>
  );
}
