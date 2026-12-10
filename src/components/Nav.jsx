import { useEffect, useState } from 'react';
import logo from '../assets/logo.png';
import { nav, site, whatsappLink } from '../content';

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex max-w-[90rem] items-center justify-between gap-4 rounded-full py-2 pl-3 pr-2 transition-all duration-500 sm:pl-5 ${
          scrolled ? 'bg-brand-bg/85 shadow-[0_1px_0_0_rgba(20,40,35,0.08)] backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <a href="#inicio" className="flex items-center gap-2.5" aria-label={`${site.name}, início`}>
          <img src={logo} alt="" className="h-9 w-9" />
          <span className="leading-none">
            <span className="block text-[1.15rem] font-semibold tracking-tight">{site.shortName}</span>
            <span className="mt-0.5 hidden text-[0.68rem] font-medium uppercase tracking-[0.14em] text-brand-dark/60 sm:block">
              Nutricionista
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Seções">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-brand-dark/70 transition-colors hover:text-brand-dark"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappLink(site.defaultMessage)}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-brand-dark px-5 py-2.5 text-sm font-semibold text-brand-bg transition-colors hover:bg-brand-accent"
        >
          Agendar
        </a>
      </div>
    </header>
  );
};

export default Nav;
