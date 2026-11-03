export function LogoSymbol({ className = "hl" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 60" fill="currentColor" aria-hidden="true">
      <use href="#b" />
    </svg>
  );
}
