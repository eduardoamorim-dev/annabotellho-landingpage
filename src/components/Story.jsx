import { useRef } from 'react';
import retrato from '../assets/anna-retrato.webp';
import pitaya from '../assets/anna-pitaya.webp';
import { story } from '../content';
import { gsap, useGSAP, MOTION_OK } from '../lib/motion';
import { Eyebrow } from './ui';

const Story = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.story-frame', {
          clipPath: 'inset(100% 0% 0% 0% round 2rem)',
          duration: 1.3,
          ease: 'power4.out',
          scrollTrigger: { trigger: '.story-frame', start: 'top 82%', once: true },
        });
        gsap.fromTo(
          '.story-photo',
          { yPercent: -7, scale: 1.14 },
          {
            yPercent: 7,
            scale: 1.14,
            ease: 'none',
            scrollTrigger: { trigger: '.story-frame', start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
        gsap.from('.story-polaroid', {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.story-polaroid', start: 'top 92%', once: true },
        });

      });
    },
    { scope: root },
  );

  return (
    <section id="anna" ref={root} className="section overflow-hidden bg-brand-leaf/45">
      <div className="page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative mx-auto w-full max-w-md self-start lg:sticky lg:top-28 lg:col-span-5 lg:max-w-none">
          <div className="story-frame aspect-[4/5] overflow-hidden rounded-[2rem] bg-brand-dark" style={{ clipPath: 'inset(0% 0% 0% 0% round 2rem)' }}>
            <img
              src={retrato}
              alt="Retrato de Anna Christina Botelho"
              width="1080"
              height="1080"
              loading="lazy"
              className="story-photo h-full w-full object-cover"
            />
          </div>
          <figure className="story-polaroid absolute -bottom-10 -right-2 w-[40%] overflow-hidden rounded-2xl border-4 border-brand-bg shadow-[0_24px_50px_-24px_rgba(20,40,35,0.5)] sm:-right-6">
            <img
              src={pitaya}
              alt="Anna segurando uma fatia de pitaya na frente do olho"
              width="1100"
              height="1295"
              loading="lazy"
              className="aspect-square w-full object-cover object-top"
            />
          </figure>
        </div>

        <div className="lg:col-span-7 lg:pt-6">
          <Eyebrow className="text-brand-green">{story.eyebrow}</Eyebrow>
          <h2 data-split className="display display-lg mt-5">
            {story.titleStart} <span className="mark-plain">{story.titleSoft}</span>
          </h2>

          <div className="measure mt-8 space-y-5 text-[1.1em]">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph} data-reveal>
                {paragraph}
              </p>
            ))}
          </div>


          <blockquote data-reveal className="display mt-12 border-t border-brand-dark/15 pt-10 text-[clamp(1.9rem,3.2vw,3.5rem)] text-brand-green">
            “{story.quote}”
          </blockquote>

          <ul data-stagger className="mt-10 flex flex-wrap gap-2">
            {story.credentials.map((credential) => (
              <li key={credential} className="rounded-full bg-brand-dark px-4 py-2 text-[0.85em] font-medium text-brand-bg">
                {credential}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Story;
