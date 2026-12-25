---
title: "CallVault API"
description: "使用访问密钥，通过 REST 读取你的 CallVault 录音、备注、音频链接、套餐和家庭组：每条路由都有 curl 示例，并说明错误和速率限制。"
sidebar_label: "API"
sidebar_position: 3
topics: [开发者, api, rest, openapi]
keywords: [callvault rest api, call recordings api, download call recording api, openapi callvault]
---

# CallVault API

**CallVault API 是基于 HTTPS 的只读 REST API。你发送[访问密钥](/developers/authentication)，得到 JSON：你的录音详情、录音上的备注、有效期 10 分钟的音频链接、你的套餐和家庭组**。没有写入或删除路由。

下面每条路由都接在 **API 地址**之后，该地址可从[其他应用 → 访问密钥](https://callvault.aoneahsan.com/app/other-apps?tab=keys)复制。这些页面中的示例把该地址保存在 `CALLVAULT_API` 中：

```bash
export CALLVAULT_API="paste the API address here"
```

机器可读的说明是位于 `$CALLVAULT_API/openapi.json` 的 OpenAPI 3.1 文档，`$CALLVAULT_API/openapi.md` 提供其 Markdown 版。两者无需密钥即可响应，而且都由定义路由的同一份定义生成，所以不会互相脱节。

## 路由 {#routes}

| 路由 | 权限 | 返回内容 |
|---|---|---|
| `GET /recordings` | `recordings:read` | 一页你的录音，最新的在前 |
| `GET /recordings/{id}` | `recordings:read` | 一条录音的详情 |
| `GET /notes/{id}` | `notes:read` | 一条录音上的备注 |
| `GET /audio_link/{id}` | `audio:read` | 一条录音的音频信息和有效期 10 分钟的下载链接 |
| `GET /plan_and_use` | `account:read` | 你的套餐、各项限额和今天的用量 |
| `GET /household` | `household:read` | 你所属的家庭组（如果有） |
| `GET /token` | 无 | 你发送的密钥可以做什么 |
| `GET /openapi.json`、`GET /openapi.md` | 无，也无需密钥 | 本 API 的说明 |

`{id}` 始终是录音的 ID，即 `GET /recordings` 返回的 `id` 字段。

## 返回格式 {#what-comes-back}

单条记录的格式为 `{ "data": { … } }`，列表的格式为 `{ "data": [ … ], "meta": { "next_cursor": …, "limit": … } }`。响应绝不会缓存（`cache-control: no-store`）。

## 错误 {#errors}

错误的格式如下：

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

| 状态 | `code` | 发生了什么 |
|---|---|---|
| 400 | `invalid_request` | 某个查询值有误，例如 `limit=500`，或游标已过期 |
| 401 | `invalid_token` | 密钥缺失、输入有误、未知、已过期或已停用 |
| 403 | `scope_required` | 密钥没有获得此路由需要的权限 |
| 404 | `not_found` | 你的账号中没有这条记录，或录音没有备注或没有已上传的音频 |
| 405 | `method_not_allowed` | 使用了 `GET` 以外的方法 |
| 429 | `rate_limited` | 此密钥每分钟超过 120 次，或超过套餐的每日请求次数 |
| 500 | `internal` | 我们这边的问题。请把 `correlation_id` 发给我们，我们可以据此查找 |

`message` 是写给人看的，可以放心显示。属于其他人的记录，响应与不存在的记录完全相同。

## 结果分页 {#pages-of-results}

列表每次返回 20 条，可用 `limit` 请求最多 50 条。如果 `meta.next_cursor` 不是 `null`，请将它作为 `cursor` 发回，并使用相同的筛选和排序，即可获得下一页：

```bash
curl "$CALLVAULT_API/recordings?limit=50&cursor=$NEXT" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

游标的有效期为 15 分钟，而且只适用于生成它时的筛选和排序。如果已过期，请去掉它重新开始。

## 速率限制 {#rate-limits}

每个响应都带有 `ratelimit-limit`、`ratelimit-remaining` 和 `ratelimit-reset`（距离窗口重置的秒数），对应你两项限制中较严的一项：此密钥每分钟 120 个请求，以及你的套餐每天的请求次数，后者由所有密钥和助手共用，在 UTC 零点重置。`429` 还会带有 `retry-after`。请等待相应的秒数后再试：被拒绝的请求同样计入次数，所以不间断地重试只会让你一直被拒绝。

## 录音 {#recordings}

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

| 字段 | 含义 |
|---|---|
| `title` | 由方向和开始时间组成，采用你自己的时区。绝不是联系人姓名或号码。 |
| `started_at`、`duration_seconds` | 开始时间，以及以整秒计的时长 |
| `labels` | `phone_call` 或 `microphone`，你收藏后会有 `starred`，以及录制所用的手机 |
| `has_audio` | 音频是否已完成上传到你的私有云。只有完成后，`/audio_link` 才有文件。 |
| `has_note` | 你是否为它保存了备注 |

**查询选项**：`started_at.gte` 和 `started_at.lt` 接受 ISO 8601 时间；`sort` 为 `-started_at`（默认，最新的在前）或 `started_at`。你请求删除的录音会立即从所有响应中消失，早于其文件的移除。

`GET /recordings/{id}` 返回一条这样的记录。

## 备注 {#notes}

```bash
curl "$CALLVAULT_API/notes/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{ "data": { "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91", "note": "Plumber confirmed Thursday 9 am, quote 240." } }
```

备注就是你输入的文字，或口述后保留的文字。没有备注的录音返回 `404`；先查看 `has_note`，可以省去一次请求。

## 音频链接 {#audio-links}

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

每次请求都会为录音的主音频文件生成一个新链接。用普通的 `GET` 下载即可；链接本身就是凭据，所以不要随它发送密钥：

```bash
curl -o call.m4a "$DOWNLOAD_URL"
```

链接会在 `expires_at` 失效，即生成 10 分钟后；如果请求它的密钥被停用，则立即失效，以先发生者为准。播放器可以用 `Range` 请求分段获取；20 次请求之后，链接即用尽。你请求的每个链接都会写入你账号的审计日志。

`asset_kind` 说明你得到的是哪个文件：单音轨录音为 `original`；导入的录音则为 CallVault 作为主文件保留的混音文件或声道文件。音频尚未上传完成的录音返回 `404`。

## 套餐和用量 {#plan-and-use}

```bash
curl "$CALLVAULT_API/plan_and_use" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

返回只有一条记录的列表，即你的记录：`plan_id` 和 `plan_name`、`via`（你如何获得该套餐：`grant`、`household`、`override` 或 `default`）、`plan_ends_at`、以字节和文件数计的私有云限额和用量、你的套餐接受的最大文件，以及开放平台的限额（`access_keys_max`、`api_requests_per_day`、`webhook_addresses_max`、`assistant_connections_max`）和 `requests_today`。限额为 `null`，表示套餐没有设定该项限额。

## 家庭组 {#household}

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

列表为空，表示你不在任何 [Family 家庭组](/user-guide/plans-and-family)中。API 绝不会说明其他成员是谁，也绝不会触及他们的录音。
