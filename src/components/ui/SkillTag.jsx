export const SkillTag = ({ children, className = '' }) => {
  return (
    <span
      className={`px-3.5 py-1.5 rounded-full border border-hairline bg-surface font-mono text-mono-sm text-ink-chrome ${className}`}
    >
      {children}
    </span>
  );
};