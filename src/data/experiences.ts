import pucprLogo from "@/assets/pucpr-logo.png";

export interface Role {
  title: string;
  start: string;
  end: string;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  logo: string;
  /** Cores da marca da empresa (HSL "h s% l%") */
  brand: { primary: string; secondary: string };
  roles: Role[];
  tools: string[];
}

export const experiences: Experience[] = [
  {
    id: "pucpr-monitoria",
    company: "PUCPR",
    logo: pucprLogo,
    brand: { primary: "355 75% 38%", secondary: "220 60% 18%" },
    roles: [
      {
        title: "Integrante da Equipe de Robótica PUCPR",
        start: "2026",
        end: "",
        description:
          "Texto provisório: participação nas atividades da equipe de robótica da PUCPR, colaborando no desenvolvimento de projetos e na aplicação prática de conhecimentos de computação e tecnologia.",
      },
      {
        title: "Monitor de Raciocínio Algorítmico",
        start: "2026",
        end: "",
        description:
          "Texto provisório: apoio aos estudantes na disciplina de Raciocínio Algorítmico, tirando dúvidas, revisando exercícios e auxiliando no desenvolvimento da lógica de programação.",
      },
    ],
    tools: ["PYTHON", "LÓGICA DE PROGRAMAÇÃO", "DIDÁTICA"],
  },
  {
    id: "clube-estudos-computacionais",
    company: "Clube de Estudos Computacionais",
    logo: pucprLogo,
    brand: { primary: "200 85% 42%", secondary: "230 55% 16%" },
    roles: [
      {
        title: "Membro",
        start: "2025",
        end: "2026",
        description:
          "Texto provisório: participação em encontros de estudo sobre temas de computação, inteligência artificial e ciência de dados.",
      },
      {
        title: "Organizador",
        start: "2026",
        end: "",
        description:
          "Texto provisório: organização de encontros, definição de temas e apoio aos novos membros.",
      },
      {
        title: "Vice-presidente do Clube de Estudos Computacionais e Cibernéticos",
        start: "2026",
        end: "",
        description:
          "Texto provisório: atuação na vice-presidência do Clube de Estudos Computacionais e Cibernéticos, contribuindo para a organização das atividades, o planejamento de iniciativas e o desenvolvimento da comunidade acadêmica.",
      },
    ],
    tools: ["INTELIGÊNCIA ARTIFICIAL", "CIÊNCIA DE DADOS", "LIDERANÇA"],
  },
];
