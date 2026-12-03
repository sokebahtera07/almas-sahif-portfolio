import { SocialLinks } from '../shared/SocialLinks';
import { FOOTER_LINKS } from '../../utils/constants';

export const Footer = ({ className = '' }) => {
  return (
    <footer
      className={`bg-surface-recessed border-t border-hairline pt-10 pb-10 md:pt-14 md:pb-0 overflow-hidden ${className}`}
    >
      <div className="w-full max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap items-start md:items-center justify-between gap-6 md:gap-8">
          <div className="flex flex-col gap-1 shrink-0">
            <span className="font-headline text-title-md-mobile md:text-title-md text-ink-primary">
              ALMAS SAHIF
            </span>
            <span className="font-body text-body-sm text-ink-muted">
              Web Design &amp; Development
            </span>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="w-full md:w-auto grid grid-cols-2 gap-3 md:flex md:flex-wrap md:gap-6 lg:gap-8"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-label-lg text-ink-muted hover:text-ink-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-hairline-strong rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <SocialLinks className="shrink-0" />
        </div>

        <div className="pt-5 md:pt-6 border-t border-hairline text-ink-muted">
          <span className="font-body text-body-sm">
            © 2026 Almas Sahif. All rights reserved.
          </span>
        </div>

        <div
          className="hidden md:flex pt-2 select-none pointer-events-none justify-center"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 900 120"
            className="w-full max-w-[900px] h-auto text-ink-primary opacity-[0.05]"
            fill="currentColor"
          >
            <text
              x="50%"
              y="98"
              textAnchor="middle"
              fontFamily="Manrope, sans-serif"
              fontWeight="700"
              fontSize="112"
              letterSpacing="-4"
            >
              ALMAS SAHIF
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
};
