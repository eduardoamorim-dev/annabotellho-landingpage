import { useMemo, useState } from 'react';
import retrato from '../assets/anna-retrato.webp';
import { booking, buildMessage, site, whatsappLink } from '../content';
import { Arrow, Eyebrow, WhatsAppIcon } from './ui';

const Chip = ({ selected, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className={`rounded-full border px-5 py-2.5 text-left text-[0.98rem] font-medium transition-colors duration-200 ${
      selected
        ? 'border-brand-leaf bg-brand-leaf text-brand-dark'
        : 'border-brand-bg/30 text-brand-bg hover:border-brand-bg/70'
    }`}
  >
    {children}
  </button>
);

// O visitante monta a própria primeira mensagem. O botão só abre o WhatsApp
// com o texto escrito: nada é enviado sem a pessoa ler.
const Booking = () => {
  const [goals, setGoals] = useState([]);
  const [mode, setMode] = useState(null);
  const [name, setName] = useState('');

  const toggleGoal = (id) => {
    setGoals((current) => {
      if (current.includes(id)) return current.filter((g) => g !== id);
      if (id === 'naosei') return ['naosei'];
      return [...current.filter((g) => g !== 'naosei'), id];
    });
  };

  const time = useMemo(() => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), []);
  const message = useMemo(() => buildMessage({ name, goals, mode }), [name, goals, mode]);

  return (
    <section id="agendar" className="section bg-brand-dark text-brand-bg">
      <div className="page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Eyebrow className="text-brand-leaf">{booking.eyebrow}</Eyebrow>
          <h2 data-split className="display display-lg mt-5">
            {booking.titleStart} <span className="mark-on-dark">{booking.titleSoft}</span>
          </h2>
          <p data-reveal className="measure mt-6 text-[1.1em] text-brand-bg/75">
            {booking.lead}
          </p>

          <fieldset className="mt-12">
            <legend className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-brand-leaf">
              1 · {booking.goalQuestion}
            </legend>
            <div data-stagger className="flex flex-wrap gap-2.5">
              {booking.goals.map((goal) => (
                <Chip key={goal.id} selected={goals.includes(goal.id)} onClick={() => toggleGoal(goal.id)}>
                  {goal.label}
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-10">
            <legend className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-brand-leaf">
              2 · {booking.modeQuestion}
            </legend>
            <div data-stagger className="flex flex-wrap gap-2.5">
              {booking.modes.map((option) => (
                <Chip
                  key={option.id}
                  selected={mode === option.id}
                  onClick={() => setMode(mode === option.id ? null : option.id)}
                >
                  {option.label}
                </Chip>
              ))}
            </div>
          </fieldset>

          <label className="mt-10 block max-w-sm">
            <span className="mb-4 block text-sm font-medium uppercase tracking-[0.18em] text-brand-leaf">
              3 · {booking.nameLabel}
            </span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value.slice(0, 40))}
              autoComplete="given-name"
              className="w-full border-b-2 border-brand-bg/30 bg-transparent pb-2 text-xl font-semibold text-brand-bg outline-none transition-colors placeholder:text-brand-bg/30 focus:border-brand-leaf"
              placeholder="Como posso chamar você?"
            />
          </label>
        </div>

        <div className="lg:col-span-5">
          <div data-reveal className="lg:sticky lg:top-28">
            <p className="eyebrow mb-4 text-brand-leaf">{booking.previewLabel}</p>

            {/* Prévia no formato de uma conversa de WhatsApp */}
            <div className="overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
              <div className="flex items-center gap-3 bg-[#008069] px-4 py-3 text-white">
                <img src={retrato} alt="" width="40" height="40" loading="lazy" className="h-10 w-10 rounded-full object-cover object-top" />
                <p className="leading-tight">
                  <span className="block text-base font-semibold">{site.name}</span>
                  <span className="text-[0.8rem] text-white/80">{site.role}</span>
                </p>
              </div>

              <div
                className="flex min-h-[clamp(16rem,38svh,24rem)] flex-col justify-end gap-3 bg-[#EFEAE2] px-4 py-5"
                style={{
                  backgroundImage: 'radial-gradient(rgba(17,27,33,0.05) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              >
                <span className="self-center rounded-lg bg-white/90 px-3 py-1 text-[0.72rem] font-medium uppercase tracking-wide text-[#54656F] shadow-sm">
                  Hoje
                </span>
                <div
                  className="relative max-w-[88%] self-end rounded-xl rounded-tr-none bg-[#D9FDD3] px-3.5 pb-2 pt-2.5 text-[1rem] leading-snug text-[#111B21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]"
                  aria-live="polite"
                >
                  <span
                    className="absolute -right-2 top-0 h-3 w-2 bg-[#D9FDD3]"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
                    aria-hidden="true"
                  />
                  {message}
                  <span className="mt-1 flex items-center justify-end gap-1 text-[0.7rem] text-[#667781]">
                    {time}
                    <svg viewBox="0 0 16 11" className="h-3 w-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M1 6l3 3 6-7.5M6.5 8.2L7.3 9l6-7.5" />
                    </svg>
                  </span>
                </div>
              </div>

              <div className="bg-[#F0F2F5] p-3">
                <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="cta w-full">
                  <WhatsAppIcon />
                  <span>{booking.cta}</span>
                  <Arrow className="h-4 w-4" />
                </a>
              </div>
            </div>

            <p className="mt-4 text-center text-[0.85em] text-brand-bg/70">{booking.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
