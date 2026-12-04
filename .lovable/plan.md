# Fundo da página da empresa nas cores da marca

## O que muda
Na página de cada empresa (Experiências → empresa), o fundo da página inteira ganha um leve tom das cores da própria empresa, combinando com o bloco da logo.

- O bloco com a logo fica como está, bem destacado.
- O fundo da página recebe um degradê suave com as duas cores da empresa: a cor principal num canto e a secundária no canto oposto, misturadas ao fundo do site.
- **Modo escuro:** o fundo continua escuro, só com um toque de cor da marca.
- **Modo claro:** o fundo continua claro, levemente tingido com as cores da marca.
- A rede de pontinhos continua por cima desse fundo.
- Vale para todas as empresas, porque usa as cores de cada uma.
- Os textos continuam fáceis de ler nos dois modos.

## Detalhes técnicos
- Em `src/pages/Experience.tsx`, uma camada `fixed inset-0 z-0 pointer-events-none` atrás da `ParticleNetwork`, com `--brand` / `--brand-2` definidas no wrapper.
- Fundo: `radial-gradient` de `hsl(var(--brand)/a)` no canto superior e `hsl(var(--brand-2)/a)` no inferior, sobre `bg-background`.
- Intensidade por tema: opacidade ~0.18 no claro e ~0.28 no escuro (via variante `dark:`).
- Sem mudança em dados, rotas nem no cartão da logo.
