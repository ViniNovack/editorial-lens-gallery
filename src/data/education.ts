import tarotCards from "@/assets/tarot-cards.jpg";
import pucprHero from "@/assets/pucpr-hero.jpg";
import pucprLogo from "@/assets/pucpr-logo.png";
import pucprCampus1 from "@/assets/pucpr-campus1.jpg";
import pucprCampus2 from "@/assets/pucpr-campus2.jpg";
import pucprCampus3 from "@/assets/pucpr-campus3.jpg";
import imagemComputadores from "@/assets/imagem_computadores.jpg";
import imagemComputadores2 from "@/assets/imagem_computadores_2.jpg";
import logoPucBcc from "@/assets/Logo_PUC_BCC.png";
import estruturaHa from "@/assets/estrutura_ha.png";
import imagem1Har from "@/assets/imagem_1_har.png";
import imagem2Har from "@/assets/imagem_2_har.png";
import imagem3Har from "@/assets/imagem_3_har.png";
import harvardUniversityShield from "@/assets/Harvard_University_shield.png";
import cs50Logo from "@/assets/cs50_logo.png";
import aulaCs50_1 from "@/assets/aula_cs50_1.png";
import aulaCs50_2 from "@/assets/aula_cs50_2.png";
import logoData from "@/assets/Logo_DATA.png";
import paginaDeFundoData from "@/assets/pagina_de_fundo_DATA.jpg";
import aulaData1 from "@/assets/aula_DATA_1.jpg";
import aulaData2 from "@/assets/aula_DATA_2.jpg";
import logoCursoDataMachi from "@/assets/logo_curso_data_machi.jpg";
import cursoEmVideoLogo from "@/assets/cursoemvideo-logo.png";
import tituloCursoEmVideo from "@/assets/titulo_curso_em_video.jpg";
import destPatrocinio from "@/assets/dest-patrocinio.png";
import imgWa0030 from "@/assets/IMG-20241016-WA0030.jpg";
import imgWa0014 from "@/assets/IMG-20241016-WA0014.jpg";
import maxresdefault from "@/assets/maxresdefault.jpg";
const capturaPython = "https://raw.githubusercontent.com/ViniNovack/editorial-lens-gallery/main/src/assets/Captura%20de%20tela%202026-09-20%20101332.png";
import capaIA from "@/assets/capa_IA.png";
import modulosIA from "@/assets/modulos_IA.png";
import capaSQL from "@/assets/capa_SQL.png";
import capa2SQL from "@/assets/capa_2_SQL.png";
import capaPOO from "@/assets/capa_POO.png";
import capaPOO2 from "@/assets/capa_POO_2.png";

export { pucprHero, pucprLogo, pucprCampus1, pucprCampus2, pucprCampus3 };

export interface Course {
  id: string;
  title: string;
  tags: string[];
  year?: string;
  description: string;
  coverImage: string;
  hoverImage?: string;
  images: (string | string[])[];
}

export interface Highlight {
  title: string;
  text: string;
  image: string;
}

export interface Course {
  id: string;
  title: string;
  tags: string[];
  year?: string;
  duration?: string;
  modality?: string;
  github?: string;
  youtube?: string;
  website?: string;
  studyRepositories?: { title: string; url: string }[];
  description: string;
  coverImage: string;
  hoverImage?: string;
  images: (string | string[])[];
  highlights?: Highlight[];
  icon?: string;
}

export interface School {
  id: string;
  title: string;
  fullName?: string;
  logo?: string;
  campus?: string;
  website?: string;
  socialLinks?: {
    youtube?: string;
    linkedin?: string;
    instagram?: string;
  };
  tags: string[];
  year: string;
  description: string;
  coverImage: string;
  hoverImage?: string;
  images: (string | string[])[];
  highlights?: Highlight[];
  courses: Course[];
}

