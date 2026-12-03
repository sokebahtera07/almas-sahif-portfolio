import { useEffect } from 'react';
import { NAV_LINKS } from '../../utils/constants';
import { WhatsAppCTA } from '../shared/WhatsAppCTA';

export default function MobileDrawer({ isOpen, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <nav
      id="mobile-nav-drawer"
      aria-label="Navigasi Mobile"
      className="md:hidden max-w-[1200px] mx-auto mt-2 rounded-xl clear-glass p-4 flex flex-col gap-1"
    >
      {NAV_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="py-2.5 px-3 font-label text-label-lg text-ink-primary hover:bg-white/5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-hairline-strong"
          onClick={onClose}
        >
          {link.label}
        </a>
      ))}
      <div className="my-2 border-t border-white/10" aria-hidden="true" />
      <WhatsAppCTA
        label="Let's Work Together"
        size="md"
        icon={false}
        className="mt-1 min-h-[48px] self-center px-6 py-3"
        onClick={onClose}
      />
    </nav>
  );
}
