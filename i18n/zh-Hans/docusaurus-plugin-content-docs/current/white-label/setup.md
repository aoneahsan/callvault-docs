---
title: "设置白标版 CallVault"
description: "从提出白标申请到你的用户首次下载 CallVault 的步骤：你的信息、域名、品牌、已签名的版本和下载页面。"
sidebar_position: 3
topics: [白标, 许可]
keywords: [white label app setup, rebrand android app domain]
---

# 设置白标版 CallVault

1. **提交申请**。使用[价格页面](https://callvault.aoneahsan.com/white-label/pricing)上的表单。CallVault 的在线付款尚未开放，所以我们会通过邮件回复报价和这些步骤。你通过 Wise 银行转账付款，我们确认后颁发许可证。
2. **发送你的品牌素材**。你的应用名称、SVG 或大尺寸 PNG 图标、你的颜色，以及供用户下载的域名。
3. **指向你的域名**。我们会把需要添加的 DNS 记录发给你。下载页面、网页录音库和许可证文件都由该域名提供。
4. **我们构建并签名你的 APK**。它带有你的名称、包名和专属的许可证密钥。我们会将它连同 `SHA256SUMS` 文件一起发布在你的下载页面上。
5. **先测试一次真实的通话**。在通知用户之前，先安装到你自己使用的手机上，打一次测试电话。
6. **你的更新期开始计算**，从付款当天起，而不是从版本上线当天起。

每个部署都在 `/.well-known/callvault-white-label-license.json` 提供其许可证，任何人都可以[检查](./verify.md)。

## 相关内容 {#related}

- [白标版 CallVault 包含什么](./delivered.md)：你正在设置的 APK、下载页面、备份和管理后台。
- [企业在获得 CallVault 许可之前常问的问题](./faq.md)，从源代码到付款。
