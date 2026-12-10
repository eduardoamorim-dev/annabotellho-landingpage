import { useState } from 'react';
import { faq } from '../content';
import { Eyebrow } from './ui';

const Faq = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="duvidas" className="section">
      <div className="page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow className="text-brand-green">{faq.eyebrow}</Eyebrow>
          <h2 data-split className="display display-lg mt-5">
            {faq.title}
          </h2>
        </div>

        <ul data-stagger className="lg:col-span-8">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-brand-dark/15 first:border-t">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl font-medium tracking-tight sm:text-2xl 2xl:text-[1.7rem]"
                  >
                    {item.q}
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brand-dark/60 transition-all duration-300 ${
                        isOpen ? 'rotate-45 bg-brand-dark text-brand-bg' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="measure pb-7 text-brand-dark/80">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Faq;