export const schools: School[] = [
  {
    id: "pucpr",
    title: "PUCPR - Pontifícia Universidade Católica do Paraná",
    fullName: "PUCPR - Pontifícia Universidade Católica do Paraná",
    logo: pucprLogo,
    website: "https://www.pucpr.br/",
    socialLinks: {
      youtube: "https://www.youtube.com/@pucproficial/featured",
      instagram: "https://www.instagram.com/pucproficial/?hl=pt-br",
      linkedin: "https://www.linkedin.com/school/pontificia-universidade-catolica-do-parana/",
    },
    tags: ["UNIVERSIDADE"],
    year: "2026 - 2029",
    description: "Fundada em 1959, a PUCPR é uma universidade católica privada sem fins lucrativos orientada por princípios éticos, cristãos e maristas que atua como promotora do desenvolvimento regional e inclusão social.\n\nA PUCPR tem como foco desenvolver a excelência educacional, pesquisas de qualidade, fomentar o empreendedorismo e inovação além de promover a multi e interculturalidade aliadas à inclusão social.\n\nA PUCPR tem conquistado reconhecimento nacional e internacional. De acordo com um dos mais importantes rankings mundiais da educação superior, o Times Higher Education, a PUCPR é a 11ª colocada, entre as universidades brasileiras, e a 1ª do Paraná, empatada com a Universidade Estadual de Ponta Grossa (UEPG).\n\nPresente em quatro cidades no Estado do Paraná, possui cerca de 100 cursos de graduação, 190 cursos de educação continuada e 17 programas de stricto sensu que compreendem diversas áreas do conhecimento distribuídos em seis escolas: Escola de Negócios, Escola de Belas Artes, Escola de Educação e Humanidades, Escola de Medicina e Ciências da Vida, Escola de Direito e Escola Politécnica.",
    coverImage: pucprHero,
    images: [[pucprCampus1, pucprCampus2], [pucprCampus3, pucprHero]],
    courses: [
      {
        id: "bacharelado-ciencia-da-computacao",
        title: "Bacharelado em Ciência da Computação",
        tags: ["GRADUAÇÃO"],
        year: "2026 - 2029",
        website: "https://www.pucpr.br/cursos-graduacao/ciencia-da-computacao/",
        studyRepositories: [
          { title: "Jogo-Jokenp-", url: "https://github.com/ViniNovack/Jogo-Jokenp-/" },
          { title: "Programa-o_Inperativa_C", url: "https://github.com/ViniNovack/Programa-o_Inperativa_C" },
          { title: "Programacao_web_PUC", url: "https://github.com/ViniNovack/Programacao_web_PUC" },
          { title: "Racioc-nio_Algoritmico", url: "https://github.com/ViniNovack/Faculdade-Racioc-nio_Algoritm..." },
        ],
        description: "O Bacharelado em Ciência da Computação da PUCPR forma profissionais prontos para liderar o futuro da tecnologia. Com base nas competências mais valorizadas pelo mercado e nos referenciais da Sociedade Brasileira de Computação (SBC), Institute of Electrical and Electronics Engineers (IEEE) e Association for Computing Machinery (ACM), o curso prepara você para criar softwares inovadores e desenvolver sistemas inteligentes. Toda a formação prepara o futuro profissional para atuação em áreas estratégicas como Ciência de Dados e Inteligência Artificial, com foco em Aprendizagem de Máquina, Big Data e outras tecnologias — transformando desafios em soluções éticas, criativas e de alto impacto.",
        coverImage: tarotCards,
        images: [logoPucBcc, [imagemComputadores, imagemComputadores2]],
        icon: "computer",
      },
    ],
  },
  {
    id: "instituto-tecnologico-avancado",
    title: "Harvard",
    fullName: "Harvard",
    logo: harvardUniversityShield,
    website: "https://www.harvard.edu/",
    socialLinks: {
      youtube: "https://www.youtube.com/@harvard",
      instagram: "https://www.instagram.com/harvard?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==",
      linkedin: "https://www.linkedin.com/school/harvard-university",
    },
    tags: ["UNIVERSIDADE", "CURSOS"],
    year: "2024",
    description: "A Universidade Harvard é uma das instituições de ensino superior mais antigas e reconhecidas dos Estados Unidos, fundada em 1636 e localizada em Cambridge, Massachusetts. Ao longo de sua história, tornou-se uma referência internacional em educação, pesquisa e produção de conhecimento, reunindo diversas áreas de estudo e uma comunidade acadêmica formada por estudantes, professores e pesquisadores de diferentes partes do mundo.\n\nHarvard possui uma forte tradição de excelência acadêmica e pesquisa, com escolas e programas dedicados a diferentes campos do conhecimento. A universidade também se destaca por sua contribuição para a ciência, tecnologia, artes, humanidades, negócios, direito, medicina e outras áreas, além de manter iniciativas educacionais abertas ao público, como cursos online que permitem que pessoas de diferentes lugares tenham acesso a conteúdos produzidos pela instituição.",
    coverImage: estruturaHa,
    images: [imagem1Har, [imagem2Har, imagem3Har]],
    courses: [
      {
        id: "cs50",
        title: "CS50",
        tags: ["RACIOCÍNIO ALGORÍTMICO", "LINGUAGENS DE PROGRAMAÇÃO", "CONCEITOS DE COMPUTAÇÃO"],
        year: "2024",
        website: "https://pll.harvard.edu/course/cs50-introduction-computer-science",
        description: "Este é o CS50x, a introdução da Universidade de Harvard aos fundamentos da ciência da computação e à arte da programação, destinada tanto a alunos da área quanto a não alunos, com ou sem experiência prévia em programação. Ministrado por David J. Malan, o CS50x é um curso introdutório que ensina os alunos a pensar algoritmicamente e a resolver problemas de forma eficiente. Os tópicos incluem abstração, algoritmos, estruturas de dados, encapsulamento, gerenciamento de recursos, segurança, engenharia de software e desenvolvimento web. As linguagens utilizadas são C, Python, SQL e JavaScript, além de CSS e HTML. Os conjuntos de problemas são inspirados em áreas do mundo real, como biologia, criptografia, finanças, ciência forense e jogos. A versão presencial do CS50x, o CS50, é o maior curso oferecido por Harvard.\n\nAlunos que obtiverem uma nota satisfatória em 9 listas de exercícios (ou seja, tarefas de programação) e em um projeto final estarão aptos a receber um certificado. Este é um curso autodidático – você pode cursar CS50x no seu próprio ritmo.",
        coverImage: tarotCards,
        images: [cs50Logo, [aulaCs50_1, aulaCs50_2]],
        icon: "duck",
      },
    ],
  },
  {
    id: "cursos-especializacao-rapida",
    title: "Data ICMC",
    logo: logoData,
    website: "https://data.icmc.usp.br/",
    socialLinks: {
      youtube: "https://www.youtube.com/c/DataICMC",
      linkedin: "https://www.linkedin.com/school/data-icmc/",
      instagram: "https://www.instagram.com/data.icmc/",
    },
    tags: ["CURSOS"],
    year: "2026",
    description: "O Data ICMC é um grupo de extensão do Instituto de Ciências Matemáticas e de Computação ICMC-USP da Universidade de São Paulo USP localizado no campus de São Carlos. Fundado em 2019, o grupo é focado em Ciência de Dados e Aprendizado de Máquina. O Data busca integrar estudantes, acadêmicos e profissionais do setor, promovendo a troca de conhecimento e o desenvolvimento de habilidades técnicas. Através de aulas, eventos, grupos de estudo e palestras, o grupo facilita o acesso a tecnologias de ponta e práticas atuais, preparando seus membros para os desafios do mercado de trabalho.",
    coverImage: paginaDeFundoData,
    images: [aulaData1, aulaData2],
    courses: [
      {
        id: "curso-machine-learning",
        title: "Curso de Machine Learning",
        tags: ["MATEMÁTICA", "MACHINE LEARNING"],
        year: "2026",
        youtube: "https://youtube.com/playlist?list=PLFE-LjWAAP9QEC8KhIBWxM_tquU8UmuYW&si=M5hab7q035Bq8ZBg",
        github: "https://github.com/icmc-data/Curso-de-Machine-Learning-2025",
        description: "Abordando desde conceitos básicos até técnicas avançadas. Aprenda regressão, classificação, redes neurais e mais, com aulas práticas em Python. Ideal para quem quer dominar inteligência artificial e ciência de dados!",
        coverImage: tarotCards,
        images: [logoCursoDataMachi],
        icon: "brain",
      },
    ],
  },
  {
    id: "curso-em-video",
    title: "Curso em Vídeo",
    logo: cursoEmVideoLogo,
    website: "https://www.cursoemvideo.com/",
    socialLinks: {
      youtube: "https://www.youtube.com/@cursoemvideo",
      instagram: "https://www.instagram.com/cursoemvideo?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==",
      linkedin: "https://br.linkedin.com/company/curso-em-v%C3%ADdeo",
    },
    tags: ["CURSOS"],
    year: "2026",
    description: "Criado por Gustavo Guanabara, o Curso em Vídeo ajuda milhões de pessoas a aprender tecnologia de forma gratuita, acessível e prática.\n\nGustavo Guanabara é professor de tecnologia e atua na área da educação desde 1994. Ao longo de mais de 30 anos de carreira, lecionou em diferentes níveis de ensino, da educação infantil aos cursos técnicos, universidades e preparatórios para concursos públicos. Também atua como palestrante em eventos de tecnologia e educação, compartilhando sua experiência com estudantes, professores e profissionais de todo o Brasil.\n\nCriador do Curso em Vídeo e do [Estudonauta](https://www.estudonauta.com/), tornou-se uma das principais referências em educação tecnológica no Brasil. Mantém um dos maiores canais de tecnologia em língua portuguesa no YouTube, onde já ajudou milhões de pessoas a dar os primeiros passos na programação.",
    coverImage: tituloCursoEmVideo,
    images: [destPatrocinio, [imgWa0030, imgWa0014]],
    courses: [
      {
        id: "curso-python",
        title: "Curso de Python",
        tags: ["PYTHON", "PROGRAMAÇÃO"],
        year: "2026",
        youtube: "https://www.youtube.com/playlist?list=PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6",
        website: "https://www.cursoemvideo.com/curso/python-3-mundo-1/",
        studyRepositories: [
          { title: "Curso_em_V-deo_Python", url: "https://github.com/ViniNovack/Curso_em_V-deo_Python" },
        ],
        description: "Neste curso, você será guiado de forma progressiva, partindo do básico, para construir uma sólida compreensão da linguagem Python. O objetivo é fazer com que você desenvolva uma base forte em programação, permitindo que, futuramente, possa se especializar em áreas como desenvolvimento web, inteligência artificial, ciência de dados, automação, entre outras.\n\nOs conteúdos são apresentados de maneira didática, com analogias e exemplos do cotidiano, tornando mais fácil entender conceitos que, à primeira vista, podem parecer complicados. Além disso, exercícios práticos são propostos ao longo de todo o curso para que você possa aplicar o que aprendeu e fixar o conteúdo.",
        coverImage: tarotCards,
        images: [maxresdefault, capturaPython],
      },
      {
        id: "curso-inteligencia-artificial",
        title: "Curso de Inteligencia Artificial",
        tags: ["INTELIGÊNCIA ARTIFICIAL"],
        year: "2026",
        website: "https://www.cursoemvideo.com/curso/curso-gratis-de-inteligencia-artificial/",
        youtube: "https://www.youtube.com/playlist?list=PLHz_AreHm4dm24MhlWJYiR_Rm7TFtvs6S",
        description: "Este curso foi criado para qualquer pessoa que deseja dominar a inteligência artificial de forma prática e estratégica. Serve para iniciantes, estudantes e profissionais de diferentes áreas que buscam ganhar produtividade, melhorar a qualidade do trabalho e entender como as IAs realmente funcionam. O conteúdo é do Curso em Vídeo com apoio da FIAP, da Hostnet e do Estudonauta, unindo base teórica clara com aplicação direta no dia a dia.\n\nVocê começa entendendo o que é inteligência artificial, como ela surgiu e por que se tornou uma habilidade valorizada. Conceitos como Machine Learning, Deep Learning, memória de contexto e processamento de linguagem são apresentados de modo acessível, para que você compreenda por que uma IA responde do jeito que responde e como orientar esses sistemas com mais precisão. Em seguida, entra em cena a engenharia de prompt. Você aprende a criar instruções objetivas e eficazes, abandonando a dependência de modelos prontos e passando a estruturar pedidos alinhados ao seu objetivo, ao seu projeto e à sua rotina.",
        coverImage: tarotCards,
        images: [capaIA, modulosIA],
      },
      {
        id: "curso-sql-mysql",
        title: "Curso de SQL/MYSQL",
        tags: ["SQL", "MYSQL"],
        year: "2026",
        website: "https://www.cursoemvideo.com/curso/mysql/",
        youtube: "https://www.youtube.com/playlist?list=PLHz_AreHm4dkBs-795Dsgvau_ekxg8g1r",
        description: "O curso de **MySQL do Curso em Vídeo** é uma jornada completa para quem deseja compreender como funcionam os bancos de dados relacionais — da criação até o gerenciamento avançado de informações.\n\nLogo nas primeiras aulas, o aluno entende o que é um banco de dados e por que ele é fundamental para qualquer sistema moderno que dependa de armazenamento e organização de dados.\n\nAo longo do aprendizado, o professor apresenta como instalar as ferramentas **WAMP** e **XAMPP**, criando um ambiente de desenvolvimento estável e funcional. Com esse preparo, o estudante aprende a criar seu primeiro banco de dados e a manipular tabelas com comandos essenciais como `ALTER TABLE`, `DROP TABLE`, `INSERT INTO`, `UPDATE`, `DELETE` e `TRUNCATE`.\n\nO curso também mostra como realizar **cópias de segurança (backups)** e restaurar bancos de dados, garantindo a segurança das informações. Outro destaque é o uso do **PHPMyAdmin**, uma interface visual que facilita o gerenciamento de dados de maneira intuitiva.\n\nNas etapas seguintes, o aluno domina consultas com o comando `SELECT`, aprende a aplicar filtros, organizar resultados e compreender o funcionamento do **modelo relacional**, incluindo **chaves estrangeiras** e o uso de **JOINs**. A prática com **INNER JOIN em várias tabelas** amplia a capacidade de trabalhar com dados interligados, uma competência essencial para quem quer atuar em desenvolvimento web ou análise de dados.",
        coverImage: tarotCards,
        images: [capaSQL, capa2SQL],
      },
      {
        id: "curso-programacao-orientada-a-objeto",
        title: "Curso de Programação Orientada a Objeto",
        tags: ["POO", "PYTHON", "JAVA"],
        year: "2026",
        studyRepositories: [
          { title: "Curso-em-V-deo-Python-com-Orienta-o-a-Objeto", url: "https://github.com/ViniNovack/Curso-em-V-deo-Python-com-Orienta-o-a-Objeto" },
        ],
        website: "https://www.cursoemvideo.com/curso/python-3-mundo-4-40-horas/",
        youtube: "https://www.youtube.com/playlist?list=PLHz_AreHm4dn_RXXoa3Ameh77f95Hgwv3",
        description: "Durante as aulas, o aluno entende de forma natural o que é um objeto, como definir visibilidade de atributos e métodos, e como utilizar construtores, getters e setters para garantir um código limpo e bem estruturado. A partir daí, o conteúdo avança para temas como **relacionamentos entre classes, herança, polimorfismo e agregação**, mostrando na prática como esses conceitos tornam o desenvolvimento mais eficiente e organizado.\n\nO projeto final reúne tudo o que foi aprendido, permitindo aplicar os conceitos em um exemplo completo de aplicação em Python. É uma excelente oportunidade para consolidar o aprendizado e desenvolver um portfólio técnico com código funcional e bem estruturado.",
        coverImage: tarotCards,
        images: [capaPOO, capaPOO2],
      },
    ],
  },
];