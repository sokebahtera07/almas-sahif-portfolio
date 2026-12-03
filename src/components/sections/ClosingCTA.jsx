import { WhatsAppCTA } from '../shared/WhatsAppCTA';

export const ClosingCTA = () => {
  return (
    <section className="relative py-14 md:py-24 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-6">
        <div className="clear-glass rounded-xl p-7 md:p-12 lg:p-16 flex flex-col items-start text-left md:items-center md:text-center gap-5 md:gap-6">
          <span className="font-mono text-mono-sm text-ink-muted uppercase">
            Mulai Diskusi
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink-chrome max-w-2xl text-balance">
            Bisnis Anda Punya Cerita. Saatnya Menampilkannya dengan Lebih Baik.
          </h2>
          <p className="font-body text-body-md-mobile md:text-body-lg text-ink-muted max-w-xl text-pretty">
            Mari diskusikan kebutuhan website Anda secara langsung melalui WhatsApp—tanpa formulir rumit.
          </p>
          <div className="w-full md:w-auto pt-1 md:pt-2">
            <WhatsAppCTA
              label="Let's Work Together"
              size="lg"
              className="w-full md:w-auto min-h-[48px] md:min-h-0 shrink-0 whitespace-nowrap"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
