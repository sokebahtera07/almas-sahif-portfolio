const faqs = [
  {
    question: 'Berapa biaya pembuatan website?',
    answer:
      'Biaya disesuaikan dengan jenis website (Landing Page, Company Profile, atau Personal Website) serta cakupan kebutuhan setelah diskusi awal di WhatsApp.',
  },
  {
    question: 'Berapa lama waktu pengerjaan?',
    answer:
      'Umumnya 1–3 minggu tergantung jenis website, jumlah halaman, dan kesiapan materi dari Anda.',
  },
  {
    question: 'Apakah website sudah mobile-friendly?',
    answer:
      'Ya, setiap website dirancang responsif untuk desktop dan smartphone agar tetap nyaman dibaca dan dinavigasi.',
  },
  {
    question: 'Bagaimana dengan domain dan hosting?',
    answer:
      'Saya membantu pemilihan domain dan proses deployment ke Vercel atau hosting pilihan Anda hingga online.',
  },
  {
    question: 'Apakah tersedia sesi revisi?',
    answer:
      'Tersedia tahap review dan revisi sebelum publikasi untuk memastikan teks dan detail visual sudah sesuai.',
  },
  {
    question: 'Bisakah website dikembangkan lagi di masa depan?',
    answer:
      'Bisa. Struktur kode dibangun rapi sehingga penambahan halaman atau pembaruan konten di kemudian hari mudah dilakukan.',
  },
  {
    question: 'Bagaimana cara memulai proyek?',
    answer:
      'Klik tombol "Let\'s Work Together" untuk langsung terhubung ke WhatsApp dan ceritakan kebutuhan website Anda.',
  },
];

export const FAQ = () => {
  return (
    <section className="max-w-[1200px] mx-auto px-5 md:px-6 py-14 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
      <div className="lg:col-span-4 flex flex-col gap-2 md:gap-3">
        <span className="font-mono text-mono-sm text-ink-muted uppercase">
          FAQ
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink-chrome">
          Pertanyaan yang Sering Diajukan.
        </h2>
      </div>

      <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
        {faqs.map((faq, index) => (
          <details key={index} className="group py-4 md:py-5">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-hairline-strong rounded-lg -mx-2 px-2 py-0.5">
              <span className="font-title text-title-md-mobile md:text-title-md text-ink-primary">
                {faq.question}
              </span>
              <span className="material-symbols-outlined text-[20px] text-ink-muted group-open:rotate-180 transition-transform shrink-0" aria-hidden="true">
                expand_more
              </span>
            </summary>
            <p className="pt-3 font-body text-body-sm md:text-body-md text-ink-muted text-pretty">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
};
