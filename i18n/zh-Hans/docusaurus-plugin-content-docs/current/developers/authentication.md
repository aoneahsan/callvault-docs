---
title: "CallVault API 的访问密钥"
description: "创建只读的 CallVault 访问密钥，选择它可以读取的内容和失效时间，以 Bearer 令牌形式发送，并在登录后 10 分钟内再次显示。"
sidebar_label: "访问密钥"
sidebar_position: 2
topics: [开发者, api, 访问密钥, 安全]
keywords: [callvault access key, callvault api key, cv_pat, personal access token, show key again]
---

# 访问密钥

**访问密钥让你自己的脚本或工具通过 [API](/developers/api) 读取你的 CallVault 账号。每个密钥都是只读的**。你在**其他应用 → 访问密钥**中创建它，勾选它可以读取的内容，并在每个请求的 `Authorization` 标头中发送。

## 创建密钥 {#making-a-key}

1. 在应用或[网页录音库](https://callvault.aoneahsan.com/app/other-apps?tab=keys)中打开**其他应用 → 访问密钥**。
2. 选择**创建访问密钥**。
3. 起一个能看出用途的名称，例如“NAS 上的备份脚本”。
4. 在**可以读取的内容**下，至少勾选一项。各项权限列在[概览](/developers#what-they-can-read)中。
5. 在**失效时间**下，选择**永不失效**、**30 天后**、**90 天后**或**一年后**。每个密钥都是只读的，所以哪一个都可以选。有效期越短越安全。
6. 选择**创建密钥**，然后复制它。

密钥只在这时完整显示一次。CallVault 只保留用于识别它的哈希值，以及一份用于再次显示的加密副本，并会发邮件通知你已创建密钥。

密钥由 `cv_pat_`、43 个随机字符、一个下划线和八个字符的校验和组成：

```text
cv_pat_7Hq2…_3a9f0c1e
```

你的列表中显示的是 `cv_pat_` 及其后的四个字符，这样既能区分各个密钥，又不会泄露。有了校验和，输入有误的密钥在 CallVault 查找之前就会被拒绝。

## 发送密钥 {#sending-it}

从[其他应用 → 访问密钥](https://callvault.aoneahsan.com/app/other-apps?tab=keys)复制 **API 地址**，也就是你创建密钥的地方。这些页面中的示例把该地址保存在 `CALLVAULT_API` 中：

```bash
export CALLVAULT_API="paste the API address here"
```

将密钥作为 Bearer 令牌放入 `Authorization` 标头：

```bash
curl "$CALLVAULT_API/recordings" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

请把它保存在由你掌控的机器上，放在环境变量或密钥存储中，绝不要放进网页或共享的代码仓库。在它失效或你停用它之前，任何持有它的人都能读取你勾选的内容。

## 查看密钥可以做什么 {#checking-what-a-key-can-do}

`GET /token` 返回密钥自身的信息，并计为一次请求：

```bash
curl "$CALLVAULT_API/token" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{
  "data": {
    "kind": "pat",
    "user_id": "9c2d5e7a-1b3f-4c8d-a6e2-0f4b7d9c1a35",
    "client_id": null,
    "scopes": ["notes:read", "recordings:read"]
  }
}
```

## 再次显示密钥：10 分钟规则 {#showing-a-key-again-the-10-minute-rule}

你可以用**再次显示**重新查看密钥，但只能在登录后 10 分钟内。如果登录时间更早，CallVault 会请你重新登录一次，然后直接带你回到该密钥。

开启[两步登录](/developers/two-step-sign-in)后，这次重新登录必须包含身份验证器中的验证码。有两种方式绝不会显示密钥，这是有意的设计：

- **已记住的手机或浏览器**。它可以在普通登录时跳过验证码，但显示密钥时不行。
- **恢复代码**。它让你进入账号，以便设置新手机，但不会显示访问密钥或 Webhook 密钥。

之所以有这条规则，是因为即使有人在共用电脑上接手了你的会话，也不应该因此就能读取你的所有密钥。

## 更换密钥 {#replacing-a-key}

**更换**会创建一个名称和权限都相同的新密钥。旧密钥会继续有效 24 小时，让你可以不间断地把新密钥换进脚本，之后便失效。永不失效的密钥，换来的新密钥也永不失效；有结束日期的密钥，换来的新密钥在 90 天后失效。

## 停用密钥 {#turning-a-key-off}

**停用**会立即终止密钥。下一个使用它的请求会以 `invalid_token` 被拒绝，它请求过的音频链接也会失效。

## 限额 {#limits}

你的套餐决定同时可以持有多少个密钥：Free 5 个，Pro 25 个，Family 50 个。达到上限时，**创建访问密钥**会告诉你；请停用一个再创建。所有密钥的请求共用你套餐每天的次数，详见[概览](/developers#limits-on-each-plan)。
