# Mesa de trabalho em 3D no início da página inicial

## O que muda
A foto do topo da página inicial dá lugar a uma **cena 3D de verdade**, montada com os mesmos objetos da foto e vista do mesmo ângulo: de cima e um pouco de frente para a mesa.

Objetos da cena, nas mesmas posições da foto:
- Mesa de madeira escura com um tapete de mesa escuro
- Monitor grande ao fundo, à esquerda, e uma caixa de som branca no canto direito
- Notebook aberto no centro, com código e dois gráficos na tela
- Teclado mecânico ao fundo, à direita, e dados de RPG perto dele
- Caneca preta com o logo do GitHub
- Luminária de mesa azul no canto esquerdo
- Caderno aberto com "Euler's Identity", "Pythagorean Theorem" e um triângulo de números, com uma caneta azul
- Livro "Clean Code" sobre o caderno
- Caderno pequeno com anotações e uma lapiseira, transferidor e compasso
- Placa Raspberry Pi, cabo USB enrolado e fone de ouvido no canto inferior esquerdo
- Uma pequena planta ao fundo

Visual:
- Mesma luz azul do quarto da foto, com o brilho da tela do notebook iluminando a mesa.
- A câmera fica parada no ângulo da foto. Ao mexer o mouse, ela se move só um pouquinho, para dar sensação de profundidade. Não dá para girar a cena livremente.
- O título "Vinícius Jimenez Novack", os botões do LinkedIn e do GitHub e a transição para a mensagem de boas-vindas continuam como estão.
- No modo claro, a luz da cena fica um pouco mais clara.
- Enquanto a cena carrega, ou em aparelhos que não conseguem mostrar 3D, aparece a foto atual.

Limite: os objetos são modelados de forma simples e estilizada, então a cena lembra a foto e segue a mesma composição, mas não vai ficar idêntica a ela. Textos como os do caderno, da tela e do livro serão desenhados e aplicados nos objetos.

## Detalhes técnicos
- Instalar `three`, `@react-three/fiber@^8.18`, `@react-three/drei@^9.122` e `@types/three` (o projeto usa React 18).
- Novo `src/components/DeskScene.tsx` com `<Canvas>` carregado sob demanda com `React.lazy` em `src/pages/Index.tsx`, no lugar da `<img>` de `workspaceAsset`. A imagem atual fica como fallback no `Suspense` e quando não houver WebGL.
- Objetos montados com geometrias simples (caixas, cilindros, toros). Textos e telas usam `CanvasTexture` desenhada em código. Modelos CC0 só se acharmos algum que combine.
- Câmera em perspectiva posicionada para reproduzir o enquadramento da foto, com parallax leve ligado ao ponteiro. Respeita `prefers-reduced-motion`.
- Iluminação: ambiente azul, `pointLight` azul na luminária, `rectAreaLight` na tela do notebook e `Environment` com Lightformers locais.
- Verificação: screenshots da cena carregada nos modos claro e escuro, comparadas com a foto.
