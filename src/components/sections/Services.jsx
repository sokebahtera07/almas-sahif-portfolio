export const Services = () => {
  const services = [
    {
      number: '01',
      title: 'Landing Page',
      description:
        'Website satu halaman untuk memperkenalkan produk, layanan, atau penawaran bisnis.',
    },
    {
      number: '02',
      title: 'Company Profile',
      description:
        'Website profesional untuk menampilkan profil, layanan, dan informasi perusahaan.',
    },
    {
      number: '03',
      title: 'Personal Website',
      description:
        'Website untuk membangun identitas digital dan menampilkan profil profesional.',
    },
  ];

  return (
    <section
      id="services"
      className="mx-auto flex max-w-[1200px] flex-col gap-10 px-5 py-14 md:gap-14 md:px-6 md:py-24"
    >
      <div className="mx-auto flex w-full flex-col items-center gap-2 text-center md:gap-3">
        <span className="font-mono text-mono-sm text-ink-muted uppercase">
          Services
        </span>
        <h2 className="max-w-[22ch] font-headline text-headline-lg-mobile text-ink-chrome text-balance md:max-w-none md:text-[clamp(1.75rem,2.5vw,2.25rem)] md:leading-[1.2] lg:whitespace-nowrap">
          Tiga Layanan Utama untuk Kehadiran Digital Anda.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6 lg:gap-8">
        {services.map((service) => (
          <article
            key={service.number}
            className="service-glass-card flex h-full flex-col gap-3 rounded-xl p-6 md:gap-4 md:p-7"
          >
            <span className="relative z-10 font-mono text-mono-sm text-ink-muted">
              {service.number}
            </span>
            <h3 className="relative z-10 font-title text-title-lg-mobile text-ink-primary md:font-headline md:text-headline-md">
              {service.title}
            </h3>
            <p className="relative z-10 font-body text-body-md-mobile text-ink-muted text-pretty md:text-body-md">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
