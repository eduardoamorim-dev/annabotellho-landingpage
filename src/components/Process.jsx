import { useRef } from 'react';
import { process as content } from '../content';
import { gsap, useGSAP, MOTION_OK } from '../lib/motion';
import { Eyebrow } from './ui';

const Process = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // A linha do caminho se preenche conforme a pessoa desce pelos passos.
        gsap.from('.process-line', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.process-list', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 },
        });
        gsap.utils.toArray('.process-step').forEach((step) => {
          gsap
            .timeline({ scrollTrigger: { trigger: step, start: 'top 74%', once: true } })
            .from(step.querySelector('.process-dot'), { scale: 0.6, autoAlpha: 0, duration: 0.5, ease: 'power3.out' })
            .from(step.querySelector('.process-body'), { x: 30, autoAlpha: 0, duration: 0.7, ease: 'power3.out' }, '<0.05');
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="como-funciona" ref={root} className="section">
      <div className="page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="text-brand-green">{content.eyebrow}</Eyebrow>
            <h2 data-split className="display display-lg mt-5">
              {content.titleStart} <span className="mark">{content.titleSoft}</span>
            </h2>
          </div>
        </div>

        <div className="process-list relative lg:col-span-7">
          <span className="absolute bottom-6 left-[1.4rem] top-6 w-0.5 bg-brand-dark/10 sm:left-[1.9rem]" aria-hidden="true">
            <span className="process-line block h-full w-full origin-top bg-brand-green" />
          </span>
          <ol>
          {content.steps.map((step, i) => (
            <li key={step.title} className="process-step relative flex gap-5 pb-12 last:pb-0 sm:gap-8 sm:pb-16">
              <span className="process-dot relative z-10 grid font-semibold h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-dark text-lg text-brand-bg sm:h-[3.8rem] sm:w-[3.8rem] sm:text-2xl">
                {i + 1}
              </span>
              <div className="process-body pt-1 sm:pt-3">
                <h3 className="display display-md">{step.title}</h3>
                <p className="measure mt-3 text-brand-dark/80">{step.text}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Process;
