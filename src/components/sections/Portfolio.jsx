import auralysScreenshot from '../../assets/images/auralys-beauty-clinic.png';

const project = {
  name: 'Auralys Beauty Clinic',
  type: 'Landing Page',
  description:
    'A self-initiated landing page concept for a beauty clinic, designed to present treatments, services, and business information professionally.',
  previewUrl: 'https://auralys-beauty-clinic-demo.vercel.app/',
};

export const Portfolio = () => {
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
          <img
            src={auralysScreenshot}
            alt="Tangkapan layar landing page Auralys Beauty Clinic"
            width="1352"
            height="680"
            loading="lazy"
            decoding="async"
            className="block h-auto w-full rounded-xl object-contain"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-center">
            <div className="md:col-span-8 flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-ink-muted uppercase">
                {project.type}
              </span>
              <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-ink-primary">
                {project.name}
              </h3>
              <p className="font-body text-body-md-mobile md:text-body-md text-ink-muted max-w-2xl text-pretty">
                {project.description}
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <a
                href={project.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto min-h-[48px] md:min-h-0 shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2.5 px-6 py-3 md:py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-ink-chrome transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong"
              >
                <span>Lihat Preview</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
