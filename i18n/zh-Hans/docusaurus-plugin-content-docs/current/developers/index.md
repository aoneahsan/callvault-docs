---
title: "CallVault 开发者说明"
description: "你自己的脚本、Claude 或 ChatGPT 等助手，或你的服务器，能从你的 CallVault 账号读取什么，以及每个套餐允许什么。全部只读。"
sidebar_label: "概览"
sidebar_position: 1
slug: /developers
topics: [开发者, api, mcp, Webhook, 两步登录]
keywords: [callvault api, callvault mcp, call recorder api, callvault webhooks, call recording claude]
---

# CallVault 开发者说明

**使用访问密钥的脚本、你连接的 AI 助手，或你自己的服务器，都可以读取你 CallVault 账号的部分内容，但都不能更改或删除任何内容**。它们可以读取录音详情、你自己的备注、你的套餐和家庭组；只有在你勾选后，才能获得你某条录音的下载链接，有效期 10 分钟。联系人姓名和电话号码绝不会离开 CallVault。

每一种都在**其他应用**中设置：

- **Android 应用**：设置 → 隐私与安全 → 其他应用。Android 应用从 1.8 版开始提供此功能。
- **网页录音库**：在宽屏幕上，是侧边栏中的[其他应用](https://callvault.aoneahsan.com/app/other-apps)；在窄屏幕上，是“个人资料”标签页中的**其他应用**一行。

两处显示的是同一份列表。在手机上停用的密钥，在浏览器中也会停用。

## 三种接入方式 {#three-ways-in}

| 你想要 | 使用 | 页面 |
|---|---|---|
| 让脚本、备份任务或电子表格读取你的录音 | 访问密钥和 REST API | [访问密钥](/developers/authentication)、[API](/developers/api) |
| 向 Claude、ChatGPT、Claude Code 或 Cursor 询问你的通话 | 通过 MCP 连接的助手 | [助手](/developers/assistants) |
| 让你的服务器在录音到达的那一刻得知 | Webhook 地址 | [Webhook](/developers/webhooks) |

每一种都以你的身份行事，只能看到你自己的账号，而且只限你为它勾选的部分。每个响应都由你账号的行级规则决定，与应用运行时遵循的规则相同。

## 它们可以读取的内容 {#what-they-can-read}

创建密钥或连接助手时，你逐项勾选。

| 勾选项 | 权限 | 读取的内容 |
|---|---|---|
| 录音详情 | `recordings:read` | 标题、日期、时长和标签。标题由方向和时间组成，例如“Incoming call, 20 Nov, 16:42”。标签为 `phone_call` 或 `microphone`、`starred`，以及录制所用的手机。 |
| 你的备注 | `notes:read` | 你在自己的录音上口述或输入的备注文字。 |
| 音频下载 | `audio:read` | 一个可下载你某条录音的链接，10 分钟后失效。 |
| 套餐和用量 | `account:read` | 你的套餐、各项限额以及已使用的量。 |
| 家庭组 | `household:read` | 家庭组的名称、你的角色和已使用的席位数。 |

:::warning 音频是整个通话
音频文件就是通话录下的原样，包括对方的声音。只为你信任的应用勾选**音频下载**。在授权页面上，除非你勾选，否则它保持关闭。
:::

只有已完成上传到[私有云备份](/user-guide/sync-backup)的录音，才有手机以外的音频。备份关闭时，外部应用可以读取你此前备份内容的详情和备注，但完全读取不到音频。

## 它们永远无法获取的内容 {#what-they-can-never-reach}

- 更改或删除任何内容：录音、备注、标签、你的套餐、家庭组或设置。
- 你的联系人。姓名和电话号码与录音一起留在 CallVault 中，绝不会发送出去。
- 你家庭组中其他人的录音。
- 你的密钥、Webhook 密钥、恢复代码和两步登录设置。
- 其他人的账号，或管理页面。

## 各个地址 {#the-addresses}

| 内容 | 地址 |
|---|---|
| REST API | 从[其他应用 → 访问密钥](https://callvault.aoneahsan.com/app/other-apps?tab=keys)复制 **API 地址** |
| OpenAPI 3.1 文档 | API 地址后加 `/openapi.json`；Markdown 版则加 `/openapi.md` |
| 供助手使用的 MCP 服务器 | 从[其他应用 → 助手](https://callvault.aoneahsan.com/app/other-apps?tab=assistants)复制 |
| 授权页面 | `https://callvault.aoneahsan.com/oauth/consent`（助手会为你打开） |

两个 OpenAPI 地址无需密钥即可响应，所以代码生成器或智能体可以直接读取。

## 各套餐的限额 {#limits-on-each-plan}

| 套餐 | 同时持有的访问密钥 | 每天请求次数 | Webhook 地址 | 已连接的助手 |
|---|---|---|---|---|
| Free | 5 | 5,000 | 3 | 3 |
| Pro | 25 | 50,000 | 20 | 10 |
| Family | 50 | 100,000 | 40 | 25 |

Family 限额适用于每位成员自己的账号。每天请求次数把你账号上的所有密钥和助手合并计算，在 UTC 零点重置。此外，每个密钥或助手每分钟可发出 120 个请求，以免失控的循环在几秒内耗尽一天的次数。**其他应用 → 用量**会显示你目前的使用情况。套餐本身见[套餐与 Family](/user-guide/plans-and-family)。

## 两步登录 {#two-step-sign-in}

如果没有这一步，任何能登录你 Google 账号的人都可以创建密钥。[两步登录](/developers/two-step-sign-in)会额外要求身份验证器应用中的六位验证码；开启后，再次显示密钥始终需要新的验证码。

## 每次更改都会发邮件通知 {#every-change-is-emailed}

以下情况 CallVault 都会给你发邮件：创建密钥、连接助手、开启或关闭两步登录、使用恢复代码，以及 Webhook 地址因发送失败而关闭。每封邮件都会写明更改来自哪里，例如“CallVault app on an Android phone”，所以不是你本人所做的更改会很显眼。

这些密钥和助手读取的数据如何存储、同步和保护，见 [CallVault 架构部分](/architecture)。
