---
title: "O CallVault agora se abre aos seus scripts e assistentes, só para leitura"
description: "Chaves de acesso, um servidor MCP para Claude, ChatGPT, Claude Code e Cursor, webhooks assinados e login em duas etapas. Apps externos só leem, nunca mudam nem excluem."
slug: callvault-other-apps
authors:
  - name: "A equipe do CallVault"
    url: https://callvault.aoneahsan.com
date: 2026-11-22
title_meta: "O CallVault se abre a scripts e assistentes"
---

Agora você pode apontar suas próprias ferramentas para sua conta do CallVault. Um script de backup pode ler suas gravações com uma chave de acesso, o Claude ou o ChatGPT pode responder “Quantas chamadas eu gravei na semana passada?”, e seu servidor pode saber no momento em que o áudio de uma gravação termina de ser enviado.

<!-- truncate -->

Tudo isso é somente leitura. Nada fora do CallVault pode mudar ou excluir uma gravação, uma nota ou uma configuração. Nomes de contatos e números de telefone nunca saem: uma gravação chega a um app externo com um título formado pela direção e pelo horário, como “Incoming call, 20 Nov, 16:42”.

O áudio é o ponto em que tivemos mais cuidado, porque uma chamada guarda a voz da outra pessoa. Um app ou assistente só recebe áudio se você marcar **Downloads de áudio** para ele, e mesmo assim só como um link para uma das suas próprias gravações com backup, que deixa de funcionar depois de 10 minutos.

O login em duas etapas veio junto, no celular e na biblioteca web. Com ele ativado, ninguém que tenha só a sua conta Google consegue criar uma chave.

Tudo está em **Outros apps** e **Segurança**, no app Android e agora também na biblioteca web. A [documentação para desenvolvedores](/developers) trata da API, da configuração do assistente em cada cliente, da conferência das assinaturas de webhooks em Node e Python e do login em duas etapas.
