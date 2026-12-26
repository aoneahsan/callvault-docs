---
title: "CallVault के वेबहुक"
description: "रिकॉर्डिंग जुड़ने या उसका ऑडियो पूरा अपलोड होने पर CallVault आपके सर्वर को हस्ताक्षर वाला POST भेजता है: हर इवेंट, हस्ताक्षर की जांच, एक टेस्ट संदेश और दोबारा कोशिशें।"
sidebar_label: "वेबहुक"
sidebar_position: 5
topics: [डेवलपर, वेबहुक, Standard Webhooks, हस्ताक्षर]
keywords: [callvault webhooks, verify webhook signature, standard webhooks node, standard webhooks python, recording uploaded webhook]
---

# वेबहुक

**CallVault में कुछ होते ही वेबहुक आपके अपने सर्वर को बताता है: आपके खाते में कोई रिकॉर्डिंग जुड़ी, या उसका ऑडियो पूरा अपलोड हुआ। CallVault रिकॉर्डिंग की जानकारी के साथ हस्ताक्षर वाला `POST` भेजता है, संपर्क का नाम, फ़ोन नंबर, नोट का टेक्स्ट या ऑडियो कभी नहीं।** इनकी ज़रूरत हो, तो उन्हें [एक्सेस कुंजी](/developers/api) से लें।

संदेशों पर <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a> के तरीके से हस्ताक्षर होते हैं, इसलिए उसे लागू करने वाली कोई भी लाइब्रेरी उन्हें जांच सकती है।

## पता जोड़ना {#adding-an-address}

