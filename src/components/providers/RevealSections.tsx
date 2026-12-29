"use client";

import { useEffect } from "react";

// globals.css skips layout of off-screen sections on the first load, so phones
// respond sooner. This lays them out one per frame straight afterwards, then
// turns the skipping off. An early tap also turns it off (script in layout.tsx),
// so in-page links land in the right place.
export default function RevealSections() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("all-shown")) return;

    const queue = Array.from(
      document.querySelectorAll<HTMLElement>("main > section, footer")
    );
    let timer = 0;

    const step = () => {
      const next = queue.shift();
      if (!next) {
        html.classList.add("all-shown");
        return;
      }
      next.classList.add("shown");
      timer = window.setTimeout(step, 32);
    };

    timer = window.setTimeout(step, 32);

    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
