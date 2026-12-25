---
title: "Chaves de acesso da API do CallVault"
description: "Crie uma chave de acesso do CallVault somente leitura, escolha o que ela pode ler e quando expira, envie-a como token Bearer e veja-a de novo até 10 minutos após o login."
sidebar_label: Chaves de acesso
sidebar_position: 2
topics: [desenvolvedores, api, chaves de acesso, segurança]
keywords: [callvault access key, callvault api key, cv_pat, personal access token, show key again]
---

# Chaves de acesso

**Uma chave de acesso permite que seu próprio script ou ferramenta leia sua conta do CallVault pela [API](/developers/api). Toda chave é somente leitura.** Você a cria em **Outros apps → Chaves de acesso**, marca o que ela pode ler e a envia no cabeçalho `Authorization` de cada pedido.

## Criar uma chave {#making-a-key}

1. Abra **Outros apps → Chaves de acesso** no app ou na [biblioteca web](https://callvault.aoneahsan.com/app/other-apps?tab=keys).
2. Escolha **Criar uma chave de acesso**.
3. Dê um nome que lembre onde ela é usada, como “Script de backup no NAS”.
4. Em **O que ela pode ler**, marque pelo menos um item. As permissões estão listadas na [visão geral](/developers#what-they-can-read).
5. Em **Deixa de funcionar**, escolha **Nunca**, **Em 30 dias**, **Em 90 dias** ou **Em um ano**. Toda chave é somente leitura, então qualquer uma destas opções é permitida. Uma duração menor é mais segura.
6. Escolha **Criar chave** e copie-a.

A chave aparece inteira uma vez, ali mesmo. O CallVault guarda apenas um hash para reconhecê-la e uma cópia lacrada para mostrá-la de novo, e envia um e-mail avisando que uma chave foi criada.

Uma chave é `cv_pat_`, 43 caracteres aleatórios, um sublinhado e um checksum de oito caracteres:

```text
cv_pat_7Hq2…_3a9f0c1e
```

`cv_pat_` e os quatro caracteres seguintes são o que sua lista mostra, para você diferenciar as chaves sem revelar nenhuma. O checksum faz com que uma chave digitada errado seja recusada antes mesmo de o CallVault procurá-la.

## Enviar a chave {#sending-it}

Copie o **Endereço da API** em [Outros apps → Chaves de acesso](https://callvault.aoneahsan.com/app/other-apps?tab=keys), onde você cria a chave. Os exemplos destas páginas guardam esse endereço em `CALLVAULT_API`:

```bash
export CALLVAULT_API="paste the API address here"
```

Coloque a chave no cabeçalho `Authorization` como token Bearer:

```bash
curl "$CALLVAULT_API/recordings" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Guarde-a em uma máquina que você controla, em uma variável de ambiente ou em um cofre de segredos, nunca em uma página web ou em um repositório compartilhado. Quem estiver com ela lê o que você marcou até ela deixar de funcionar ou você desativá-la.

## Conferir o que uma chave pode fazer {#checking-what-a-key-can-do}

`GET /token` responde com os dados da própria chave e conta como um pedido:

```bash
curl "$CALLVAULT_API/token" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{
  "data": {
    "kind": "pat",
    "user_id": "9c2d5e7a-1b3f-4c8d-a6e2-0f4b7d9c1a35",
    "client_id": null,
    "scopes": ["notes:read", "recordings:read"]
  }
}
```

## Mostrar uma chave de novo: a regra dos 10 minutos {#showing-a-key-again-the-10-minute-rule}

Você pode ver uma chave outra vez com **Mostrar de novo**, mas só até 10 minutos após entrar na conta. Se você entrou há mais tempo, o CallVault pede que entre outra vez e leva você direto de volta à chave.

Com o [login em duas etapas](/developers/two-step-sign-in) ativado, esse novo login precisa incluir um código do seu autenticador. Duas coisas nunca mostram uma chave, de propósito:

- **Um celular ou navegador lembrado.** Ele dispensa o código nos logins comuns, não para mostrar um segredo.
- **Um código de recuperação.** Ele dá acesso à sua conta para você configurar um novo celular. Não mostra chaves nem segredos de webhooks.

A regra existe porque uma sessão que outra pessoa encontrou aberta em um computador compartilhado não deveria bastar para ler todas as suas chaves.

## Substituir uma chave {#replacing-a-key}

**Substituir** cria uma nova chave com o mesmo nome e as mesmas permissões. A antiga continua funcionando por 24 horas, para você trocar a chave no seu script sem interrupção, e depois para. Uma chave que nunca deixa de funcionar ganha uma substituta que também nunca deixa; uma chave com data final ganha uma substituta que deixa de funcionar em 90 dias.

## Desativar uma chave {#turning-a-key-off}

**Desativar** encerra uma chave na hora. O próximo pedido feito com ela é recusado com `invalid_token`, e qualquer link de áudio que ela tenha pedido também deixa de funcionar.

## Limites {#limits}

Seu plano define quantas chaves você pode ter ao mesmo tempo: 5 no Free, 25 no Pro, 50 no Family. No limite, **Criar uma chave de acesso** avisa; desative uma para criar outra. Os pedidos de todas as chaves compartilham a cota diária do seu plano, descrita na [visão geral](/developers#limits-on-each-plan).
