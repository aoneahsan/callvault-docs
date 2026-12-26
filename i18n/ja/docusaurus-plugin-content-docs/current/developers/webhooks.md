---
title: "CallVaultのWebhook"
description: "録音が追加されたときや音声のアップロードが完了したときに、CallVaultがあなたのサーバーへ署名付きのPOSTを送ります。各イベント、署名の検証、テストメッセージ、再試行を説明します。"
sidebar_label: Webhook
sidebar_position: 5
topics: [開発者, Webhook, Standard Webhooks, 署名]
keywords: [callvault webhooks, verify webhook signature, standard webhooks node, standard webhooks python, recording uploaded webhook]
---

# Webhook

**Webhookを使うと、CallVaultで何かが起きた瞬間に、ご自分のサーバーへ通知できます。録音がアカウントに追加されたとき、またはその音声のアップロードが完了したときです。CallVaultは、録音の詳細を入れた署名付きの`POST`を送ります。連絡先名、電話番号、メモの本文、音声が含まれることは決してありません。** 必要なときは、[アクセスキー](/developers/api)で取得してください。

メッセージには<a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>の方式で署名しているので、それに対応するライブラリならどれでも検証できます。

## アドレスを追加する {#adding-an-address}

1. アプリまたは[ウェブのライブラリ](https://callvault.aoneahsan.com/app/other-apps?tab=webhooks)で**他のアプリ → Webhook**を開き、**アドレスを追加**を選びます。
2. `https://`で始まるアドレスを貼り付けます。CallVaultは、暗号化されていない`http`には送信しません。
3. **送信するタイミング**で、イベントの片方または両方にチェックを入れます。
4. **アドレスを追加**を選び、表示された**署名シークレット**をコピーします。`whsec_`で始まります。

CallVaultは、アドレスを保存する前と、送信のたびに確認します。次のものは拒否します。

- `https`以外のアドレスと、443と8443以外のポート
- ユーザー名やパスワードを含むアドレス（代わりに、サーバー側で署名シークレットを使って検証してください）
- 2,048文字を超えるアドレス
- プライベート、ローカル、ループバックのネットワークを指す名前
- CallVault自身のサーバー

登録できるアドレスの数はプランで決まり、Freeは3、Proは20、Familyは40です。

署名シークレットには[10分ルール](/developers/authentication#showing-a-key-again-the-10-minute-rule)が適用されます。もう一度表示できるのは、ログインから10分以内に限ります。2段階ログインがオンのときは、コードも必要です。

## メッセージの形 {#what-a-message-looks-like}

```http
POST /hooks/callvault HTTP/1.1
content-type: application/json
user-agent: CallVault-Webhooks/1.0
webhook-id: msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74
webhook-timestamp: 1795269731
webhook-signature: v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=

{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{…}}
```

| 部分 | 意味 |
|---|---|
| `webhook-id` | イベントのID。再試行でも**再送信**でも変わらないので、重複を無視するのに使えます。 |
| `webhook-timestamp` | この送信に署名した時刻。Unix時間の秒です |
| `webhook-signature` | `v1,<signature>`の形の値。1つ以上あり、空白で区切られます |
| `type` | 下の一覧にあるイベント |
| `timestamp` | イベントが起きた時刻 |
| `data` | イベントの詳細 |

## イベント {#events}

### recording.created {#recordingcreated}

録音がCallVaultアカウントに届きました。スマートフォンから同期されたか、取り込まれたものです。`data`には、[API](/developers/api#recordings)の録音と同じ名前の同じフィールドが入ります。ただし`has_audio`と`has_note`はありません。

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

録音の主となる音声ファイルが、非公開クラウドにアップロードされました。これ以降、`GET /audio_link/{id}`でリンクを取得できるファイルがあります。`id`は録音のIDです。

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

1件の録音の2つのイベントは、どちらが先に届くこともあります。接続が遅いと、録音の詳細がサーバーに届く前に、音声のアップロードが完了することがあるためです。`recording.created`が先に届くことを前提にしないでください。

### webhook.test {#webhooktest}

アドレスで**テストを送信**を選んだときにだけ、そのアドレスにのみ送られます。

```json
{ "type": "webhook.test", "timestamp": "2026-11-21T14:10:02.031Z", "data": { "message": "Test event" } }
```

アカウントを削除中の人については、何も送信しません。保存に失敗した変更についても、何も送信しません。イベントは、変更そのものと同じデータベースの処理の中で書き込まれるからです。

## 署名を検証する {#checking-the-signature}

署名は、`{webhook-id}.{webhook-timestamp}.{raw body}`に対するHMAC-SHA256をbase64にしたものです。鍵には、シークレットの`whsec_`より後の部分をbase64でデコードしたものを使います。検証は、受け取った**生のバイト列**に対して行ってください。JSONを解析してもう一度シリアライズするとバイト列が変わり、検証に失敗します。時刻が自分の時計から5分を超えてずれているものは拒否してください。古いメッセージが後から再送された場合も、これで拒否できます。

### Node {#node}

依存パッケージは不要です。Node 18以降で動きます。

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

Expressでは、このルートだけ本文を生のまま読み取ります。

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

標準ライブラリだけで動きます。Python 3.9以降が必要です。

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

Flaskでは`request.headers`と`request.get_data()`を、Djangoでは`request.headers`と`request.body`を渡します。

### テスト用のメッセージ {#a-message-to-test-against}

上の2つの関数は、`now`が`1795269731`のとき、このメッセージに対してtrueを返し、本文が1バイトでも変わるとfalseを返します。実際のアドレスを登録する前に、ご自分のコードの確認に使ってください。このシークレットは例で、CallVaultが発行したものではありません。

| | 値 |
|---|---|
| シークレット | `whsec_dO3cgGthomKhO8+dbHiKfexif0Uh+oC6f1o5zB6hLQY=` |
| `webhook-id` | `msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74` |
| `webhook-timestamp` | `1795269731` |
| `webhook-signature` | `v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=` |

本文は、次のとおりの1行です。

```json
{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{"id":"3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91","title":"Incoming call, 21 Nov, 13:49","started_at":"2026-11-21T13:49:37+00:00","duration_seconds":734,"labels":["phone_call","starred","Pixel 8"]}}
```

## 応答と再試行 {#answering-and-retries}

10秒以内に`2xx`で応答してください。それ以外の応答や、応答がない場合は失敗とみなし、CallVaultは5秒、5分、30分、2時間、5時間、10時間、10時間の間隔で再試行します。送信は全部で8回、最後は最初の約28時間後です。それぞれの送信は、そのアドレスの**配信記録**に、状態と時刻とともに並びます。**再送信**を選ぶと、同じ`webhook-id`でもう一度送信します。

次の2つの場合、アドレスはオフになります。

- **`410 Gone`**: すぐにオフになります。受信側を廃止するときに使ってください。
- **配信の失敗が5日間続いたとき**: オフになり、最後に受け取った応答と、待機中の配信の数をCallVaultがメールでお知らせします。

CallVaultがリダイレクトをたどることはありません。`3xx`は失敗として数えます。受信側を直したら、**オンに戻す**を選んでください。

## シークレットを置き換える {#replacing-the-secret}

**シークレットを置き換える**を選ぶと、新しいシークレットが作成されます。その後の24時間は、すべてのメッセージに2つの署名が付き、新しいシークレットの署名が先に来ます。どちらを使っても検証に通るので、この1日の間に新しいシークレットをサーバーに設定してください。

## アドレスの一時停止と削除 {#pausing-or-removing-an-address}

**一時停止**を選ぶと、送信が止まります。停止中に起きたイベントが、後からそのアドレスに送信されることはありません。**再開**を選ぶと、その時点から再び送信します。**アドレスを削除**を選ぶと、完全になくなります。
