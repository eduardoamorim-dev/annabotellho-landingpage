import { useEffect, useState } from 'react';
import { site, whatsappLink } from '../content';
import { WhatsAppIcon } from './ui';

// Botão suspenso de WhatsApp, no canto onde ficava o "voltar ao topo".
// Aparece depois da primeira tela, para não disputar com o botão principal.
const WhatsAppFloat = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(site.defaultMessage)}
      target="_blank"
      rel="noreferrer"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-brand-accent py-2.5 pl-3.5 pr-4 text-[0.85rem] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] transition-all duration-500 hover:bg-[#b23e33] md:bottom-8 md:right-8 md:text-[0.9rem] ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span>Agendar consulta</span>
    </a>
  );
};

export default WhatsAppFloat;
