# Fundo com partículas conectadas na página da empresa

## O que muda
Na página de cada empresa (Experiências → empresa), o fundo ganha uma rede de pontinhos que se movem devagar e se ligam por linhas finas quando ficam próximos.

- Cores: os pontos e linhas usam a cor principal da empresa, bem suaves, para não atrapalhar a leitura.
- Fica fixo atrás do conteúdo enquanto a página rola.
- Ao passar o mouse, os pontos próximos se conectam ao cursor (efeito leve).
- Funciona no modo claro e escuro, e em celular usa menos pontos.
- Para quem prefere menos movimento no sistema, a rede fica parada.

## Detalhes técnicos
- Novo componente `src/components/ParticleNetwork.tsx` usando `<canvas>` e `requestAnimationFrame`, sem bibliotecas novas.
- Props: `color` (HSL da marca), densidade calculada pela área da tela (~1 ponto a cada 12.000 px², máx. 90).
- `position: fixed; inset: 0; pointer-events: none; z-index` abaixo do conteúdo; ajusta ao redimensionar e respeita `devicePixelRatio`.
- Respeita `prefers-reduced-motion` e pausa quando a aba está oculta.
- Inserido em `src/pages/Experience.tsx` com `experience.brand.primary`.
