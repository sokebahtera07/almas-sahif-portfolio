import { NumberBadge } from '../ui/NumberBadge';

const steps = [
  {
    number: '01',
    title: 'Konsultasi',
    description: 'Diskusi kebutuhan bisnis via WhatsApp.',
    active: false,
  },
  {
    number: '02',
    title: 'Perencanaan',
    description: 'Penyusunan struktur konten dan visual.',
    active: false,
  },
  {
    number: '03',
    title: 'Pengembangan',
    description: 'Pembangunan website responsif dan cepat.',
    active: false,
  },
  {
    number: '04',
    title: 'Review dan Revisi',
    description: 'Peninjauan bersama dan penyempurnaan.',
    active: false,
  },
  {
    number: '05',
    title: 'Publikasi',
    description: 'Peluncuran resmi ke domain Anda.',
    active: true,
  },
];

export const Workflow = () => {
  return (
    <section className="max-w-[1200px] mx-auto px-5 md:px-6 py-14 md:py-24 flex flex-col gap-8 md:gap-12">
      <div className="flex flex-col gap-2 max-w-xl">
        <span className="font-mono text-mono-sm text-ink-muted uppercase">
          Workflow
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink-chrome">
          Alur Pengerjaan Proyek.
        </h2>
      </div>

      <div className="relative">
        <div className="hidden lg:block absolute top-4 left-0 right-0 h-px bg-hairline" />
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 md:gap-6 relative">
          {steps.map((step) => (
            <li
              key={step.number}
              className="relative flex lg:flex-col items-start gap-4 lg:gap-3 before:absolute before:left-4 before:top-8 before:-bottom-9 before:w-px before:bg-hairline before:content-[''] last:before:hidden md:before:hidden"
            >
              <NumberBadge number={step.number} active={step.active} />
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md-mobile md:text-title-md text-ink-primary">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-ink-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
