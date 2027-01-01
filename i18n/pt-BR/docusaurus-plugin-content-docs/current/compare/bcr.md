---
title: "Migrar do BCR para o CallVault"
description: "Como migrar do BCR para o CallVault, o que muda e para quem é melhor ficar no BCR. Informações conferidas em 26 de dezembro de 2026."
sidebar_label: "BCR"
sidebar_position: 4
topics: [comparação, migração]
---

# Migrar do BCR para o CallVault

Basic Call Recorder: um gravador de código aberto para celulares com root ou firmware personalizado. As informações sobre ele vêm <a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">da própria página dele</a>, verificada pela última vez em 26 de dezembro de 2026. Os preços e a comparação mais ampla estão no [site do CallVault](https://callvault.aoneahsan.com/compare/bcr).

## Vale a pena migrar? {#should-you-move}

Fique no BCR se um destes for o seu caso:

- Seu celular tem root ou firmware personalizado: o BCR trabalha nesse nível, e o CallVault funciona como um app comum.
- Você quer um app sem nenhuma permissão de rede. O README dele diz que ele não acessa e nunca acessará a rede.
- Você quer ler o código-fonte: ele é GPL-3.0.

Migre se estes pontos importarem mais para você:

- Funciona em um celular de fábrica, sem root.
- Backup privado opcional e uma biblioteca web, o que um app sem acesso à rede não pode oferecer.
- O CallVault pode importar de uma pasta compatível com o BCR, então você pode usar os dois.

## Como migrar? {#how-do-you-move}

1. [Instale o CallVault](/getting-started/install) e grave uma chamada real. Ouça-a antes de mudar qualquer outra coisa. O que o CallVault ouve depende do seu celular.
2. Deixe as gravações do BCR onde estão até que essa chamada de teste soe bem.
3. Para trazer as gravações antigas, [aponte o CallVault para a pasta em que elas estão](/user-guide/recording#import-from-another-recorder). O CallVault lê esses arquivos e nunca os altera. Ele foi feito pensando nos gravadores dos fabricantes de celulares e nos compatíveis com o BCR, e não testamos os arquivos do BCR, então experimente um primeiro.

## Quais são as diferenças? {#how-do-they-differ}

| O que faz | CallVault | BCR |
|---|---|---|
| Grava chamadas telefônicas no Android | Sim | Sim (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) |
| Começa a gravar sozinho | Sim | Sim (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) |
| Grava chamadas do WhatsApp e outras pela internet | Não | Não informado no site deles |
| A outra pessoa fica clara sem o viva-voz | Em parte | Não informado no site deles |
| Anuncia a gravação na chamada | Não | Não informado no site deles |
| Funciona sem fazer root no celular | Sim | Não (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) |
| Instala pelo Google Play | Não | Não informado no site deles |
| Diz que as gravações ficam no celular | Sim | Sim (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) |
| Copia as gravações para fora do celular | Sim | Não (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) |
| Reproduz as gravações em uma biblioteca web | Sim | Não informado no site deles |
| Importa gravações feitas por outros apps | Sim | Não informado no site deles |
| Escreve uma transcrição da chamada | Não | Não informado no site deles |
| Sem anúncios de terceiros | Sim | Não informado no site deles |
| Código aberto | Não | Sim (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) |

[Próxima comparação: CallVault ou Phone by Google](/compare/phone-by-google)
