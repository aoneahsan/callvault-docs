---
title: "一套代码，两种构建"
description: "CallVault 用同一套 Flutter 代码构建原生 Android 录音应用和网页管理面板，并把仅限设备的代码排除在网页构建之外，使两者互不干扰。"
sidebar_position: 4
topics: [架构, flutter, 网页, 构建]
keywords: [flutter web and native, one codebase two builds, dart io web split]
---

# 一套代码，两种构建

CallVault 是一套 Flutter 代码，却能产出两种截然不同的产品：

```mermaid
flowchart TB
    src["共用的 Flutter 代码"]
    src --> apk["flutter build apk<br/><b>原生录音应用</b><br/>录音 · 搜索 · 统计 · 设置"]
    src --> web["flutter build web<br/><b>网页管理面板</b><br/>落地页 · /app · /admin"]
    apk --> nat["Kotlin 录音引擎<br/>（仅限设备）"]
```

- **`flutter build apk`** 生成原生 Android 录音应用，包含用于通话录音的 Kotlin 引擎和完整的设备端体验。
- **`flutter build web`** 生成网页管理面板，即一个单页应用，包括公开的落地页、位于 `/app` 的登录后[用户应用](/user-guide/web-app)，以及位于 `/admin` 的[管理后台](/admin-guide/dashboard)。

构建时，条件入口点会选择正确的组合根，所以两种构建在合适的地方共用相同的模型、页面和数据代码。

## 让它行得通的规则 {#the-rule-that-makes-it-work}

任何直接接触设备文件系统的代码，都只能在手机上运行。如果网页构建能触及这类代码，它根本就无法编译。所以 CallVault 保持清晰的边界：

- 仅限设备的录音和文件代码，放在网页构建绝不会导入的原生专用模块中。
- 共用的页面（个人资料、录音详情）以适合网页的方式编写；网页应用**从 URL 流式播放**音频，绝不会从本地文件播放。
- 私有云备份客户端有一个适合浏览器的版本，手机则使用单独的原生版本，以流式方式上传，而不是把整条录音放在内存中。

网页构建就是这道关卡：凡是网页端可能触及的更改，之后都会编译一次，所以边界不会在无人察觉时改变。正因如此，同一款应用既可以是真正的录音工具，也可以是浏览器中的管理面板，而不会把设备内部代码带到网页上。
