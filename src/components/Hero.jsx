import { useRef } from 'react';
import portrait from '../assets/anna-hero.webp';
import { hero, site, week } from '../content';
import { gsap, useGSAP, MOTION_OK } from '../lib/motion';
import { CtaLink } from './ui';

const Hero = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.hero-arch', { scaleY: 0, transformOrigin: '50% 100%', duration: 1.2, ease: 'power4.out', delay: 0.15 });
        gsap.from('.hero-portrait', { yPercent: 8, autoAlpha: 0, duration: 1.2, ease: 'power3.out', delay: 0.4 });
        gsap.from('.hero-week', { y: 24, autoAlpha: 0, duration: 0.7, ease: 'power3.out', delay: 1.2 });

        // A semana inteira se completa, dia após dia, e recomeça.
        const dots = gsap.utils.toArray('.hero-dot');
        gsap
          .timeline({ repeat: -1, repeatDelay: 1.6, delay: 1.8 })
          .to(dots, { backgroundColor: '#2D5B4F', color: '#F2F5EB', duration: 0.35, stagger: 0.32, ease: 'power2.out' })
          .to(dots, { backgroundColor: 'rgba(20,40,35,0.07)', color: '#142823', duration: 0.5 }, '+=1.4');

        // Ao rolar, o retrato sobe um pouco mais devagar que o texto.
        gsap.to('.hero-portrait', {
          yPercent: -4,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="inicio" ref={root} className="relative overflow-hidden pt-24 lg:min-h-[100svh] lg:pt-0">
      <div className="page grid gap-10 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-8">
        <div className="self-center lg:col-span-6 lg:pb-10 lg:pt-28 xl:col-span-7">
          <p data-reveal className="eyebrow mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-brand-dark/70">
            <span>{site.role}</span>
            <span className="h-1 w-1 rounded-full bg-brand-dark/40" aria-hidden="true" />
            <span>{site.crn}</span>
          </p>

          <h1 data-split className="display display-hero">
            {hero.titleStart} <span className="mark">{hero.titleSoft}</span>
          </h1>

          <p data-reveal="0.35" className="measure mt-7 text-[1.1em] text-brand-dark/80">
            {hero.lead}
          </p>

          <div data-reveal="0.5" className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <CtaLink>{hero.cta}</CtaLink>
            <a href="#como-funciona" className="link-quiet">
              {hero.secondary}
            </a>
          </div>

          <p data-reveal="0.6" className="mt-7 text-[0.85em] text-brand-dark/60">
            {site.where}
          </p>
        </div>

        {/* O retrato ocupa a altura da tela; a cabeça passa do topo do arco */}
        <div className="relative flex items-end justify-center lg:col-span-6 xl:col-span-5">
          <div className="relative w-[min(92%,26rem)] lg:w-auto">
            <div className="hero-arch absolute inset-x-[5%] bottom-0 top-[19%] rounded-t-[999px] bg-brand-leaf" aria-hidden="true" />
            <img
              src={portrait}
              alt="Anna Christina Botelho, nutricionista"
              width="1100"
              height="1366"
              className="hero-portrait relative z-10 block h-auto w-full lg:h-[min(88svh,62rem)] lg:w-auto lg:max-w-none"
              fetchpriority="high"
            />
            <div className="hero-week absolute bottom-5 left-0 z-20 rounded-2xl bg-brand-bg p-3.5 shadow-[0_18px_40px_-18px_rgba(20,40,35,0.45)] sm:bottom-8 sm:p-4 lg:-left-10">
              <p className="mb-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brand-dark/60">
                {hero.weekCard}
              </p>
              <ol className="flex gap-1.5" aria-hidden="true">
                {week.days.map(({ day }) => (
                  <li
                    key={day}
                    className="hero-dot grid h-8 w-8 place-items-center rounded-full bg-brand-dark/[0.07] text-[0.62rem] font-semibold uppercase sm:h-9 sm:w-9"
                  >
                    {day.slice(0, 1)}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
