---
title: "إشعارات Webhook من CallVault"
description: "يرسل CallVault إلى خادمك طلب POST موقّعًا عند إضافة تسجيل أو اكتمال رفع صوته: كل حدث، والتحقق من التوقيع، ورسالة اختبار، وإعادة المحاولات."
sidebar_label: Webhook
sidebar_position: 5
topics: [المطوّرون, Webhook, Standard Webhooks, التوقيع]
keywords: [callvault webhooks, verify webhook signature, standard webhooks node, standard webhooks python, recording uploaded webhook]
---

# Webhook

**يصل إشعار Webhook إلى خادمك لحظة وقوع حدث في CallVault: إضافة تسجيل إلى حسابك، أو اكتمال رفع صوته. يرسل CallVault طلب `POST` موقّعًا يحمل تفاصيل التسجيل، ولا يحمل أبدًا اسم جهة اتصال أو رقم هاتف أو نص ملاحظة أو صوتًا.** وعند الحاجة إلى هذه البيانات، يمكنك جلبها بـ[مفتاح وصول](/developers/api).

تُوقَّع الرسائل بطريقة <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>، فتستطيع أي مكتبة تدعم هذا المعيار التحقق منها.

## إضافة عنوان {#adding-an-address}

1. فتح **تطبيقات أخرى ← Webhook** في التطبيق أو في [مكتبة الويب](https://callvault.aoneahsan.com/app/other-apps?tab=webhooks) واختيار **إضافة عنوان**.
2. لصق عنوان ⁨`https://`⁩. لا يرسل CallVault إلى `http` العادي.
3. تحديد أحد الحدثين أو كليهما تحت **الإرسال عند**.
4. اختيار **إضافة العنوان**، ثم نسخ **مفتاح التوقيع السري** الذي يظهر. وهو يبدأ بـ ⁨`whsec_`⁩.

يتحقق CallVault من العنوان قبل حفظه، ومرة أخرى قبل كل إرسال. وهو يرفض:

- أي شيء غير `https`، والمنافذ غير 443 و8443؛
- عنوانًا يتضمن اسم مستخدم أو كلمة مرور (والبديل أن يتحقق خادمك من التوقيع بمفتاح التوقيع السري)؛
- عنوانًا أطول من 2,048 حرفًا؛
- اسمًا يشير إلى شبكة خاصة أو محلية أو شبكة استرجاع (loopback)؛
- خوادم CallVault نفسها.

تحدد خطتك عدد العناوين التي يمكن أن تكون لديك: 3 في Free و20 في Pro و40 في Family.

يتبع مفتاح التوقيع السري [قاعدة الدقائق العشر](/developers/authentication#showing-a-key-again-the-10-minute-rule): لا يمكنك إظهاره مجددًا إلا خلال 10 دقائق من تسجيل الدخول، مع رمز عندما يكون تسجيل الدخول بخطوتين مفعّلًا.

## كيف تبدو الرسالة {#what-a-message-looks-like}

```http
POST /hooks/callvault HTTP/1.1
content-type: application/json
user-agent: CallVault-Webhooks/1.0
webhook-id: msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74
webhook-timestamp: 1795269731
webhook-signature: v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=

{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{…}}
```

| الجزء | المعنى |
|---|---|
| `webhook-id` | معرّف الحدث. لا يتغير مع إعادة المحاولة ولا مع **إعادة الإرسال**، فيمكنك به تجاهل الرسائل المكررة. |
| `webhook-timestamp` | وقت توقيع هذه المحاولة، بثواني Unix |
| `webhook-signature` | قيمة واحدة أو أكثر من ⁨`v1,<signature>`⁩ تفصل بينها مسافات |
| `type` | الحدث، من القائمة أدناه |
| `timestamp` | وقت وقوع الحدث |
| `data` | تفاصيل الحدث |

## الأحداث {#events}

### recording.created {#recordingcreated}

وصل تسجيل إلى حسابك على CallVault: بالمزامنة من الهاتف أو بالاستيراد. يحمل `data` الحقول نفسها، بالأسماء نفسها، التي يحملها التسجيل في [واجهة API](/developers/api#recordings)، ما عدا `has_audio` و`has_note`.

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

اكتمل رفع الملف الصوتي الرئيسي لتسجيل إلى سحابتك الخاصة. ومن هذه اللحظة يستطيع ⁨`GET /audio_link/{id}`⁩ إنشاء رابط إلى الملف. و`id` هو معرّف التسجيل.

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

قد يصل حدثا التسجيل الواحد بأي ترتيب: فمع اتصال بطيء قد يكتمل رفع الصوت قبل وصول تفاصيل التسجيل إلى الخادم. ولا ينبغي الاعتماد على وصول `recording.created` أولًا.

### webhook.test {#webhooktest}

لا يُرسل إلا عند اختيار **إرسال اختبار** على عنوان، وإلى ذلك العنوان وحده.

```json
{ "type": "webhook.test", "timestamp": "2026-11-21T14:10:02.031Z", "data": { "message": "Test event" } }
```

لا تُرسل أي رسالة عن شخص يجري حذف حسابه، ولا عن تغيير فشل حفظه، لأن الحدث والتغيير نفسه يُكتبان في قاعدة البيانات في خطوة واحدة.

## التحقق من التوقيع {#checking-the-signature}

التوقيع هو HMAC-SHA256 بترميز base64 محسوب على ⁨`{webhook-id}.{webhook-timestamp}.{raw body}`⁩، أما مفتاح الحساب فهو ما يلي ⁨`whsec_`⁩ في مفتاحك السري، بعد فك ترميزه من base64. ويجب التحقق منه على **البايتات الخام** كما وصلت، لأن تحليل JSON ثم تحويله إلى نص من جديد يغيّر البايتات فيفشل التحقق. ويلزم رفض أي رسالة يختلف طابعها الزمني عن ساعة خادمك بأكثر من خمس دقائق، فتُرفض بذلك أيضًا رسالة قديمة أعاد أحدهم إرسالها.

### Node {#node}

من دون اعتماديات، مع Node 18 أو أحدث.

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

مع Express، يُقرأ نص الطلب خامًا على ذلك المسار وحده:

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

المكتبة القياسية فقط، مع Python 3.9 أو أحدث.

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

في Flask، يُمرَّر `request.headers` و⁨`request.get_data()`⁩، وفي Django، ‏`request.headers` و`request.body`.

### رسالة للاختبار عليها {#a-message-to-test-against}

تعيد كلتا الدالتين أعلاه القيمة true لهذه الرسالة عندما تكون `now` هي `1795269731`، والقيمة false إذا تغيّر بايت واحد من نص الطلب. ويمكنك استخدامها للتحقق من شيفرتك قبل توجيه عنوان حقيقي إليها. والمفتاح السري مثال، ولم يُصدره CallVault قط.

| | القيمة |
|---|---|
| المفتاح السري | ⁨`whsec_dO3cgGthomKhO8+dbHiKfexif0Uh+oC6f1o5zB6hLQY=`⁩ |
| `webhook-id` | `msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74` |
| `webhook-timestamp` | `1795269731` |
| `webhook-signature` | ⁨`v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=`⁩ |

نص الطلب، بالضبط، في سطر واحد:

```json
{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{"id":"3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91","title":"Incoming call, 21 Nov, 13:49","started_at":"2026-11-21T13:49:37+00:00","duration_seconds":734,"labels":["phone_call","starred","Pixel 8"]}}
```

## الرد وإعادة المحاولات {#answering-and-retries}

يلزم أن يرد خادمك بأي رمز `2xx` خلال 10 ثوانٍ. وأي رد آخر، أو غياب الرد، يُعد محاولة فاشلة، فيعيد CallVault المحاولة بعد 5 ثوانٍ، ثم 5 دقائق، ثم 30 دقيقة، ثم ساعتين، ثم 5 ساعات، ثم 10 ساعات، ثم 10 ساعات: ثماني محاولات في المجموع، آخرها بعد نحو 28 ساعة من الأولى. وتظهر كل محاولة بحالتها ووقتها تحت **عمليات التسليم** لذلك العنوان، ويمكنك إرسال أي منها من جديد عبر **إعادة الإرسال** بقيمة `webhook-id` نفسها.

يتوقف العنوان في حالتين:

- **⁨`410 Gone`⁩** يوقفه فورًا. وهو الرد المناسب عند الاستغناء عن الخادم المستقبِل.
- **فشل التسليم طوال خمسة أيام** يوقفه، وتصلك من CallVault رسالة إلكترونية فيها آخر رد تلقاه وعدد عمليات التسليم المنتظرة.

لا يتبع CallVault عمليات إعادة التوجيه أبدًا، ويَعُدّ الرد `3xx` محاولة فاشلة. وبعد إصلاح الخادم المستقبِل، يُختار **إعادة التشغيل**.

## استبدال المفتاح السري {#replacing-the-secret}

ينشئ **استبدال المفتاح السري** مفتاحًا جديدًا. وخلال الـ24 ساعة التالية تحمل كل رسالة توقيعين، أولهما بالمفتاح الجديد، فينجح التحقق على خادمك بأي من المفتاحين. ويلزم وضع المفتاح السري الجديد على خادمك خلال ذلك اليوم.

## إيقاف عنوان مؤقتًا أو إزالته {#pausing-or-removing-an-address}

مع **إيقاف مؤقت** يتوقف الإرسال، وما يقع من أحداث في أثنائه لا يُرسل إلى ذلك العنوان لاحقًا. ومع **استئناف** يعود الإرسال من تلك اللحظة. أما **إزالة العنوان** فتنهي الإرسال إليه نهائيًا.
