---
title: "常见问题"
description: "关于 CallVault 的直接回答：为什么不在 Google Play 上架、能录到什么、哪些内容会离开你的设备、云存储，以及 Family 套餐。"
sidebar_position: 2
topics: [常见问题, 问题, 帮助]
keywords: [callvault faq, is call recording legal, both sides recording, call recorder cloud storage]
sidebar_label: "常见问题"
---

# 常见问题

CallVault 录制你自己的 Android 通话，除非你开启私有云备份，否则录音一直保存在手机上。

## CallVault 为什么不在 Google Play 上架？ {#why-isnt-callvault-on-google-play}

CallVault 不在 Google Play 上架，而是以已签名的 APK 形式发布，从 CallVault 网站下载。[安装 CallVault](/getting-started/install) 会一步步带你完成。

## CallVault 会录下通话双方的声音吗？ {#does-callvault-record-both-sides-of-a-call}

它录制手机的麦克风路径所能提供的声音。在许多手机上，[只有开免提才能听清对方](/reference/troubleshooting#the-other-person-is-faint-or-missing)，有一项可选设置会在通话时打开免提。每条音轨都标有真实的来源；除非经过验证，音轨不会标为“来电方”或“对方”。

## 录制我的通话合法吗？ {#is-recording-my-calls-legal}

各地关于录音的法律不同，你有责任按所在地的要求取得必要的同意。以上为一般信息，不构成法律意见。如果打算把录音用于帮助自己记忆以外的任何用途，请先阅读[免责声明](/getting-started/legal-disclaimer)。

## 它会告知对方通话正在录音吗？ {#does-it-announce-that-the-call-is-being-recorded}

不会。CallVault 在你的手机上是可见的：录音时应用内有横幅，还有常驻通知。但它不会向对方说明任何事。

## 哪些内容会离开我的设备？ {#what-leaves-my-device}

除非你登录并开启[私有云备份](/user-guide/sync-backup#what-leaves-my-device)，否则没有任何录音会离开。开启后，音频会以私有文件的形式上传，只有你和 CallVault 管理员可以访问，没有公开链接；你在任何浏览器中登录后，都能在网页录音库中看到那条录音。CallVault 会统计使用情况：Google Analytics 和 Amplitude 会得知打开了哪些页面、使用了哪些功能，Microsoft Clarity 只在公开页面上运行，你登录后绝不会运行。它们都不会收到你的录音、备注、电话号码或联系人姓名，也没有第三方广告。完整列表见[《隐私政策》](https://callvault.aoneahsan.com/privacy-policy)。Speak 是另一回事：你口述备注时，那段语音会被发送去转成文字，而且只在你同意之后。

## 有 iOS 版本吗？ {#is-there-an-ios-version}

没有。CallVault 只支持 Android，要求 8.0 或更高版本。

## 不登录可以使用 CallVault 吗？ {#can-i-use-callvault-without-signing-in}

可以。访客最多可在手机上保留 100 条录音，使用 Google 登录后，数量上限解除。达到 100 条后，新的录音会暂停。不会删除任何内容，播放、搜索、备注和导出照常可用。

## 为什么单条录音的上限是 100 MB？ {#why-is-a-recording-capped-at-100-mb}

所有套餐的单条录音[云备份上限都是 100 MB](/user-guide/sync-backup#the-100-mb-per-file-cap)。更长的通话会留在手机上，在那里一切正常，只是不会有云端副本。这个上限是套餐记录中的一个字段，并不是写死在应用里的。

## 我有多少云存储空间？ {#how-much-cloud-storage-do-i-get}

Free 含 2 GB，Pro 含 20 GB，Family 每位成员 30 GB；管理员可以提高限额。价格见[套餐与 Family](/user-guide/plans-and-family)。

## Family 套餐如何运作？ {#how-does-the-family-plan-work}

由一个人拥有家庭组，通过邮件最多邀请 4 个人，每位成员都享有 [Family 限额](/user-guide/plans-and-family#how-does-the-family-plan-work)；购买 Family 至少需要 3 个席位。

## 如何删除我的数据？ {#how-do-i-delete-my-data}

在录音的详情页面删除录音，或从**个人资料**开始[删除账号](/user-guide/account-deletion)。CallVault 会分批移除已知的备份文件，结果不明的上传则保持未完成状态，等待管理员核查，所以看到重试消息，并不表示云端副本已经移除。如果删除录音时显示“**服务器仍在处理**”，请在该录音的详情页面重试。如果删除账号时显示这条消息，请从“个人资料”重新打开**删除账号**。如果是其他错误，或错误一直存在，请用你账号的邮箱[写信给我们](https://callvault.aoneahsan.com/about-developer#contact)。

## 如何更新 CallVault？ {#how-do-i-update-callvault}

[应用会检查新版本](/getting-started/install#how-do-i-update-callvault)，验证下载文件的 SHA-256 和签名证书，再为你打开 Android 安装程序，所以没有你的确认，更新绝不会安装。Android 会询问一次是否允许 CallVault 安装应用。你也可以从[发布页面](https://github.com/aoneahsan/callvault-docs/releases)下载较新的 APK，自行打开。
