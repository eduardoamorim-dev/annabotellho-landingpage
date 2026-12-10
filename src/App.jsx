import { useRef } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Terms from './components/Terms';
import Week from './components/Week';
import Manifesto from './components/Manifesto';
import Fronts from './components/Fronts';
import Story from './components/Story';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Faq from './components/Faq';
import Close from './components/Close';
import WhatsAppFloat from './components/WhatsAppFloat';
import { usePageReveals, useSmoothScroll } from './lib/motion';

// A ordem das seções é a ordem da história:
// a dor, a semana que todo mundo conhece, a virada, para quem é,
// quem atende, como funciona, o convite, as dúvidas e o fechamento.
function App() {
  const root = useRef(null);
  useSmoothScroll();
  usePageReveals(root);

  return (
    <div ref={root}>
      <Nav />
      <main>
        <Hero />
        <Terms />
        <Week />
        <Manifesto />
        <Fronts />
        <Story />
        <Process />
        <Testimonials />
        <Booking />
        <Faq />
      </main>
      <Close />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
