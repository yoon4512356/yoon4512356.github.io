export function SectionPill({ label }: { label: string }) {
  return (
    <div className="flex items-center w-full">
      <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
      <div className="border bg-primary z-10 rounded-2xl px-6 py-2 sm:px-8 sm:py-2.5 shadow-sm">
        <span className="text-background text-base sm:text-lg font-semibold tracking-tight">{label}</span>
      </div>
      <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
    </div>
  );
}
