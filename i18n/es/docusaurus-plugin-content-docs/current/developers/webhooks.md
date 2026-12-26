---
title: "Webhooks de CallVault"
description: "CallVault envía a tu servidor un POST firmado cuando se agrega una grabación o su audio termina de subirse: eventos, verificación de la firma, prueba y reintentos."
sidebar_label: Webhooks
sidebar_position: 5
topics: [desarrolladores, webhooks, standard-webhooks, firma]
keywords: [callvault webhooks, verify webhook signature, standard webhooks node, standard webhooks python, recording uploaded webhook]
---

# Webhooks

**Un webhook avisa a tu propio servidor en el momento en que pasa algo en CallVault: se agrega una grabación a tu cuenta o su audio termina de subirse. CallVault envía un `POST` firmado con los detalles de la grabación, nunca un nombre de contacto, un número de teléfono, el texto de una nota ni audio.** Obtén eso con una [clave de acceso](/developers/api) cuando lo necesites.

Los mensajes se firman según <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>, así que cualquier biblioteca que lo implemente puede verificarlos.

## Agregar una dirección {#adding-an-address}

1. Abre **Otras apps → Webhooks** en la app o en la [biblioteca web](https://callvault.aoneahsan.com/app/other-apps?tab=webhooks) y elige **Agregar una dirección**.
2. Pega una dirección `https://`. CallVault no envía a `http` sin cifrar.
3. En **Enviar cuando**, marca uno o ambos eventos.
4. Elige **Agregar dirección** y copia el **Secreto de firma** que aparece. Empieza con `whsec_`.

CallVault comprueba la dirección antes de guardarla, y otra vez antes de cada envío. Rechaza:

- todo lo que no sea `https`, y los puertos distintos del 443 y el 8443;
- un nombre de usuario o una contraseña dentro de la dirección (en su lugar, comprueba el secreto de firma en tu servidor);
- una dirección de más de 2,048 caracteres;
- un nombre que apunte a una red privada, local o de bucle invertido;
- los propios servidores de CallVault.

Tu plan define cuántas direcciones puedes tener: 3 en Free, 20 en Pro, 40 en Family.

El secreto de firma sigue la [regla de los 10 minutos](/developers/authentication#showing-a-key-again-the-10-minute-rule): solo puedes volver a verlo dentro de los 10 minutos posteriores a iniciar sesión, con un código si los dos pasos están activados.

## Cómo es un mensaje {#what-a-message-looks-like}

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
| `webhook-id` | El id del evento. Es el mismo en cada reintento y en **Enviar de nuevo**, así que úsalo para ignorar un mensaje repetido. |
| `webhook-timestamp` | Cuándo se firmó este intento, en segundos Unix |
| `webhook-signature` | Uno o más valores `v1,<signature>` separados por espacios |
| `type` | El evento, de la lista de abajo |
| `timestamp` | Cuándo ocurrió el evento |
| `data` | Los detalles del evento |

## Eventos {#events}

### recording.created {#recordingcreated}

Una grabación llegó a tu cuenta de CallVault, sincronizada desde el teléfono o importada. `data` tiene los mismos campos, con los mismos nombres, que una grabación en la [API](/developers/api#recordings), salvo `has_audio` y `has_note`.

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

El archivo de audio principal de una grabación terminó de subirse a tu nube privada. A partir de ahora, `GET /audio_link/{id}` tiene un archivo al que enlazar. `id` es el id de la grabación.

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

Los dos eventos de una grabación pueden llegar en cualquier orden: con una conexión lenta, el audio puede terminar antes de que los detalles de la grabación lleguen al servidor. No cuentes con que `recording.created` llegue primero.

### webhook.test {#webhooktest}

Se envía solo cuando eliges **Enviar una prueba** en una dirección, y solo a esa dirección.

```json
{ "type": "webhook.test", "timestamp": "2026-11-21T14:10:02.031Z", "data": { "message": "Test event" } }
```

No se envía nada sobre una persona cuya cuenta se está eliminando, y un cambio que no se guarda no envía nada: un evento se escribe en el mismo paso de la base de datos que el propio cambio.

## Verificar la firma {#checking-the-signature}

La firma es un HMAC-SHA256 en base64 sobre `{webhook-id}.{webhook-timestamp}.{raw body}`, con la parte de tu secreto que va después de `whsec_`, decodificada de base64, como clave. Verifícala sobre los **bytes sin procesar** que recibiste; analizar el JSON y volver a serializarlo cambia los bytes, y la verificación falla. Rechaza una marca de tiempo que se aleje más de cinco minutos de tu reloj, para que también se rechace un mensaje antiguo reenviado más tarde.

### Node {#node}

Sin dependencias; Node 18 o posterior.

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

Con Express, lee el cuerpo sin procesar solo en esa ruta:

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

Solo la biblioteca estándar; Python 3.9 o posterior.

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

En Flask, pasa `request.headers` y `request.get_data()`; en Django, `request.headers` y `request.body`.

### Un mensaje para hacer pruebas {#a-message-to-test-against}

Las dos funciones de arriba devuelven verdadero para este mensaje cuando `now` es `1795269731`, y falso si cambia un solo byte del cuerpo. Úsalo para comprobar tu propio código antes de apuntarle una dirección real. El secreto es un ejemplo, no uno que CallVault haya emitido.

| | Valor |
|---|---|
| Secreto | `whsec_dO3cgGthomKhO8+dbHiKfexif0Uh+oC6f1o5zB6hLQY=` |
| `webhook-id` | `msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74` |
| `webhook-timestamp` | `1795269731` |
| `webhook-signature` | `v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=` |

El cuerpo, exactamente, en una sola línea:

```json
{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{"id":"3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91","title":"Incoming call, 21 Nov, 13:49","started_at":"2026-11-21T13:49:37+00:00","duration_seconds":734,"labels":["phone_call","starred","Pixel 8"]}}
```

## Respuesta y reintentos {#answering-and-retries}

Responde con cualquier `2xx` en menos de 10 segundos. Cualquier otra cosa, o la falta de respuesta, es un intento fallido, y CallVault vuelve a intentarlo después de 5 segundos, 5 minutos, 30 minutos, 2 horas, 5 horas, 10 horas y 10 horas: ocho intentos en total, el último unas 28 horas después del primero. Cada intento aparece en **Entregas** de esa dirección con su estado y su hora, y **Enviar de nuevo** reenvía uno con el mismo `webhook-id`.

Dos respuestas desactivan una dirección:

- **`410 Gone`** la desactiva de inmediato. Úsala cuando retires el receptor.
- **Cinco días de entregas fallidas** la desactivan, y CallVault te envía por correo la última respuesta que recibió y cuántas entregas están esperando.

CallVault nunca sigue una redirección; un `3xx` cuenta como intento fallido. Después de arreglar el receptor, elige **Volver a activar**.

## Reemplazar el secreto {#replacing-the-secret}

**Reemplazar secreto** crea uno nuevo. Durante las 24 horas siguientes, cada mensaje lleva dos firmas, primero la del secreto nuevo, así que tu verificación pasa con cualquiera de los dos. Pon el secreto nuevo en tu servidor dentro de ese día.

## Pausar o quitar una dirección {#pausing-or-removing-an-address}

**Pausar** detiene los envíos: los eventos que ocurren mientras está en pausa no se envían después a esa dirección. **Reanudar** vuelve a enviar desde ese momento. **Quitar dirección** la termina para siempre.
