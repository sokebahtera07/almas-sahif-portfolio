export const GlassPill = ({ children, className = '' }) => {
  return (
    <div className={`clear-glass-pill rounded-full ${className}`}>
      {children}
    </div>
  );
};