---
title: "CallVault का API"
description: "एक्सेस कुंजी के साथ REST से अपनी CallVault रिकॉर्डिंग, नोट, ऑडियो लिंक, प्लान और परिवार पढ़ें: हर रूट curl के उदाहरण के साथ, एरर और अनुरोधों की सीमाएं।"
sidebar_label: "API"
sidebar_position: 3
topics: [डेवलपर, API, REST, OpenAPI]
keywords: [callvault rest api, call recordings api, download call recording api, openapi callvault]
---

# CallVault का API

**CallVault का API, HTTPS पर चलने वाला सिर्फ़ पढ़ने का REST API है। [एक्सेस कुंजी](/developers/authentication) भेजें और जवाब में JSON पाएं: आपकी रिकॉर्डिंग की जानकारी, उन पर लिखे नोट, 10 मिनट का ऑडियो लिंक, आपका प्लान और आपका परिवार।** इसमें लिखने या मिटाने का कोई रूट नहीं है।

नीचे का हर रूट **API का पता** के बाद जुड़ता है, जो [अन्य ऐप्स → एक्सेस कुंजियां](https://callvault.aoneahsan.com/app/other-apps?tab=keys) से कॉपी होता है। इन पेजों के उदाहरण उस पते को `CALLVAULT_API` में रखते हैं:

```bash
export CALLVAULT_API="paste the API address here"
```

मशीन के पढ़ने लायक ब्योरा `$CALLVAULT_API/openapi.json` पर रखा OpenAPI 3.1 दस्तावेज़ है, जो `$CALLVAULT_API/openapi.md` पर Markdown में भी मिलता है। दोनों कुंजी के बिना जवाब देते हैं, और दोनों उसी परिभाषा से बनते हैं जिससे रूट बनते हैं, इसलिए उनमें फ़र्क नहीं आ सकता।

## रूट {#routes}

| रूट | अनुमति | जवाब में क्या मिलता है |
|---|---|---|
| `GET /recordings` | `recordings:read` | आपकी रिकॉर्डिंग का एक पेज, सबसे नई पहले |
| `GET /recordings/{id}` | `recordings:read` | एक रिकॉर्डिंग की जानकारी |
| `GET /notes/{id}` | `notes:read` | एक रिकॉर्डिंग का नोट |
| `GET /audio_link/{id}` | `audio:read` | एक रिकॉर्डिंग के ऑडियो के तथ्य और 10 मिनट का डाउनलोड लिंक |
| `GET /plan_and_use` | `account:read` | आपका प्लान, उसकी सीमाएं और आज का इस्तेमाल |
| `GET /household` | `household:read` | आपका परिवार, अगर आप किसी परिवार में हों |
| `GET /token` | कोई नहीं | भेजी गई कुंजी क्या कर सकती है |
| `GET /openapi.json`, `GET /openapi.md` | कोई नहीं, कुंजी भी नहीं | इस API का ब्योरा |

`{id}` हमेशा किसी रिकॉर्डिंग की आईडी है, यानी `GET /recordings` से मिलने वाला `id` फ़ील्ड।

## जवाब में क्या आता है {#what-comes-back}

एक रिकॉर्ड `{ "data": { … } }` के रूप में आता है। सूची `{ "data": [ … ], "meta": { "next_cursor": …, "limit": … } }` के रूप में आती है। जवाब कभी कैश नहीं किए जाते (`cache-control: no-store`)।

## एरर {#errors}

एरर इस रूप में आता है:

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

| स्थिति | `code` | क्या हुआ |
|---|---|---|
| 400 | `invalid_request` | क्वेरी का कोई मान गलत है, जैसे `limit=500`, या कर्सर की अवधि खत्म हो गई |
| 401 | `invalid_token` | कुंजी नहीं है, गलत टाइप हुई है, अनजान है, उसकी अवधि खत्म हो चुकी है या वह बंद है |
| 403 | `scope_required` | कुंजी को वह अनुमति नहीं दी गई जो इस रूट को चाहिए |
| 404 | `not_found` | आपके खाते में ऐसा कोई रिकॉर्ड नहीं, या ऐसी रिकॉर्डिंग जिसमें नोट या अपलोड किया हुआ ऑडियो नहीं |
| 405 | `method_not_allowed` | `GET` के अलावा कुछ भी |
| 429 | `rate_limited` | इस कुंजी के लिए एक मिनट में 120 से ज़्यादा, या आपके प्लान के रोज़ के अनुरोधों से ज़्यादा |
| 500 | `internal` | गलती हमारी है। हमें `correlation_id` भेजें, और हम उसे ढूंढ सकते हैं |

`message` इंसान के पढ़ने के लिए लिखा होता है और उसे दिखाना सुरक्षित है। किसी और के रिकॉर्ड पर ठीक वही जवाब मिलता है जो ऐसे रिकॉर्ड पर, जो है ही नहीं।

## नतीजों के पेज {#pages-of-results}

सूचियां एक बार में 20 रिकॉर्ड देती हैं। `limit` से ज़्यादा से ज़्यादा 50 मांगे जा सकते हैं। जब `meta.next_cursor` का मान `null` न हो, तो अगला पेज पाने के लिए उसे उसी फ़िल्टर और क्रम के साथ `cursor` के रूप में वापस भेजें:

```bash
curl "$CALLVAULT_API/recordings?limit=50&cursor=$NEXT" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

कर्सर 15 मिनट चलता है और सिर्फ़ उसी फ़िल्टर और क्रम के साथ काम करता है जिनके लिए वह बना था। उसकी अवधि खत्म हो जाए, तो उसके बिना फिर से शुरू करें।

## अनुरोधों की सीमाएं {#rate-limits}

हर जवाब में `ratelimit-limit`, `ratelimit-remaining` और `ratelimit-reset` (गिनती फिर शुरू होने में बचे सेकंड) होते हैं, आपकी दो सीमाओं में से जो ज़्यादा तंग हो उसके लिए: इस कुंजी के लिए एक मिनट में 120 अनुरोध, और सभी कुंजियों और असिस्टेंट को मिलाकर आपके प्लान की रोज़ की सीमा, जो UTC की आधी रात को फिर शुरू होती है। `429` के साथ `retry-after` भी आता है। फिर से कोशिश करने से पहले उतने सेकंड रुकें: ठुकराया हुआ अनुरोध भी गिना जाता है, इसलिए लगातार कोशिश करते रहने से अनुरोध ठुकराए ही जाते रहेंगे।

## रिकॉर्डिंग {#recordings}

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

| फ़ील्ड | मतलब |
|---|---|
| `title` | दिशा और आपके अपने टाइम ज़ोन में शुरू होने के समय से बनता है। संपर्क का नाम या नंबर कभी नहीं। |
| `started_at`, `duration_seconds` | कब शुरू हुई, और पूरे सेकंड में कितनी लंबी है |
| `labels` | `phone_call` या `microphone`, पसंदीदा बनाई हो तो `starred`, और वह फ़ोन जिस पर रिकॉर्ड हुई |
| `has_audio` | क्या उसका ऑडियो आपके निजी क्लाउड में पूरा अपलोड हो चुका है। `/audio_link` के पास फ़ाइल तभी होती है। |
| `has_note` | क्या आपने उस पर नोट सेव किया है |

**क्वेरी के विकल्प:** `started_at.gte` और `started_at.lt` ISO 8601 समय लेते हैं; `sort` का मान `-started_at` (डिफ़ॉल्ट, सबसे नई पहले) या `started_at` होता है। जिस रिकॉर्डिंग को आपने मिटाने को कहा, वह अपनी फ़ाइलें हटने से पहले ही, उसी समय हर जवाब से हट जाती है।

`GET /recordings/{id}` इन्हीं में से एक रिकॉर्ड देता है।

## नोट {#notes}

```bash
curl "$CALLVAULT_API/notes/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{ "data": { "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91", "note": "Plumber confirmed Thursday 9 am, quote 240." } }
```

नोट वह टेक्स्ट है जो आपने टाइप किया, या बोलने के बाद रखा। जिस रिकॉर्डिंग में नोट न हो, उस पर `404` मिलता है; एक अनुरोध बचाने के लिए पहले `has_note` देखें।

## ऑडियो लिंक {#audio-links}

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

हर अनुरोध रिकॉर्डिंग की मुख्य ऑडियो फ़ाइल का नया लिंक बनाता है। उसे सादे `GET` से डाउनलोड करें; लिंक खुद ही प्रमाण है, इसलिए उसके साथ कोई कुंजी न भेजें:

```bash
curl -o call.m4a "$DOWNLOAD_URL"
```

लिंक `expires_at` पर, यानी बनने के 10 मिनट बाद, काम करना बंद कर देता है, या उसे मांगने वाली कुंजी बंद होते ही, जो भी पहले हो। प्लेयर उसे `Range` अनुरोधों से हिस्सों में ले सकता है; 20 अनुरोधों के बाद लिंक खत्म हो जाता है। आपका मांगा हुआ हर लिंक आपके खाते के ऑडिट लॉग में दर्ज होता है।

`asset_kind` बताता है कि कौन-सी फ़ाइल मिली: एक ट्रैक वाली रिकॉर्डिंग के लिए `original`, या इंपोर्ट की गई रिकॉर्डिंग के लिए वह मिली-जुली या चैनल वाली फ़ाइल जिसे CallVault मुख्य फ़ाइल के रूप में रखता है। जिस रिकॉर्डिंग का ऑडियो पूरा अपलोड न हुआ हो, उस पर `404` मिलता है।

## प्लान और इस्तेमाल {#plan-and-use}

```bash
curl "$CALLVAULT_API/plan_and_use" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

एक रिकॉर्ड वाली सूची, जो आपका है: `plan_id` और `plan_name`, `via` (प्लान आपको कैसे मिला: `grant`, `household`, `override` या `default`), `plan_ends_at`, आपके निजी क्लाउड की सीमाएं और इस्तेमाल, बाइट और फ़ाइलों में, आपका प्लान कितनी बड़ी फ़ाइल लेता है, और `requests_today` के साथ ओपन प्लैटफ़ॉर्म की सीमाएं (`access_keys_max`, `api_requests_per_day`, `webhook_addresses_max`, `assistant_connections_max`)। सीमा में `null` का मतलब है कि प्लान ने कोई सीमा नहीं रखी।

## परिवार {#household}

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

खाली सूची का मतलब है कि आप किसी [Family परिवार](/user-guide/plans-and-family) में नहीं हैं। API कभी नहीं बताता कि बाकी सदस्य कौन हैं, और उनकी रिकॉर्डिंग तक कभी नहीं पहुंचता।
