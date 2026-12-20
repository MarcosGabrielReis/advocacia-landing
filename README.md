# Advocacia Landing (template)

Template de landing page para advogados e escritórios de advocacia. É um site estático feito só com HTML, CSS e JavaScript puros: sem banco de dados, sem back-end e sem etapa de build. Segue a mesma organização do template `clinica-landing`.

Quando um cliente é definido, copia-se a pasta e trocam-se textos, cores, fotos, vídeo e contatos. O nome "Helena Varela" e todos os dados de contato são fictícios.

## O que o site tem

- Visual editorial: serifa grande (Instrument Serif) com palavras em itálico de destaque, texto em Instrument Sans, linhas finas em vez de cards e grade assimétrica
- Topo que ganha fundo ao rolar, some ao descer e volta ao subir; menu em tela cheia no celular
- Primeira tela com foto que se revela de baixo para cima e faixa de dados (OAB, ano, atendimento)
- **Áreas de atuação** em lista numerada que abre ("Quando procurar" e "Leve à primeira conversa"), com foto que segue o mouse no computador
- **Como funciona** em 4 etapas, com o título parado ao lado enquanto as etapas rolam, mais a lista de documentos para a primeira reunião
- **Vídeo** com capa: toca um arquivo do próprio site ou um vídeo do YouTube (carregado só depois do clique)
- **Sobre** com trajetória em linha do tempo
- Citação grande com um princípio de trabalho (no lugar de depoimentos, que a OAB desaconselha)
- **Carrossel** do escritório com botões, contador 01 / 06, arrastar com o mouse e deslizar no celular
- Perguntas frequentes, contato com formulário que abre o WhatsApp já com a mensagem montada e rodapé com o nome em letras enormes
- Dois temas (claro "papel e tinta" e escuro "azul-noite"), respeita quem prefere menos movimento e continua legível sem JavaScript

## Como ver no computador

1. Abra a pasta no VS Code.
2. Instale a extensão **Live Server** (Ritwick Dey).
3. Clique com o botão direito no `index.html` e escolha **Open with Live Server**.

As fontes, as fotos e um vídeo de demonstração já vêm na pasta: o site abre completo.

## Documentação

| Arquivo | Para que serve |
|---|---|
| [docs/GUIA-DO-TEMPLATE.md](docs/GUIA-DO-TEMPLATE.md) | Checklist para trocar de cliente, receitas, créditos das imagens e regras da OAB |
| [CLAUDE.md](CLAUDE.md) | Regras para assistentes de IA lerem antes de mexer no projeto |

## Aviso sobre publicidade da advocacia

Sites de advogados seguem o Provimento 205/2021 do Conselho Federal da OAB. O texto do template já foi escrito dentro dessas regras (tom informativo, sem preços, sem promessa de resultado, sem depoimentos). Ao adaptar para um cliente, confira a seção 5 do guia.
