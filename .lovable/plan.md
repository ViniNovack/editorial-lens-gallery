# Fundo rosado suave no modo claro da página da empresa

## O que muda
- No modo claro, o fundo da página da empresa deixa de ser branco/azul claro e fica todo num **vermelho bem suave (rosado claro)**, tirado da cor da própria empresa.
- As manchas de cor nos cantos (superior esquerdo e inferior direito) continuam e se misturam a esse fundo, sem o contraste estranho com o branco.
- O bloco da logo, a rede de pontinhos e o modo escuro continuam iguais.
- Vale para outras empresas também: o tom claro sai da cor principal de cada uma, então uma empresa verde, por exemplo, ganha um verde bem claro.

## Detalhes técnicos
- Em `src/pages/Experience.tsx`, a camada fixa de fundo troca `bg-background` por uma cor de base feita com a cor da marca bem clara no modo claro, por exemplo `bg-[hsl(var(--brand)/0.10)]` sobre a cor de fundo do site, e mantém `dark:bg-background`.
- Os gradientes radiais continuam com a opacidade por tema (`--a`).
