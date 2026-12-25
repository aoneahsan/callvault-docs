---
title: "CallVault 现在向你自己的脚本和助手开放，仅限读取"
description: "访问密钥，供 Claude、ChatGPT、Claude Code 和 Cursor 使用的 MCP 服务器，已签名的 Webhook，以及两步登录。外部应用只能读取，绝不更改或删除。"
slug: callvault-other-apps
authors:
  - name: "CallVault 团队"
    url: https://callvault.aoneahsan.com
date: 2026-11-22
title_meta: "CallVault 向脚本和助手开放"
---

现在，你可以让自己的工具连接到你的 CallVault 账号。备份脚本可以用访问密钥读取你的录音，Claude 或 ChatGPT 可以回答“我上周录了多少个通话？”，你的服务器也可以在录音的音频上传完成的那一刻得知。

<!-- truncate -->

这一切都是只读的。CallVault 之外的任何东西都不能更改或删除录音、备注或设置。联系人姓名和电话号码绝不会离开：录音到达外部应用时，标题由方向和时间组成，例如“Incoming call, 20 Nov, 16:42”。

我们唯独对音频格外谨慎，因为通话中有对方的声音。只有在你为某个应用或助手勾选**音频下载**后，它才能获得音频，而且只是一个链接，指向你自己的某条已备份录音，10 分钟后失效。

两步登录也一同推出，在手机和网页录音库中都可使用。开启后，仅仅掌握你 Google 账号的人无法创建密钥。

这些都在**其他应用**和**安全**中，Android 应用里有，现在网页录音库里也有。[开发者文档](/developers)介绍 API、各个客户端的助手设置、用 Node 和 Python 校验 Webhook 签名，以及两步登录。
