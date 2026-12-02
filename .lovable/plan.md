# Nova página "Experiências"

## O que você vai ver
- No menu do topo, um novo item **Experiências** à esquerda de "Projetos" (ordem: Experiências, Projetos, Formação, Sobre).
- **Página de Experiências**: título grande "Experiências" no mesmo estilo das outras páginas, com o símbolo decorativo apagado ao fundo.
- **Cartões em quadrados**, no estilo da imagem enviada (3 por linha no computador, 1 no celular):
  - Parte de cima: a logo da empresa em destaque, em uma moldura tipo "janela de navegador".
  - Uma etiqueta colorida (ex.: "EDUCAÇÃO", "PESQUISA").
  - Abaixo: área de atuação em azul e o nome da empresa em letras grandes.
  - Uma pequena linha do tempo no rodapé do cartão (ex.: "2025 ● ——— ● Atual"), sem listar funções.
  - Ao passar o mouse, o cartão sobe levemente e a logo aumenta um pouco.
- **Página personalizada de cada empresa** (ao clicar no cartão):
  - Topo com a logo grande, nome, cargo e período.
  - Linha do tempo vertical com os marcos da experiência.
  - Texto descrevendo suas funções e aprendizados.
  - Ferramentas/habilidades usadas (no mesmo formato da página de projetos).
  - Botão para voltar às experiências.
- Tudo seguindo o tema azul atual, nos modos claro e escuro.

## Conteúdo inicial
Vou começar com as experiências do seu currículo (Monitor de Raciocínio Algorítmico na PUCPR e o Clube de Estudos Computacionais) com textos provisórios. Depois você me manda as logos e os textos de cada empresa e eu substituo.

## Detalhes técnicos
- `src/data/experiences.ts`: lista com id, empresa, área, etiqueta, cargo, período, logo, marcos da linha do tempo, descrição e ferramentas.
- `src/pages/Experiences.tsx` (grade de cartões) e `src/pages/Experience.tsx` (página da empresa).
- `src/components/ExperienceCard.tsx` para o cartão.
- Rotas `/experiencias` e `/experiencias/:id` em `App.tsx`; item novo no `navItems` do `Header.tsx`.
- Somente tokens de cor do tema (sem cores fixas).
