# Guia do template de advocacia

Este guia explica como transformar o template num site real de um cliente. Leia na ordem na primeira vez.

## 1. Mapa rápido

| O que você quer mudar | Onde |
|---|---|
| Textos, nome, OAB, contatos | `index.html` |
| Cores, fontes, tamanhos | `assets/css/variables.css` |
| Visual de um bloco específico | `assets/css/components.css` (blocos na ordem da página) |
| Fotos | `assets/img/` |
| Vídeo | `assets/video/` ou um ID do YouTube no `index.html` |
| Comportamentos (carrossel, menu, formulário) | `assets/js/main.js` |

## 2. Checklist para um cliente novo

1. Copie a pasta inteira `advocacia-landing` e renomeie (por exemplo `advocacia-silva`).
2. No `index.html`, procure e troque **todas** as ocorrências de:
   - `Helena Varela` (nome; aparece no topo, no título, no Sobre, na citação e no rodapé)
   - `OAB/SP 000.000`
   - `5547992071550` (WhatsApp em formato internacional, só números; aparece 3 vezes)
   - `(47) 99207-1550`, `contato@exemplo.com.br`
   - `Av. Paulista, 1000` (endereço; troque também o link do Google Maps)
   - `Universidade Modelo` e os anos da trajetória
3. No `<head>`: `<title>`, `<meta name="description">` e `theme-color`.
4. Áreas de atuação: ajuste as 6 (veja a receita 4.2).
5. Fotos: substitua as de banco pelas do cliente (seção 3).
6. Vídeo: troque pelo do cliente ou apague a seção (receita 4.4).
7. Cores: se o cliente tiver identidade visual, ajuste `variables.css` (receita 4.1).
8. Nome do rodapé: se o nome tiver tamanho bem diferente, ajuste `--titulo-gigante` em `variables.css`.
9. Favicon: edite as letras `HV` em `assets/img/favicon.svg`.
10. Releia a seção 5 (regras da OAB) com o texto final.
11. **Checagem de sobras:** no VS Code, `Cmd + Shift + F` (Mac) e procure por `Helena`, `Varela`, `000.000`, `99207`, `exemplo`, `Modelo`. Não pode sobrar nada.

## 3. Fotos

### 3.1. Tamanhos usados

| Arquivo | Onde aparece | Proporção | Largura sugerida |
|---|---|---|---|
| `hero.webp` | Primeira tela | qualquer (é recortada em 4:5) | 1600 a 1800 px |
| `sobre.webp` | Sobre | retrato, 3:4 ou 2:3 | 1000 px |
| `area-1` a `area-6.webp` | Dentro de cada área | 16:9 | 900 px |
| `escritorio-1` a `escritorio-6.webp` | Carrossel | 3:2 (o `escritorio-6` é em pé, 2:3) | 1200 a 1400 px |
| `video-capa.webp` | Capa do vídeo | 16:9 | 1600 px |

Para converter e reduzir, use o **squoosh.app** (roda no navegador): formato WebP, qualidade 70 a 75. Ao trocar uma foto, atualize `width` e `height` da tag `<img>` com o tamanho real do arquivo.

Se o rosto ficar cortado na primeira tela, ajuste `object-position` em `.hero__imagem` no `components.css` (o padrão é `47% 30%`: o primeiro número move para os lados, o segundo para cima e para baixo).

### 3.2. Créditos das fotos de demonstração

Todas vêm do **Unsplash** (licença livre, uso comercial permitido, crédito não obrigatório). Mesmo assim, num site entregue a cliente o ideal é usar fotos reais do advogado e do escritório.

| Arquivo | Fotógrafo |
|---|---|
| hero | Fotos |
| sobre | Jakub Żerdzicki |
| area-1, area-5, area-6, video-capa | Vitaly Gariev |
| area-2 | Gabrielle Henderson |
| area-3 | Amina Atar |
| area-4 | Amy Hirschi |
| escritorio-1 | Giammarco Boscaro |
| escritorio-2 | Clarisse Meyer |
| escritorio-3 | Alex Block |
| escritorio-4 | Nastuh Abootalebi |
| escritorio-5 | Ilya Semenov |
| escritorio-6 | enrico bet |

O vídeo `apresentacao.mp4` é um clipe de demonstração do **Mixkit**. Os clipes do Mixkit têm licenças diferentes entre si: use-o só para mostrar o template e troque pelo vídeo do cliente antes de publicar.

## 4. Receitas

### 4.1. Trocar as cores

Em `variables.css`, no bloco `[data-tema="claro"]`:

- `--cor-fundo`: fundo do papel
- `--cor-superficie`: fundo da seção "Como funciona" e do formulário
- `--cor-texto` e `--cor-texto-suave`
- `--cor-linha`: as linhas finas
- `--cor-destaque`: palavras em itálico, números das etapas, botão ao passar o mouse

