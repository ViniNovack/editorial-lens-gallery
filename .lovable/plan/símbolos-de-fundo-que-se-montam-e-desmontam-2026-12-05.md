# Símbolos de fundo que se montam e desmontam

## O que muda
Nas páginas Experiências, Projetos, Formação e Sobre, os dois símbolos grandes do fundo ganham uma animação em ciclo:

1. **Desmontados:** ao abrir a página, cada símbolo aparece quebrado em peças soltas (as linhas que formam o desenho), espalhadas e levemente giradas pela tela.
2. **Montagem:** aos poucos, as peças vão até o lugar certo, uma depois da outra, até o símbolo ficar completo (cerca de 3 segundos).
3. **Pulso:** já montado, o símbolo cresce um pouquinho (cerca de 4%), encolhe um pouquinho abaixo do normal e volta ao tamanho atual.
4. **Pausa:** fica montado e parado por alguns segundos.
5. **Desmontagem:** as peças se soltam e voltam a se espalhar, e o ciclo começa de novo.

- Os dois símbolos de cada página fazem o ciclo um pouco defasados, para não ficarem idênticos.
- Continuam fixos, apagados e atrás do conteúdo, sem atrapalhar a leitura nem os cliques.
- A página inicial não muda.
- Para quem ativou "reduzir movimento" no sistema, os símbolos ficam parados e montados, como hoje.

## Detalhes técnicos
- Só `src/components/BackgroundSymbols.tsx` muda; as páginas continuam passando os mesmos ícones.
- Após renderizar o ícone, um `ref` pega os elementos filhos do `<svg>` (paths, círculos, retângulos) e cada um vira uma "peça".
- Cada peça recebe um deslocamento aleatório (±40vw/±40vh), rotação aleatória e opacidade 0 no estado desmontado; a animação é feita com a Web Animations API (`element.animate`), com `transform-box: fill-box` e atraso escalonado por peça.
- O pulso é uma animação de `scale` (1 → 1.04 → 0.98 → 1) no contêiner do símbolo, após todas as peças chegarem.
- Ciclo em loop com `async/await` nas `finished` das animações; cancelado ao sair da página.
- Respeita `prefers-reduced-motion` e pausa quando a aba fica oculta. Sem bibliotecas novas.
