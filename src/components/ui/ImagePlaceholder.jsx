export const ImagePlaceholder = ({
  label,
  src,
  alt,
  className = '',
  aspectRatio = 'square',
}) => {
  const aspectStyles = {
    square: 'aspect-square',
    '4/5': 'aspect-[4/5]',
    '16/9': 'aspect-[16/9]',
    '16/10': 'aspect-[16/10]',
    none: '',
  };

  const ratioClass = aspectStyles[aspectRatio] ?? aspectStyles.square;

  if (src) {
    return (
      <div className={`clear-glass rounded-xl overflow-hidden ${ratioClass} ${className}`}>
        <img
          src={src}
          alt={alt || label || ''}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`clear-glass rounded-xl flex flex-col items-center justify-center text-center gap-2 p-4 ${ratioClass} ${className}`}
    >
      <span className="material-symbols-outlined text-[26px] text-ink-chrome" aria-hidden="true">
        image
      </span>
      <span className="font-mono text-mono-sm text-ink-muted block">
        {label}
      </span>
    </div>
  );
};
