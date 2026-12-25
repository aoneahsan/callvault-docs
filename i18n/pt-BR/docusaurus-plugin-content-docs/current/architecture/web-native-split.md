---
title: "Uma base de código, duas compilações"
description: "O CallVault gera um gravador Android nativo e um painel web a partir de uma só base de código em Flutter, com o código exclusivo do aparelho fora da versão web."
sidebar_position: 4
topics: [arquitetura, flutter, web, compilação]
keywords: [flutter web and native, one codebase two builds, dart io web split]
---

# Uma base de código, duas compilações

O CallVault é uma única base de código em Flutter que gera dois produtos bem diferentes:

```mermaid
flowchart TB
    src["Base de código Flutter compartilhada"]
    src --> apk["flutter build apk<br/><b>Gravador nativo</b><br/>Gravações · Busca · Estatísticas · Configurações"]
    src --> web["flutter build web<br/><b>Painel web</b><br/>Página inicial · /app · /admin"]
    apk --> nat["Mecanismo de gravação em Kotlin<br/>(só no aparelho)"]
```

- **`flutter build apk`** gera o gravador Android nativo, com um mecanismo em Kotlin para a captura de chamadas e a experiência completa no aparelho.
- **`flutter build web`** gera o painel web: uma página inicial pública, o [app do usuário](/user-guide/web-app) com a conta conectada em `/app` e o [painel de administração](/admin-guide/dashboard) em `/admin`, tudo como um app de página única.

Um ponto de entrada condicional escolhe a raiz de composição certa na hora da compilação, então as duas versões compartilham os mesmos modelos, telas e código de dados onde isso faz sentido.

## A regra que faz isso funcionar {#the-rule-that-makes-it-work}

Tudo o que mexe diretamente no sistema de arquivos do aparelho só pode rodar no celular. Se esse código pudesse ser alcançado pela versão web, ela simplesmente não compilaria. Por isso, o CallVault mantém um limite claro:

- O código de captura e de arquivos, exclusivo do aparelho, fica em módulos só nativos que a versão web nunca importa.
- As telas compartilhadas (perfil, detalhes da gravação) são escritas para funcionar com segurança na web; o app web reproduz o áudio **por transmissão a partir de uma URL**, nunca de um arquivo local.
- O cliente do backup privado na nuvem tem uma forma segura para a web, no navegador, e outra nativa, no celular, que transmite os envios em partes em vez de manter uma gravação inteira na memória.

A compilação web é a barreira: ela é feita depois de qualquer mudança que o lado web possa alcançar, então o limite não se desloca sem que ninguém perceba. É por isso que o mesmo app pode ser um gravador de verdade e um painel no navegador sem levar o funcionamento interno do aparelho para a web.
