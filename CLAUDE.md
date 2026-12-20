# CLAUDE.md

Instruções para assistentes de IA que trabalham neste projeto (Claude Code, Trae, Claude no chat, etc.). Leia este arquivo antes de alterar qualquer coisa.

## O projeto

Template de landing page para advogados e escritórios de advocacia. Site estático de uma página, feito com HTML, CSS e JavaScript puros. Não há banco de dados, back-end, framework, npm nem etapa de build. Quando um cliente é definido, o projeto é copiado e só o conteúdo muda (textos, cores, imagens, vídeo, contatos).

O nome "Helena Varela", a OAB, o endereço e a trajetória são **fictícios**.

## Como trabalhar

- Idioma: português do Brasil, tanto nos textos do site quanto nos comentários.
- Quem desenvolve ainda está aprendendo alguns assuntos de front-end. Explique cada mudança passo a passo: em qual arquivo, em qual trecho e por quê.
- Faça mudanças pequenas e pontuais. Não reescreva arquivos inteiros sem que seja pedido.
- Antes de uma mudança grande (nova seção, mudança de estrutura), descreva o plano e espere confirmação.
- O projeto é versionado com Git (GitHub). Só faça `git commit` ou `git push` quando o desenvolvedor pedir.

## Estrutura

```
index.html                  Página única
assets/css/fonts.css        @font-face das fontes locais
assets/css/variables.css    Cores dos dois temas, fontes, tamanhos, espaçamentos
assets/css/base.css         Reset, botões, links, rótulos e animações de entrada
assets/css/components.css   Estilo de cada bloco, na ordem da página
assets/js/js-ativo.js       Marca a página com a classe "js" (carregado no head)
assets/js/main.js           Menu, topo, revelar, parallax, prévia das áreas, carrossel, vídeo, formulário
assets/fonts/               Fontes .woff2 (já incluídas)
assets/img/                 Imagens WebP e favicon.svg
assets/video/               Vídeo de apresentação (.mp4)
docs/                       Documentação
```

Ordem de carregamento do CSS no `<head>`: `fonts.css`, `variables.css`, `base.css`, `components.css`.

## Regras

1. Somente HTML, CSS e JavaScript puros. Sem frameworks, bibliotecas, CDN, npm ou Google Fonts.
2. Nada carregado de fora: fontes em `assets/fonts`, imagens em `assets/img`, vídeo em `assets/video`, ícones como SVG dentro do HTML. **Única exceção:** vídeo do YouTube, que só é carregado (em `youtube-nocookie.com`) depois que a pessoa clica em "Assistir".
3. Sem `style="..."` nas tags e sem código dentro de `<script>` no HTML. Mudar estilo pelo JavaScript só com `elemento.style.setProperty` (usado no parallax e na prévia das áreas).
4. Cores, fontes e espaçamentos sempre por variáveis, definidas em `variables.css`. Não colocar cores fixas nos componentes. Os dois temas (`claro` e `escuro`) precisam continuar funcionando: ao criar uma cor nova, defina nos dois blocos. As seções escuras usam as variáveis `--inv-*` através da classe `secao--escura`.
5. As variáveis terminadas em `-rgb` guardam só os três números da cor. Se mudar a cor, mude o `-rgb` junto.
6. Classes no padrão BEM e em português: `bloco__elemento--modificador`.
7. CSS mobile-first: o estilo base vale para o celular e `@media (min-width: 640px | 960px)` ajusta telas maiores.
8. Não usar `!important` (única exceção: o bloco de movimento reduzido em `base.css`).
9. HTML semântico, um único `h1`, títulos em ordem.
10. Toda imagem com `width` e `height`, e `loading="lazy"` quando está fora da primeira tela. Imagens que ilustram o texto ao lado usam `alt=""`; as demais têm `alt` descritivo.
11. Ícones decorativos com `aria-hidden="true"`. O botão do menu mantém `aria-expanded`, `aria-label` e `aria-controls`.
12. Animações só existem com a classe `js` no `<html>` (`.js .classe { ... }`) e respeitam `prefers-reduced-motion`.
13. Blocos que aparecem ao rolar usam `revelar`; imagens que se revelam de baixo para cima ficam dentro de `.mascara`. Não aplicar `revelar` em elementos mais altos que uma tela.
14. Imagens em WebP, nome em minúsculas e sem espaços.
15. Links que abrem outra aba usam `target="_blank"` com `rel="noopener noreferrer"`.
16. Ícones ficam no `<svg class="sprite">` do começo do `<body>` e são reutilizados com `<use href="#icone-...">`.
17. JavaScript com `const` e `let` (nunca `var`) e funções pequenas, de um único propósito.
18. Nunca colocar senhas, tokens ou chaves no código.
19. Não apagar nem renomear arquivos de `assets/img`, `assets/fonts` ou `assets/video` sem pedido.
20. **Publicidade da advocacia (Provimento 205/2021 da OAB).** Nunca escrever: valores de honorários, "consulta gratuita", descontos, promessa ou garantia de resultado, citação de casos ou vitórias, "o melhor advogado" ou comparação com colegas, urgência do tipo "vagas limitadas", símbolos da OAB. Não incluir depoimentos de clientes nem avaliações do Google sem o desenvolvedor pedir e confirmar com o cliente. Nome e número da OAB precisam aparecer.

## Como verificar

Não há testes automatizados. Depois de qualquer mudança:

1. Abra o `index.html` com o Live Server.
2. Confira em tela larga e no modo celular (F12, depois Cmd + Option + M no Mac ou Ctrl + Shift + M no Windows).
3. Teste os dois temas (troque `data-tema` na tag `<html>`).
4. Abra e feche uma área de atuação e uma pergunta frequente, passe pelo carrossel (botões e arrastando) e clique em "Assistir".
5. Console (F12) sem erros em vermelho e aba Network sem 404.

## Onde está a documentação

- `docs/GUIA-DO-TEMPLATE.md`: checklist para trocar de cliente, receitas, créditos das imagens e regras da OAB.
