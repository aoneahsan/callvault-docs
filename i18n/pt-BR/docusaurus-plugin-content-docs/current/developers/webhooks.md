---
title: "Webhooks do CallVault"
description: "O CallVault envia ao seu servidor um POST assinado quando uma gravação é adicionada ou o áudio termina de ser enviado: eventos, assinatura, teste e novas tentativas."
sidebar_label: Webhooks
sidebar_position: 5
topics: [desenvolvedores, webhooks, standard-webhooks, assinatura]
keywords: [callvault webhooks, verify webhook signature, standard webhooks node, standard webhooks python, recording uploaded webhook]
---

# Webhooks

**Um webhook avisa seu próprio servidor no momento em que algo acontece no CallVault: uma gravação é adicionada à sua conta, ou o envio do áudio dela termina. O CallVault envia um `POST` assinado com os detalhes da gravação, nunca um nome de contato, um número de telefone, o texto de uma nota ou áudio.** Busque as notas e o áudio com uma [chave de acesso](/developers/api) quando precisar.

As mensagens são assinadas no padrão <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>, então qualquer biblioteca que o implemente pode conferi-las.

## Adicionar um endereço {#adding-an-address}

1. Abra **Outros apps → Webhooks** no app ou na [biblioteca web](https://callvault.aoneahsan.com/app/other-apps?tab=webhooks) e escolha **Adicionar um endereço**.
2. Cole um endereço `https://`. O CallVault não envia para `http` comum.
3. Em **Enviar quando**, marque um ou os dois eventos.
4. Escolha **Adicionar endereço** e copie o **Segredo de assinatura** que aparece. Ele começa com `whsec_`.

O CallVault verifica o endereço antes de salvá-lo e de novo antes de cada envio. Ele recusa:

- qualquer coisa que não seja `https`, e portas diferentes de 443 e 8443;
- um nome de usuário ou senha dentro do endereço (em vez disso, confira o segredo de assinatura no seu servidor);
- um endereço com mais de 2.048 caracteres;
- um nome que aponte para uma rede privada, local ou de loopback;
- os próprios servidores do CallVault.

Seu plano define quantos endereços você pode ter: 3 no Free, 20 no Pro, 40 no Family.

O segredo de assinatura segue a [regra dos 10 minutos](/developers/authentication#showing-a-key-again-the-10-minute-rule): você só pode mostrá-lo de novo até 10 minutos após entrar na conta, com um código quando as duas etapas estão ativadas.

## Como é uma mensagem {#what-a-message-looks-like}

```http
POST /hooks/callvault HTTP/1.1
content-type: application/json
user-agent: CallVault-Webhooks/1.0
webhook-id: msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74
webhook-timestamp: 1795269731
webhook-signature: v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=

{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{…}}
```

| Parte | Significado |
|---|---|
| `webhook-id` | O ID do evento. Ele é o mesmo em cada nova tentativa e em **Enviar de novo**, então use-o para ignorar uma repetição. |
| `webhook-timestamp` | Quando esta tentativa foi assinada, em segundos Unix |
| `webhook-signature` | Um ou mais valores `v1,<signature>` separados por espaços |
| `type` | O evento, da lista abaixo |
| `timestamp` | Quando o evento aconteceu |
| `data` | Os detalhes do evento |

## Eventos {#events}

### recording.created {#recordingcreated}

Uma gravação chegou à sua conta do CallVault: sincronizada do celular ou importada. `data` tem os mesmos campos, com os mesmos nomes, de uma gravação na [API](/developers/api#recordings), menos `has_audio` e `has_note`.

```json
{
  "type": "recording.created",
  "timestamp": "2026-11-21T14:02:11.204Z",
  "data": {
    "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91",
    "title": "Incoming call, 21 Nov, 13:49",
    "started_at": "2026-11-21T13:49:37+00:00",
    "duration_seconds": 734,
    "labels": ["phone_call", "starred", "Pixel 8"]
  }
}
```

### recording.upload_finished {#recordingupload_finished}

O arquivo de áudio principal de uma gravação terminou de ser enviado para sua nuvem privada. A partir de agora, `GET /audio_link/{id}` tem um arquivo para o link. `id` é o ID da gravação.

```json
{
  "type": "recording.upload_finished",
  "timestamp": "2026-11-21T14:06:48.517Z",
  "data": {
    "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91",
    "asset_kind": "original",
    "duration_seconds": 734,
    "size_bytes": 5873664,
    "uploaded_at": "2026-11-21T14:06:47+00:00"
  }
}
```

Os dois eventos de uma gravação podem chegar em qualquer ordem: em uma conexão lenta, o áudio pode terminar antes que os detalhes da gravação cheguem ao servidor. Não conte com `recording.created` vindo primeiro.

### webhook.test {#webhooktest}

Enviado só quando você escolhe **Enviar um teste** em um endereço, e apenas para ele.

```json
{ "type": "webhook.test", "timestamp": "2026-11-21T14:10:02.031Z", "data": { "message": "Test event" } }
```

Nada é enviado para uma pessoa cuja conta está sendo excluída, e uma mudança que não consegue ser salva não envia nada: um evento é gravado na mesma etapa do banco de dados que a própria mudança.

## Conferir a assinatura {#checking-the-signature}

A assinatura é um HMAC-SHA256 em base64 sobre `{webhook-id}.{webhook-timestamp}.{raw body}`, com a chave sendo a parte do seu segredo depois de `whsec_`, decodificada de base64. Confira-a nos **bytes brutos** que você recebeu; interpretar o JSON e serializá-lo de novo muda os bytes, e a verificação falha. Recuse um horário a mais de cinco minutos do seu relógio, para que uma mensagem antiga reenviada mais tarde também seja recusada.

### Node {#node}

Sem dependências; Node 18 ou mais recente.

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

const TOLERANCE_SECONDS = 300;

/** True when a CallVault webhook is genuine. `rawBody` is the request body as a Buffer. */
export function verifyCallVault(secret, headers, rawBody, now = Math.floor(Date.now() / 1000)) {
  const id = headers['webhook-id'];
  const timestamp = headers['webhook-timestamp'];
  const signatures = headers['webhook-signature'];
  if (!id || !timestamp || !signatures || !/^\d+$/.test(timestamp)) return false;
  if (Math.abs(now - Number(timestamp)) > TOLERANCE_SECONDS) return false;
  const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
  const expected = createHmac('sha256', key).update(`${id}.${timestamp}.`).update(rawBody).digest();
  return signatures.split(' ').some((part) => {
    const [version, value] = part.split(',');
    if (version !== 'v1' || !value) return false;
    const given = Buffer.from(value, 'base64');
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}
```

Com o Express, leia o corpo bruto nessa única rota:

```js
app.post('/hooks/callvault', express.raw({ type: 'application/json' }), (req, res) => {
  if (!verifyCallVault(process.env.CALLVAULT_WEBHOOK_SECRET, req.headers, req.body)) {
    return res.sendStatus(400);
  }
  const event = JSON.parse(req.body.toString('utf8'));
  res.sendStatus(204);
  handle(event); // after answering, so slow work never runs past the 10-second wait
});
```

### Python {#python}

Só a biblioteca padrão; Python 3.9 ou mais recente.

```python
import base64
import hashlib
import hmac
import time

TOLERANCE_SECONDS = 300


def verify_callvault(secret, headers, raw_body, now=None):
    """True when a CallVault webhook is genuine. raw_body is the request body as bytes."""
    msg_id = headers.get("webhook-id")
    timestamp = headers.get("webhook-timestamp")
    signatures = headers.get("webhook-signature")
    if not msg_id or not timestamp or not signatures or not timestamp.isdigit():
        return False
    now = int(time.time()) if now is None else now
    if abs(now - int(timestamp)) > TOLERANCE_SECONDS:
        return False
    key = base64.b64decode(secret.removeprefix("whsec_"))
    signed = f"{msg_id}.{timestamp}.".encode() + raw_body
    expected = base64.b64encode(hmac.new(key, signed, hashlib.sha256).digest()).decode()
    for part in signatures.split(" "):
        version, _, value = part.partition(",")
        if version == "v1" and hmac.compare_digest(value, expected):
            return True
    return False
```

No Flask, passe `request.headers` e `request.get_data()`; no Django, `request.headers` e `request.body`.

### Uma mensagem para testar {#a-message-to-test-against}

As duas funções acima devolvem verdadeiro para esta mensagem quando `now` é `1795269731`, e falso se um único byte do corpo mudar. Use-a para conferir seu próprio código antes de apontar um endereço real para ele. O segredo é um exemplo, não um que o CallVault tenha emitido.

| | Valor |
|---|---|
| Segredo | `whsec_dO3cgGthomKhO8+dbHiKfexif0Uh+oC6f1o5zB6hLQY=` |
| `webhook-id` | `msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74` |
| `webhook-timestamp` | `1795269731` |
| `webhook-signature` | `v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=` |

O corpo, exatamente assim, em uma linha:

```json
{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{"id":"3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91","title":"Incoming call, 21 Nov, 13:49","started_at":"2026-11-21T13:49:37+00:00","duration_seconds":734,"labels":["phone_call","starred","Pixel 8"]}}
```

## Respostas e novas tentativas {#answering-and-retries}

Responda com qualquer `2xx` em até 10 segundos. Qualquer outra coisa, ou nenhuma resposta, é uma tentativa que falhou, e o CallVault tenta de novo depois de 5 segundos, 5 minutos, 30 minutos, 2 horas, 5 horas, 10 horas e 10 horas: oito tentativas ao todo, a última cerca de 28 horas depois da primeira. Cada tentativa aparece em **Entregas** daquele endereço, com o status e o horário, e **Enviar de novo** reenvia uma com o mesmo `webhook-id`.

Duas respostas desativam um endereço:

- **`410 Gone`** o desativa na hora. Use-a quando aposentar o receptor.
- **Cinco dias de entregas com falha** o desativam, e o CallVault envia a você um e-mail com a última resposta que recebeu e quantas entregas estão esperando.

O CallVault nunca segue um redirecionamento; um `3xx` conta como tentativa que falhou. Depois de corrigir o receptor, escolha **Reativar**.

## Substituir o segredo {#replacing-the-secret}

**Substituir segredo** cria um novo. Durante as 24 horas seguintes, cada mensagem leva duas assinaturas, a do novo segredo primeiro, então sua verificação passa com qualquer um dos dois. Coloque o novo segredo no seu servidor dentro desse prazo.

## Pausar ou remover um endereço {#pausing-or-removing-an-address}

**Pausar** interrompe os envios: os eventos que acontecem durante a pausa não são enviados para esse endereço depois. **Retomar** volta a enviar a partir daquele momento. **Remover endereço** o encerra de vez.
