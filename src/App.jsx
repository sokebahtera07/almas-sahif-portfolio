import { useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SectionDivider } from './components/layout/SectionDivider';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { WhyWebsite } from './components/sections/WhyWebsite';
import { Portfolio } from './components/sections/Portfolio';
import { About } from './components/sections/About';
import { Workflow } from './components/sections/Workflow';
import { FAQ } from './components/sections/FAQ';
import { ClosingCTA } from './components/sections/ClosingCTA';

function App() {
  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const targets = document.querySelectorAll(
      'main h1, main h2, main h3, main p, main img, main article, main li, main details, main a[href^="https://"]'
    );
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );

    targets.forEach((target) => {
      target.dataset.scrollReveal = '';

      const siblings = Array.from(target.parentElement.children).filter((sibling) =>
        sibling.matches(
          'h1, h2, h3, p, img, article, li, details, a[href^="https://"]'
        )
      );
      const delay = Math.min(Math.max(siblings.indexOf(target), 0) * 90, 270);
      target.style.setProperty('--reveal-delay', `${delay}ms`);
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SectionDivider className="max-w-[1200px] mx-auto px-5 md:px-6" />
        <Services />
        <SectionDivider className="max-w-[1200px] mx-auto px-5 md:px-6" />
        <WhyWebsite />
        <SectionDivider className="max-w-[1200px] mx-auto px-5 md:px-6" />
        <Portfolio />
        <SectionDivider className="max-w-[1200px] mx-auto px-5 md:px-6" />
        <About />
        <SectionDivider className="max-w-[1200px] mx-auto px-5 md:px-6" />
        <Workflow />
        <SectionDivider className="max-w-[1200px] mx-auto px-5 md:px-6" />
        <FAQ />
        <SectionDivider className="max-w-[1200px] mx-auto px-5 md:px-6" />
        <ClosingCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
