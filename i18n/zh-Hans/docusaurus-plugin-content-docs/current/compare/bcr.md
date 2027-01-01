---
title: "从 BCR 迁移到 CallVault"
description: "如何一步步从 BCR 迁移到 CallVault、迁移后有哪些变化，以及哪些人应该继续使用 BCR。信息核对于 2026年12月26日。"
sidebar_label: "BCR"
sidebar_position: 4
topics: [对比, 迁移]
---

# 从 BCR 迁移到 CallVault

Basic Call Recorder 是一款开源录音应用，适用于已 root 或刷了第三方固件的手机。相关信息来自<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">它自己的页面</a>，最后核对于 2026年12月26日。价格和更完整的对比见 [CallVault 网站](https://callvault.aoneahsan.com/compare/bcr)。

## 你应该迁移吗？ {#should-you-move}

如果符合以下任何一条，请继续使用 BCR：

- 你的手机已 root 或刷了第三方固件：BCR 在那个层级工作，而 CallVault 是作为普通应用运行的。
- 你想要一款完全没有网络权限的应用。它的 README 写明，它现在不会、将来也绝不会访问网络。
- 你想阅读源代码：它采用 GPL-3.0 许可。

如果你更看重以下几点，请迁移：

- 它在未改动的手机上就能运行，无需 root。
- 可选的私有备份和网页录音库，这是没有网络权限的应用无法提供的。
- CallVault 可以从与 BCR 兼容的文件夹导入，所以两款可以一起用。

## 如何迁移？ {#how-do-you-move}

1. [安装 CallVault](/getting-started/install)，录一次真实的通话。在更改其他任何设置之前，先播放听听。CallVault 能录到什么，取决于你的手机。
2. 在那次测试通话听起来没有问题之前，让 BCR 的录音留在原处。
3. 要把以前的录音带过来，请[让 CallVault 指向它们所在的文件夹](/user-guide/recording#import-from-another-recorder)。CallVault 只读取这些文件，绝不会更改它们。这项功能主要针对手机厂商自带的录音功能和与 BCR 兼容的录音应用，我们没有测试过 BCR 的文件，所以请先试一个。

## 它们有什么不同？ {#how-do-they-differ}

| 功能 | CallVault | BCR |
|---|---|---|
| 录制 Android 手机通话 | 是 | 是（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">来源</a>） |
| 自动开始录音 | 是 | 是（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">来源</a>） |
| 录制 WhatsApp 等网络通话 | 否 | 其网站未说明 |
| 不开免提也能听清对方 | 部分 | 其网站未说明 |
| 在通话中播报正在录音 | 否 | 其网站未说明 |
| 手机无需 root 即可使用 | 是 | 否（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">来源</a>） |
| 可从 Google Play 安装 | 否 | 其网站未说明 |
| 说明录音保留在手机上 | 是 | 是（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">来源</a>） |
| 将录音复制到手机以外 | 是 | 否（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">来源</a>） |
| 在网页录音库中播放录音 | 是 | 其网站未说明 |
| 导入其他应用录制的录音 | 是 | 其网站未说明 |
| 生成通话的文字记录 | 否 | 其网站未说明 |
| 无第三方广告 | 是 | 其网站未说明 |
| 开源 | 否 | 是（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">来源</a>） |

[下一篇对比：CallVault 与 Phone by Google](/compare/phone-by-google)
