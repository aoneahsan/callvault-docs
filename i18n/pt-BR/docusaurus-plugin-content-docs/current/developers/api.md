---
title: "A API do CallVault"
description: "Leia suas gravações, notas, links de áudio, plano e grupo familiar do CallVault por REST com uma chave de acesso: cada rota com um exemplo em curl, erros e limites."
sidebar_label: A API
sidebar_position: 3
topics: [desenvolvedores, api, rest, openapi]
keywords: [callvault rest api, call recordings api, download call recording api, openapi callvault]
---

# A API do CallVault

**A API do CallVault é uma API REST somente leitura por HTTPS. Você envia uma [chave de acesso](/developers/authentication) e recebe JSON: os detalhes das suas gravações, as notas delas, um link de áudio de 10 minutos, seu plano e seu grupo familiar.** Não há rotas de escrita nem de exclusão.

Todas as rotas abaixo vêm depois do **Endereço da API**, que você copia em [Outros apps → Chaves de acesso](https://callvault.aoneahsan.com/app/other-apps?tab=keys). Os exemplos destas páginas guardam esse endereço em `CALLVAULT_API`:

```bash
export CALLVAULT_API="paste the API address here"
```

A descrição legível por máquina é o documento OpenAPI 3.1 em `$CALLVAULT_API/openapi.json`, também disponível em Markdown em `$CALLVAULT_API/openapi.md`. Os dois respondem sem chave e são gerados da mesma definição que as rotas, então não podem divergir.

## Rotas {#routes}

| Rota | Permissão | Responde com |
|---|---|---|
| `GET /recordings` | `recordings:read` | Uma página das suas gravações, as mais novas primeiro |
| `GET /recordings/{id}` | `recordings:read` | Os detalhes de uma gravação |
| `GET /notes/{id}` | `notes:read` | A nota de uma gravação |
| `GET /audio_link/{id}` | `audio:read` | Os dados do áudio de uma gravação e um link de download de 10 minutos |
| `GET /plan_and_use` | `account:read` | Seu plano, os limites dele e o uso de hoje |
| `GET /household` | `household:read` | O grupo familiar de que você participa, se houver |
| `GET /token` | nenhuma | O que a chave enviada pode fazer |
| `GET /openapi.json`, `GET /openapi.md` | nenhuma, sem chave | Esta API, descrita |

`{id}` é sempre o ID de uma gravação, o campo `id` que `GET /recordings` devolve.

## O que volta {#what-comes-back}

Um único registro chega como `{ "data": { … } }`. Uma lista chega como `{ "data": [ … ], "meta": { "next_cursor": …, "limit": … } }`. As respostas nunca ficam em cache (`cache-control: no-store`).

## Erros {#errors}

Um erro chega assim:

```json
{
  "error": {
    "code": "scope_required",
    "message": "This credential needs the audio:read permission.",
    "details": { "scope": "audio:read" },
    "correlation_id": "req_4c1f9a0b7e2d6a35"
  }
}
```

| Status | `code` | O que aconteceu |
|---|---|---|
| 400 | `invalid_request` | Um valor da consulta está errado, como `limit=500`, ou o cursor expirou |
| 401 | `invalid_token` | A chave está ausente, digitada errado, é desconhecida, expirou ou foi desativada |
| 403 | `scope_required` | A chave não recebeu a permissão de que esta rota precisa |
| 404 | `not_found` | Não existe esse registro na sua conta, ou a gravação não tem nota ou áudio enviado |
| 405 | `method_not_allowed` | Qualquer coisa que não seja `GET` |
| 429 | `rate_limited` | Mais de 120 por minuto para esta chave, ou acima dos pedidos diários do seu plano |
| 500 | `internal` | Falha nossa. Envie-nos o `correlation_id` e conseguimos encontrá-la |

A `message` é escrita para uma pessoa e pode ser exibida com segurança. Um registro que pertence a outra pessoa responde exatamente como um que não existe.

## Páginas de resultados {#pages-of-results}

As listas devolvem 20 por vez. Peça até 50 com `limit`. Quando `meta.next_cursor` não for `null`, envie-o de volta como `cursor`, com os mesmos filtros e a mesma ordem, para obter a próxima página:

```bash
curl "$CALLVAULT_API/recordings?limit=50&cursor=$NEXT" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Um cursor dura 15 minutos e só funciona com os filtros e a ordem para os quais foi criado. Se expirar, comece de novo sem ele.

## Limites de pedidos {#rate-limits}

Toda resposta traz `ratelimit-limit`, `ratelimit-remaining` e `ratelimit-reset` (segundos até a janela recomeçar) do mais apertado dos seus dois limites: 120 pedidos por minuto para esta chave e a cota diária do seu plano para todas as chaves e assistentes, que recomeça à meia-noite UTC. Um `429` também traz `retry-after`. Espere esse número de segundos antes de tentar de novo: um pedido recusado também conta, então insistir em um loop rápido só prolonga a recusa.

## Gravações {#recordings}

```bash
curl "$CALLVAULT_API/recordings?started_at.gte=2026-11-01T00:00:00Z&limit=2" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{
  "data": [
    {
      "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91",
      "title": "Incoming call, 21 Nov, 13:49",
      "started_at": "2026-11-21T13:49:37+00:00",
      "duration_seconds": 734,
      "labels": ["phone_call", "starred", "Pixel 8"],
      "has_audio": true,
      "has_note": true,
      "created_at": "2026-11-21T14:02:05+00:00",
      "updated_at": "2026-11-21T14:02:11+00:00"
    },
    {
      "id": "b81e04d7-52c9-4a3e-8f60-d7c2a91e5b08",
      "title": "Outgoing call, 20 Nov, 16:42",
      "started_at": "2026-11-20T16:42:03+00:00",
      "duration_seconds": 95,
      "labels": ["phone_call", "Pixel 8"],
      "has_audio": false,
      "has_note": false,
      "created_at": "2026-11-20T16:44:18+00:00",
      "updated_at": "2026-11-20T16:44:18+00:00"
    }
  ],
  "meta": { "next_cursor": "eyJyIjoicmVjb3JkaW5ncyIs…", "limit": 2 }
}
```

| Campo | Significado |
|---|---|
| `title` | Formado pela direção e pelo horário de início no seu próprio fuso. Nunca um nome de contato ou número. |
| `started_at`, `duration_seconds` | Quando começou e quanto dura, em segundos inteiros |
| `labels` | `phone_call` ou `microphone`, `starred` quando você a marcou como favorita, e o celular em que foi gravada |
| `has_audio` | Se o áudio terminou de ser enviado para sua nuvem privada. Só então `/audio_link` tem um arquivo. |
| `has_note` | Se você salvou uma nota nela |

**Opções de consulta:** `started_at.gte` e `started_at.lt` aceitam um horário ISO 8601; `sort` é `-started_at` (o padrão, as mais novas primeiro) ou `started_at`. Uma gravação que você pediu para excluir some de todas as respostas na hora, antes de os arquivos dela serem removidos.

`GET /recordings/{id}` responde com um desses registros.

## Notas {#notes}

```bash
curl "$CALLVAULT_API/notes/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{ "data": { "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91", "note": "Plumber confirmed Thursday 9 am, quote 240." } }
```

A nota é o texto que você digitou, ou que manteve depois de falar. Uma gravação sem nota responde `404`; confira `has_note` antes para economizar um pedido.

## Links de áudio {#audio-links}

```bash
curl "$CALLVAULT_API/audio_link/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{
  "data": {
    "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91",
    "asset_kind": "original",
    "mime_type": "audio/mp4",
    "size_bytes": 5873664,
    "duration_seconds": 734,
    "uploaded_at": "2026-11-21T14:02:11+00:00",
    "download_url": "https://…/recording-asset-download?link=cvdl_…",
    "expires_at": "2026-11-21T14:22:40+00:00"
  }
}
```

Cada pedido cria um novo link para o arquivo de áudio principal da gravação. Baixe-o com um `GET` simples; o próprio link é a credencial, então não envie nenhuma chave com ele:

```bash
curl -o call.m4a "$DOWNLOAD_URL"
```

O link deixa de funcionar em `expires_at`, 10 minutos depois de criado, ou assim que a chave que o pediu é desativada, o que acontecer primeiro. Um player pode buscá-lo em partes com pedidos `Range`; depois de 20 pedidos, o link se esgota. Todo link que você pede fica anotado no registro de auditoria da sua conta.

`asset_kind` diz qual arquivo você recebe: `original` para uma gravação de uma só faixa, ou o arquivo combinado ou de canal que o CallVault mantém como principal em uma gravação importada. Uma gravação cujo áudio não terminou de ser enviado responde `404`.

## Plano e uso {#plan-and-use}

```bash
curl "$CALLVAULT_API/plan_and_use" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Uma lista com um registro, o seu: `plan_id` e `plan_name`, `via` (como você tem o plano: `grant`, `household`, `override` ou `default`), `plan_ends_at`, os limites e o uso da sua nuvem privada em bytes e arquivos, o maior arquivo que seu plano aceita e os limites da plataforma aberta (`access_keys_max`, `api_requests_per_day`, `webhook_addresses_max`, `assistant_connections_max`) ao lado de `requests_today`. Um limite `null` significa que o plano não define nenhum.

## Grupo familiar {#household}

```bash
curl "$CALLVAULT_API/household" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{
  "data": [
    { "id": "e4a7c2f9-3d18-4b6e-9a05-7c1f2b8d6e43", "name": "Harbour Lane", "role": "member", "seat_limit": 5, "seats_used": 4, "created_at": "2026-10-02T08:15:00+00:00" }
  ],
  "meta": { "next_cursor": null, "limit": 20 }
}
```

Uma lista vazia significa que você não está em um [grupo familiar do Family](/user-guide/plans-and-family). A API nunca diz quem são os outros membros e nunca alcança as gravações deles.
