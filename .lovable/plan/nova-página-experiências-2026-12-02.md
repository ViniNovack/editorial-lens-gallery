# Nova página "Experiências"

## O que você vai ver
- No menu do topo, um novo item **Experiências** à esquerda de "Projetos" (ordem: Experiências, Projetos, Formação, Sobre).
- **Página de Experiências**: título grande "Experiências" no mesmo estilo das outras páginas.
- **Fundo**: dois símbolos bem grandes e apagados ligados a trabalho (uma maleta/crachá e um prédio de escritório), girados, um à esquerda e outro no canto superior direito, no mesmo estilo das outras páginas.
- **Um bloco grande por linha** (largura total), um embaixo do outro:
  - Parte de cima: a logo da empresa grande e em destaque.
  - Embaixo: apenas os nomes das suas funções, cada um posicionado sobre uma linha do tempo horizontal (com pontos marcando o início de cada função e o período).
  - **Visual personalizado por empresa**: cada bloco usa as cores da própria empresa (fundo em degradê, cor da linha do tempo, pontos e destaques), combinando com a logo.
  - Ao passar o mouse, o bloco cresce levemente e brilha na cor da empresa.
- **Página personalizada de cada empresa** (ao clicar no bloco):
  - Topo com a logo grande e as cores da empresa.
  - Linha do tempo detalhada das funções, com período e descrição de cada uma.
  - Ferramentas/habilidades usadas e botão para voltar.

## Conteúdo inicial
Começo com as experiências do seu currículo (Monitor de Raciocínio Algorítmico na PUCPR e Clube de Estudos Computacionais), usando a logo da PUCPR que já existe e cores provisórias. Depois você me manda as logos, cores e textos de cada empresa e eu substituo.

## Detalhes técnicos
- `src/data/experiences.ts`: id, empresa, logo, cores da marca (primária, secundária, texto), funções (título, início, fim, descrição) e ferramentas.
- `src/pages/Experiences.tsx`, `src/pages/Experience.tsx` e `src/components/ExperienceCard.tsx`.
- Cores das empresas aplicadas via variáveis CSS inline por bloco (dados da marca, não do tema do site); o restante usa os tokens do tema.
- Rotas `/experiencias` e `/experiencias/:id` em `App.tsx`; item novo em `Header.tsx`.
