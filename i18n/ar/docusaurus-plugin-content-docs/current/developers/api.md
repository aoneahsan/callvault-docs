---
title: "واجهة API من CallVault"
description: "قراءة تسجيلاتك وملاحظاتك وروابط الصوت وخطتك وعائلتك في CallVault عبر REST بمفتاح وصول: كل مسار مع مثال curl، والأخطاء، وحدود عدد الطلبات."
sidebar_label: واجهة API
sidebar_position: 3
topics: [المطوّرون, API, REST, OpenAPI]
keywords: [callvault rest api, call recordings api, download call recording api, openapi callvault]
---

# واجهة API من CallVault

**واجهة API من CallVault هي واجهة REST للقراءة فقط عبر HTTPS. ترسل [مفتاح وصول](/developers/authentication) وتحصل على JSON: تفاصيل تسجيلاتك، والملاحظات عليها، ورابط صوت مدته 10 دقائق، وخطتك، وعائلتك.** ولا توجد مسارات للكتابة أو الحذف.

يأتي كل مسار أدناه بعد **عنوان API**، الذي تنسخه من [تطبيقات أخرى ← مفاتيح الوصول](https://callvault.aoneahsan.com/app/other-apps?tab=keys). وتحفظ الأمثلة في هذه الصفحات ذلك العنوان في `CALLVAULT_API`:

```bash
export CALLVAULT_API="paste the API address here"
```

الوصف المقروء آليًا هو مستند OpenAPI 3.1 على ⁨`$CALLVAULT_API/openapi.json`⁩، ويُقدَّم أيضًا بصيغة Markdown على ⁨`$CALLVAULT_API/openapi.md`⁩. يجيب كلاهما من دون مفتاح، ويُبنى كلاهما من التعريف نفسه الذي تُبنى منه المسارات، فلا يمكن أن يختلفا عنها.

## المسارات {#routes}

| المسار | الإذن | ما يجيب به |
|---|---|---|
| `GET /recordings` | `recordings:read` | صفحة من تسجيلاتك، الأحدث أولًا |
| ⁨`GET /recordings/{id}`⁩ | `recordings:read` | تفاصيل تسجيل واحد |
| ⁨`GET /notes/{id}`⁩ | `notes:read` | الملاحظة على تسجيل واحد |
| ⁨`GET /audio_link/{id}`⁩ | `audio:read` | بيانات صوت تسجيل واحد ورابط تنزيل مدته 10 دقائق |
| `GET /plan_and_use` | `account:read` | خطتك وحدودها واستخدام اليوم |
| `GET /household` | `household:read` | العائلة التي تنتمي إليها، إن وُجدت |
| `GET /token` | لا شيء | ما يمكن للمفتاح الذي أرسلته فعله |
| `GET /openapi.json`، ‏`GET /openapi.md` | لا شيء، ومن دون مفتاح | وصف هذه الواجهة |

⁨`{id}`⁩ هو دائمًا معرّف تسجيل، أي حقل `id` الذي يعيده `GET /recordings`.

## ما الذي يعود {#what-comes-back}

يصل السجل الواحد بالشكل ⁨`{ "data": { … } }`⁩. وتصل القائمة بالشكل ⁨`{ "data": [ … ], "meta": { "next_cursor": …, "limit": … } }`⁩. ولا تُخزَّن الردود مؤقتًا أبدًا (`cache-control: no-store`).

## الأخطاء {#errors}

يصل الخطأ بهذا الشكل:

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

| الحالة | `code` | ما الذي حدث |
|---|---|---|
| 400 | `invalid_request` | قيمة في الاستعلام غير صحيحة، مثل `limit=500`، أو انتهت صلاحية المؤشر |
| 401 | `invalid_token` | المفتاح مفقود أو مكتوب خطأً أو غير معروف أو منتهي الصلاحية أو متوقف |
| 403 | `scope_required` | لم يُمنح المفتاح الإذن الذي يحتاج إليه هذا المسار |
| 404 | `not_found` | لا يوجد سجل كهذا في حسابك، أو تسجيل بلا ملاحظة أو بلا صوت مرفوع |
| 405 | `method_not_allowed` | أي شيء غير `GET` |
| 429 | `rate_limited` | أكثر من 120 في الدقيقة لهذا المفتاح، أو أكثر من الطلبات اليومية في خطتك |
| 500 | `internal` | الخطأ منا. يُرجى إرسال `correlation_id` إلينا لنتمكن من العثور عليه |

كُتب `message` ليقرأه شخص ويمكن عرضه بأمان. والسجل الذي يخص شخصًا آخر يعطي الرد نفسه تمامًا كسجل غير موجود.

## صفحات النتائج {#pages-of-results}

تعيد القوائم 20 عنصرًا في كل مرة. ويمكن طلب ما يصل إلى 50 باستخدام `limit`. وعندما لا تكون `meta.next_cursor` هي `null`، تُرسل من جديد في `cursor` مع عوامل التصفية والترتيب نفسها للحصول على الصفحة التالية:

```bash
curl "$CALLVAULT_API/recordings?limit=50&cursor=$NEXT" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

يدوم المؤشر 15 دقيقة ولا يعمل إلا مع عوامل التصفية والترتيب التي أُنشئ لها. وإذا انتهت صلاحيته، يلزم البدء من جديد من دونه.

## حدود عدد الطلبات {#rate-limits}

يحمل كل رد `ratelimit-limit` و`ratelimit-remaining` و`ratelimit-reset` (الثواني المتبقية إلى إعادة ضبط النافذة) للحد الأضيق من حدّيك: 120 طلبًا في الدقيقة لهذا المفتاح، والحصة اليومية لخطتك عبر كل المفاتيح والمساعدين، وتُعاد ضبطها عند منتصف الليل بتوقيت UTC. ويحمل الرد `429` أيضًا `retry-after`. يلزم انتظار ذلك العدد من الثواني قبل إعادة المحاولة: فالطلب المرفوض يُحسب أيضًا، لذا لا تؤدي إعادة المحاولة في حلقة متلاحقة إلا إلى استمرار الرفض.

## التسجيلات {#recordings}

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

| الحقل | المعنى |
|---|---|
| `title` | يتكوّن من الاتجاه ووقت البدء بمنطقتك الزمنية. ولا يكون أبدًا اسم جهة اتصال أو رقمًا. |
| `started_at`، ‏`duration_seconds` | وقت بدئه، ومدته بالثواني الكاملة |
| `labels` | `phone_call` أو `microphone`، و`starred` عندما تميّزه بنجمة، والهاتف الذي سُجّل عليه |
| `has_audio` | ما إذا كان صوته قد اكتمل رفعه إلى سحابتك الخاصة. وعندها فقط يكون لدى ⁨`/audio_link`⁩ ملف. |
| `has_note` | ما إذا كنت قد حفظت ملاحظة عليه |

**خيارات الاستعلام:** يأخذ `started_at.gte` و`started_at.lt` وقتًا بصيغة ISO 8601، وقيمة `sort` هي ⁨`-started_at`⁩ (الافتراضية، الأحدث أولًا) أو `started_at`. والتسجيل الذي طلبت حذفه يختفي من كل رد فورًا، قبل إزالة ملفاته.

يجيب ⁨`GET /recordings/{id}`⁩ بواحد من هذه السجلات.

## الملاحظات {#notes}

```bash
curl "$CALLVAULT_API/notes/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{ "data": { "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91", "note": "Plumber confirmed Thursday 9 am, quote 240." } }
```

الملاحظة هي النص الذي كتبته، أو احتفظت به بعد إملائه. ويجيب التسجيل الذي لا ملاحظة عليه بـ `404`، لذا يوفّر التحقق من `has_note` أولًا طلبًا.

## روابط الصوت {#audio-links}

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

ينشئ كل طلب رابطًا جديدًا إلى الملف الصوتي الرئيسي للتسجيل. يُنزَّل بطلب `GET` عادي، والرابط نفسه هو بيانات الاعتماد، لذا لا يُرسل معه أي مفتاح:

```bash
curl -o call.m4a "$DOWNLOAD_URL"
```

يتوقف الرابط عن العمل عند `expires_at`، أي بعد 10 دقائق من إنشائه، أو بمجرد إيقاف المفتاح الذي طلبه، أيهما أقرب. ويمكن لمشغّل جلبه على أجزاء بطلبات `Range`، وبعد 20 طلبًا يُستنفد الرابط. ويُدوَّن كل رابط تطلبه في سجل التدقيق لحسابك.

يذكر `asset_kind` الملف الذي تحصل عليه: `original` لتسجيل بمسار واحد، أو الملف المدمج أو ملف القناة الذي يحتفظ به CallVault كملف رئيسي لتسجيل مستورد. ويجيب التسجيل الذي لم يكتمل رفع صوته بـ `404`.

## الخطة والاستخدام {#plan-and-use}

```bash
curl "$CALLVAULT_API/plan_and_use" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

قائمة بسجل واحد هو سجلك: `plan_id` و`plan_name`، و`via` (كيف حصلت على الخطة: `grant` أو `household` أو `override` أو `default`)، و`plan_ends_at`، وحدود سحابتك الخاصة واستخدامها بالبايت وبعدد الملفات، وأكبر ملف تقبله خطتك، وحدود المنصة المفتوحة (`access_keys_max` و`api_requests_per_day` و`webhook_addresses_max` و`assistant_connections_max`) بجانب `requests_today`. والحد الذي قيمته `null` يعني أن الخطة لا تضع حدًا.

## العائلة {#household}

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

القائمة الفارغة تعني أنك لست في [عائلة على خطة Family](/user-guide/plans-and-family). ولا تذكر واجهة API أبدًا من هم الأعضاء الآخرون، ولا تصل أبدًا إلى تسجيلاتهم.
