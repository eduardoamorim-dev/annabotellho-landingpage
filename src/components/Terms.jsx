import { terms } from '../content';

const Row = ({ hidden = false }) => (
  <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {terms.map((term) => (
      <li key={term} className="flex items-center whitespace-nowrap">
        <span className="px-6 text-base font-medium sm:text-lg">{term}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-brand-leaf/50" aria-hidden="true" />
      </li>
    ))}
  </ul>
);

// Os termos que o paciente digita na busca, correndo logo abaixo da primeira tela.
const Terms = () => (
  <div className="marquee relative z-20 -mt-px overflow-hidden bg-brand-dark py-4 text-brand-bg/90">
    <div className="marquee-track flex w-max">
      <Row />
      <Row hidden />
    </div>
  </div>
);

export default Terms;
