---
title: "O pipeline de sincronização"
description: "Uma gravação do CallVault pode ser usada assim que a chamada termina. Cada faixa tem seu próprio backup, com novas tentativas a intervalos maiores e checksum conferido."
sidebar_position: 1
topics: [arquitetura, pipeline, máquina de estados, sincronização]
keywords: [sync pipeline, state machine, retry backoff, offline first pipeline]
---

# O pipeline de sincronização

Uma gravação pode ser usada no momento em que a chamada termina. O backup acontece depois, em segundo plano, e cada etapa dele fica visível em uma só tela.

## Como uma gravação avança {#how-a-recording-moves}

```mermaid
stateDiagram-v2
    [*] --> RECORDED
    RECORDED --> PENDING_UPLOAD
    PENDING_UPLOAD --> UPLOADING
    UPLOADING --> UPLOADED
    UPLOADED --> SYNCING
    SYNCING --> SYNCED
    SYNCED --> [*]

    UPLOADING --> PENDING_UPLOAD: falha temporária, nova tentativa após espera
    SYNCING --> UPLOADED: falha temporária, nova tentativa após espera
```

Esses são os seis estados que o CallVault de fato guarda para uma gravação, e eles seguem essa ordem. **Gravada** significa que o arquivo está no celular. **Envio pendente** significa que ela espera a vez. **Enviada** significa que o áudio chegou aos servidores do CallVault como arquivo privado. **Sincronizada** significa que os detalhes da chamada também foram espelhados, e a gravação está concluída.

Nada disso acontece enquanto o backup privado na nuvem está desativado. Os envios usam Wi-Fi por padrão, e uma configuração no mesmo lugar permite dados móveis.

## Cada faixa avança por conta própria {#each-track-moves-on-its-own}

Uma chamada costuma ter várias faixas, e o pipeline trata cada uma separadamente. Uma faixa fica com envio pendente, depois enviando, depois enviada, depois sincronizada, e uma faixa que parou de vez está com **falha**. A gravação chega a Sincronizada quando todas as faixas dela chegaram, e por isso uma chamada pode continuar em Enviando enquanto uma faixa já terminou.

## Novas tentativas e espera {#retry-and-backoff}

Uma queda de conexão não custa nada a você. Um problema breve no servidor também não. A faixa volta uma etapa e é tentada de novo após esperas cada vez maiores, com contadores separados para o envio e para os detalhes. Uma conexão instável costuma se resolver sozinha, sem você fazer nada.

## O que para, e por quê {#what-stops-and-why}

Algumas falhas não valem tentativas para sempre. A mais comum é o tamanho: o CallVault verifica um arquivo com o [limite de 100 MB por arquivo](/user-guide/sync-backup#the-100-mb-per-file-cap) *antes* de começar o envio, então uma gravação grande demais nunca é enviada. Ela fica no celular com o motivo indicado e aparece em **Requerem atenção**, na [Situação do backup e da sincronização](/user-guide/sync-backup#sync-health), que é uma lista naquela tela, não um estado da gravação. Só a cópia na nuvem é deixada de lado; a gravação em si está onde sempre esteve. Leia o motivo antes de tentar de novo.

## O que acontece com a cópia do celular {#what-happens-to-the-phone-copy}

O CallVault nunca remove uma gravação do celular antes que ela esteja sincronizada e com o checksum conferido. Essa regra vale seja qual for sua escolha.

O que você escolhe é por quanto tempo o celular guarda uma cópia depois disso, em **Configurações → Manter arquivos locais**:

- **Manter todas as gravações neste aparelho**, que nunca remove nada.
- **Remover do aparelho depois de sincronizar**, o padrão.
- **Manter por 7 dias após a sincronização**.
- **Manter por 30 dias após a sincronização**.

## Onde você acompanha {#where-you-watch-it}

Abra **Configurações → Armazenamento e sincronização → Situação do backup e da sincronização**, ao lado da chave **Backup privado na nuvem**. Ela mostra a fila, as novas tentativas, uma linha para cada celular que você usa e a lista **Requerem atenção**, onde tudo o que parou espera com o motivo indicado.

## Conclua a próxima etapa {#complete-the-next-step}

[Backup privado na nuvem](/user-guide/sync-backup) explica como ativar a chave e o que seu plano permite.
