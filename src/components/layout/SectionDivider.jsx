export const SectionDivider = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-3 md:gap-4 ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-hairline-strong to-hairline" />
      <span className="w-1.5 h-1.5 rotate-45 bg-ink-chrome" />
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-hairline-strong to-hairline" />
    </div>
  );
};