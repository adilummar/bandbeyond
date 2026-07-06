"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  strength?: number;
  ariaLabel?: string;
  type?: "button" | "submit";
};

/**
 * Magnetic wrapper — the element eases toward the pointer, then springs back.
 */
export default function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  strength = 0.35,
  ariaLabel,
  type = "button",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const xTo = useRef<((v: number) => void) | null>(null);
  const yTo = useRef<((v: number) => void) | null>(null);

  const bind = (el: HTMLElement | null) => {
    ref.current = el;
    if (!el || prefersReducedMotion()) return;
    xTo.current = gsap.quickTo(el, "x", { duration: 0.5, ease: "expo.out" });
    yTo.current = gsap.quickTo(el, "y", { duration: 0.5, ease: "expo.out" });
  };

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || !xTo.current || !yTo.current) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    xTo.current(x);
    yTo.current(y);
  };

  const onLeave = () => {
    xTo.current?.(0);
    yTo.current?.(0);
  };

  const common = {
    ref: bind as never,
    className,
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    "data-cursor": true,
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <a {...common} href={href}>
        {children}
      </a>
    );
  }
  return (
    <button {...common} type={type} onClick={onClick}>
      {children}
    </button>
  );
}
