---
title: "API CallVault"
description: "Читайте записи CallVault, заметки, ссылки на аудио, тариф и семейную группу через REST с ключом доступа: все маршруты с примерами curl, ошибки и лимиты запросов."
sidebar_label: API
sidebar_position: 3
topics: [разработчикам, api, rest, openapi]
keywords: [callvault rest api, call recordings api, download call recording api, openapi callvault]
---

# API CallVault

**API CallVault — это REST API только для чтения, который работает по HTTPS. Вы отправляете [ключ доступа](/developers/authentication) и получаете JSON: сведения о своих записях, заметки к ним, ссылку на аудио на 10 минут, тариф и семейную группу.** Маршрутов для записи или удаления нет.

Каждый маршрут ниже добавляется к **Адресу API**, который можно скопировать в разделе [Другие приложения → Ключи доступа](https://callvault.aoneahsan.com/app/other-apps?tab=keys). В примерах на этих страницах этот адрес хранится в `CALLVAULT_API`:

```bash
export CALLVAULT_API="paste the API address here"
```

Машиночитаемое описание — документ OpenAPI 3.1 по адресу `$CALLVAULT_API/openapi.json`, он же доступен в Markdown по адресу `$CALLVAULT_API/openapi.md`. Оба отвечают без ключа, и оба создаются из того же определения, что и маршруты, поэтому не могут с ними разойтись.

## Маршруты {#routes}

| Маршрут | Разрешение | Что возвращает |
|---|---|---|
| `GET /recordings` | `recordings:read` | Страницу ваших записей, сначала новые |
| `GET /recordings/{id}` | `recordings:read` | Сведения об одной записи |
| `GET /notes/{id}` | `notes:read` | Заметку к одной записи |
| `GET /audio_link/{id}` | `audio:read` | Данные об аудио одной записи и ссылку на 10 минут для скачивания |
| `GET /plan_and_use` | `account:read` | Ваш тариф, его лимиты и использование за сегодня |
| `GET /household` | `household:read` | Семейную группу, в которой вы состоите, если она есть |
| `GET /token` | нет | Что разрешено ключу, который вы отправили |
| `GET /openapi.json`, `GET /openapi.md` | нет, без ключа | Описание этого API |

`{id}` — это всегда ID записи, поле `id`, которое возвращает `GET /recordings`.

## Что приходит в ответ {#what-comes-back}

Одна запись приходит в виде `{ "data": { … } }`. Список приходит в виде `{ "data": [ … ], "meta": { "next_cursor": …, "limit": … } }`. Ответы никогда не кэшируются (`cache-control: no-store`).

## Ошибки {#errors}

Ошибка приходит в таком виде:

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

| Статус | `code` | Что произошло |
|---|---|---|
| 400 | `invalid_request` | Неверное значение в запросе, например `limit=500`, или срок курсора истёк |
| 401 | `invalid_token` | Ключа нет, в нём опечатка, он неизвестен, истёк или отключён |
| 403 | `scope_required` | Ключу не дано разрешение, которое нужно этому маршруту |
| 404 | `not_found` | В вашем аккаунте такого нет, или у записи нет заметки либо загруженного аудио |
| 405 | `method_not_allowed` | Любой метод, кроме `GET` |
| 429 | `rate_limited` | Больше 120 запросов в минуту с этим ключом или больше дневного лимита вашего тарифа |
| 500 | `internal` | Ошибка у нас. Пришлите нам `correlation_id`, и мы её найдём |

Текст `message` написан для человека, и его можно показывать. Запрос чужой записи получает точно такой же ответ, как запрос несуществующей.

## Страницы результатов {#pages-of-results}

Списки возвращаются по 20. С параметром `limit` можно запросить до 50. Если `meta.next_cursor` не равен `null`, отправьте его обратно как `cursor` с теми же фильтрами и сортировкой, чтобы получить следующую страницу:

```bash
curl "$CALLVAULT_API/recordings?limit=50&cursor=$NEXT" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Курсор действует 15 минут и только с теми фильтрами и сортировкой, для которых создан. Если его срок истёк, начните заново без него.

## Лимиты запросов {#rate-limits}

В каждом ответе есть `ratelimit-limit`, `ratelimit-remaining` и `ratelimit-reset` (сколько секунд осталось до сброса) для того из двух лимитов, который ближе к исчерпанию: 120 запросов в минуту с этим ключом и дневной лимит вашего тарифа на все ключи и ассистентов, который сбрасывается в полночь по UTC. В ответе `429` есть ещё и `retry-after`. Подождите столько секунд, прежде чем повторять: отклонённый запрос тоже считается, поэтому при повторах без паузы вы и дальше будете получать отказ.

## Записи {#recordings}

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

| Поле | Значение |
|---|---|
| `title` | Составляется из направления и времени начала в вашем часовом поясе. Имени контакта или номера там никогда нет. |
| `started_at`, `duration_seconds` | Когда звонок начался и сколько длится, в целых секундах |
| `labels` | `phone_call` или `microphone`, `starred`, если запись в избранном, и телефон, на котором она сделана |
| `has_audio` | Загружено ли её аудио полностью в ваше личное облако. Только тогда у `/audio_link` есть файл. |
| `has_note` | Сохранена ли к ней заметка |

**Параметры запроса:** `started_at.gte` и `started_at.lt` принимают время в формате ISO 8601; `sort` может быть `-started_at` (по умолчанию, сначала новые) или `started_at`. Запись, которую вы попросили удалить, сразу исчезает из всех ответов, ещё до удаления её файлов.

`GET /recordings/{id}` возвращает одну такую запись.

## Заметки {#notes}

```bash
curl "$CALLVAULT_API/notes/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{ "data": { "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91", "note": "Plumber confirmed Thursday 9 am, quote 240." } }
```

Заметка — это текст, который вы напечатали или оставили после диктовки. Если заметки нет, ответ будет `404`; сначала проверьте `has_note`, чтобы не тратить запрос.

## Ссылки на аудио {#audio-links}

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

Каждый запрос создаёт новую ссылку на основной аудиофайл записи. Скачайте его обычным `GET`; ссылка сама служит пропуском, поэтому ключ с ней отправлять не нужно:

```bash
curl -o call.m4a "$DOWNLOAD_URL"
```

Ссылка перестаёт работать в момент `expires_at`, через 10 минут после создания, или сразу после отключения ключа, который её запросил, смотря что наступит раньше. Плеер может получать файл частями с помощью запросов `Range`; после 20 запросов ссылка исчерпана. Каждая запрошенная ссылка записывается в журнал аудита вашего аккаунта.

`asset_kind` показывает, какой файл вы получите: `original` для записи с одной дорожкой либо общий микс или файл канала, который CallVault считает основным для импортированной записи. Если аудио записи ещё не загружено полностью, ответ будет `404`.

## Тариф и использование {#plan-and-use}

```bash
curl "$CALLVAULT_API/plan_and_use" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Список с одной записью, вашей: `plan_id` и `plan_name`, `via` (откуда у вас тариф: `grant`, `household`, `override` или `default`), `plan_ends_at`, лимиты и использование личного облака в байтах и файлах, самый большой файл, который принимает ваш тариф, и лимиты открытой платформы (`access_keys_max`, `api_requests_per_day`, `webhook_addresses_max`, `assistant_connections_max`) рядом с `requests_today`. Лимит `null` означает, что тариф его не задаёт.

## Семейная группа {#household}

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

Пустой список означает, что вы не состоите в [семейной группе Family](/user-guide/plans-and-family). API никогда не сообщает, кто остальные участники, и не даёт доступа к их записям.
