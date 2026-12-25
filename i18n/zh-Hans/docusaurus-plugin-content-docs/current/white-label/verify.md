---
title: "检查 CallVault 许可证"
description: "如何用许可证密钥或所在域名，检查白标版 CallVault 是否已获许可；每种结果的含义，以及由谁为你执行检查。"
sidebar_position: 5
topics: [白标, 许可]
keywords: [verify white label licence, callvault licence check]
---

# 检查 CallVault 许可证

打开[许可证检查页面](https://callvault.aoneahsan.com/verify-license)，输入许可证密钥或域名。验证由我们的许可服务执行。

## 按密钥检查 {#by-key}

密钥以 `CALLVAULT-WL-` 开头。结果为以下之一：

| 结果 | 含义 |
|---|---|
| 有效 | 许可证处于生效状态；页面会显示被许可方、其域名和更新结束日期 |
| 等待设置 | 已颁发并已付款；部署尚未完成 |
| 已撤销 | 许可证不再涵盖任何部署 |
| 未找到 | 没有使用此密钥的 CallVault 许可证 |

## 按域名检查 {#by-domain}

该服务读取 `https://<domain>/.well-known/callvault-white-label-license.json`，并检查其中写明的密钥。它会报告该域名是运行已获许可的 CallVault、提供的是其他域名的许可证、提供的是已撤销的许可证，还是根本没有提供许可证文件。

## 在应用内检查 {#inside-the-app}

白标版会在启动时检查一次自己的许可证，回到前台时再次检查，绝不会按定时器检查。如果许可证已撤销，或不涵盖该版本的域名，应用会显示“此许可证未生效”，并附上指向此检查页面的链接。手机上的内容不会删除，离线的手机可以继续使用。

## 相关内容 {#related}

- [如何设置白标版 CallVault](./setup.md)，包括许可证文件在哪里提供。
- [企业在获得 CallVault 许可之前常问的问题](./faq.md)。
- [白标与许可概览](./index.md)。
