# Etiquetas de kombucha

Aplicativo (página web instalável) que gera etiquetas 50 × 30 mm de kombucha para a impressora Niimbot B1.

Endereço: https://trannin01.github.io/etiquetas-kombucha/

## Instalar no iPhone

1. Abra o endereço no **Safari**.
2. Toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.
3. Abra pelo ícone. Depois da primeira vez, funciona sem internet.

## Usar

1. Escolha o sabor, a data de produção e o estilo.
2. Toque em **Salvar etiqueta** e em **Salvar Imagem** (vai para as Fotos).
3. No app Niimbot, crie uma etiqueta 50 × 30 mm, toque em **Imagem**, escolha a foto e estique até ocupar a etiqueta inteira.

Em **Ajustes** dá para mudar preço, nome, chave Pix, telefone, trocar o QR Code Pix e adicionar sabores novos. Tudo fica guardado no próprio celular.

## Arquivos

- `index.html`: o aplicativo inteiro.
- `sw.js`: guarda o aplicativo no celular para abrir sem internet. Ao mudar algo, suba o número em `APP` (`kb-app-1` → `kb-app-2`).
- `manifest.webmanifest` e `icon-*.png`: nome e ícone na tela inicial.
