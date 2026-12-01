export type Episode = {
  role: string;
  client?: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM — ausente = atual
  location: string;
  highlights: string[];
  stack: string[];
};

export type Season = {
  id: string;
  number: number;
  arc: string;
  tagline: string;
  company: string;
  /** "Terra" do multiverso — só flavor text */
  earth: string;
  current?: boolean;
  episodes: Episode[];
};

export const profile = {
  name: "Ricardo Malan",
  fullName: "Ricardo Malan Jesus Costa",
  title: "Senior Front-end & Mobile Engineer",
  headline: ["React", "React Native", "TypeScript"],
  location: "São Paulo, SP — Brasil",
  careerStart: "2020-03",
  summary:
    "Construo aplicações web e mobile em produtos de grande escala — de micro front-ends em React Native a BFFs em GraphQL. Gosto de arquitetura front-end, performance, design systems e de equilibrar qualidade técnica com entrega de valor.",
  contact: {
    email: "ricardo.droid98@gmail.com",
    linkedin: "https://www.linkedin.com/in/ricardomalanjc/",
    github: "https://github.com/ricardomalan",
  },
} as const;

/** Ordem cronológica: Temporada 1 → atual */
export const seasons: Season[] = [
  {
    id: "logicalis",
    number: 1,
    arc: "Origem",
    tagline: "Todo herói começa em algum lugar.",
    company: "Logicalis",
    earth: "Terra-2020",
    episodes: [
      {
        role: "Internship",
        start: "2020-03",
        end: "2021-06",
        location: "Barueri, SP",
        highlights: [
          "Acompanhei o front-end developer do time de P&D, absorvendo muitas tecnologias.",
          "Primeiro contato com metodologias ágeis, com Scrum Master e PO no time.",
        ],
        stack: ["JavaScript", "HTML", "CSS", "Scrum"],
      },
      {
        role: "Jr Software Analyst",
        start: "2021-07",
        end: "2021-11",
        location: "Barueri, SP",
        highlights: [
          "Único desenvolvedor front-end do time de P&D: mantive aplicações legadas e construí novas.",
          "Criei um algoritmo em JavaScript que interpretava arquivos .txt com lógica diferente para cada linha.",
          "Participei das decisões nas cerimônias Scrum.",
          "Embaixador de Estagiários.",
        ],
        stack: ["JavaScript", "Front-end legado", "Scrum"],
      },
    ],
  },
  {
    id: "bees",
    number: 2,
    arc: "O Despertar",
    tagline: "TypeScript, GraphQL e um legado para domar.",
    company: "Invillia",
    earth: "Terra-2021",
    episodes: [
      {
        role: "Mid Frontend Engineer",
        client: "BEES Bank Brasil",
        start: "2021-12",
        end: "2023-05",
        location: "Araraquara, SP",
        highlights: [
          "Features e refatorações no backoffice do BEES Bank Brasil (legado de 2+ anos).",
          "Implementei TypeScript no backoffice.",
          "Construí e mantive BFFs em GraphQL.",
          "Testes unitários e de integração com Jest e React Testing Library.",
        ],
        stack: ["React", "TypeScript", "GraphQL", "Node.js", "BFF", "Docker", "Jenkins", "MongoDB", "Backstage", "Snyk"],
      },
    ],
  },
  {
    id: "credsystem",
    number: 3,
    arc: "Mobile Arc",
    tagline: "Um código, dois mundos: Android e iOS.",
    company: "Invillia",
    earth: "Terra-2023",
    episodes: [
      {
        role: "Mid Mobile Engineer",
        client: "Cred-System",
        start: "2023-06",
        end: "2025-04",
        location: "Araraquara, SP",
        highlights: [
          "Construí e evoluí os apps React Native que a empresa oferece aos parceiros (Android e iOS).",
          "Time ágil enxuto: 2 mobile devs, backend, DBA, QA, TL, SM e PO.",
          "Também atuei num backoffice interno em React.",
        ],
        stack: ["React Native", "React", "JavaScript", "Styled Components", "Fastlane"],
      },
    ],
  },
  {
    id: "thoughtworks",
    number: 4,
    arc: "Arco Atual",
    tagline: "Micro front-ends em escala, a bordo da LATAM.",
    company: "Thoughtworks",
    earth: "Terra-2025",
    current: true,
    episodes: [
      {
        role: "Senior Consultant Mobile",
        client: "LATAM Airlines · LATAM Pass",
        start: "2025-05",
        location: "Porto Alegre, RS",
        highlights: [
          "Ecossistema de apps React Native baseado em micro front-ends, com arquitetura modular e escalável.",
          "Features complexas ponta a ponta: cartões, benefícios, ofertas, previsão de milhas e conexões financeiras.",
          "Estado com Redux Toolkit e Zustand; hooks customizados encapsulando regra de negócio.",
          "Integração com APIs REST, múltiplos BFFs, Firebase e serviços externos.",
          "Participação nas decisões de arquitetura, qualidade e evolução das aplicações.",
        ],
        stack: ["React Native", "TypeScript", "Redux Toolkit", "Zustand", "Microfrontends", "BFF", "Firebase", "REST"],
      },
    ],
  },
];

/** Temporada em exibição (`current: true`); cai na última se nenhuma estiver marcada */
export const currentSeason: Season = seasons.find((s) => s.current) ?? seasons[seasons.length - 1];

/** since/until em YYYY-MM, conforme o CV. Sem `since` → aparece só como tag. */
export const powers: { name: string; since?: string; until?: string }[] = [
  { name: "React", since: "2021-12" },
  { name: "TypeScript", since: "2021-12" },
  { name: "React Native", since: "2023-06" },
  { name: "GraphQL / BFF", since: "2021-12" },
  { name: "Microfrontends", since: "2025-05" },
  { name: "Zustand / Redux", since: "2025-05" },
  { name: "Next.js" },
  { name: "Styled-components", since: "2023-06", until: "2025-04" },
];

export const passives = [
  "Adaptabilidade",
  "Pensamento crítico",
  "Integridade",
  "Trabalho em equipe",
  "Autoaprendizagem",
  "Inteligência emocional",
];

export const training = [
  {
    school: "Coders University",
    course: "Pós-graduação · Engenharia de IA Aplicada",
    period: "ago/2026 — em andamento",
    current: true,
  },
  {
    school: "PUC Minas",
    course: "Pós-graduação · Arquitetura de Software Distribuído",
    period: "mar/2025 — jul/2026",
  },
  {
    school: "Faculdade de Tecnologia Bandeirantes",
    course: "Tecnólogo · Análise e Desenvolvimento de Sistemas",
    period: "jul/2019 — jul/2021",
  },
];

/** Data do build — use em cálculos que precisam bater entre SSG e hidratação */
export const BUILD_DATE = new Date(process.env.NEXT_PUBLIC_BUILD_DATE ?? "2026-12-01");

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export function formatMonth(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]}/${y}`;
}

export function monthsBetween(start: string, end?: string, now = new Date()) {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  return (ey - sy) * 12 + (em - sm) + 1;
}

export function formatDuration(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} ano${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} ${m > 1 ? "meses" : "mês"}`);
  return parts.join(" e ");
}

export function yearsSince(start: string, now = new Date()) {
  return Math.floor(monthsBetween(start, undefined, now) / 12);
}
