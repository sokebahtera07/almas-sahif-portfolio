export const Button = ({
  children,
  variant = 'primary',
  className = '',
  href,
  onClick,
  target,
  rel,
  size = 'md',
}) => {
  const isLink = !!href;
  const Tag = isLink ? 'a' : 'button';

  const baseStyles =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full font-label transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong';

  const variants = {
    primary: `bg-accent text-on-accent hover:bg-ink-chrome`,
    outline: `clear-glass-pill text-ink-primary hover:border-hairline-strong`,
  };

  const sizes = {
    sm: 'px-3.5 py-1.5 text-label-md',
    md: 'px-5 py-2 text-label-md',
    lg: 'px-7 py-4 text-label-lg',
  };

  const props = isLink
    ? { href, target, rel, onClick }
    : { type: 'button', onClick };

  return (
    <Tag
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
};