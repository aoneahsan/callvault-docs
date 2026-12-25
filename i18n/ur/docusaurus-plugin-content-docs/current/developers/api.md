---
title: "CallVault کی API"
description: "رسائی کلید سے اپنی CallVault ریکارڈنگز، نوٹس، آڈیو لنک، پلان اور گھرانہ REST پر پڑھیں: ہر روٹ curl کی مثال کے ساتھ، خرابیاں اور درخواستوں کی حدیں۔"
sidebar_label: API
sidebar_position: 3
topics: [ڈویلپرز, api, rest, openapi]
keywords: [callvault rest api, call recordings api, download call recording api, openapi callvault]
---

# CallVault کی API

**CallVault کی API،‏ HTTPS پر چلنے والی ایک REST API ہے جو صرف پڑھنے کے لیے ہے۔ اسے [رسائی کلید](/developers/authentication) بھیجیں تو جواب میں JSON ملتا ہے: آپ کی ریکارڈنگز کی تفصیلات، ان کے نوٹس، 10 منٹ والا آڈیو لنک، آپ کا پلان اور آپ کا گھرانہ۔** لکھنے یا حذف کرنے کا کوئی روٹ نہیں۔

نیچے کا ہر روٹ **API کے پتے** کے بعد آتا ہے، جسے [دوسری ایپس ← رسائی کیز](https://callvault.aoneahsan.com/app/other-apps?tab=keys) سے کاپی کریں۔ ان صفحات کی مثالیں وہ پتا `CALLVAULT_API` میں رکھتی ہیں:

```bash
export CALLVAULT_API="paste the API address here"
```

مشین کے پڑھنے والا بیان OpenAPI 3.1 دستاویز ہے، جو ⁨`$CALLVAULT_API/openapi.json`⁩ پر ہے، اور Markdown میں ⁨`$CALLVAULT_API/openapi.md`⁩ پر۔ دونوں کلید کے بغیر جواب دیتے ہیں، اور دونوں اسی تعریف سے بنتے ہیں جس سے روٹس بنتے ہیں، اس لیے ان میں فرق نہیں آ سکتا۔

## روٹس {#routes}

| روٹ | اجازت | جواب میں کیا ملتا ہے |
|---|---|---|
| ⁨`GET /recordings`⁩ | `recordings:read` | آپ کی ریکارڈنگز کا ایک صفحہ، تازہ ترین پہلے |
| ⁨`GET /recordings/{id}`⁩ | `recordings:read` | ایک ریکارڈنگ کی تفصیلات |
| ⁨`GET /notes/{id}`⁩ | `notes:read` | ایک ریکارڈنگ کا نوٹ |
| ⁨`GET /audio_link/{id}`⁩ | `audio:read` | ایک ریکارڈنگ کی آڈیو کے حقائق اور 10 منٹ والا ڈاؤن لوڈ لنک |
| ⁨`GET /plan_and_use`⁩ | `account:read` | آپ کا پلان، اس کی حدیں اور آج کا استعمال |
| ⁨`GET /household`⁩ | `household:read` | وہ گھرانہ جس کے آپ رکن ہیں، اگر ہو |
| ⁨`GET /token`⁩ | کوئی نہیں | آپ کی بھیجی ہوئی کلید کیا کر سکتی ہے |
| ⁨`GET /openapi.json`⁩،‏ ⁨`GET /openapi.md`⁩ | کوئی نہیں، کلید بھی نہیں | اسی API کا بیان |

⁨`{id}`⁩ ہمیشہ ریکارڈنگ کی id ہے، یعنی وہ `id` خانہ جو ⁨`GET /recordings`⁩ واپس کرتا ہے۔

## جواب میں کیا آتا ہے {#what-comes-back}

ایک اندراج ⁨`{ "data": { … } }`⁩ کی صورت میں آتا ہے۔ فہرست ⁨`{ "data": [ … ], "meta": { "next_cursor": …, "limit": … } }`⁩ کی صورت میں آتی ہے۔ جواب کبھی کیش نہیں ہوتے (⁨`cache-control: no-store`⁩)۔

## خرابیاں {#errors}

خرابی اس طرح آتی ہے:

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

| اسٹیٹس | `code` | کیا ہوا |
|---|---|---|
| 400 | `invalid_request` | کوئری کی کوئی قدر غلط ہے، جیسے `limit=500`، یا کرسر کی میعاد ختم ہو گئی |
| 401 | `invalid_token` | کلید موجود نہیں، غلط ٹائپ ہوئی، نامعلوم ہے، میعاد ختم ہے یا بند کر دی گئی ہے |
| 403 | `scope_required` | کلید کو وہ اجازت نہیں دی گئی جو اس روٹ کو چاہیے |
| 404 | `not_found` | آپ کے اکاؤنٹ میں ایسا کوئی اندراج نہیں، یا ریکارڈنگ پر نوٹ نہیں یا اس کی آڈیو اپ لوڈ نہیں ہوئی |
| 405 | `method_not_allowed` | `GET` کے علاوہ کچھ بھی |
| 429 | `rate_limited` | اس کلید کی ایک منٹ میں 120 سے زیادہ، یا آپ کے پلان کی روزانہ درخواستوں سے زیادہ |
| 500 | `internal` | غلطی ہماری ہے۔ ہمیں `correlation_id` بھیجیں، ہم اسے ڈھونڈ لیں گے |

`message` انسان کے پڑھنے کے لیے لکھا گیا ہے اور اسے دکھانا محفوظ ہے۔ جو اندراج کسی اور کا ہو اس کا جواب بالکل وہی ہوتا ہے جو غیر موجود اندراج کا۔

## نتائج کے صفحات {#pages-of-results}

فہرستیں ایک وقت میں 20 اندراج دیتی ہیں۔ `limit` سے 50 تک مانگیں۔ جب `meta.next_cursor` کی قدر `null` نہ ہو تو اگلا صفحہ لینے کے لیے اسے انہی فلٹرز اور ترتیب کے ساتھ `cursor` کے طور پر واپس بھیجیں:

```bash
curl "$CALLVAULT_API/recordings?limit=50&cursor=$NEXT" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

کرسر 15 منٹ چلتا ہے اور صرف انہی فلٹرز اور ترتیب کے ساتھ کام کرتا ہے جن کے لیے بنا تھا۔ میعاد ختم ہو جائے تو اس کے بغیر دوبارہ شروع کریں۔

## درخواستوں کی حدیں {#rate-limits}

ہر جواب میں `ratelimit-limit`،‏ `ratelimit-remaining` اور `ratelimit-reset` (گنتی نئے سرے سے شروع ہونے تک کے سیکنڈ) ہوتے ہیں، آپ کی دو حدوں میں سے جو زیادہ تنگ ہو اس کے لیے: اس کلید کی ایک منٹ میں 120 درخواستیں، اور آپ کے پلان کی روزانہ گنجائش، جو تمام کیز اور معاونین کی مشترکہ ہے اور UTC کی آدھی رات کو نئے سرے سے شروع ہوتی ہے۔ `429` کے ساتھ `retry-after` بھی آتا ہے۔ دوبارہ کوشش سے پہلے اتنے سیکنڈ انتظار کریں: رد ہونے والی درخواست بھی گنی جاتی ہے، اس لیے بغیر رکے کوشش کرتے رہنے سے درخواستیں رد ہی ہوتی رہتی ہیں۔

## ریکارڈنگز {#recordings}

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

| خانہ | مطلب |
|---|---|
| `title` | سمت اور شروع ہونے کے وقت سے بنتا ہے، آپ کے اپنے ٹائم زون میں۔ رابطے کا نام یا نمبر کبھی نہیں۔ |
| `started_at`،‏ `duration_seconds` | کب شروع ہوئی، اور پورے سیکنڈز میں کتنی لمبی ہے |
| `labels` | `phone_call` یا `microphone`، پسندیدہ ہو تو `starred`، اور وہ فون جس پر ریکارڈنگ ہوئی |
| `has_audio` | کیا اس کی آڈیو آپ کے نجی کلاؤڈ میں پوری اپ لوڈ ہو چکی ہے۔ صرف تبھی ⁨`/audio_link`⁩ کے پاس فائل ہوتی ہے۔ |
| `has_note` | کیا آپ نے اس پر نوٹ محفوظ کیا ہے |

**کوئری کے اختیارات:** `started_at.gte` اور `started_at.lt` میں ISO 8601 وقت دیا جاتا ہے؛ `sort` کی قدر ⁨`-started_at`⁩ (پہلے سے طے شدہ، تازہ ترین پہلے) یا `started_at` ہوتی ہے۔ جس ریکارڈنگ کو حذف کرنے کو کہا گیا ہو وہ اسی وقت ہر جواب سے غائب ہو جاتی ہے، اس کی فائلیں ہٹنے سے بھی پہلے۔

⁨`GET /recordings/{id}`⁩ جواب میں انہی میں سے ایک اندراج دیتا ہے۔

## نوٹس {#notes}

```bash
curl "$CALLVAULT_API/notes/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{ "data": { "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91", "note": "Plumber confirmed Thursday 9 am, quote 240." } }
```

نوٹ وہ متن ہے جو آپ نے ٹائپ کیا، یا بولنے کے بعد رکھ لیا۔ جس ریکارڈنگ پر نوٹ نہ ہو اس کا جواب `404` ہے؛ ایک درخواست بچانے کے لیے پہلے `has_note` دیکھ لیں۔

## آڈیو لنکس {#audio-links}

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

ہر درخواست ریکارڈنگ کی مرکزی آڈیو فائل کا نیا لنک بناتی ہے۔ اسے سادہ `GET` سے ڈاؤن لوڈ کریں؛ لنک خود ہی اجازت نامہ ہے، اس لیے اس کے ساتھ کوئی کلید نہ بھیجیں:

```bash
curl -o call.m4a "$DOWNLOAD_URL"
```

لنک `expires_at` پر کام کرنا بند کر دیتا ہے، یعنی بننے کے 10 منٹ بعد، یا اسی وقت جب اسے مانگنے والی کلید بند کر دی جائے، دونوں میں سے جو پہلے ہو۔ پلیئر اسے `Range` درخواستوں سے حصوں میں لے سکتا ہے؛ 20 درخواستوں کے بعد لنک ختم ہو جاتا ہے۔ آپ کا مانگا ہوا ہر لنک آپ کے اکاؤنٹ کے آڈٹ لاگ میں درج ہوتا ہے۔

`asset_kind` بتاتا ہے کہ کون سی فائل ملتی ہے: ایک ٹریک والی ریکارڈنگ کے لیے `original`، یا درآمد کی گئی ریکارڈنگ کے لیے وہ ملی ہوئی یا چینل والی فائل جسے CallVault مرکزی فائل کے طور پر رکھتا ہے۔ جس ریکارڈنگ کی آڈیو پوری اپ لوڈ نہ ہوئی ہو اس کا جواب `404` ہے۔

## پلان اور استعمال {#plan-and-use}

```bash
curl "$CALLVAULT_API/plan_and_use" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

ایک ہی اندراج والی فہرست، آپ کی اپنی: `plan_id` اور `plan_name`،‏ `via` (پلان آپ کو کیسے ملا: `grant`،‏ `household`،‏ `override` یا `default`)، `plan_ends_at`، آپ کے نجی کلاؤڈ کی حدیں اور استعمال بائٹس اور فائلوں میں، وہ سب سے بڑی فائل جو آپ کا پلان قبول کرتا ہے، اور اوپن پلیٹ فارم کی حدیں (`access_keys_max`،‏ `api_requests_per_day`،‏ `webhook_addresses_max`،‏ `assistant_connections_max`) ساتھ `requests_today`۔ حد کی قدر `null` ہو تو پلان نے کوئی حد مقرر نہیں کی۔

## گھرانہ {#household}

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

خالی فہرست کا مطلب ہے کہ آپ کسی [Family گھرانے](/user-guide/plans-and-family) میں نہیں ہیں۔ API کبھی نہیں بتاتی کہ دوسرے ارکان کون ہیں، اور ان کی ریکارڈنگز تک کبھی نہیں پہنچتی۔
