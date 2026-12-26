---
title: "CallVault 的 Webhook"
description: "添加录音或音频上传完成时，CallVault 会向你的服务器发送已签名的 POST：各个事件、签名校验、测试消息和重试。"
sidebar_label: "Webhook"
sidebar_position: 5
topics: [开发者, Webhook, standard-webhooks, 签名]
keywords: [callvault webhooks, verify webhook signature, standard webhooks node, standard webhooks python, recording uploaded webhook]
---

# Webhook

**CallVault 中发生某件事时，Webhook 会立即告知你自己的服务器：有录音添加到你的账号，或其音频上传完成。CallVault 会发送一个已签名的 `POST`，其中包含录音详情，绝不含联系人姓名、电话号码、备注文字或音频**。需要备注和音频时，请用[访问密钥](/developers/api)获取。

消息按 <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a> 方式签名，任何实现该标准的库都可以校验。

## 添加地址 {#adding-an-address}

1. 在应用或[网页录音库](https://callvault.aoneahsan.com/app/other-apps?tab=webhooks)中打开**其他应用 → Webhook**，选择**添加地址**。
2. 粘贴一个 `https://` 地址。CallVault 不会向普通的 `http` 发送。
3. 在**发送时机**下，勾选一个或两个事件。
4. 选择**添加地址**，然后复制出现的**签名密钥**。它以 `whsec_` 开头。

CallVault 会在保存前检查地址，每次发送前也会再次检查。以下情况会拒绝：

- 不是 `https`，或端口不是 443 和 8443；
- 地址中包含用户名或密码（请改为在你的服务器上校验签名密钥）；
- 地址超过 2,048 个字符；
- 名称指向私有、本地或回环网络；
- CallVault 自己的服务器。

你的套餐决定可以有多少个地址：Free 3 个，Pro 20 个，Family 40 个。

签名密钥遵循 [10 分钟规则](/developers/authentication#showing-a-key-again-the-10-minute-rule)：只有在登录后 10 分钟内才能再次显示，开启两步登录时还需要验证码。

## 消息的样子 {#what-a-message-looks-like}

```http
POST /hooks/callvault HTTP/1.1
content-type: application/json
user-agent: CallVault-Webhooks/1.0
webhook-id: msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74
webhook-timestamp: 1795269731
webhook-signature: v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=

{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{…}}
```

| 部分 | 含义 |
|---|---|
| `webhook-id` | 事件的 ID。每次重试和**重新发送**时都保持不变，可用它来忽略重复消息。 |
| `webhook-timestamp` | 本次尝试的签名时间，以 Unix 秒计 |
| `webhook-signature` | 一个或多个 `v1,<signature>` 值，以空格分隔 |
| `type` | 事件，取自下面的列表 |
| `timestamp` | 事件发生的时间 |
| `data` | 事件的详情 |

## 事件 {#events}

### recording.created {#recordingcreated}

一条录音到达你的 CallVault 账号：从手机同步或导入。`data` 的字段及其名称与 [API](/developers/api#recordings) 中的录音相同，但不含 `has_audio` 和 `has_note`。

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

录音的主音频文件已完成上传到你的私有云。从此时起，`GET /audio_link/{id}` 就有文件可供链接。`id` 是录音的 ID。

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

同一条录音的两个事件可能以任意顺序到达：连接较慢时，音频可能在录音详情到达服务器之前就已上传完成。不要假定 `recording.created` 一定先到。

### webhook.test {#webhooktest}

只有在你对某个地址选择**发送测试**时才会发送，并且只发往该地址。

```json
{ "type": "webhook.test", "timestamp": "2026-11-21T14:10:02.031Z", "data": { "message": "Test event" } }
```

如果某人的账号正在删除，不会为其发送任何内容；未能保存的更改也不会发送任何内容，因为事件与更改本身在同一个数据库步骤中写入。

## 校验签名 {#checking-the-signature}

签名是对 `{webhook-id}.{webhook-timestamp}.{raw body}` 计算的 base64 HMAC-SHA256，密钥为你的签名密钥中 `whsec_` 之后部分经 base64 解码的内容。请对你收到的**原始字节**进行校验；先解析 JSON 再重新序列化会改变字节，校验就会失败。如果时间戳与你的时钟相差超过五分钟，请拒绝，这样日后重放的旧消息也会被拒绝。

### Node {#node}

无依赖；需要 Node 18 或更高版本。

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

使用 Express 时，请在这一条路由上读取原始请求体：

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

只用标准库；需要 Python 3.9 或更高版本。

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

在 Flask 中，传入 `request.headers` 和 `request.get_data()`；在 Django 中，传入 `request.headers` 和 `request.body`。

### 用于测试的消息 {#a-message-to-test-against}

当 `now` 为 `1795269731` 时，上面两个函数对这条消息都返回 true；只要请求体有一个字节改变，就返回 false。在让真实地址指向你的代码之前，可以用它来检查。这里的密钥只是示例，CallVault 从未颁发过。

| | 值 |
|---|---|
| 密钥 | `whsec_dO3cgGthomKhO8+dbHiKfexif0Uh+oC6f1o5zB6hLQY=` |
| `webhook-id` | `msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74` |
| `webhook-timestamp` | `1795269731` |
| `webhook-signature` | `v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=` |

请求体原文，全部在一行：

```json
{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{"id":"3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91","title":"Incoming call, 21 Nov, 13:49","started_at":"2026-11-21T13:49:37+00:00","duration_seconds":734,"labels":["phone_call","starred","Pixel 8"]}}
```

## 响应与重试 {#answering-and-retries}

请在 10 秒内以任意 `2xx` 响应。其他响应或没有响应，都算作一次失败的尝试，CallVault 会在 5 秒、5 分钟、30 分钟、2 小时、5 小时、10 小时和 10 小时后重试：总共尝试八次，最后一次约在第一次之后 28 小时。每次尝试都列在该地址的**发送记录**中，附有状态和时间；**重新发送**会以相同的 `webhook-id` 再发送一次。

有两种情况会关闭地址：

- **`410 Gone`** 会立即关闭它。停用接收端时请使用它。
- **连续五天发送失败**会关闭它，CallVault 会发邮件告诉你收到的最后一次响应，以及有多少条消息在等待发送。

CallVault 绝不会跟随重定向；`3xx` 算作失败的尝试。修复接收端后，请选择**重新开启**。

## 更换密钥 {#replacing-the-secret}

**更换密钥**会创建一个新密钥。在接下来的 24 小时内，每条消息都带有两个签名，新密钥的签名在前，所以用哪一个都能通过校验。请在这一天之内把新密钥放到你的服务器上。

## 暂停或移除地址 {#pausing-or-removing-an-address}

**暂停**会停止发送：暂停期间发生的事件，之后也不会再发送到该地址。**恢复**会从那一刻起重新发送。**移除地址**会永久终止它。
