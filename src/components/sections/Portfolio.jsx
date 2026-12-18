import { useCallback, useEffect, useRef, useState } from 'react';
import auralysScreenshot from '../../assets/images/auralys-beauty-clinic.png';
import naraScreenshot from '../../assets/images/nara-studio-preview.png';

const NARA_DEMO_URL = 'https://nara-studio-demo.vercel.app/';

const projects = [
  {
    id: 'auralys',
    name: 'Auralys',
    category: 'Beauty Clinic Website',
    description:
      'A modern beauty clinic website concept designed to present aesthetic treatments, build visitor confidence, and simplify appointment inquiries.',
    type: 'Website Design & Development',
    previewUrl: 'https://auralys-beauty-clinic-demo.vercel.app/',
    image: auralysScreenshot,
    imageAlt:
      'Tangkapan layar website Auralys Beauty Clinic — klinik kecantikan modern',
    isPlaceholder: false,
  },
  {
    id: 'nara',
    name: 'NARA Studio',
    category: 'Interior Architecture & Spatial Design',
    description:
      'A refined editorial website concept for an interior architecture studio, combining architectural storytelling, immersive project showcases, and a minimal visual language.',
    type: 'Website Design & Development',
    previewUrl: NARA_DEMO_URL,
    image: naraScreenshot,
    imageAlt:
      'Tangkapan layar website NARA Studio — arsitektur interior & desain spasial',
    isPlaceholder: false,
  },
];

const CARD_GAP = 24;

export const Portfolio = () => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const prefersReduced = useRef(
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const scrollBehavior = useCallback(
    () => (prefersReduced.current ? 'auto' : 'smooth'),
    []
  );

  const updateNavigation = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const { scrollLeft, scrollWidth, clientWidth } = container;
    setCanScrollPrev(scrollLeft > 1);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 1);

    const cards = container.querySelectorAll('[data-project-card]');
    if (cards.length) {
      const mid = scrollLeft + clientWidth / 2;
      let best = cards[0];
      let bestDist = Math.abs(
        cards[0].offsetLeft + cards[0].offsetWidth / 2 - mid
      );
      cards.forEach((card) => {
        const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = card;
        }
      });
      const index = Array.from(cards).indexOf(best);
      if (index !== -1) setActiveIndex(index);
    }
  }, []);

  const scrollByCard = useCallback(
    (direction) => {
      const container = containerRef.current;
      if (!container) return;
      const card = container.querySelector('[data-project-card]');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const gap = parseFloat(getComputedStyle(container).columnGap || CARD_GAP);
      container.scrollBy({
        left: direction * (rect.width + gap),
        behavior: scrollBehavior(),
      });
    },
    [scrollBehavior]
  );

  const scrollToIndex = useCallback(
    (index) => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;
      const card = track.children[index];
      if (!card) return;
      const containerMid = container.clientWidth / 2;
      const offset =
        card.offsetLeft +
        card.offsetWidth / 2 -
        containerMid -
        container.getBoundingClientRect().left;
      container.scrollTo({ left: offset, behavior: scrollBehavior() });
    },
    [scrollBehavior]
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => {
      prefersReduced.current = e.matches;
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    updateNavigation();
    window.addEventListener('resize', updateNavigation);
    return () => window.removeEventListener('resize', updateNavigation);
  }, [updateNavigation]);

  useEffect(() => {
    scrollToIndex(activeIndex);
  }, [activeIndex, scrollToIndex]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollByCard(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollByCard(1);
      }
    },
    [scrollByCard]
  );

  const renderImage = (project) => {
    const base = 'block w-full h-[320px] md:h-[400px] object-cover object-center';
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        width="1352"
        height="680"
        loading="lazy"
        decoding="async"
        className={base}
      />
    );
  };

  // eslint-disable-next-line no-unused-vars
  const ProjectCTA = ({ project }) => {
    return (
      <a
        href={project.previewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full md:w-auto min-h-[48px] md:min-h-0 shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2.5 px-6 py-3 md:py-3.5 rounded-full font-label text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong bg-accent text-on-accent hover:bg-ink-chrome"
      >
        <span>View Live Demo</span>
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          arrow_outward
        </span>
      </a>
    );
  };

  return (
    <section id="portfolio" className="relative py-14 md:py-24 overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[420px] rounded-full opacity-30 hidden md:block"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.10) 0%, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[320px] rounded-full opacity-30 md:hidden"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-ink-muted uppercase">
              Portfolio
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink-chrome">
              Proyek yang Pernah Saya Kerjakan.
            </h2>
          </div>
        </div>

        <article className="flex flex-col gap-6 md:gap-8">
          <div
            ref={containerRef}
            onScroll={updateNavigation}
            onKeyDown={handleKeyDown}
            className="relative -mx-5 md:-mx-6"
          >
            <div
              ref={trackRef}
              className="flex flex-nowrap gap-x-6 md:gap-x-8 scroll-snap-x snap-mandatory overflow-x-auto px-5 md:px-6 pb-4"
              style={{ scrollbarWidth: 'none' }}
            >
              {projects.map((project) => (
                <div
                  key={project.id}
                  data-project-card
                  className={`snap-center shrink-0 w-full md:w-[760px] rounded-xl border border-hairline bg-surface overflow-hidden flex flex-col`}
                >
                  {renderImage(project)}
                  <div className="p-5 md:p-6 flex flex-col gap-3">
                    <span className="font-mono text-mono-sm text-ink-muted uppercase">
                      {project.category}
                    </span>
                    <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-ink-primary">
                      {project.name}
                    </h3>
                    <p className="font-body text-body-md-mobile md:text-body-md text-ink-muted text-pretty leading-relaxed">
                      {project.description}
                    </p>
                    <div className="mt-auto flex items-center gap-1.5">
                      <span className="font-mono text-mono-sm text-ink-muted uppercase tracking-wider">
                        {project.type}
                      </span>
                    </div>
                    <ProjectCTA project={project} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 mt-4">
            <button
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollPrev}
              aria-label="Previous project"
              className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-hairline-strong text-ink-primary disabled:opacity-40 disabled:pointer-events-none transition-colors hover:border-hairline-strong"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chevron_left
              </span>
            </button>

            <span className="font-mono text-mono-sm text-ink-muted hidden md:block">
              {activeIndex + 1} / {projects.length}
            </span>

            <button
              onClick={() => scrollByCard(1)}
              disabled={!canScrollNext}
              aria-label="Next project"
              className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-hairline-strong text-ink-primary disabled:opacity-40 disabled:pointer-events-none transition-colors hover:border-hairline-strong"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