As variáveis `--inv-*` são as cores das seções escuras (vídeo e contato). Regra prática: 90% neutros e só **uma** cor de destaque.

Para o site todo escuro, troque `data-tema="claro"` por `data-tema="escuro"` na tag `<html>`.

### 4.2. Adicionar, tirar ou mudar uma área de atuação

Cada área é um bloco `<details class="area revelar">`. Para adicionar, copie um bloco inteiro (do `<details` até o `</details>`), cole logo abaixo e troque:

- o número (`area__numero`)
- o título e a chamada
- a imagem (`area-7.webp`, com `width` e `height` corretos)
- os dois textos ("Quando procurar" e "Leve à primeira conversa")

Para tirar, apague o bloco inteiro e renumere os seguintes. Ajuste também as opções do campo "Assunto" do formulário.

### 4.3. Fotos do carrossel

Cada foto é um `<figure class="carrossel__item">`. Copie um, troque a imagem, o `alt` e a legenda. O contador (01 / 06) se ajusta sozinho. Foto em pé: acrescente a classe `carrossel__item--estreito`.

### 4.4. Vídeo

O bloco `<div class="video__quadro" data-video ...>` aceita duas fontes:

- **Arquivo do site:** `data-video-arquivo="assets/video/apresentacao.mp4"`. Use MP4 (H.264), de preferência com menos de 15 MB. Vídeo curto de 1 a 2 minutos funciona melhor.
- **YouTube:** apague `data-video-arquivo` e coloque `data-video-youtube="ID"`. O ID é o trecho depois de `v=` no link (em `youtube.com/watch?v=abc123XYZ`, o ID é `abc123XYZ`). Nada do YouTube carrega antes do clique, e o player usa o domínio sem cookies.

Troque também a duração em `<span class="video__duracao">` e a capa `video-capa.webp`.

Sem vídeo? Apague a `<section class="secao secao--escura video">` inteira.

### 4.5. Formulário de contato

O formulário **não envia nada para servidor**: ao clicar em "Continuar no WhatsApp", ele monta a mensagem com nome, assunto e texto e abre o WhatsApp do escritório. O número fica em `data-whatsapp="5547992071550"` na tag `<form>`. Se um dia o cliente quiser receber por e-mail, é preciso um serviço de formulários (Formspree, Netlify Forms), e isso deve ser combinado antes.

### 4.6. Fontes

As três fontes (Instrument Serif normal e itálica, Instrument Sans variável) já estão em `assets/fonts`, com licença livre (SIL Open Font License). Para trocar, baixe os `.woff2` da nova fonte, ajuste `fonts.css` e os nomes em `--fonte-titulo` e `--fonte-base`. Combinações que funcionam bem: Fraunces + Hanken Grotesk, Newsreader + Geist, Cormorant Garamond + Manrope. Evite Playfair + Montserrat, que deixa o site com cara de modelo pronto.

## 5. Regras de publicidade da OAB (Provimento 205/2021)

**Obrigatório:** nome do advogado ou da sociedade e número de inscrição na OAB.

**Pode:**
- Fotos do advogado e do escritório, logotipo próprio
- Títulos e formação verdadeiros e comprováveis
- Conteúdo informativo, perguntas frequentes, artigos
- Telefone, e-mail, WhatsApp, redes sociais e endereço

**Não pode:**
- Valores de honorários, formas de pagamento, "consulta gratuita", descontos
- Prometer ou sugerir resultado ("ganhe sua causa", "garantimos")
- Citar casos concretos, decisões obtidas ou números de vitórias
- Linguagem de venda e autoengrandecimento ("o melhor", "o mais experiente da cidade") ou comparação com colegas
- Urgência comercial ("vagas limitadas", "só hoje")
- Ostentação (carros, viagens, bens de luxo)
- Símbolos ou logotipo da OAB

**Depoimentos e avaliações do Google:** o provimento não os cita nominalmente, mas esbarram na proibição de mostrar resultados e casos concretos. O template não os usa: no lugar, há uma citação com um princípio de trabalho. Só inclua depoimentos se o cliente pedir e assumir a decisão.

**Tom:** discreto, informativo e didático. Chamadas neutras como "Agendar uma conversa" e "Fale com o escritório".

Texto completo: <https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021>

## 6. Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| Imagem não aparece | Nome diferente do código, extensão duplicada ou pasta errada | F12, aba Network, procure o 404 |
| Fonte diferente do esperado | Nome do `.woff2` diferente do `fonts.css` | Aba Network, filtro Font |
| Vídeo não toca no iPhone | Formato diferente de MP4 H.264 | Converta o vídeo (o HandBrake faz isso de graça) |
| Nome do rodapé sai da tela ou fica curto | Nome com tamanho diferente de "Helena Varela" | Ajuste `--titulo-gigante` em `variables.css` |
| Animações não aparecem | O computador está com "reduzir movimento" ligado | Comportamento esperado: o site respeita essa preferência |
