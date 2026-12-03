import { WhatsAppCTA } from '../shared/WhatsAppCTA';
import { Button } from '../ui/Button';

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 ambient-grid opacity-50 md:opacity-60" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[960px] h-[520px] rounded-full opacity-40 hidden md:block"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 45%, transparent 72%)',
        }}
      />
      <div
        className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[380px] h-[320px] rounded-full opacity-40 md:hidden"
        style={{
          background:
            'radial-gradient(circle at center, rgba(255,255,255,0.14) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-6 pt-16 pb-20 md:pt-24 md:pb-28 lg:pt-28 lg:pb-32">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-5 md:gap-6">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink-chrome text-balance">
            Tampilkan Bisnis Anda dengan Lebih Meyakinkan.
          </h1>
          <p className="font-body text-body-md-mobile md:text-body-lg text-ink-muted max-w-2xl text-pretty">
            Saya membantu bisnis dan profesional memiliki website yang memudahkan calon pelanggan mengenal layanan, menemukan informasi, dan menghubungi Anda.
          </p>
          <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2 md:pt-3">
            <WhatsAppCTA
              label="Let's Work Together"
              size="lg"
              className="w-full sm:w-auto min-h-[48px] sm:min-h-0 shrink-0 whitespace-nowrap"
            />
            <Button
              variant="outline"
              size="lg"
              href="#portfolio"
              className="w-full sm:w-auto min-h-[48px] sm:min-h-0 shrink-0 whitespace-nowrap"
            >
              Lihat Portofolio
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
