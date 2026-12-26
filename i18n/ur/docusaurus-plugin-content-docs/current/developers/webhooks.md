---
title: "CallVault کے ویب ہُکس"
description: "ریکارڈنگ شامل ہونے یا اس کی آڈیو اپ لوڈ مکمل ہونے پر CallVault آپ کے سرور کو دستخط شدہ POST بھیجتا ہے: ہر واقعہ، دستخط کی جانچ، ٹیسٹ پیغام اور دوبارہ کوششیں۔"
sidebar_label: ویب ہُکس
sidebar_position: 5
topics: [ڈویلپرز, ویب ہُکس, standard-webhooks, دستخط]
keywords: [callvault webhooks, verify webhook signature, standard webhooks node, standard webhooks python, recording uploaded webhook]
---

# ویب ہُکس

**ویب ہُک آپ کے اپنے سرور کو اسی لمحے بتاتا ہے جب CallVault میں کچھ ہوتا ہے: آپ کے اکاؤنٹ میں کوئی ریکارڈنگ شامل ہو، یا اس کی آڈیو اپ لوڈ مکمل ہو۔ CallVault ریکارڈنگ کی تفصیلات کے ساتھ ایک دستخط شدہ `POST` بھیجتا ہے، جس میں رابطے کا نام، فون نمبر، نوٹ کا متن یا آڈیو کبھی نہیں ہوتی۔** ضرورت پڑنے پر وہ [رسائی کلید](/developers/api) سے حاصل کریں۔

پیغامات پر <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a> کے طریقے سے دستخط ہوتے ہیں، اس لیے اس طریقے پر چلنے والی کوئی بھی لائبریری انہیں جانچ سکتی ہے۔

## پتا شامل کرنا {#adding-an-address}

