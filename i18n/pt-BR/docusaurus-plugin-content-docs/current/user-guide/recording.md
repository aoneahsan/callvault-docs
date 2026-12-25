---
title: "Gravar suas chamadas"
description: "O CallVault grava pelo microfone do celular e pode importar gravações do gravador do próprio aparelho ou de um compatível com o BCR, marcadas com a origem."
sidebar_position: 1
topics: [gravação, captura, microfone, bcr, faixas]
keywords: [record calls android, both sides call recording, mic recording, bcr folder watch]
---

# Gravar suas chamadas

O CallVault grava pelo microfone do celular e pode importar gravações que outro gravador já fez. A lista, a busca, as notas e o backup são iguais nos dois casos. Só muda a forma como o áudio chegou ao celular.

:::note
As leis sobre gravação variam; obter o consentimento exigido onde você está é sua responsabilidade. Estas são informações gerais, não aconselhamento jurídico.
:::

## Por que a captura depende do aparelho {#why-capture-is-device-dependent}

Um app Android comum não consegue ler o áudio da chamada na rede telefônica, prometa o que prometer. O CallVault grava pelo microfone do celular, então o seu lado é a parte confiável, e a outra pessoa só fica tão clara quanto o alto-falante do celular permitir. Uma configuração opcional liga o viva-voz quando uma chamada começa. Os resultados dependem do celular.

## A gravação pelo microfone {#the-microphone-path}

Esta é a forma padrão e não exige nada incomum do celular. Uma chamada começa, o CallVault grava, e a gravação termina quando a chamada termina. Um aviso aparece dentro do app, e uma notificação persistente continua visível o tempo todo. O CallVault não anuncia a gravação para a outra pessoa.

Duas coisas a interrompem, e as duas são regra do Android, não defeito. Depois de uma reinicialização ou parada forçada, o Android não deixa um app iniciar a captura do microfone em segundo plano, então o CallVault avisa para você abri-lo de novo. E uma gravação que parece ter saído em silêncio é sinalizada, não guardada sem aviso.

## Faça uma chamada de teste e depois decida {#make-one-test-call-then-decide}

Nada nesta página diz o que o seu celular vai fazer. Uma chamada real diz.

Grave uma e ouça. Se os dois lados estiverem claros o bastante, a gravação pelo microfone serve para você, e está pronto. Se a voz da outra pessoa estiver baixa, ative a opção do viva-voz e tente de novo. Continua baixa, e o fabricante do celular inclui um gravador próprio? Esse gravador pode alcançar um áudio que um app comum não consegue, porque foi o fabricante que o criou e ele tem permissão para isso, e a próxima seção é para você.

## Importe de outro gravador {#import-from-another-recorder}

Se o gravador do fabricante do seu celular se sair melhor, ou se você usa um compatível com o BCR, aponte o CallVault para a pasta em que esse gravador salva. O CallVault importa cada arquivo novo que encontra ali. Ele lê esses arquivos. Nunca modifica nem substitui seu gravador. Uma importação estéreo é separada nos canais reais.

Uma importação também pode trazer o nome de um contato, quando o gravador que a fez salvou um. Essa é a única forma de um nome chegar ao CallVault, que nunca lê sua agenda e nunca pede para ler.

Vem de um app específico? [Migrar para o CallVault de outro gravador](/compare) tem um guia passo a passo para cada um de 11 gravadores e diz para quem é melhor ficar onde está.

## O que os rótulos significam {#what-the-labels-mean}

Cada faixa traz a origem que o CallVault de fato encontrou. Uma faixa nunca é rotulada como “quem ligou” ou “outra pessoa” sem que isso esteja verificado, e por isso algumas faixas aparecem como um canal, e não como uma pessoa.

Quando uma chamada tem pelo menos duas faixas audíveis com os arquivos ainda no celular, você pode pedir uma gravação combinada: uma única mixagem reproduzível, feita a pedido. Uma chamada com uma só faixa não tem gravação combinada, e nada na tela finge o contrário. Leia os rótulos antes de julgar o resultado.

## O que é registrado em cada chamada {#what-gets-captured-for-each-call}

Junto com o áudio, o CallVault guarda os detalhes da chamada: o número, a direção, quando começou, quanto durou, qual chip foi usado, o formato do áudio e o tamanho do arquivo. [Camada de dados](/architecture/data-layer) traz a lista completa. Uma nota que você escreve também fica guardada com a chamada, assim como o nome de um contato que veio com um arquivo importado. Depois, a gravação entra no [pipeline de sincronização](/architecture/pipeline), mas só se você entrou na conta e ativou o backup privado na nuvem.

## Conclua a próxima etapa {#complete-the-next-step}

Ouviu o que precisava? [Reprodução e exportação](/user-guide/playback) trata das faixas e da mixagem combinada. Ouviu um problema? [Solução de problemas](/reference/troubleshooting) trata do caso em que o outro lado sai muito baixo.

Ainda não instalou? [Primeiros passos com o CallVault](/getting-started) trata do APK, do checksum dele e das permissões de que a gravação precisa.
