import neonPortrait from "@/assets/neon-portrait.jpg";
import lightSilhouette from "@/assets/light-silhouette.jpg";
import tarotCards from "@/assets/tarot-cards.jpg";
import prismaticPortrait from "@/assets/prismatic-portrait.jpg";
import digitalWaves from "@/assets/digital-waves.jpg";
import cespBanner from "@/assets/cesp-banner.png";
import cespBoxFront from "@/assets/cesp-box-front.jpg";
import cespBoxSensors from "@/assets/cesp-box-sensors.jpg";
import starWarsCoverAsset from "@/assets/star-wars-cover.png.asset.json";
import starWarsHeroAsset from "@/assets/star-wars-hero.png.asset.json";
import starWarsHover from "@/assets/star-wars-hover.png";
import certificadoAsset from "@/assets/certificado-batalha-naval.png.asset.json";
import equipeAsset from "@/assets/equipe-batalha-naval.png.asset.json";
import geoappCover from "@/assets/geoapp-cover.png";
import geoappHome from "@/assets/geoapp-home.png";
import geoappTriangulo from "@/assets/geoapp-triangulo.png";
import geoappPrisma from "@/assets/geoapp-prisma.png";
import geoappQuestionario from "@/assets/geoapp-questionario.png";
import romCover from "@/assets/rom-cover.png";
import romBattle from "@/assets/rom-battle.png";
import romVitoria from "@/assets/rom-vitoria.png";
import romGameOver from "@/assets/rom-game-over.png";
import romInicio from "@/assets/rom-inicio.png";
import dcCover from "@/assets/dc-cover.png";
import dcTimeline from "@/assets/dc-timeline.png";
import dcIntro from "@/assets/dc-intro.png";
import dcDetalhe from "@/assets/dc-detalhe.png";
import dcNew52 from "@/assets/dc-new52.png";
import trackCover from "@/assets/track-cover.jpg";
import trackBanner from "@/assets/track-banner.jpg";
import trackErFisico from "@/assets/track-er-fisico.png";
import trackErConceitual from "@/assets/track-er-conceitual.png";
import trackWorkbench from "@/assets/track-workbench.png";
import plantaUtilizada from "@/assets/planta_utilizada.png";
import modeloLogico from "@/assets/modelo_logico.png";
import fotoEquipeAeroporto from "@/assets/foto_da_equipe_aeroporto.jpg";
import capaTaco from "@/assets/capa_taco.png";
import inicioTaco from "@/assets/inicio_taco.png";
import categoriasTaco from "@/assets/categorias_taco.png";
import arvoreTaco from "@/assets/arvore_taco.png";
import capaSensorRacers from "@/assets/capa_Sensor_Racers.png";
import caixasDeFrente from "@/assets/caixas_de_frente.png";
import caixasSensores from "@/assets/caixas_sensores.png";
import caixasInteiras from "@/assets/caixas_inteiras.png";
import corridaSensorInicio from "@/assets/corrida_sensor_inicio.png";
import corridaSensorMapas from "@/assets/corrida_sensor_mapas.png";

export interface Demonstration {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  year: string;
  client: string;
  tools?: string[];
  github?: string;
  youtube?: string;
  demonstrations?: Demonstration[];
  description: string;
  coverImage: string;
  hoverImage?: string;
  images: (string | string[])[];
}

