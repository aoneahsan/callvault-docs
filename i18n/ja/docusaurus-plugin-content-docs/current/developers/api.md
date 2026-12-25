---
title: "CallVault API"
description: "アクセスキーを使い、録音、メモ、音声リンク、プラン、ファミリーをRESTで読み取る方法。すべてのルートをcurlの例とともに示し、エラーとレート制限も説明します。"
sidebar_label: API
sidebar_position: 3
topics: [開発者, API, REST, OpenAPI]
keywords: [callvault rest api, call recordings api, download call recording api, openapi callvault]
---

# CallVault API

**CallVault APIは、HTTPSで使う読み取り専用のREST APIです。[アクセスキー](/developers/authentication)を送ると、JSONが返ります。取得できるのは、録音の詳細、録音に付けたメモ、10分間の音声リンク、プラン、ファミリーです。** 書き込みや削除のルートはありません。

以下のルートはすべて**APIアドレス**の後に続きます。アドレスは[他のアプリ → アクセスキー](https://callvault.aoneahsan.com/app/other-apps?tab=keys)からコピーしてください。このドキュメントの例では、そのアドレスを`CALLVAULT_API`に入れています。

```bash
export CALLVAULT_API="paste the API address here"
```

機械が読み取れる説明は、`$CALLVAULT_API/openapi.json`にあるOpenAPI 3.1のドキュメントです。Markdown版は`$CALLVAULT_API/openapi.md`にあります。どちらもキーなしで応答し、ルートと同じ定義から作られるので、内容がずれることはありません。

## ルート {#routes}

| ルート | 権限 | 返すもの |
|---|---|---|
| `GET /recordings` | `recordings:read` | 録音の1ページ分、新しい順 |
| `GET /recordings/{id}` | `recordings:read` | 録音1件の詳細 |
| `GET /notes/{id}` | `notes:read` | 録音1件のメモ |
| `GET /audio_link/{id}` | `audio:read` | 録音1件の音声の情報と、10分間のダウンロードリンク |
| `GET /plan_and_use` | `account:read` | プランとその上限、今日の使用量 |
| `GET /household` | `household:read` | 所属しているファミリー（ある場合） |
| `GET /token` | なし | 送ったキーでできること |
| `GET /openapi.json`、`GET /openapi.md` | なし、キー不要 | このAPIの説明 |

`{id}`は常に録音のIDで、`GET /recordings`が返す`id`フィールドの値です。

## 返ってくるもの {#what-comes-back}

1件のレコードは`{ "data": { … } }`の形で、一覧は`{ "data": [ … ], "meta": { "next_cursor": …, "limit": … } }`の形で届きます。応答がキャッシュされることはありません（`cache-control: no-store`）。

## エラー {#errors}

エラーは次の形で届きます。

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

| ステータス | `code` | 起きたこと |
|---|---|---|
| 400 | `invalid_request` | `limit=500`のようにクエリの値が誤っているか、カーソルの期限が切れています |
| 401 | `invalid_token` | キーがない、入力の誤りがある、登録されていない、期限切れ、またはオフになっています |
| 403 | `scope_required` | このルートに必要な権限が、キーに与えられていません |
| 404 | `not_found` | アカウントにそのレコードがないか、録音にメモまたはアップロード済みの音声がありません |
| 405 | `method_not_allowed` | `GET`以外のメソッドです |
| 429 | `rate_limited` | このキーが1分間に120回を超えたか、プランの1日のリクエスト数を超えました |
| 500 | `internal` | 当方の不具合です。`correlation_id`をお送りいただければ、調べられます |

`message`は人が読むための文で、そのまま表示しても問題ありません。ほかの人のレコードに対する応答は、存在しないレコードとまったく同じです。

## 結果のページ送り {#pages-of-results}

一覧は一度に20件を返します。`limit`で50件まで増やせます。`meta.next_cursor`が`null`でないときは、同じ絞り込みと並べ替えのまま、その値を`cursor`として送ると次のページを取得できます。

```bash
curl "$CALLVAULT_API/recordings?limit=50&cursor=$NEXT" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

カーソルの有効期間は15分で、作られたときと同じ絞り込みと並べ替えでのみ使えます。期限が切れたら、カーソルなしで最初からやり直してください。

## レート制限 {#rate-limits}

すべての応答に、`ratelimit-limit`、`ratelimit-remaining`、`ratelimit-reset`（枠がリセットされるまでの秒数）が付きます。値は、2つの上限のうち余裕の少ない方のものです。1つは、このキーの1分間に120回のリクエスト。もう1つは、すべてのキーとアシスタントで共有するプランの1日分で、協定世界時（UTC）の午前0時にリセットされます。`429`には`retry-after`も付きます。その秒数だけ待ってから、もう一度試してください。拒否されたリクエストも数に入るため、間を置かずに再試行を繰り返しても、拒否され続けるだけです。

## 録音 {#recordings}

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

| フィールド | 意味 |
|---|---|
| `title` | 着信か発信かと、自分のタイムゾーンでの開始時刻から作られます。連絡先名や電話番号が入ることはありません。 |
| `started_at`、`duration_seconds` | 開始時刻と、整数の秒で表した長さ |
| `labels` | `phone_call`または`microphone`、お気に入りに入れたときの`starred`、録音したスマートフォン |
| `has_audio` | 音声が自分の非公開クラウドにアップロード済みかどうか。アップロード済みのときだけ、`/audio_link`にファイルがあります。 |
| `has_note` | メモを保存したかどうか |

**クエリのオプション:** `started_at.gte`と`started_at.lt`にはISO 8601の時刻を指定します。`sort`は`-started_at`（初期設定、新しい順）または`started_at`です。削除を依頼した録音は、ファイルが削除される前でも、すべての応答からすぐに消えます。

`GET /recordings/{id}`は、このレコードを1件返します。

## メモ {#notes}

```bash
curl "$CALLVAULT_API/notes/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{ "data": { "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91", "note": "Plumber confirmed Thursday 9 am, quote 240." } }
```

メモは、入力した文、または話した後に残した文です。メモのない録音には`404`を返します。先に`has_note`を確認すると、リクエストを1回節約できます。

## 音声リンク {#audio-links}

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

リクエストのたびに、録音の主となる音声ファイルへの新しいリンクが作られます。単純な`GET`でダウンロードしてください。リンクそのものが認証情報なので、キーは一緒に送らないでください。

```bash
curl -o call.m4a "$DOWNLOAD_URL"
```

リンクは、作られてから10分後の`expires_at`か、取得に使ったキーがオフになった時点の、どちらか早い方で使えなくなります。プレーヤーは`Range`リクエストで分割して取得できますが、20回リクエストするとリンクは使い切りになります。取得したリンクはすべて、アカウントの監査ログに記録されます。

`asset_kind`は、どのファイルかを示します。トラックが1つの録音では`original`、取り込んだ録音では、CallVaultが主となるファイルとして保持しているミックスまたはチャンネルのファイルです。音声のアップロードが完了していない録音には`404`を返します。

## プランと使用量 {#plan-and-use}

```bash
curl "$CALLVAULT_API/plan_and_use" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

自分のレコードが1件だけ入った一覧です。`plan_id`と`plan_name`、`via`（プランの付与経路: `grant`、`household`、`override`、`default`）、`plan_ends_at`、非公開クラウドの上限と使用量（バイト数とファイル数）、プランが受け付ける最大のファイル、そしてオープンプラットフォームの上限（`access_keys_max`、`api_requests_per_day`、`webhook_addresses_max`、`assistant_connections_max`）と`requests_today`が入ります。上限が`null`の場合、プランにその上限はありません。

## ファミリー {#household}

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

一覧が空の場合は、[Familyプランのファミリー](/user-guide/plans-and-family)に入っていません。APIがほかのメンバーを明かすことはなく、ほかのメンバーの録音にアクセスすることもありません。
