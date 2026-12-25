---
title: "Camada de dados: primeiro o banco do celular"
title_meta: "Camada de dados: o celular primeiro"
description: "O banco de dados do próprio celular é a fonte da verdade do CallVault. Com o backup privado na nuvem ativado, cada gravação e os detalhes dela também ficam no servidor."
sidebar_position: 2
topics: [arquitetura, dados, sqlite, armazenamento, backup]
keywords: [callvault data model, drift sqlite, where are recordings stored, private cloud backup]
sidebar_label: Camada de dados
---

# Camada de dados

O CallVault guarda suas gravações em dois lugares, no máximo, e o segundo é opcional.

```mermaid
flowchart LR
    A["Celular<br/>banco de dados SQLite local<br/><i>fonte da verdade</i>"] -->|detalhes da chamada| B["Servidores do CallVault<br/>restrito à conta<br/><i>quem, quando, quanto durou</i>"]
    A -->|arquivo de áudio| C["Servidores do CallVault<br/>arquivos privados<br/><i>a gravação</i>"]
    B -.->|seus próprios registros| D["Biblioteca web"]
    C -.->|reproduz o que tem backup| D
```

## No celular, a fonte da verdade {#on-the-phone-the-source-of-truth}

O celular guarda um banco de dados SQLite local, e ele é a cópia que vale. Uma gravação é criada ali, uma nota ou um favorito é salvo ali primeiro, e a biblioteca inteira continua funcionando sem nenhuma conexão de rede. Ele guarda os detalhes de cada chamada: o número, a direção, quando começou, quanto durou, qual chip foi usado, o formato do áudio e o tamanho do arquivo, além das suas notas e dos favoritos, e um pequeno conjunto de configurações, como aparência, idioma e a preferência de enviar só por Wi-Fi. O nome de um contato também é guardado quando uma gravação importada trouxe um; o CallVault nunca lê sua agenda.

Sem conta, nada passa deste ponto. Até 100 gravações ficam no celular sem uma conta e, ao chegar a 100, novas gravações são pausadas, enquanto tudo o que já está lá continua disponível para reproduzir, buscar e exportar. Entrar com o Google remove o limite de quantidade.

## Os detalhes da chamada, com o backup ativado {#the-call-details-once-backup-is-on}

Os detalhes de cada gravação são espelhados nos servidores do CallVault e restritos à sua conta. Não há áudio ali. São apenas os fatos sobre uma chamada, que já são sensíveis por si, e por isso são restritos à conta exatamente como o áudio.

## O áudio, com o backup ativado {#the-audio-once-backup-is-on}

Os arquivos de áudio vão para os servidores do CallVault em arquivos privados que só você e um administrador do CallVault podem acessar. Não há links públicos para nenhum deles. O CallVault verifica cada arquivo com o [limite de 100 MB por arquivo](/user-guide/sync-backup#the-100-mb-per-file-cap) antes do envio e exclui o arquivo armazenado quando você exclui a gravação de todos os lugares. Seu uso da nuvem é somado a partir do que está de fato armazenado, então o espaço volta na próxima leitura.

## Por que a separação {#why-the-split}

Manter o áudio separado dos detalhes da chamada permite que a biblioteca web funcione só com a cópia na nuvem, enquanto o celular guarda a cópia que vale, disponível sem conexão. Veja no [pipeline de sincronização](/architecture/pipeline) como uma gravação passa de um para o outro.

## Conclua a próxima etapa {#complete-the-next-step}

Leia [Backup privado na nuvem](/user-guide/sync-backup) para saber o que seu plano limita, ou [Segurança e privacidade](/architecture/security-privacy) para saber quem pode acessar o quê.
