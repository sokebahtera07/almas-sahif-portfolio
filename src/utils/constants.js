export const WHATSAPP_NUMBER = '6285713189057';
export const WHATSAPP_MESSAGE =
  'Halo, saya tertarik untuk berkonsultasi mengenai pembuatan website.';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const SOCIAL_LINKS = {
  linkedin: 'https://id.linkedin.com/in/almas-sahif-751ba7409',
  github: 'https://github.com/sokebahtera07',
  instagram: 'https://www.instagram.com/allmassahiff/',
};

// Navigation links
export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#about', label: 'About' },
];

// Footer navigation links
export const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#about', label: 'About' },
];

// Design tokens (mirrors tailwind.config.js for JS-side use)
export const DESIGN_TOKENS = {
  colors: {
    canvas: '#0B0C0E',
    surface: '#121418',
    'surface-recessed': '#08090B',
    'ink-primary': '#F4F5F7',
    'ink-chrome': '#CACACF',
    'ink-muted': '#8A8F98',
    accent: '#F4F5F7',
    'on-accent': '#0B0C0E',
    hairline: 'rgba(255, 255, 255, 0.10)',
    'hairline-strong': 'rgba(255, 255, 255, 0.20)',
  },
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '20px',
    full: '9999px',
  },
};
