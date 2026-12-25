---
title: "开发者更新日志"
description: "CallVault 的 API、MCP 服务器、Webhook 和两步登录有哪些变化，最新的在前，并注明每项变化上线的日期和涉及的部分。"
sidebar_label: "更新日志"
sidebar_position: 7
topics: [开发者, 更新日志]
keywords: [callvault api changelog, callvault mcp changes, callvault webhooks changes]
---

# 开发者更新日志

外部应用可以对 CallVault 做什么，有哪些变化，最新的在前。应用自身的版本见[主更新日志](/changelog)。

## 2026年11月22日 {#22-november-2026}

首个版本。

- **API v1**，只读：[录音、备注、音频链接、套餐和用量、家庭组](/developers/api)，支持游标分页，并提供 [OpenAPI 3.1 文档](/developers/api)和[只读访问密钥](/developers/authentication)，密钥可设为永不失效，或在 30 天、90 天或一年后失效。
- **MCP 服务器**，供 Claude、ChatGPT、Claude Code 和 Cursor 使用，有六个只读工具和一个[授权页面](/developers/assistants#the-page-that-asks-you)，其中音频除非勾选，否则保持关闭。
- **Webhook**：[`recording.created` 和 `recording.upload_finished`](/developers/webhooks#events)，按 Standard Webhooks 方式签名，在约 28 小时内最多尝试八次。
- **两步登录**，在手机和网页录音库中都可使用，有十个恢复代码，还可选择记住手机或浏览器七天。[了解它如何运作](/developers/two-step-sign-in)。
- **安全**和**其他应用**，除 Android 应用外，网页录音库中也有。
