---
title: "La API de CallVault"
description: "Lee por REST, con una clave de acceso, tus grabaciones, notas, enlaces de audio, plan y grupo familiar: cada ruta con un ejemplo en curl, errores y límites."
sidebar_label: La API
sidebar_position: 3
topics: [desarrolladores, api, rest, openapi]
keywords: [callvault rest api, call recordings api, download call recording api, openapi callvault]
---

# La API de CallVault

**La API de CallVault es una API REST de solo lectura por HTTPS. Envías una [clave de acceso](/developers/authentication) y recibes JSON: los detalles de tus grabaciones, sus notas, un enlace de audio de 10 minutos, tu plan y tu grupo familiar.** No hay rutas para escribir ni para eliminar.

Todas las rutas de abajo van después de la **Dirección de la API**, que copias desde [Otras apps → Claves de acceso](https://callvault.aoneahsan.com/app/other-apps?tab=keys). Los ejemplos de estas páginas guardan esa dirección en `CALLVAULT_API`:

```bash
export CALLVAULT_API="paste the API address here"
```

La descripción que leen las máquinas es el documento OpenAPI 3.1 en `$CALLVAULT_API/openapi.json`, que también se ofrece en Markdown en `$CALLVAULT_API/openapi.md`. Ambos responden sin clave y ambos se generan a partir de la misma definición que las rutas, así que no pueden dejar de coincidir.

## Rutas {#routes}

| Ruta | Permiso | Responde con |
|---|---|---|
| `GET /recordings` | `recordings:read` | Una página de tus grabaciones, las más nuevas primero |
| `GET /recordings/{id}` | `recordings:read` | Los detalles de una grabación |
| `GET /notes/{id}` | `notes:read` | La nota de una grabación |
| `GET /audio_link/{id}` | `audio:read` | Los datos del audio de una grabación y un enlace de descarga de 10 minutos |
| `GET /plan_and_use` | `account:read` | Tu plan, sus límites y el uso de hoy |
| `GET /household` | `household:read` | El grupo familiar al que perteneces, si hay uno |
| `GET /token` | ninguno | Lo que puede hacer la clave que enviaste |
| `GET /openapi.json`, `GET /openapi.md` | ninguno, sin clave | Esta API, descrita |

`{id}` siempre es el id de una grabación, el campo `id` que devuelve `GET /recordings`.

## Qué devuelve {#what-comes-back}

Un registro único llega como `{ "data": { … } }`. Una lista llega como `{ "data": [ … ], "meta": { "next_cursor": …, "limit": … } }`. Las respuestas nunca se guardan en caché (`cache-control: no-store`).

## Errores {#errors}

Un error llega así:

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

| Estado | `code` | Qué pasó |
|---|---|---|
| 400 | `invalid_request` | Un valor de la consulta es incorrecto, como `limit=500`, o el cursor caducó |
| 401 | `invalid_token` | La clave falta, está mal escrita, es desconocida, caducó o está desactivada |
| 403 | `scope_required` | A la clave no se le dio el permiso que necesita esta ruta |
| 404 | `not_found` | No existe ese registro en tu cuenta, o es una grabación sin nota o sin audio subido |
| 405 | `method_not_allowed` | Cualquier cosa que no sea `GET` |
| 429 | `rate_limited` | Más de 120 por minuto con esta clave, o más que las solicitudes diarias de tu plan |
| 500 | `internal` | Es culpa nuestra. Envíanos el `correlation_id` y podremos encontrarlo |

El `message` está escrito para una persona y se puede mostrar sin riesgo. Un registro que pertenece a otra persona responde exactamente igual que uno que no existe.

## Páginas de resultados {#pages-of-results}

Las listas devuelven 20 elementos a la vez. Pide hasta 50 con `limit`. Cuando `meta.next_cursor` no es `null`, envíalo de vuelta como `cursor`, con los mismos filtros y el mismo orden, para recibir la página siguiente:

```bash
curl "$CALLVAULT_API/recordings?limit=50&cursor=$NEXT" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Un cursor dura 15 minutos y solo funciona con los filtros y el orden para los que se creó. Si caduca, empieza de nuevo sin él.

## Límites de solicitudes {#rate-limits}

Cada respuesta lleva `ratelimit-limit`, `ratelimit-remaining` y `ratelimit-reset` (los segundos que faltan para que se reinicie la ventana) del más ajustado de tus dos límites: 120 solicitudes por minuto con esta clave, y la cuota diaria de tu plan entre todas las claves y todos los asistentes, que se reinicia a medianoche UTC. Un `429` lleva además `retry-after`. Espera esos segundos antes de intentarlo de nuevo: una solicitud rechazada también cuenta, así que reintentar sin pausa solo hace que te sigan rechazando.

## Grabaciones {#recordings}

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
| `title` | Se forma con la dirección y la hora de inicio en tu propia zona horaria. Nunca es un nombre de contacto ni un número. |
| `started_at`, `duration_seconds` | Cuándo empezó y cuánto dura, en segundos enteros |
| `labels` | `phone_call` o `microphone`, `starred` si la marcaste como favorita, y el teléfono en el que se grabó |
| `has_audio` | Si su audio terminó de subirse a tu nube privada. Solo entonces `/audio_link` tiene un archivo. |
| `has_note` | Si guardaste una nota en ella |

**Opciones de consulta:** `started_at.gte` y `started_at.lt` reciben una hora en formato ISO 8601; `sort` es `-started_at` (la opción predeterminada, las más nuevas primero) o `started_at`. Una grabación que pediste eliminar desaparece de todas las respuestas de inmediato, antes de que se quiten sus archivos.

`GET /recordings/{id}` responde con uno de estos registros.

## Notas {#notes}

```bash
curl "$CALLVAULT_API/notes/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{ "data": { "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91", "note": "Plumber confirmed Thursday 9 am, quote 240." } }
```

La nota es el texto que escribiste, o el que conservaste después de dictarlo. Una grabación sin nota responde `404`; comprueba antes `has_note` para ahorrarte una solicitud.

## Enlaces de audio {#audio-links}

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

Cada solicitud crea un enlace nuevo al archivo de audio principal de la grabación. Descárgalo con un `GET` simple; el enlace mismo es la credencial, así que no envíes ninguna clave con él:

```bash
curl -o call.m4a "$DOWNLOAD_URL"
```

El enlace deja de funcionar en `expires_at`, 10 minutos después de crearse, o en cuanto se desactiva la clave que lo pidió, lo que ocurra primero. Un reproductor puede obtenerlo por partes con solicitudes `Range`; después de 20 solicitudes, el enlace se agota. Cada enlace que pides queda anotado en el registro de auditoría de tu cuenta.

`asset_kind` dice qué archivo recibes: `original` para una grabación de una sola pista, o el archivo combinado o de canal que CallVault conserva como principal en una grabación importada. Una grabación cuyo audio no ha terminado de subirse responde `404`.

## Plan y uso {#plan-and-use}

```bash
curl "$CALLVAULT_API/plan_and_use" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Una lista con un solo registro, el tuyo: `plan_id` y `plan_name`, `via` (cómo tienes el plan: `grant`, `household`, `override` o `default`), `plan_ends_at`, los límites y el uso de tu nube privada en bytes y archivos, el archivo más grande que acepta tu plan, y los límites de la plataforma abierta (`access_keys_max`, `api_requests_per_day`, `webhook_addresses_max`, `assistant_connections_max`) junto a `requests_today`. Un límite `null` significa que el plan no fija ninguno.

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

Una lista vacía significa que no estás en un [grupo familiar de Family](/user-guide/plans-and-family). La API nunca dice quiénes son los demás integrantes y nunca llega a sus grabaciones.
