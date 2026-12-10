import { useRef } from 'react';
import { week } from '../content';
import { gsap, useGSAP, MOTION_OK } from '../lib/motion';
import { Eyebrow } from './ui';

// Geometria do gráfico: sete dias no eixo horizontal, a disposição no vertical.
const W = 720;
const H = 400;
const PAD_X = 36;
const TOP = 24;
const BOTTOM = 340;
const STEP = (W - PAD_X * 2) / (week.days.length - 1);

const points = week.days.map((day, i) => ({
  x: PAD_X + i * STEP,
  y: TOP + (1 - day.level / 100) * (BOTTOM - TOP),
}));

const curve = points
  .map((p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = points[i - 1];
    const mid = (prev.x + p.x) / 2;
    return `C ${mid} ${prev.y}, ${mid} ${p.y}, ${p.x} ${p.y}`;
  })
  .join(' ');

// A semana da dieta que não dura, contada em uma cena só:
// a tela fica parada, os dias passam e uma única linha desce de segunda a domingo.
const Week = () => {
  const root = useRef(null);
  const line = useRef(null);
  const dot = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const path = line.current;
        const length = path.getTotalLength();
        const items = gsap.utils.toArray('.week-item');
        const ticks = gsap.utils.toArray('.week-tick');
        let active = -1;

        const show = (index) => {
          if (index === active) return;
          const forward = index > active;
          items.forEach((item, i) => {
            gsap.to(item, {
              autoAlpha: i === index ? 1 : 0,
              y: i === index ? 0 : forward ? -18 : 18,
              duration: i === index ? 0.45 : 0.18,
              delay: i === index ? 0.16 : 0,
              ease: 'power2.out',
              overwrite: true,
            });
          });
          ticks.forEach((tick, i) => {
            gsap.to(tick, { opacity: i === index ? 1 : i < index ? 0.55 : 0.3, duration: 0.3, overwrite: true });
          });
          active = index;
        };

        const render = (progress) => {
          const point = path.getPointAtLength(length * progress);
          gsap.set(path, { strokeDashoffset: length * (1 - progress) });
          gsap.set(dot.current, { attr: { cx: point.x, cy: point.y } });
          show(gsap.utils.clamp(0, items.length - 1, Math.round((point.x - PAD_X) / STEP)));
        };

        gsap.set(path, { strokeDasharray: length });
        gsap.set(items, { autoAlpha: 0, y: 18 });
        gsap.set(dot.current, { autoAlpha: 1 });
        render(0);

        const state = { progress: 0 };
        gsap.to(state, {
          progress: 1,
          ease: 'none',
          onUpdate: () => render(state.progress),
          scrollTrigger: {
            trigger: '.week-pin',
            start: 'top top',
            end: '+=320%',
            pin: true,
            scrub: 0.5,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-brand-green text-brand-bg">
      <div className="week-pin flex min-h-[100svh] flex-col justify-center pb-6 pt-24 motion-safe:h-[100svh] lg:pb-0 lg:pt-16">
        <div className="page">
          <Eyebrow className="text-brand-leaf max-lg:[@media(max-height:720px)]:hidden">{week.eyebrow}</Eyebrow>
          <h2 data-split className="display display-lg mt-5 max-w-3xl">
            {week.title}
          </h2>

          <div className="mt-6 grid items-center gap-4 sm:gap-8 lg:mt-[clamp(3rem,6vh,5.5rem)] lg:grid-cols-12 lg:gap-16">
            {/* O dia em foco */}
            <ol className="relative space-y-10 motion-safe:min-h-[10.5rem] motion-safe:space-y-0 sm:motion-safe:min-h-[14rem] lg:col-span-5 2xl:motion-safe:min-h-[21rem]">
              {week.days.map((item, i) => (
                <li key={item.day} className="week-item motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-0">
                  <p className="eyebrow text-brand-leaf/80">
                    {item.name} <span className="ml-2 tabular-nums opacity-60">{i + 1}/7</span>
                  </p>
                  <p className="display mt-3 text-[clamp(2.1rem,4.2vw,5rem)]">{item.title}</p>
                  <p className="measure mt-4 text-[1.1em] text-brand-bg/80">{item.text}</p>
                </li>
              ))}
            </ol>

            {/* A linha que desce ao longo da semana */}
            <figure className="lg:col-span-7">
              <figcaption className="mb-2 flex items-baseline justify-between text-brand-leaf/80">
                <span className="eyebrow">{week.chartLabel}</span>
              </figcaption>
              <svg viewBox={`0 0 ${W} ${H}`} className="week-chart block max-h-[30svh] w-full max-lg:[@media(max-height:640px)]:max-h-[21svh] overflow-visible lg:max-h-[52svh]" role="img" aria-label="Gráfico: a disposição para seguir a dieta começa alta na segunda-feira e chega a zero no domingo.">
                <line x1={PAD_X} x2={W - PAD_X} y1={TOP} y2={TOP} stroke="currentColor" strokeOpacity="0.14" strokeDasharray="2 6" />
                <line x1={PAD_X} x2={W - PAD_X} y1={BOTTOM} y2={BOTTOM} stroke="currentColor" strokeOpacity="0.3" />
                <text x={PAD_X} y={TOP - 8} fill="currentColor" fillOpacity="0.5" fontSize="12" letterSpacing="1.5">
                  {week.chartHigh.toUpperCase()}
                </text>
                <text x={PAD_X} y={BOTTOM - 10} fill="currentColor" fillOpacity="0.5" fontSize="12" letterSpacing="1.5">
                  {week.chartLow.toUpperCase()}
                </text>
                <path d={curve} fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="2" />
                <path ref={line} d={curve} fill="none" stroke="#D4E6C8" strokeWidth="3" strokeLinecap="round" />
                <circle ref={dot} cx={points[0].x} cy={points[0].y} r="7" fill="#F2F5EB" style={{ visibility: 'hidden' }} />
                {week.days.map((item, i) => (
                  <g key={item.day} className="week-tick">
                    <line x1={points[i].x} x2={points[i].x} y1={BOTTOM} y2={BOTTOM + 8} stroke="currentColor" strokeOpacity="0.6" />
                    <text x={points[i].x} y={BOTTOM + 32} fill="currentColor" fontSize="15" fontWeight="500" textAnchor="middle" letterSpacing="1">
                      {item.day.toUpperCase()}
                    </text>
                  </g>
                ))}
              </svg>
            </figure>
          </div>
        </div>
      </div>

      <div className="page pb-[clamp(4.5rem,8.5vw,9rem)] pt-4 lg:pt-10">
        <p data-split className="display display-lg max-w-4xl">
          {week.punchline[0]} <span className="mark-on-dark">{week.punchline[1]}</span>
        </p>
      </div>
    </section>
  );
};

export default Week;
