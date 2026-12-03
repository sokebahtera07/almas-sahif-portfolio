import profileImage from '../../assets/images/almas-sahif-profile.jpeg';

export const About = () => {
  return (
    <section id="about" className="max-w-[1200px] mx-auto px-5 md:px-6 py-14 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div className="md:col-span-5">
        <div className="clear-glass aspect-square md:aspect-[4/5] rounded-xl p-2 md:p-3 overflow-hidden">
          <img
            src={profileImage}
            alt="Almas Sahif"
            className="w-full h-full rounded-lg object-cover object-center"
            loading="lazy"
          />
        </div>
      </div>

      <div className="md:col-span-7 flex flex-col gap-5 md:gap-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm text-ink-muted uppercase">
            About Me
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink-chrome">
            Halo, Saya Almas Sahif.
          </h2>
        </div>

        <div className="flex flex-col gap-3 md:gap-4 font-body text-body-md-mobile md:text-body-lg text-ink-muted max-w-prose text-pretty">
          <p>
            Saya adalah Web Developer independen yang berbasis di Indonesia. Saya membantu UMKM, klinik kecantikan, lembaga pendidikan, dan profesional memiliki website yang bersih, terstruktur, dan meyakinkan.
          </p>
          <p>
            Setiap proyek dikerjakan dengan perhatian penuh pada detail visual, kejelasan pesan bisnis, serta kenyamanan pengguna saat membuka website dari desktop maupun ponsel.
          </p>
        </div>

      </div>
    </section>
  );
};
