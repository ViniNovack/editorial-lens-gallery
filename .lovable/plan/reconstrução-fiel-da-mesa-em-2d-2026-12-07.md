# Reconstrução fiel da mesa em 2D

## Objetivo
Substituir a mesa 3D simplificada por uma composição 2D em camadas, praticamente igual à imagem original. Nesta etapa, a prioridade é a aparência: **sem novas animações, montagem, desmontagem ou movimento entre objetos**.

## Direção visual
Usar os próprios pixels da imagem original, recortando seus objetos, em vez de redesenhá-los com formas simples ou gerar uma nova interpretação da mesa. Assim, preservamos perspectiva, materiais, iluminação azul, sombras e detalhes visíveis.

A imagem escura enviada e a imagem clara já usada na página serão as referências de seus respectivos modos. Elas têm diferenças de enquadramento e objetos; cada composição terá seus próprios recortes, sem forçar uma a coincidir com a outra.

## Construção, objeto por objeto
1. **Ambiente:** parede, tampo com veios de madeira, tapete e suporte sob o monitor.
2. **Equipamentos:** monitor ao fundo; notebook com bordas, teclado, código e dois gráficos; teclado externo; mouse e equipamento branco no canto direito.
3. **Objetos de estudo:** caderno aberto com Identidade de Euler, Teorema de Pitágoras e triângulo numérico; caneta azul; livro *Clean Code*, incluindo capa, lombada e páginas; caderno menor com anotações e caneta escura; compasso e transferidor.
4. **Acessórios:** caneca com símbolo do GitHub, luminária, dados com suas marcações, placa de computação e conectores, cabos, fone de ouvido e planta ao fundo.

Separar as partes visíveis em imagens transparentes com contornos cuidadosos, mantendo a ordem das sobreposições da foto. Objetos que se encostam poderão compartilhar uma camada quando isso evitar perda de detalhes; não prometer separação perfeita antes de conferir os recortes.

## Composição e profundidade
- Montar as camadas sobre uma mesma área de referência, mantendo posições, proporções e ângulo da foto.
- Preservar sombras e reflexos existentes; evitar sombras artificiais que mudem a aparência original.
- Preparar o fundo sob os objetos recortados apenas onde necessário. Qualquer preenchimento será limitado às regiões escondidas, sem regenerar textos, logotipos ou objetos visíveis.
- A profundidade virá inicialmente das sobreposições e da iluminação da própria imagem. Movimento e reconstrução de partes ocultas para animações ficam para uma próxima etapa.
- Manter o nome centralizado, os links sociais, o menu e a seção de boas-vindas; ajustar apenas o necessário para acomodar a composição.

## Conferência antes de concluir
- Comparar a composição montada com cada imagem de referência, incluindo recortes ampliados da tela, fórmulas, livro, caneca e eletrônicos.
- Verificar ausência de contornos serrilhados, halos, objetos duplicados, frestas ou sombras cortadas.
- Conferir os modos claro e escuro no computador e no celular, sem esticar a imagem e com enquadramento que priorize notebook, caderno e livro em telas estreitas.
- Entregar esta versão estática para sua avaliação **antes de propor as animações**.

## Detalhes técnicos
- Substituir o uso de `DeskScene` na página inicial por um componente 2D com camadas de imagem e coordenadas proporcionais à referência.
- Remover dessa página a detecção de WebGL e a dependência da renderização 3D. Usar a imagem original como alternativa durante o carregamento.
- Manter todas as camadas sob a mesma transformação de enquadramento; desativar o deslocamento atual pelo mouse nesta etapa para avaliar a fidelidade sem movimento.
- Armazenar os recortes pelo fluxo de assets do projeto, carregar apenas o conjunto do tema ativo e atualizar a regra de arquitetura em `AGENTS.md`.

## Limite importante
Recortar a imagem preserva os detalhes visíveis, mas não revela partes escondidas atrás de outros objetos. A meta desta etapa é uma composição estática fiel; essas partes só precisarão ser reconstruídas se as futuras animações as expuserem.