export const projects: Project[] = [
  {
    id: "cesp",
    title: "Carbon Emissions Solution Plan (CEsp)",
    category: "Sistemas Ciberfísicos",
    tags: ["CIBERFÍSICO", "DADOS", "FRONT-END", "INOVAÇÃO"],
    year: "2026",
    client: "PUCPR",
    tools: ["PYTHON", "SQL", "HTML", "CSS", "JAVASCRIPT", "INTELIGÊNCIA ARTIFICIAL"],
    demonstrations: [
      { label: "CEsp em Prática", url: "https://youtu.be/0aMfXd0QXBA?si=biUxHwbFQVD0xI1m" },
      { label: "Site do CEsp", url: "https://youtu.be/Cp38IOcQFeU?si=6oF7MbjI3ORUxZXY" },
      { label: "Apresentação Criativa", url: "https://youtu.be/yd_mg0r41ZQ?si=l5GwU2rzgtbzrU3k" },
    ],
    description: `O projeto foi desenvolvido a partir da necessidade de facilitar a medição da concentração de CO₂ em ambientes fechados, oferecendo uma forma simples e acessível de monitorar a qualidade do ar. Para atender a esse objetivo, a equipe projetou e construiu uma caixa equipada com dois sensores: um sensor de concentração de gases e um sensor responsável pela medição da temperatura e da pressão atmosférica.

Os dados coletados pelos sensores são processados por um ESP32, que atua como controlador do sistema, realizando a aquisição das informações e disponibilizando-as para processamento. A partir desses dados, o sistema calcula a concentração aproximada de CO₂ presente no ambiente e estima a quantidade de árvores necessária para compensar essa concentração, permitindo ao usuário compreender de forma prática o impacto ambiental observado.

Para tornar a visualização das informações mais intuitiva, foi desenvolvido um site responsável por apresentar todos os dados coletados e calculados de maneira interativa e dinâmica. Durante o desenvolvimento da aplicação, utilizamos ferramentas de inteligência artificial, para acelerar a implementação de funcionalidades, aprimorar a qualidade do código e aumentar a produtividade da equipe, mantendo as decisões técnicas e a validação das soluções sob responsabilidade dos desenvolvedores.`,
    coverImage: cespBanner,
    hoverImage: cespBanner,
    images: [
      cespBanner,
      [cespBoxFront, cespBoxSensors],
    ],
  },
  {
    id: "batalha-naval-star-wars",
    title: "Jogo Batalha Naval Star Wars",
    category: "Desenvolvimento de Jogos",
    tags: ["DEV", "BACKEND", "CRIATIVIDADE"],
    year: "2026",
    client: "PUCPR",
    tools: ["PYTHON"],
    github: "https://github.com/ViniNovack/Star_Wars-Batalha-Naval",
    youtube: "https://youtu.be/MypyOYpI6LI?si=4-hmDq9H5NDxS2N1",
    description: `O projeto consistiu no desenvolvimento de uma adaptação do clássico jogo Batalha Naval, totalmente tematizada no universo de Star Wars. O jogador pode escolher entre duas perspectivas da história: Império Galáctico ou Aliança Rebelde, o que influencia a narrativa apresentada durante a partida e torna a experiência mais imersiva.

Para enriquecer a jogabilidade, foram implementados diálogos dinâmicos que variam de forma aleatória conforme o contexto da partida, fazendo com que cada sessão apresente interações diferentes. O jogo também utiliza artes em ASCII e trilhas sonoras inspiradas na franquia Star Wars para criar uma experiência mais envolvente, além de contar com dois desfechos distintos, determinados pelo resultado obtido pelo jogador.

O desenvolvimento foi realizado integralmente em Python, com execução em ambiente de terminal, permitindo aprofundar conhecimentos na linguagem e na construção de aplicações baseadas em interface textual. Durante o projeto, utilizamos inteligência artificial, para auxiliar na criação das artes em ASCII e na geração de trechos repetitivos de código, aumentando a produtividade da equipe e permitindo maior dedicação aos aspectos criativos e à lógica do jogo.

Um dos principais diferenciais do projeto foi o desenvolvimento da narrativa. Todo o roteiro, os diálogos e a construção da história foram idealizados e escritos por mim de forma autoral, buscando integrar os elementos clássicos da franquia à mecânica do jogo e proporcionar uma experiência dinâmica e imersiva para o jogador.`,
    coverImage: starWarsHover,
    hoverImage: starWarsHover,
    images: [
      starWarsCoverAsset.url,
      [certificadoAsset.url, equipeAsset.url],
    ],
  },
  {
    id: "geoapp",
    title: "GeoApp",
    category: "Aplicativo Educacional",
    tags: ["DEV", "FRONTEND", "EDUCAÇÃO"],
    year: "2026",
    client: "PUCPR",
    tools: ["JAVA", "INTELIGÊNCIA ARTIFICIAL"],
    github: "https://github.com/ViniNovack/Geoapp",
    youtube: "https://youtu.be/hCVdKhzTnA4?si=uliohF95KZU_Svep",
    description: `O aplicativo foi desenvolvido com o objetivo de auxiliar estudantes do ensino fundamental e médio na memorização e compreensão de fórmulas de geometria. A proposta surgiu a partir da percepção de que muitos alunos encontram dificuldades para lembrar as fórmulas durante os estudos e na resolução de exercícios, tornando o processo de aprendizagem menos eficiente.

Para atender a essa necessidade, foi criada uma aplicação que reúne as principais fórmulas de geometria em um ambiente organizado, permitindo consultas rápidas durante o estudo. Além disso, o aplicativo conta com um questionário interativo para estimular a memorização por meio da prática, bem como ferramentas para o cálculo de áreas e volumes das principais figuras geométricas. Como diferencial, grande parte das fórmulas é acompanhada de suas respectivas deduções matemáticas, possibilitando que o usuário compreenda sua origem e aprofunde seus conhecimentos, em vez de apenas memorizar os resultados.

O desenvolvimento foi realizado utilizando o Processing 4, ambiente baseado na linguagem Java, proporcionando experiência prática na linguagem e no desenvolvimento de aplicações desktop. Durante o projeto, também utilizamos inteligência artificial, por meio de engenharia de prompt, para apoiar melhorias no design da interface, na qualidade da implementação e na avaliação de diferentes soluções técnicas ao longo do desenvolvimento.`,
    coverImage: geoappCover,
    images: [
      [geoappHome, geoappTriangulo],
      [geoappPrisma, geoappQuestionario],
    ],
  },

  {
    id: "rom-retired-old-man",
    title: "ROM-Retired-Old-Man",
    category: "Desenvolvimento de Jogos",
    tags: ["DEV", "FRONTEND", "BACKEND", "CRIATIVIDADE"],
    year: "2026",
    client: "PUCPR",
    tools: ["CONSTRUCT 3", "INTELIGÊNCIA ARTIFICIAL"],
    github: "https://github.com/ViniNovack/ROM-Retired-Old-Man",
    youtube: "https://www.youtube.com/watch?v=5zuqjlvKfAw",
    description: `O projeto consistiu no desenvolvimento de um jogo de plataforma 2D inspirado na mecânica de clássicos do gênero, como a franquia Mario. A narrativa acompanha um antigo herói que, após anos de aposentadoria em uma vila pacífica, precisa voltar à ação quando a comunidade que o acolheu é atacada por um monstro. A história foi utilizada como base para criar uma experiência envolvente e criativa para a luta contra o monstro.

O desenvolvimento teve como principal objetivo aprofundar os conhecimentos em lógica de programação e na implementação de mecânicas de jogos. Durante o projeto, foram desenvolvidas funcionalidades como movimentação do personagem, detecção de colisões e sistemas de combate, incluindo barras de vida, animações de ataque e dano, movimentação do chefe (boss) e outras mecânicas fundamentais para a jogabilidade, proporcionando experiência prática na implementação de sistemas interativos e na resolução de problemas.

Além dos aspectos relacionados à programação, o projeto também representou uma oportunidade para explorar o uso de inteligência artificial no processo de desenvolvimento. Os cenários e personagens foram criados com o auxílio de ferramentas de IA, permitindo experimentar técnicas de geração de ativos visuais desde a concepção inicial, além de compreender como essas tecnologias podem otimizar o processo criativo e acelerar o desenvolvimento de jogos.`,
    coverImage: romCover,
    images: [
      [romBattle, romVitoria],
      [romGameOver, romInicio],
    ],
  },

  {
    id: "cronologia-dc-comics",
    title: "Site Linha do Tempo DC Comics",
    category: "Desenvolvimento Web",
    tags: ["DEV", "FRONTEND", "BACKEND", "CRIATIVIDADE"],
    year: "2026",
    client: "PUCPR",
    tools: ["HTML", "CSS", "JAVASCRIPT", "INTELIGÊNCIA ARTIFICIAL"],
    github: "https://github.com/ViniNovack/cronologia_DC.github.io",
    youtube: "https://youtu.be/CcCcA_SHiqI?si=nUOgWE2k_yCv0-jr",
    description: `Este é um projeto pessoal desenvolvido nas horas vagas, motivado pelo meu interesse pelo universo da DC Comics. A ideia surgiu da dificuldade em encontrar uma referência organizada da cronologia das histórias e eventos publicados pela editora. Com isso, iniciei o desenvolvimento de uma plataforma que tem como objetivo reunir, em uma única linha do tempo, as principais obras da continuidade da DC, facilitando a descoberta de novas leituras e a compreensão da ordem cronológica dos acontecimentos.

A aplicação oferece recursos de pesquisa e filtragem para facilitar a localização das histórias, além de disponibilizar um resumo individual para cada obra cadastrada. O projeto é desenvolvido com foco na experiência do usuário, buscando organizar um grande volume de informações de forma intuitiva e acessível.

Além de representar um projeto de interesse pessoal, essa aplicação também funciona como um ambiente de experimentação para o estudo de inteligência artificial e engenharia de prompt. Durante o desenvolvimento, utilizo ferramentas como Claude e Antigravity para apoiar a implementação de funcionalidades, acelerar tarefas repetitivas e explorar diferentes abordagens de desenvolvimento. Esse processo me permite aprofundar conhecimentos sobre o uso da IA como ferramenta de engenharia, sempre mantendo a análise crítica, a validação das soluções e as decisões técnicas como parte essencial do desenvolvimento.`,
    coverImage: dcCover,
    hoverImage: dcCover,
    images: [
      [dcTimeline, dcIntro],
      [dcDetalhe, dcNew52],
    ],
  },

  {
    id: "track-manager",
    title: "Track Manager",
    category: "Banco de Dados",
    tags: ["DADOS", "INOVAÇÃO", "PESQUISA"],
    year: "2026",
    client: "PUCPR",
    tools: ["SQL", "MYSQL", "WORKBENCH"],
    github: "https://github.com/ViniNovack/Banco_de_Dados_Aeroporto",
    demonstrations: [
      { label: "Demonstração", url: "https://youtu.be/SHNs-UjQ6VQ" },
    ],
    description: `O Track Manager foi um dos meus projetos favoritos da faculdade, pois marcou meu primeiro contato mais aprofundado com um projeto de dados inspirado em um cenário real. Eu e minha equipe queríamos fugir de temas convencionais, como lojas e sistemas de empréstimos. Por isso, escolhemos desenvolver um sistema para gerenciar a infraestrutura e as operações de um aeroporto.

Após explorar possibilidades e conversar com o professor, definimos o gerenciamento das pistas de pouso e decolagem como foco. Como não conhecíamos o funcionamento de um aeroporto, utilizamos o Aeroporto Internacional Afonso Pena, em Curitiba, como referência. Pesquisamos sua estrutura e o contexto da aviação para construir uma solução mais próxima da realidade.

O desenvolvimento passou pelas etapas de modelagem conceitual, modelagem lógica e implementação em MySQL. Durante o processo, a estrutura evoluiu: novas entidades foram incluídas, outras modificadas e algumas removidas conforme entendíamos melhor as necessidades do sistema. Trabalhamos com relacionamentos entre tabelas, chaves primárias e estrangeiras, views, índices, análise de consultas com EXPLAIN, transações com COMMIT e ROLLBACK e controle de permissões de acesso.

O projeto me ajudou a compreender não apenas como implementar um banco de dados, mas também a importância das decisões tomadas durante sua construção. Foi necessário pesquisar, discutir alternativas e revisar estruturas para chegar a um modelo consistente.

Foi muito gratificante desenvolver um projeto tão desafiador em equipe. Mesmo trabalhando com um cenário que inicialmente desconhecíamos, avançamos por meio de pesquisa, colaboração e troca de ideias. A experiência ampliou meus conhecimentos técnicos e reforçou meu interesse pela área de dados.`,
    coverImage: trackCover,
    images: [
      trackCover,
      [plantaUtilizada, modeloLogico],
      fotoEquipeAeroporto,
    ],
  },
  {
    id: "taco",
    title: "TACO",
    category: "Estruturas de Dados",
    tags: ["DADOS", "ALGORITMICO", "ANALISE", "FRONT-END", "BACK-END"],
    year: "2026",
    client: "PUCPR",
    tools: ["C", "JAVASCRIPT", "HTML", "CSS"],
    github: "https://github.com/ViniNovack/TACO",
    demonstrations: [
      { label: "Demonstração", url: "https://youtu.be/lNDtr2OM9dA" },
    ],
    description: `O projeto TACO foi um grande desafio, principalmente pelo volume de dados envolvido e pelo aprendizado de uma nova linguagem: C. Para desenvolvê-lo, tivemos que estudar bastante e explorar conceitos que ainda eram completamente novos para nós, como árvores binárias e listas dinâmicas. Foi um processo que exigiu dedicação, pesquisa e bastante prática.

A proposta consistiu em desenvolver um sistema capaz de consultar de maneira rápida, simples e eficiente os dados da Tabela Brasileira de Composição de Alimentos (TACO). O objetivo era facilitar o acesso às informações nutricionais dos alimentos, permitindo localizar diferentes registros e consultar seus dados de forma organizada.

Para isso, trabalhamos com a organização dos alimentos por categorias e utilizamos estruturas de dados que facilitam as buscas. Implementamos árvores binárias para indexar informações como valor energético e quantidade de proteínas, permitindo realizar consultas com base nessas características. Também utilizamos arquivos binários para armazenar e acessar os dados de maneira eficiente.

Mais do que desenvolver um sistema funcional, o projeto foi uma oportunidade de colocar em prática conceitos fundamentais da programação e compreender como a escolha das estruturas de dados influencia o desempenho de uma aplicação. Foi um trabalho desafiador, que ampliou meus conhecimentos em C e minha compreensão sobre organização, armazenamento e busca de grandes volumes de informações.`,
    coverImage: capaTaco,
    images: [
      [capaTaco, inicioTaco],
      [categoriasTaco, arvoreTaco],
    ],
  },
  {
    id: "sensor-racers",
    title: "Sensor Racers",
    category: "Conectividade",
    tags: ["DADOS", "ALGORITMICO", "ANALISE", "FRONT-END", "BACK-END", "CONECTIVIDADE", "CRIATIVIDADE"],
    year: "2026",
    client: "PUCPR",
    tools: ["C", "JAVASCRIPT", "HTML", "CSS", "ECLIPSE MOSQUITTO"],
    github: "https://github.com/ViniNovack/Sensor_Racers",
    description: `Entre os projetos desenvolvidos com minha equipe, o Sensor Racers foi um dos que mais exigiram criatividade e dedicação. O desafio proposto pela disciplina era integrar três ESP32 utilizando o protocolo MQTT, permitindo a troca de informações entre os dispositivos e uma interface central. Em vez de seguir as aplicações mais comuns, como automação residencial ou monitoramento de ambientes, decidimos explorar uma ideia diferente: criar um jogo de corrida!

O resultado foi uma competição para três jogadores, cada um controlando seu personagem por meio de um dispositivo físico. Utilizamos três tipos de sensores: potenciômetro, botão de fim de curso e sensor ultrassônico. Cada um representa uma mecânica diferente, na qual os participantes precisam ajustar um ângulo, acertar o momento de um clique ou posicionar a mão na distância indicada para conquistar avanços na corrida.

Cada ESP32 coleta as informações do sensor conectado e as transmite utilizando MQTT. Para gerenciar essa comunicação, implementamos o broker Eclipse Mosquitto, que distribui as mensagens entre os controles e o dashboard, construído com HTML, CSS e JavaScript.

A interface interpreta os dados recebidos, identifica os acertos e erros e calcula o progresso de cada participante. Depois, envia as posições atualizadas aos respectivos ESP32, que apresentam essas informações em seus displays. Dessa maneira, conseguimos integrar as ações físicas dos jogadores aos acontecimentos exibidos na tela.

A disputa acontece em um percurso de 750 metros, separado em cinco etapas. Cada fase apresenta novos ambientes, obstáculos e desafios com dificuldade crescente, tornando a competição mais dinâmica. O objetivo é superar as provas e chegar à linha de chegada antes dos demais participantes!

Desenvolver o Sensor Racers foi muito além de programar sensores e montar uma interface. Tivemos a oportunidade de integrar conhecimentos de IoT, sistemas ciberfísicos, microcontroladores e desenvolvimento web em uma única aplicação. Foi um trabalho que nos desafiou a pensar fora do convencional e transformou um exercício de conectividade em uma experiência interativa.`,
    coverImage: capaSensorRacers,
    hoverImage: capaSensorRacers,
    images: [
      capaSensorRacers,
      [caixasDeFrente, caixasSensores, caixasInteiras],
      [corridaSensorInicio, corridaSensorMapas],
    ],
  },

];
