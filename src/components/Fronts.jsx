import { useRef } from 'react';
import { fronts } from '../content';
import { gsap, useGSAP, MOTION_OK, DESKTOP } from '../lib/motion';
import { CtaLink, Eyebrow } from './ui';

const skins = [
  { card: 'bg-white text-brand-dark border border-brand-dark/10', verb: 'text-brand-green', muted: 'text-brand-dark/75', rule: 'border-brand-dark/10', tag: 'bg-brand-leaf/60' },
  { card: 'bg-brand-leaf text-brand-dark', verb: 'text-brand-green', muted: 'text-brand-dark/75', rule: 'border-brand-dark/15', tag: 'bg-white/70' },
  { card: 'bg-brand-green text-brand-bg', verb: 'text-brand-leaf', muted: 'text-brand-bg/80', rule: 'border-brand-bg/20', tag: 'bg-brand-bg/15' },
];

// As três frentes, empilhadas: cada cartão sobe e cobre o anterior.
// O cartão tem a altura do próprio conteúdo, sem áreas vazias.
const Fronts = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        const cards = gsap.utils.toArray('.front-card');
        cards.slice(0, -1).forEach((card, i) => {
          gsap.to(card, {
            scale: 1 - (cards.length - 1 - i) * 0.035,
            transformOrigin: '50% 0%',
            ease: 'none',
            scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="para-quem" ref={root} className="section">
      <div className="page">
        <Eyebrow className="text-brand-green">{fronts.eyebrow}</Eyebrow>
        <h2 data-split className="display display-lg mt-5 max-w-[18em]">
          {fronts.title}
        </h2>

        <div className="mt-10 space-y-5 lg:mt-14 lg:space-y-8">
          {fronts.items.map((item, i) => {
            const skin = skins[i % skins.length];
            return (
              <article
                key={item.verb}
                className={`front-card rounded-[2rem] p-7 shadow-[0_-18px_40px_-30px_rgba(20,40,35,0.35)] sm:p-10 lg:sticky lg:p-[clamp(2.5rem,3.6vw,4.5rem)] ${skin.card}`}
                style={{ top: `calc(5.75rem + ${i * 1.25}rem)` }}
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-12">
                  <div className="lg:col-span-5">
                    <span className="text-sm font-semibold tabular-nums tracking-[0.14em] opacity-60">
                      0{i + 1} / 0{fronts.items.length}
                    </span>
                    <h3 className={`display mt-3 text-[clamp(3rem,7vw,8rem)] leading-[0.95] ${skin.verb}`}>{item.verb}</h3>
                  </div>
                  <div className={`lg:col-span-7 lg:border-l lg:pl-12 ${skin.rule}`}>
                    <p className="lead">{item.recognise}</p>
                    <p className={`measure mt-4 ${skin.muted}`}>{item.text}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li key={tag} className={`rounded-full px-3.5 py-1.5 text-[0.82em] font-medium ${skin.tag}`}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 lg:mt-14">
          <p data-reveal className="lead max-w-[26em]">
            {fronts.closing}
          </p>
          <div data-reveal="0.15">
            <CtaLink>{fronts.cta}</CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fronts;
