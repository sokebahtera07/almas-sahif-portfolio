import { useEffect, useState } from 'react';
import { WhatsAppCTA } from '../shared/WhatsAppCTA';
import { NAV_LINKS } from '../../utils/constants';
import MobileDrawer from './MobileDrawer';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = (e) => {
      if (e.matches) setIsMenuOpen(false);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 md:px-6 md:pt-5">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-14 md:h-16 rounded-full clear-glass-pill flex items-center justify-between gap-3 md:gap-8">
        <a
          href="#home"
          className="font-headline text-title-md-mobile md:text-title-md tracking-tight text-ink-primary shrink-0"
        >
          ALMAS SAHIF
        </a>

        <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-ink-muted hover:text-ink-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-hairline-strong rounded-full px-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <WhatsAppCTA
            label="Let's Work Together"
            size="sm"
            icon={false}
            className="hidden md:inline-flex md:px-5 md:py-2"
          />

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-hairline-strong text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <MobileDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      )}
    </header>
  );
};
