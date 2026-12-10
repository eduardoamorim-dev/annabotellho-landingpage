// Todo o texto e todos os links do site ficam aqui.
// Para corrigir um fato ou trocar uma frase, edite só este arquivo.

const WHATSAPP_NUMBER = '5534988437882';

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const site = {
  name: 'Anna Christina Botelho',
  shortName: 'Anna Christina',
  role: 'Nutricionista clínica e esportiva',
  crn: 'CRN9 13730',
  instagram: {
    handle: '@annachristinanutri',
    url: 'https://www.instagram.com/annachristinanutri/',
  },
  defaultMessage: 'Oi, Anna! Vim pelo site e quero agendar uma consulta.',
  doubtMessage: 'Oi, Anna! Vim pelo site e tenho uma dúvida antes de agendar.',
  where: 'Presencial na Clínica do Coração e online para todo o Brasil.',
};

export const nav = [
  { label: 'Para quem é', href: '#para-quem' },
  { label: 'Quem atende', href: '#anna' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const hero = {
  titleStart: 'Chega de recomeçar toda',
  titleSoft: 'segunda-feira.',
  lead: 'Para tratar um problema de saúde, emagrecer ou render mais no treino. Com um plano montado em cima da sua rotina e que continua de pé na sexta à noite.',
  cta: 'Agendar minha consulta',
  secondary: 'Ver como funciona',
  weekCard: 'Um plano que atravessa o fim de semana',
};

export const terms = [
  'Diabetes',
  'Pressão alta',
  'Colesterol alto',
  'Tireoide',
  'Ovário policístico',
  'Menopausa',
  'Pós-bariátrica',
  'Efeito sanfona',
  'Canetas emagrecedoras',
  'Hipertrofia',
  'Composição corporal',
  'Suplementação',
];

export const week = {
  eyebrow: 'Você conhece essa semana',
  title: 'A dieta de sempre dura cinco dias.',
  chartLabel: 'Disposição para seguir a dieta',
  chartHigh: 'alta',
  chartLow: 'nenhuma',
  days: [
    {
      day: 'Seg',
      name: 'Segunda-feira',
      title: 'Agora vai.',
      text: 'Marmita pronta, garrafa de água na mesa, foto do prato.',
      level: 100,
    },
    {
      day: 'Ter',
      name: 'Terça-feira',
      title: 'Firme.',
      text: 'Salada no almoço, frango no jantar. Você dorme com fome e com orgulho.',
      level: 82,
    },
    {
      day: 'Qua',
      name: 'Quarta-feira',
      title: 'Quatro da tarde.',
      text: 'A fome chega antes do fim do expediente. O cardápio não previa isso.',
      level: 58,
    },
    {
      day: 'Qui',
      name: 'Quinta-feira',
      title: 'Tem bolo.',
      text: 'Aniversário no trabalho. Uma fatia, e a culpa vem junto.',
      level: 36,
    },
    {
      day: 'Sex',
      name: 'Sexta-feira',
      title: 'Já que estraguei mesmo…',
      text: 'Pizza, uma taça de vinho e a promessa de compensar depois.',
      level: 16,
    },
    {
      day: 'Sáb',
      name: 'Sábado',
      title: 'Fim de semana não conta.',
      text: 'Churrasco, sobremesa e um descanso da dieta.',
      level: 6,
    },
    {
      day: 'Dom',
      name: 'Domingo',
      title: 'Segunda eu recomeço.',
      text: 'E a semana que vem começa igual a esta.',
      level: 0,
    },
  ],
  punchline: ['Força de vontade você teve.', 'O plano é que não cabia na sua semana.'],
};

export const manifesto = {
  eyebrow: 'O que ninguém te contou',
  title: 'Você não fracassou na dieta.',
  text: 'Ela foi escrita para uma semana que não existe.',
  listLabel: 'A dieta pronta não contava com',
  items: ['O aniversário no trabalho', 'A hora extra', 'O cansaço do fim do dia', 'A vontade de comer um doce'],
  closing: 'A sua semana tem tudo isso. Por isso o meu trabalho começa por ela.',
};

export const fronts = {
  eyebrow: 'Para quem é',
  title: 'Três motivos trazem as pessoas ao meu consultório.',
  items: [
    {
      verb: 'Tratar',
      recognise: 'Seu exame veio alterado e o médico falou em mudar a alimentação.',
      text: 'Aqui a alimentação entra como parte do tratamento, junto com o acompanhamento do seu médico.',
      tags: ['Diabetes', 'Pressão alta', 'Colesterol alto', 'Tireoide', 'Ovário policístico (SOP)', 'Menopausa', 'Pós-bariátrica'],
    },
    {
      verb: 'Emagrecer',
      recognise: 'Você já emagreceu algumas vezes. O peso voltou em todas.',
      text: 'Sem dieta da moda. Eu olho para o seu jeito de comer: a fome das quatro da tarde, a pressa, a vontade de doce. Se você usa caneta emagrecedora com prescrição médica, cuido da sua alimentação durante o tratamento, com atenção à massa muscular.',
      tags: ['Efeito sanfona', 'Fome noturna', 'Vontade de doce', 'Canetas emagrecedoras'],
    },
    {
      verb: 'Treinar',
      recognise: 'Você treina sério e o resultado não aparece.',
      text: 'O que comer antes e depois do treino, quanta proteína faz sentido para você e quais suplementos valem o seu dinheiro.',
      tags: ['Hipertrofia', 'Composição corporal', 'Desempenho', 'Suplementação'],
    },
  ],
  closing: 'Na vida real, saúde, peso e treino chegam juntos. Por isso eu cuido dos três na mesma consulta.',
  cta: 'Agendar minha consulta',
};

export const story = {
  eyebrow: 'Quem atende você',
  titleStart: 'Eu conheço essa semana',
  titleSoft: 'por dentro.',
  paragraphs: [
    'Sou Anna Christina Botelho, nutricionista formada pelo UNICERP e especialista em nutrição esportiva.',
    'Antes de orientar qualquer paciente, precisei resolver a minha própria relação com a comida e com a balança. Emagreci 30 kg, com acompanhamento médico, e sei como é sentar na cadeira em que você vai sentar.',
  ],
  quote: 'Não acredito em dieta com data para acabar.',
  credentials: ['Nutrição · UNICERP', 'Especialista em nutrição esportiva', 'CRN9 13730'],
};

export const process = {
  eyebrow: 'Como funciona',
  titleStart: 'Do primeiro oi ao plano',
  titleSoft: 'na sua mão.',
  steps: [
    {
      title: 'Você chama no WhatsApp',
      text: 'Conta em poucas linhas o que procura. Recebe os horários disponíveis e os valores, e escolhe entre presencial e online.',
    },
    {
      title: 'A primeira consulta',
      text: 'Uma conversa sobre a sua rotina, o seu histórico, os seus exames e o que você já tentou. Sem cardápio pronto tirado da gaveta.',
    },
    {
      title: 'O seu plano',
      text: 'Você recebe um plano alimentar feito para a sua semana: os seus horários, o seu orçamento, a comida que você já tem em casa.',
    },
    {
      title: 'O acompanhamento',
      text: 'Nos retornos, eu ajusto o plano conforme o seu corpo responde e a sua rotina muda.',
    },
  ],
};

export const booking = {
  eyebrow: 'Agendar',
  titleStart: 'Comece a conversa',
  titleSoft: 'em três toques.',
  lead: 'Marque o que combina com você. A mensagem fica pronta e você só precisa enviar.',
  goalQuestion: 'O que traz você aqui?',
  goals: [
    { id: 'tratar', label: 'Cuidar de um problema de saúde', phrase: 'cuidar de um problema de saúde' },
    { id: 'emagrecer', label: 'Emagrecer', phrase: 'emagrecer' },
    { id: 'performar', label: 'Render mais no treino', phrase: 'render mais no treino' },
    { id: 'naosei', label: 'Ainda não sei dizer', phrase: null },
  ],
  modeQuestion: 'Qual atendimento você prefere?',
  modes: [
    { id: 'presencial', label: 'Presencial', phrase: 'prefiro atendimento presencial' },
    { id: 'online', label: 'Online', phrase: 'prefiro atendimento online' },
    { id: 'tanto', label: 'Tanto faz', phrase: 'pode ser presencial ou online' },
  ],
  nameLabel: 'Seu primeiro nome (opcional)',
  previewLabel: 'Sua mensagem',
  cta: 'Enviar no WhatsApp',
  note: 'Abre o WhatsApp com a mensagem escrita. Você lê e decide se envia.',
};

const capitalise = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// Monta a primeira mensagem do jeito que uma pessoa escreveria no WhatsApp.
export const buildMessage = ({ name = '', goals = [], mode = null }) => {
  const cleanName = name.trim();
  const parts = [cleanName ? `Oi, Anna! Meu nome é ${capitalise(cleanName)}, vim pelo site.` : 'Oi, Anna! Vim pelo site.'];
  const phrases = booking.goals.filter((g) => goals.includes(g.id) && g.phrase).map((g) => g.phrase);
  const modePhrase = booking.modes.find((m) => m.id === mode)?.phrase;

  if (!phrases.length && goals.includes('naosei')) {
    parts.push('Ainda não sei bem por onde começar e queria conversar.');
    if (modePhrase) parts.push(`${capitalise(modePhrase)}.`);
  } else {
    const wish = phrases.length
      ? phrases.length === 1
        ? phrases[0]
        : `${phrases.slice(0, -1).join(', ')} e ${phrases[phrases.length - 1]}`
      : 'agendar uma consulta';
    // Com vários objetivos, a preferência vai em frase própria para não empilhar "e".
    if (modePhrase && phrases.length > 1) parts.push(`Quero ${wish}.`, `${capitalise(modePhrase)}.`);
    else parts.push(modePhrase ? `Quero ${wish} e ${modePhrase}.` : `Quero ${wish}.`);
  }

  parts.push('Quais horários você tem?');
  return parts.join(' ');
};

export const faq = {
  eyebrow: 'Dúvidas',
  title: 'Antes de você chamar.',
  items: [
    {
      q: 'O que acontece quando eu clico em agendar?',
      a: 'Abre uma conversa no WhatsApp. Por lá você escolhe o horário, fica sabendo o valor e marca a consulta.',
    },
    {
      q: 'Vou ter que cortar tudo o que eu gosto?',
      a: 'Não. O plano parte do que você já come e da sua rotina. Festa, fim de semana e restaurante entram na conta desde o começo.',
    },
    {
      q: 'A consulta online é diferente da presencial?',
      a: 'A conversa, o plano e o acompanhamento são os mesmos. No online tudo acontece por videochamada, de onde você estiver.',
    },
    {
      q: 'Preciso levar exames?',
      a: 'Se você tiver exames recentes, leve ou envie antes. Se não tiver, a consulta acontece do mesmo jeito.',
    },
    {
      q: 'Uso caneta emagrecedora. Você atende?',
      a: 'Sim. O medicamento é prescrito e acompanhado pelo seu médico. O meu trabalho é ajustar a sua alimentação durante o uso e depois dele, com atenção à massa muscular.',
    },
    {
      q: 'Qual é o valor da consulta?',
      a: 'Eu passo os valores pelo WhatsApp, junto com os horários.',
    },
  ],
};

export const close = {
  titleStart: 'Que esta seja a sua última',
  titleSoft: 'segunda-feira de dieta.',
  cta: 'Agendar minha consulta',
  doubt: 'Ou tirar uma dúvida antes',
};

// Depoimentos: só entram textos reais, com autorização da pessoa.
// Enquanto esta lista estiver vazia, a seção não aparece no site.
// Formato: { text: '...', name: 'Primeiro nome', context: 'Paciente desde 2024' }
export const testimonials = [];
