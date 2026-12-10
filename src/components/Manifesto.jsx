import { useRef } from 'react';
import retrato from '../assets/anna-retrato.webp';
import { manifesto, site } from '../content';
import { gsap, useGSAP, MOTION_OK } from '../lib/motion';
import { Eyebrow } from './ui';

// A virada da história: de um lado a frase, do outro a lista curta
// do que a dieta pronta ignora. Cada linha acende conforme a leitura.
const Manifesto = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.manifesto-row', {
          opacity: 0.22,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: { trigger: '.manifesto-list', start: 'top 78%', end: 'bottom 55%', scrub: 0.5 },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="section relative overflow-hidden text-brand-bg"
      style={{
        background:
          'radial-gradient(70rem 42rem at 88% 12%, rgba(45,91,79,0.6), transparent 62%), radial-gradient(48rem 30rem at 0% 100%, rgba(45,91,79,0.35), transparent 60%), #142823',
      }}
    >
      <div className="page grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow className="text-brand-leaf">{manifesto.eyebrow}</Eyebrow>
          <h2 data-split className="display display-lg mt-5">
            {manifesto.title}
          </h2>
          <p data-reveal className="lead mt-6 text-brand-bg/75">
            {manifesto.text}
          </p>
        </div>

        <div className="lg:col-span-6 lg:row-span-2 lg:pt-3">
          <p className="eyebrow text-brand-leaf/80">{manifesto.listLabel}</p>
          <ul className="manifesto-list mt-4 border-t border-brand-bg/15">
            {manifesto.items.map((item, i) => (
              <li
                key={item}
                className="manifesto-row flex items-baseline gap-5 border-b border-brand-bg/15 py-[clamp(1rem,1.6vw,1.6rem)]"
              >
                <span className="text-sm font-semibold tabular-nums tracking-[0.14em] text-brand-leaf/70">0{i + 1}</span>
                <span className="display text-[clamp(1.5rem,2.5vw,2.75rem)]">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:self-end">
          <p data-reveal className="lead max-w-[22em] text-brand-leaf lg:border-t lg:border-brand-bg/15 lg:pt-8">
            {manifesto.closing}
          </p>
          <div data-reveal className="mt-7 flex items-center gap-4">
            <img src={retrato} alt="" width="56" height="56" loading="lazy" className="h-14 w-14 rounded-full object-cover object-top" />
            <p className="leading-tight">
              <span className="block font-semibold">{site.name}</span>
              <span className="text-[0.85em] text-brand-bg/60">
                {site.role} · {site.crn}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