1. ایپ یا [ویب لائبریری](https://callvault.aoneahsan.com/app/other-apps?tab=webhooks) میں **دوسری ایپس ← ویب ہُکس** کھولیں اور **پتا شامل کریں** منتخب کریں۔
2. ⁨`https://`⁩ والا پتا پیسٹ کریں۔ CallVault سادہ `http` پر نہیں بھیجتا۔
3. **کب بھیجیں** کے نیچے ایک یا دونوں واقعات پر نشان لگائیں۔
4. **پتا شامل کریں** منتخب کریں، پھر سامنے آنے والا **دستخطی سیکرٹ** کاپی کریں۔ یہ ⁨`whsec_`⁩ سے شروع ہوتا ہے۔

CallVault پتا محفوظ کرنے سے پہلے اسے جانچتا ہے، اور ہر بار بھیجنے سے پہلے دوبارہ۔ یہ ان کو رد کرتا ہے:

- `https` کے علاوہ کچھ بھی، اور 443 اور 8443 کے علاوہ کوئی پورٹ؛
- پتے کے اندر صارف نام یا پاس ورڈ (اس کی بجائے اپنے سرور پر دستخطی سیکرٹ جانچیں)؛
- 2,048 حروف سے لمبا پتا؛
- ایسا نام جو نجی، مقامی یا لوپ بیک نیٹ ورک کی طرف اشارہ کرے؛
- CallVault کے اپنے سرور۔

کتنے پتے ہو سکتے ہیں، یہ آپ کا پلان طے کرتا ہے: Free پر 3،‏ Pro پر 20،‏ Family پر 40۔

دستخطی سیکرٹ پر بھی [10 منٹ کا اصول](/developers/authentication#showing-a-key-again-the-10-minute-rule) لاگو ہے: یہ صرف سائن ان کے 10 منٹ کے اندر دوبارہ دکھایا جا سکتا ہے، اور دو مرحلہ سائن ان آن ہو تو کوڈ کے ساتھ۔

## پیغام کیسا ہوتا ہے {#what-a-message-looks-like}

```http
POST /hooks/callvault HTTP/1.1
content-type: application/json
user-agent: CallVault-Webhooks/1.0
webhook-id: msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74
webhook-timestamp: 1795269731
webhook-signature: v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=

{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{…}}
```

| حصہ | مطلب |
|---|---|
| `webhook-id` | واقعے کی id۔ یہ ہر دوبارہ کوشش اور **دوبارہ بھیجیں** پر وہی رہتی ہے، اس لیے دہرائے گئے پیغام کو نظرانداز کرنے کے لیے اسے استعمال کریں۔ |
| `webhook-timestamp` | اس کوشش پر دستخط کب ہوئے، Unix سیکنڈز میں |
| `webhook-signature` | ایک یا زیادہ ⁨`v1,<signature>`⁩ قدریں، جن کے درمیان اسپیس ہوتی ہے |
| `type` | واقعہ، نیچے دی گئی فہرست میں سے |
| `timestamp` | واقعہ کب ہوا |
| `data` | واقعے کی تفصیلات |

## واقعات {#events}

### recording.created {#recordingcreated}

ایک ریکارڈنگ آپ کے CallVault اکاؤنٹ تک پہنچی: فون سے ہم وقت ہو کر یا درآمد ہو کر۔ `data` میں وہی خانے انہی ناموں سے ہوتے ہیں جو [API](/developers/api#recordings) کی ریکارڈنگ میں ہیں، سوائے `has_audio` اور `has_note` کے۔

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

کسی ریکارڈنگ کی مرکزی آڈیو فائل آپ کے نجی کلاؤڈ میں پوری اپ لوڈ ہو گئی۔ اب سے ⁨`GET /audio_link/{id}`⁩ کے پاس لنک دینے کو فائل ہے۔ `id` ریکارڈنگ کی id ہے۔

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

ایک ریکارڈنگ کے دونوں واقعات کسی بھی ترتیب سے آ سکتے ہیں: سست کنکشن پر ہو سکتا ہے کہ ریکارڈنگ کی تفصیلات سرور تک پہنچنے سے پہلے آڈیو مکمل ہو جائے۔ اس بات پر بھروسا نہ کریں کہ `recording.created` پہلے آئے گا۔

### webhook.test {#webhooktest}

یہ صرف تب بھیجا جاتا ہے جب آپ کسی پتے پر **ٹیسٹ بھیجیں** منتخب کریں، اور صرف اسی پتے پر۔

```json
{ "type": "webhook.test", "timestamp": "2026-11-21T14:10:02.031Z", "data": { "message": "Test event" } }
```

جس شخص کا اکاؤنٹ حذف ہو رہا ہو اس کے لیے کچھ نہیں بھیجا جاتا، اور جو تبدیلی محفوظ نہ ہو سکے وہ بھی کچھ نہیں بھیجتی: واقعہ ڈیٹابیس کے اسی مرحلے میں لکھا جاتا ہے جس میں خود تبدیلی۔

## دستخط جانچنا {#checking-the-signature}

دستخط ⁨`{webhook-id}.{webhook-timestamp}.{raw body}`⁩ پر base64 میں HMAC-SHA256 ہوتا ہے، جس کی کلید آپ کے سیکرٹ کا ⁨`whsec_`⁩ کے بعد والا حصہ ہے، base64 سے کھولا ہوا۔ اسے انہی **کچے بائٹس** پر جانچیں جو آپ کو ملے؛ JSON کو پڑھ کر دوبارہ لکھنے سے بائٹس بدل جاتے ہیں اور جانچ ناکام ہو جاتی ہے۔ جو وقت آپ کی گھڑی سے پانچ منٹ سے زیادہ دور ہو اسے رد کریں، تاکہ بعد میں دہرایا گیا پرانا پیغام بھی رد ہو جائے۔

### Node {#node}

کوئی ڈیپینڈنسی نہیں؛ Node 18 یا اس سے نیا۔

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

Express میں صرف اسی ایک روٹ پر باڈی کچی پڑھیں:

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

صرف معیاری لائبریری؛ Python 3.9 یا اس سے نیا۔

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

Flask میں `request.headers` اور ⁨`request.get_data()`⁩ دیں؛ Django میں `request.headers` اور `request.body`۔

### جانچنے کے لیے ایک پیغام {#a-message-to-test-against}

جب `now` کی قدر `1795269731` ہو تو اوپر کے دونوں فنکشن اس پیغام کے لیے true دیتے ہیں، اور باڈی کا ایک بائٹ بھی بدل جائے تو false۔ اصل پتا جوڑنے سے پہلے اس سے اپنا کوڈ جانچ لیں۔ یہ سیکرٹ صرف مثال ہے، CallVault نے اسے کبھی جاری نہیں کیا۔

| | قدر |
|---|---|
| سیکرٹ | ⁨`whsec_dO3cgGthomKhO8+dbHiKfexif0Uh+oC6f1o5zB6hLQY=`⁩ |
| `webhook-id` | `msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74` |
| `webhook-timestamp` | `1795269731` |
| `webhook-signature` | ⁨`v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=`⁩ |

باڈی، بالکل اسی طرح، ایک ہی سطر میں:

```json
{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{"id":"3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91","title":"Incoming call, 21 Nov, 13:49","started_at":"2026-11-21T13:49:37+00:00","duration_seconds":734,"labels":["phone_call","starred","Pixel 8"]}}
```

## جواب اور دوبارہ کوششیں {#answering-and-retries}

10 سیکنڈ کے اندر کسی بھی `2xx` سے جواب دیں۔ کوئی اور جواب، یا کوئی جواب نہ آنا، ناکام کوشش ہے، اور CallVault 5 سیکنڈ، 5 منٹ، 30 منٹ، 2 گھنٹے، 5 گھنٹے، 10 گھنٹے اور 10 گھنٹے بعد دوبارہ کوشش کرتا ہے: کل آٹھ کوششیں، جن میں آخری پہلی کے تقریباً 28 گھنٹے بعد ہوتی ہے۔ ہر کوشش اس پتے کی **ترسیلات** میں اپنے اسٹیٹس اور وقت کے ساتھ درج ہوتی ہے، اور **دوبارہ بھیجیں** اسی `webhook-id` کے ساتھ ایک کو پھر بھیجتا ہے۔

دو صورتوں میں پتا بند ہو جاتا ہے:

- **⁨`410 Gone`⁩** اسے فوراً بند کر دیتا ہے۔ وصول کرنے والا سرور ریٹائر کرتے وقت یہ استعمال کریں۔
- **پانچ دن کی ناکام ترسیل** اسے بند کر دیتی ہے، اور CallVault آپ کو ای میل کرتا ہے کہ آخری جواب کیا ملا اور کتنی ترسیلات منتظر ہیں۔

CallVault کبھی ری ڈائریکٹ کے پیچھے نہیں جاتا؛ `3xx` ناکام کوشش شمار ہوتا ہے۔ وصول کرنے والا سرور ٹھیک کرنے کے بعد **دوبارہ آن کریں** منتخب کریں۔

## سیکرٹ بدلنا {#replacing-the-secret}

**سیکرٹ بدلیں** نیا سیکرٹ بناتا ہے۔ اگلے 24 گھنٹے ہر پیغام پر دو دستخط ہوتے ہیں، نئے سیکرٹ والا پہلے، اس لیے آپ کی جانچ دونوں میں سے کسی سے بھی کامیاب ہوتی ہے۔ نیا سیکرٹ اسی دن کے اندر اپنے سرور پر رکھ دیں۔

## پتا روکنا یا ہٹانا {#pausing-or-removing-an-address}

**روکیں** بھیجنا بند کر دیتا ہے: رکے ہوئے وقت میں ہونے والے واقعات اس پتے پر بعد میں بھی نہیں بھیجے جاتے۔ **دوبارہ شروع کریں** اسی لمحے سے پھر بھیجنے لگتا ہے۔ **پتا ہٹائیں** اسے ہمیشہ کے لیے ختم کر دیتا ہے۔
