export const NumberBadge = ({ number, active = false, className = '' }) => {
  const base =
    'relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-mono text-mono-sm shrink-0 border';
  const variant = active
    ? 'bg-accent border-accent text-on-accent'
    : 'bg-surface border-hairline-strong text-ink-chrome';
  return (
    <span className={`${base} ${variant} ${className}`}>{number}</span>
  );
};