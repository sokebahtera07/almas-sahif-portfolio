const benefits = [
  {
    title: 'Membangun Kepercayaan Sejak Awal',
    description:
      'Tampilan yang tenang dan tertata menunjukkan keseriusan bisnis Anda sebelum calon pelanggan mulai bertanya.',
  },
  {
    title: 'Informasi Layanan Tersaji Utuh',
    description:
      'Profil usaha, daftar layanan, dan keunggulan Anda tersusun rapi di satu tempat—tidak tenggelam di linimasa media sosial.',
  },
  {
    title: 'Siap Mengarahkan ke WhatsApp',
    description:
      'Setiap bagian dirancang untuk menjawab keraguan pengunjung lalu mengarahkan mereka langsung ke percakapan WhatsApp.',
  },
];

export const WhyWebsite = () => {
  return (
    <section className="max-w-[1200px] mx-auto px-5 md:px-6 py-14 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div className="lg:col-span-5 flex flex-col gap-2 md:gap-4">
        <span className="font-mono text-mono-sm text-ink-muted uppercase">
          Mengapa Website Penting
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink-chrome text-balance">
          Calon Pelanggan Perlu Tahu Lebih Banyak Tentang Bisnis Anda.
        </h2>
      </div>

      <div className="lg:col-span-6 lg:col-start-7 flex flex-col divide-y divide-hairline border-y border-hairline">
        {benefits.map((benefit, index) => (
          <div key={index} className="py-5 md:py-6 flex flex-col gap-1.5 md:gap-2">
            <h3 className="font-title text-title-md-mobile md:text-title-lg text-ink-primary">
              {benefit.title}
            </h3>
            <p className="font-body text-body-sm md:text-body-md text-ink-muted text-pretty">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
