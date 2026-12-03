export const GlassPanel = ({ children, className = '', variant = 'default' }) => {
  const base =
    'clear-glass rounded-lg relative overflow-hidden';
  const variants = {
    default: '',
    pill: 'rounded-full',
  };
  return (
    <div className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};