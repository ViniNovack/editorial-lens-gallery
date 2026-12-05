# Fundo "papel quente" no modo claro da página da empresa

## O que muda
- No modo claro, o fundo rosado da página da empresa vira um **creme bem claro**, com cara de papel.
- As manchas nos cantos (superior esquerdo e inferior direito) continuam com a cor principal da empresa, só que mais leves, para dar um visual mais elegante.
- O bloco da logo, a rede de pontinhos e o modo escuro continuam iguais.
- Vale para todas as empresas: o creme é o mesmo para todas, e as manchas usam a cor de cada uma.

## Detalhes técnicos
- Em `src/pages/Experience.tsx`, a camada clara (`dark:hidden`) troca `bg-[hsl(0_0%_100%)]` + camada `hsl(var(--brand)/0.12)` por um único fundo creme, por exemplo `bg-[hsl(38_45%_95%)]`.
- A camada de gradientes reduz a opacidade no claro de `[--a:0.18]` para cerca de `[--a:0.12]`, mantendo `dark:[--a:0.28]`.
