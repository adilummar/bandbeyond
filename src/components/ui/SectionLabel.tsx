export default function SectionLabel({
  index,
  children,
}: {
  index: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3" data-reveal>
      <span className="font-display text-sm text-cyan tabular-nums">{index}</span>
      <span className="h-px w-8 bg-white/20" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}
