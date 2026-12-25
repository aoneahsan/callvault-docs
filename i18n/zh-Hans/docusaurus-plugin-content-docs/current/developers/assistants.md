---
title: "助手（MCP）"
description: "通过 MCP 将 Claude、ChatGPT、Claude Code 或 Cursor 连接到 CallVault，在授权页面选择它可以读取的内容，并了解它能使用的六个只读工具。"
sidebar_label: "助手（MCP）"
sidebar_position: 4
topics: [开发者, mcp, claude, chatgpt, oauth]
keywords: [callvault mcp server, claude call recordings, chatgpt connector callvault, claude code mcp, cursor mcp]
---

# 助手（MCP）

**将 Claude、ChatGPT、Claude Code 或 Cursor 连接到 CallVault，然后用平常的话询问你的录音，例如“我上周录了多少个通话？”助手只能读取你在 CallVault 授权页面上勾选的内容，不能更改或删除任何内容**。

所有助手都使用同一个地址。请从应用或[网页录音库](https://callvault.aoneahsan.com/app/other-apps?tab=assistants)的**其他应用 → 助手**中复制，那里也会显示这些步骤，并已填好地址。

## 连接助手 {#connecting-one}

### Claude {#claude}

1. 在 Claude 中打开 **Settings**，再打开 **Connectors**，然后选择 **Add custom connector**。
2. 将其命名为 CallVault，并粘贴你复制的地址。
3. 选择 **Connect**。CallVault 会打开，你可以登录并选择 Claude 可以读取的内容。

### ChatGPT {#chatgpt}

1. 在 ChatGPT 中打开 **Settings**，再打开 **Apps & Connectors**，然后打开 **Advanced settings**，并开启 **Developer mode**。
2. 选择 **Create**，将其命名为 CallVault，并粘贴你复制的地址。
3. 选择 **Connect**，登录 CallVault，然后选择 ChatGPT 可以读取的内容。

### Claude Code {#claude-code}

1. 在终端中运行以下命令，并填入你复制的地址：

   ```bash
   claude mcp add --transport http callvault "PASTE-THE-ADDRESS"
   ```

2. 启动 Claude Code，输入 `/mcp`，选择 **callvault**，然后选择 **Authenticate**。
3. 浏览器会打开 CallVault，你可以登录并选择它可以读取的内容。

### Cursor {#cursor}

1. 在 Cursor 中打开 **Settings**，再打开 **MCP**，然后选择 **Add new MCP server**。
2. 将以下内容粘贴到 `mcp.json`：

   ```json
   {
     "mcpServers": {
       "callvault": {
         "url": "PASTE-THE-ADDRESS"
       }
     }
   }
   ```

3. 保存后，选择 callvault 旁边的 **Connect**。CallVault 会打开，你可以登录并选择它可以读取的内容。

## 征求你同意的页面 {#the-page-that-asks-you}

连接时，浏览器会打开 CallVault 的授权页面。页面会写明助手的名称和之后返回的网站，显示你登录所用的 Google 账号，并列出助手可以读取的内容，每项旁边都有勾选框。**音频下载**除非你勾选，否则保持关闭，因为该文件是整个通话，包括对方的声音。

开启[两步登录](/developers/two-step-sign-in)后，选择**允许**时需要输入身份验证器中的验证码，除非此浏览器已被记住。选择**不允许**则不会分享任何内容。

如果页面显示 CallVault 不认识这个应用，只有是你自己设置的，才应允许。如果你已达到套餐的已连接助手上限（Free 3 个，Pro 10 个，Family 25 个），页面会告诉你；请先断开一个。

你会收到一封邮件，写明助手的名称、它可以读取的内容，以及是否允许音频。

## 助手可以请求什么 {#what-an-assistant-can-ask-for}

| 工具 | 获取的内容 | 需要 |
|---|---|---|
| `list_recordings` | 你的录音及其详情，最新的在前。每次 50 条，更多内容用游标获取。接受 `started_at.gte`、`started_at.lt` 和 `sort`。 | 录音详情 |
| `get_recordings` | 按 `id` 获取一条录音的详情 | 录音详情 |
| `get_notes` | 你某条录音上的备注 | 你的备注 |
| `get_audio_link` | 你某条录音的下载链接，有效期 10 分钟 | 音频下载 |
| `list_plan_and_use` | 你的套餐、各项限额和今天的用量 | 套餐和用量 |
| `list_household` | 你的家庭组名称、你的角色和已使用的席位 | 家庭组 |

助手只能看到你允许的工具，其余的不会出现在它的列表中。每个工具都标记为只读，所以谨慎的客户端不会在使用前停下来询问。这些工具都不会更改或删除任何内容，因此绝不会有需要你确认的删除。

各字段与 [API](/developers/api#recordings) 相同。标题形如“Incoming call, 20 Nov, 16:42”：联系人姓名或电话号码绝不会到达助手。你的备注文字作为数据，即你自己写的话，传给助手，绝不会作为给它的指令。

助手的每次询问都会使用你套餐每天的请求次数，与你的访问密钥共用；每个助手每分钟可询问 120 次。

## 助手不能做什么 {#what-an-assistant-cant-do}

- 更改、收藏、重命名或删除录音、备注或其他任何内容。
- 读取录音的音频，除非你勾选了**音频下载**。勾选后，它得到的是链接，而不是文字记录：CallVault 不会把通话音频以文字形式发送给助手。
- 查看你的联系人、家庭组其他成员的录音、你的密钥或你的两步登录设置。
- 管理密钥、Webhook、两步登录或其他连接。这些都需要你本人登录 CallVault 操作。

## 重命名或断开连接 {#renaming-or-disconnecting}

已连接的助手列在**其他应用 → 助手**中，并注明各自的连接日期和最近一次询问的时间。**重命名**会更改你列表中显示的名称。**断开连接**会立即终止它：它的下一次询问会被拒绝，它请求过的音频链接也会失效。要重新连接，请再次通过授权页面。

## 写给 MCP 客户端的开发者 {#for-people-building-an-mcp-client}

- **传输**：Streamable HTTP，无状态，单一端点。JSON-RPC 批量请求会被拒绝。
- **发现**：未经身份验证的请求会得到 `401`，其 `WWW-Authenticate` 指向受保护资源的元数据，位于同一地址后加 `/.well-known/oauth-protected-resource`。
- **授权**：OAuth 2.1，使用 PKCE（`S256`）和动态客户端注册，通过 CallVault 的 Supabase Auth 服务器进行，该元数据中写有它的名称。用户在 CallVault 自己的授权页面上选择权限；CallVault 在每次调用时都会检查自己保存的这份选择记录，所以断开连接会立即终止仍有效的令牌，而不必等它过期。
- **来源**：接受来自 `claude.ai`、`chatgpt.com`、`openai.com` 及其子域名，以及 `localhost` 的浏览器请求。没有 `Origin` 标头的请求（例如桌面客户端的请求）也会接受。
- **访问密钥**：以 Bearer 令牌形式发送的[访问密钥](/developers/authentication)在这里同样有效，适合想用 MCP 而不是 REST 的脚本。
