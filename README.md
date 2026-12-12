# Etiquetas de kombucha

Aplicativo (página web instalável) que gera etiquetas 50 × 30 mm de kombucha para a impressora Niimbot B1.

Endereço: https://trannin01.github.io/etiquetas-kombucha/

## Instalar no iPhone

1. Abra o endereço no **Safari**.
2. Toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.
3. Abra pelo ícone. Depois da primeira vez, funciona sem internet.

## Usar

Escolha o sabor, a data de produção e o estilo. Depois:

### Imprimir direto (Bluetooth)

1. No iPhone, abra o app pelo navegador **Bluefy** (grátis na App Store). O Safari não tem Bluetooth para páginas web.
   No Android ou no computador, o Chrome serve.
2. Ligue a Niimbot B1 e toque em **Imprimir na Niimbot**.
3. Escolha a quantidade e toque em **Imprimir**. Na primeira vez, escolha a **B1** na lista.

No iPhone, o botão **Imprimir direto** do Safari tem **Abrir no Bluefy**, que já leva os ajustes (preço, Pix, sabores). Marcando **Ao abrir pelo ícone, ir direto para o Bluefy**, o ícone da tela de início pula sozinho para o Bluefy (link `bluefy://open?url=...`).

### Pelo app Niimbot

1. Toque em **Salvar etiqueta** e em **Salvar Imagem** (vai para as Fotos).
2. No app Niimbot, crie uma etiqueta 50 × 30 mm, toque em **Imagem**, escolha a foto e estique até ocupar a etiqueta inteira.

Em **Ajustes** dá para mudar preço, nome, chave Pix, telefone, trocar o QR Code Pix e adicionar sabores novos. Tudo fica guardado no próprio celular.

## Arquivos

- `index.html`: o aplicativo inteiro.
- `lib/niimbluelib-0.50.0.min.js`: biblioteca aberta [niimbluelib](https://github.com/MultiMote/niimbluelib) (MIT) que conversa com a impressora por Bluetooth.
- `sw.js`: guarda o aplicativo no celular para abrir sem internet. Ao mudar algo, suba o número em `APP` (`kb-app-1` → `kb-app-2`).
- `manifest.webmanifest` e `icon-*.png`: nome e ícone na tela inicial.
