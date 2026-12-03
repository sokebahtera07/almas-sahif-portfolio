import { SOCIAL_LINKS } from '../../utils/constants';

export const SocialLinks = ({ className = '' }) => {
  const linkStyles =
    'font-label text-label-md text-ink-muted hover:text-ink-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-hairline-strong rounded-full py-1';

  const items = [
    { href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
    { href: SOCIAL_LINKS.github, label: 'GitHub' },
    { href: SOCIAL_LINKS.instagram, label: 'Instagram' },
  ];

  return (
    <div className={`flex items-center gap-5 md:gap-6 ${className}`} aria-label="Social media links">
      {items.map((item) => {
        const isExternal = item.href.startsWith('http');
        return (
          <a
            key={item.label}
            href={item.href}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={linkStyles}
          >
            {item.label}
          </a>
        );
      })}
    </div>
  );
};
