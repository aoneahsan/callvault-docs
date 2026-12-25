---
title: "安装 CallVault"
description: "在 Android 8.0 或更高版本上安装 CallVault：从发布页面下载已签名的 APK，核对 SHA-256，完成录音设置，再测试一次真实的通话。"
sidebar_position: 1
topics: [安装, APK, Android, 更新]
keywords: [install apk android, sideload call recorder, verify sha256 apk, update sideloaded app]
---

# 安装 CallVault

从 CallVault 发布页面下载已签名的 APK，允许浏览器安装应用，然后打开文件。CallVault 不在 Google Play 上架，而是以已签名的 APK 形式发布，从 CallVault 网站下载。你需要一部 Android 8.0 或更高版本的手机。

1.4.0 版是用于真机测试的预发布版。有版本标为稳定版后，网站上才会出现下载按钮；在那之前，请从下面的发布页面获取 APK。

:::note
各地关于录音的法律不同，你有责任按所在地的要求取得必要的同意。以上为一般信息，不构成法律意见。
:::

## 获取 APK {#get-the-apk}

1. 打开[公开的发布页面](https://github.com/aoneahsan/callvault-docs/releases)。
2. 从最新的版本下载 APK。文件名包含构建日期、时间和版本。
3. 从同一个版本下载 `SHA256SUMS` 文件。

## 核对下载的文件 {#check-what-you-downloaded}

在下载文件所在的位置运行：

```bash
sha256sum callvault-*.apk
```

将它输出的摘要与 `SHA256SUMS` 中你那个文件对应的一行比对。两者应当一致，否则你下载的就不是发布的版本。如果不一致，就不要安装，请重新下载。

## 安装 {#install-it}

1. 打开 APK。
2. Android 询问时，允许浏览器或文件应用安装应用。
3. 确认安装。

## 首次使用 {#first-run}

打开 CallVault，完成**录音设置**。它在**必需权限**下列出麦克风、电话状态和通知，每一项会显示**已允许**或**需要操作**；电池优化豁免和可选的无障碍辅助则单独列出。请允许所有显示**需要操作**的项目，然后看下面的状态行：它会显示**录音已就绪**或**设置未完成**。

看到**录音已就绪**之后，再把重要的事交给 CallVault。然后打一次真实的电话，播放听听。要知道你的手机能录到什么，只有这样测试才靠得住。

## 如何更新 CallVault？ {#how-do-i-update-callvault}

CallVault 通过网站发布的版本更新自己。它会检查发布策略，下载 APK，对照该策略检查文件大小、SHA-256、版本代码和版本名称，并确认包名和签名证书与已安装的应用一致。全部通过后，它才会打开 Android 安装程序。不会有任何内容在你不知情时安装。只要有一项检查不通过，下载的文件就会丢弃，什么也不会安装；下面的手动方式仍然可用。如果两种方式都装不上，请[写信给我们](https://callvault.aoneahsan.com/about-developer#contact)。Android 会询问一次是否允许 CallVault 安装应用，更新程序需要的就是这一项权限。

更新页面会列出版本、文件及其大小，并提供**下载已验证的 APK** 和**查看更新说明**。

某个版本成为必需更新后，手机一得知，新的录音就会暂停；在你安装之前，录音库仍可查看。没有网络连接时，什么都不会暂停：手机默认可以继续录音 14 个离线日（管理员可设为 1 到 30 天），从上次通过验证的检查算起；超过之后，新的录音会暂停，直到联网一次为止。服务器故障绝不会消耗这些天数。

想自己动手？从发布页面下载较新的 APK，再次核对它的 SHA-256，然后像第一次那样打开。只有新 APK 的签名证书与已安装的一致，Android 才会原位替换应用；更新程序自己的签名检查遵循的也是这条规则。

## 接下来做什么 {#what-to-do-next}

阅读[权限与首次设置](/getting-started/permissions)，了解录音设置中每一项请求的是什么。

以后遇到问题？[CallVault 参考部分](/reference)收录了常见问题和故障排查。
