import { useRef } from 'react';
import { close, site, week, whatsappLink } from '../content';
import { gsap, useGSAP, MOTION_OK } from '../lib/motion';
import { CtaLink } from './ui';

// O fechamento retoma a primeira frase da página. Aqui a semana inteira fica marcada.
const Close = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.close-day', {
          y: 16,
          autoAlpha: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: '.close-days', start: 'top 85%', once: true },
        });
        gsap.from('.close-panel', {
          borderTopLeftRadius: '8rem',
          borderTopRightRadius: '8rem',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 30%', scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <footer id="contato" ref={root} className="bg-brand-bg">
      <div className="close-panel rounded-t-[2.5rem] bg-brand-leaf pt-[clamp(4.5rem,8.5vw,9rem)]">
        <div className="page">
          <ol className="close-days mb-10 flex gap-1.5 sm:gap-2" aria-hidden="true">
            {week.days.map(({ day }) => (
              <li
                key={day}
                className="close-day grid h-10 w-10 place-items-center rounded-full bg-brand-green text-[0.65rem] font-semibold uppercase text-brand-bg sm:h-14 sm:w-14 sm:text-sm"
              >
                {day}
              </li>
            ))}
          </ol>

          <h2 data-split className="display display-xl max-w-6xl">
            {close.titleStart} <span className="mark-plain">{close.titleSoft}</span>
          </h2>

          <div data-reveal className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
            <CtaLink>{close.cta}</CtaLink>
            <a href={whatsappLink(site.doubtMessage)} target="_blank" rel="noreferrer" className="link-quiet">
              {close.doubt}
            </a>
          </div>
          <p data-reveal className="mt-8 text-[0.85em] text-brand-dark/70">
            {site.where}
          </p>

          <div className="mt-24 flex flex-col gap-4 border-t border-brand-dark/15 py-8 text-[0.8em] text-brand-dark/70 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name} · {site.role} · {site.crn}
            </p>
            <a href={site.instagram.url} target="_blank" rel="noreferrer" className="font-semibold text-brand-dark hover:underline">
              Instagram {site.instagram.handle}
            </a>
            <p>
              Desenvolvido por{' '}
              <a
                href="https://www.instagram.com/eduardoamorim.dev/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-brand-dark hover:underline"
              >
                Eduardo Amorim
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Close;