1. ऐप या [वेब लाइब्रेरी](https://callvault.aoneahsan.com/app/other-apps?tab=webhooks) में **अन्य ऐप्स → वेबहुक** खोलें और **पता जोड़ें** चुनें।
2. एक `https://` पता पेस्ट करें। CallVault सादे `http` पर नहीं भेजता।
3. **कब भेजें** में एक या दोनों इवेंट चुनें।
4. **पता जोड़ें** चुनें, फिर जो **साइनिंग सीक्रेट** दिखे, उसे कॉपी करें। वह `whsec_` से शुरू होता है।

CallVault पते को सेव करने से पहले और फिर हर बार भेजने से पहले जांचता है। वह इन्हें ठुकराता है:

- `https` के अलावा कुछ भी, और 443 और 8443 के अलावा कोई पोर्ट;
- पते के अंदर यूज़रनेम या पासवर्ड (इसकी जगह अपने सर्वर पर साइनिंग सीक्रेट जांचें);
- 2,048 अक्षरों से लंबा पता;
- ऐसा नाम जो निजी, लोकल या लूपबैक नेटवर्क की ओर जाता हो;
- CallVault के अपने सर्वर।

कितने पते हो सकते हैं, यह आपका प्लान तय करता है: Free पर 3, Pro पर 20, Family पर 40।

साइनिंग सीक्रेट पर [10 मिनट का नियम](/developers/authentication#showing-a-key-again-the-10-minute-rule) लागू है: उसे साइन इन करने के 10 मिनट के अंदर ही फिर से दिखाया जा सकता है, और दो-चरण साइन इन चालू हो, तो कोड के साथ।

## संदेश कैसा दिखता है {#what-a-message-looks-like}

```http
POST /hooks/callvault HTTP/1.1
content-type: application/json
user-agent: CallVault-Webhooks/1.0
webhook-id: msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74
webhook-timestamp: 1795269731
webhook-signature: v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=

{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{…}}
```

| हिस्सा | मतलब |
|---|---|
| `webhook-id` | इवेंट की आईडी। हर दोबारा कोशिश पर और **फिर से भेजें** पर यह वही रहती है, इसलिए इससे दोहराव पहचानकर छोड़ दें। |
| `webhook-timestamp` | इस कोशिश पर हस्ताक्षर कब हुआ, Unix सेकंड में |
| `webhook-signature` | एक या ज़्यादा `v1,<signature>` मान, जिनके बीच स्पेस होता है |
| `type` | इवेंट, नीचे की सूची में से |
| `timestamp` | इवेंट कब हुआ |
| `data` | इवेंट की जानकारी |

## इवेंट {#events}

### recording.created {#recordingcreated}

कोई रिकॉर्डिंग आपके CallVault खाते तक पहुंची: फ़ोन से सिंक होकर या इंपोर्ट होकर। `data` में वही फ़ील्ड, उन्हीं नामों से होते हैं जो [API](/developers/api#recordings) की रिकॉर्डिंग में हैं, बस `has_audio` और `has_note` नहीं होते।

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

किसी रिकॉर्डिंग की मुख्य ऑडियो फ़ाइल आपके निजी क्लाउड में पूरी अपलोड हो गई। अब से `GET /audio_link/{id}` के पास लिंक देने के लिए फ़ाइल है। `id` उस रिकॉर्डिंग की आईडी है।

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

एक रिकॉर्डिंग के दोनों इवेंट किसी भी क्रम में आ सकते हैं: धीमे कनेक्शन पर रिकॉर्डिंग की जानकारी सर्वर तक पहुंचने से पहले ऑडियो पूरा हो सकता है। यह न मानें कि `recording.created` पहले ही आएगा।

### webhook.test {#webhooktest}

यह सिर्फ़ तब भेजा जाता है, जब आप किसी पते पर **टेस्ट भेजें** चुनें, और सिर्फ़ उसी पते पर।

```json
{ "type": "webhook.test", "timestamp": "2026-11-21T14:10:02.031Z", "data": { "message": "Test event" } }
```

जिस व्यक्ति का खाता मिटाया जा रहा हो, उसके लिए कुछ नहीं भेजा जाता, और जो बदलाव सेव न हो पाए, उसका भी कुछ नहीं भेजा जाता: इवेंट डेटाबेस के उसी चरण में लिखा जाता है जिसमें बदलाव।

## हस्ताक्षर जांचना {#checking-the-signature}

हस्ताक्षर `{webhook-id}.{webhook-timestamp}.{raw body}` पर बना base64 HMAC-SHA256 है, जिसकी कुंजी आपके सीक्रेट का `whsec_` के बाद वाला, base64 से डिकोड किया हुआ हिस्सा है। उसे मिले हुए **मूल बाइट** पर जांचें; JSON को पार्स करके फिर से लिखने पर बाइट बदल जाते हैं और जांच नाकाम हो जाती है। जो timestamp आपकी घड़ी से पांच मिनट से ज़्यादा अलग हो, उसे ठुकराएं, ताकि बाद में दोहराया गया पुराना संदेश भी ठुकरा दिया जाए।

### Node {#node}

कोई और पैकेज नहीं चाहिए; Node 18 या उससे नया।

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

Express में सिर्फ़ उसी एक रूट पर बॉडी को मूल रूप में पढ़ें:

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

सिर्फ़ स्टैंडर्ड लाइब्रेरी; Python 3.9 या उससे नया।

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

Flask में `request.headers` और `request.get_data()` दें; Django में `request.headers` और `request.body`।

### जांच के लिए एक संदेश {#a-message-to-test-against}

ऊपर के दोनों फ़ंक्शन इस संदेश के लिए true देते हैं, जब `now` का मान `1795269731` हो, और बॉडी का एक भी बाइट बदलने पर false। किसी असली पते पर भेजना शुरू करने से पहले इससे अपना कोड जांचें। यह सीक्रेट एक उदाहरण है, CallVault का कभी जारी किया हुआ नहीं।

| | मान |
|---|---|
| सीक्रेट | `whsec_dO3cgGthomKhO8+dbHiKfexif0Uh+oC6f1o5zB6hLQY=` |
| `webhook-id` | `msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74` |
| `webhook-timestamp` | `1795269731` |
| `webhook-signature` | `v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=` |

बॉडी, हूबहू, एक ही लाइन में:

```json
{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{"id":"3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91","title":"Incoming call, 21 Nov, 13:49","started_at":"2026-11-21T13:49:37+00:00","duration_seconds":734,"labels":["phone_call","starred","Pixel 8"]}}
```

## जवाब देना और दोबारा कोशिशें {#answering-and-retries}

10 सेकंड के अंदर किसी भी `2xx` से जवाब दें। कोई और जवाब, या कोई जवाब न आना, नाकाम कोशिश है, और CallVault 5 सेकंड, 5 मिनट, 30 मिनट, 2 घंटे, 5 घंटे, 10 घंटे और 10 घंटे बाद फिर कोशिश करता है: कुल आठ कोशिशें, और आखिरी पहली के करीब 28 घंटे बाद। हर कोशिश उस पते की **डिलीवरी** में अपनी स्थिति और समय के साथ दिखती है, और **फिर से भेजें** किसी एक को उसी `webhook-id` के साथ फिर भेजता है।

दो जवाब किसी पते को बंद कर देते हैं:

- **`410 Gone`** उसे तुरंत बंद करता है। जब संदेश लेने वाला सर्वर हटाना हो, तब यही जवाब दें।
- **पांच दिन तक नाकाम डिलीवरी** उसे बंद कर देती है, और CallVault आपको ईमेल करके बताता है कि आखिरी जवाब क्या मिला और कितनी डिलीवरी बाकी हैं।

CallVault कभी रीडायरेक्ट के पीछे नहीं जाता; `3xx` नाकाम कोशिश गिनी जाती है। सर्वर ठीक करने के बाद **फिर से चालू करें** चुनें।

## सीक्रेट बदलना {#replacing-the-secret}

**सीक्रेट बदलें** नया सीक्रेट बनाता है। अगले 24 घंटे तक हर संदेश में दो हस्ताक्षर होते हैं, नए सीक्रेट वाला पहले, इसलिए आपकी जांच दोनों में से किसी से भी पास होती है। नया सीक्रेट उसी एक दिन के अंदर अपने सर्वर पर लगा दें।

## पता रोकना या हटाना {#pausing-or-removing-an-address}

**रोकें** भेजना बंद कर देता है: रुके रहने के दौरान हुए इवेंट उस पते पर बाद में नहीं भेजे जाते। **फिर शुरू करें** उस पल से फिर भेजने लगता है। **पता हटाएं** उसे हमेशा के लिए खत्म करता है।
