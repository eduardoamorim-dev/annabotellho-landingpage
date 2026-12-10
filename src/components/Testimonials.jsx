import { testimonials } from '../content';
import { Eyebrow } from './ui';

// Só aparece quando houver depoimentos reais em content.js.
const Testimonials = () => {
  if (!testimonials.length) return null;

  return (
    <section className="section">
      <div className="page">
        <Eyebrow className="text-brand-green">Quem já passou por aqui</Eyebrow>
        <ul data-stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <li key={item.name + item.text.slice(0, 12)} className="flex flex-col rounded-[1.75rem] bg-brand-leaf/50 p-7">
              <p className="lead">“{item.text}”</p>
              <p className="mt-auto pt-6 text-sm font-bold">
                {item.name}
                {item.context && <span className="block font-medium text-brand-dark/60">{item.context}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
