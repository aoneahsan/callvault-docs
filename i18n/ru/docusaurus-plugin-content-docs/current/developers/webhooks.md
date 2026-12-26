---
title: "Вебхуки CallVault"
description: "CallVault отправляет на ваш сервер подписанный POST, когда добавлена запись или загружено её аудио: все события, проверка подписи, тестовое сообщение и повторы."
sidebar_label: Вебхуки
sidebar_position: 5
topics: [разработчикам, вебхуки, standard-webhooks, подпись]
keywords: [callvault webhooks, verify webhook signature, standard webhooks node, standard webhooks python, recording uploaded webhook]
---

# Вебхуки

**Вебхук сразу сообщает вашему серверу, что в CallVault что-то произошло: в ваш аккаунт добавлена запись или завершилась загрузка её аудио. CallVault отправляет подписанный `POST` со сведениями о записи, но никогда не отправляет имя контакта, номер телефона, текст заметки или аудио.** Заметку и аудио при необходимости можно получить с [ключом доступа](/developers/api).

Сообщения подписаны по стандарту <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>, поэтому проверить их может любая библиотека, которая его поддерживает.

## Как добавить адрес {#adding-an-address}

1. Откройте **Другие приложения → Вебхуки** в приложении или в [веб-библиотеке](https://callvault.aoneahsan.com/app/other-apps?tab=webhooks) и выберите **Добавить адрес**.
2. Вставьте адрес с `https://`. На обычный `http` CallVault не отправляет.
3. В разделе **Когда отправлять** отметьте одно или оба события.
4. Нажмите **Добавить адрес**, затем скопируйте появившийся **Секрет подписи**. Он начинается с `whsec_`.

CallVault проверяет адрес, прежде чем сохранить его, и ещё раз перед каждой отправкой. Не принимаются:

- всё, кроме `https`, и порты, кроме 443 и 8443;
- имя пользователя или пароль внутри адреса (вместо них проверяйте на своём сервере секрет подписи);
- адрес длиннее 2048 символов;
- имя, которое указывает на частную, локальную сеть или на само устройство (loopback);
- собственные серверы CallVault.

Сколько адресов можно добавить, определяет тариф: 3 на Free, 20 на Pro, 40 на Family.

Для секрета подписи действует [правило 10 минут](/developers/authentication#showing-a-key-again-the-10-minute-rule): показать его снова можно только в течение 10 минут после входа, а если включён двухэтапный вход, то с кодом.

## Как выглядит сообщение {#what-a-message-looks-like}

```http
POST /hooks/callvault HTTP/1.1
content-type: application/json
user-agent: CallVault-Webhooks/1.0
webhook-id: msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74
webhook-timestamp: 1795269731
webhook-signature: v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=

{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{…}}
```

| Часть | Значение |
|---|---|
| `webhook-id` | ID события. Он не меняется при повторах и после нажатия **Отправить снова**, поэтому по нему можно отбросить повтор. |
| `webhook-timestamp` | Когда подписана эта попытка, в секундах Unix |
| `webhook-signature` | Одно или несколько значений `v1,<signature>` через пробел |
| `type` | Событие из списка ниже |
| `timestamp` | Когда произошло событие |
| `data` | Сведения о событии |

## События {#events}

### recording.created {#recordingcreated}

Запись появилась в вашем аккаунте CallVault: синхронизирована с телефона или импортирована. В `data` те же поля с теми же названиями, что и у записи в [API](/developers/api#recordings), но без `has_audio` и `has_note`.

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

Основной аудиофайл записи полностью загружен в ваше личное облако. С этого момента `GET /audio_link/{id}` может дать ссылку на файл. `id` — это ID записи.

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

Два события об одной записи могут прийти в любом порядке: при медленной связи аудио может загрузиться раньше, чем сведения о записи дойдут до сервера. Не рассчитывайте, что `recording.created` придёт первым.

### webhook.test {#webhooktest}

Отправляется, только когда вы выбираете **Отправить тест** для адреса, и только на этот адрес.

```json
{ "type": "webhook.test", "timestamp": "2026-11-21T14:10:02.031Z", "data": { "message": "Test event" } }
```

Если аккаунт человека удаляется, о нём ничего не отправляется. Если изменение не удалось сохранить, тоже ничего не отправляется: событие записывается в базу данных тем же шагом, что и само изменение.

## Проверка подписи {#checking-the-signature}

Подпись — это HMAC-SHA256 в base64 от строки `{webhook-id}.{webhook-timestamp}.{raw body}`, где ключом служит декодированная из base64 часть секрета после `whsec_`. Проверяйте подпись по **исходным байтам**, которые вы получили: если разобрать JSON и собрать его снова, байты изменятся и проверка не пройдёт. Отклоняйте сообщение, если его время отличается от ваших часов больше чем на пять минут: тогда будет отклонено и старое сообщение, отправленное повторно.

### Node {#node}

Без зависимостей; Node 18 или новее.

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

В Express читайте на этом маршруте необработанное тело запроса:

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

Только стандартная библиотека; Python 3.9 или новее.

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

Во Flask передайте `request.headers` и `request.get_data()`, в Django — `request.headers` и `request.body`.

### Сообщение для проверки {#a-message-to-test-against}

Обе функции выше возвращают true для этого сообщения, если `now` равно `1795269731`, и false, если в теле изменён хотя бы один байт. Проверьте с его помощью собственный код, прежде чем направлять на него настоящий адрес. Секрет приведён для примера, CallVault никогда его не выдавал.

| | Значение |
|---|---|
| Секрет | `whsec_dO3cgGthomKhO8+dbHiKfexif0Uh+oC6f1o5zB6hLQY=` |
| `webhook-id` | `msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74` |
| `webhook-timestamp` | `1795269731` |
| `webhook-signature` | `v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=` |

Тело сообщения, в точности, одной строкой:

```json
{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{"id":"3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91","title":"Incoming call, 21 Nov, 13:49","started_at":"2026-11-21T13:49:37+00:00","duration_seconds":734,"labels":["phone_call","starred","Pixel 8"]}}
```

## Ответы и повторы {#answering-and-retries}

Ответьте любым кодом `2xx` в течение 10 секунд. Любой другой ответ или его отсутствие считается неудачной попыткой, и CallVault пробует снова через 5 секунд, 5 минут, 30 минут, 2 часа, 5 часов, 10 часов и 10 часов: всего восемь попыток, последняя примерно через 28 часов после первой. Каждая попытка видна в разделе **Доставки** этого адреса со статусом и временем, а **Отправить снова** повторяет её с тем же `webhook-id`.

Адрес отключается в двух случаях:

- **`410 Gone`** отключает его сразу. Используйте этот ответ, когда приёмник больше не нужен.
- **Пять дней неудачных доставок** отключают адрес, и CallVault сообщает вам в письме последний полученный ответ и сколько доставок ждут отправки.

CallVault никогда не переходит по перенаправлениям; `3xx` считается неудачной попыткой. Когда исправите приёмник, выберите **Включить снова**.

## Замена секрета {#replacing-the-secret}

**Заменить секрет** создаёт новый. Следующие 24 часа в каждом сообщении две подписи, первой идёт подпись новым секретом, поэтому проверка проходит с любым из них. За это время поместите новый секрет на свой сервер.

## Приостановить или удалить адрес {#pausing-or-removing-an-address}

**Приостановить** прекращает отправку: события, которые произойдут во время паузы, на этот адрес позже не придут. **Возобновить** снова включает отправку с этого момента. **Удалить адрес** убирает его навсегда.
