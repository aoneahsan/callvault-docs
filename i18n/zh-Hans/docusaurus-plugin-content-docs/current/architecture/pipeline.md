---
title: "同步流程"
description: "通话一结束，CallVault 录音即可使用。每条音轨单独备份，并以逐渐延长的间隔重试；校验和验证通过之前，手机上的副本绝不会移除。"
sidebar_position: 1
topics: [架构, 流程, 状态机, 同步]
keywords: [sync pipeline, state machine, retry backoff, offline first pipeline]
---

# 同步流程

通话一结束，录音就可以使用。备份随后在后台进行，每一步都可以在同一个页面上看到。

## 录音如何流转 {#how-a-recording-moves}

```mermaid
stateDiagram-v2
    [*] --> RECORDED
    RECORDED --> PENDING_UPLOAD
    PENDING_UPLOAD --> UPLOADING
    UPLOADING --> UPLOADED
    UPLOADED --> SYNCING
    SYNCING --> SYNCED
    SYNCED --> [*]

    UPLOADING --> PENDING_UPLOAD: 暂时性失败，延长间隔后重试
    SYNCING --> UPLOADED: 暂时性失败，延长间隔后重试
```

这就是 CallVault 为录音实际存储的六种状态，按顺序排列。**已录音**表示文件在手机上。**等待上传**表示正在排队。**已上传**表示音频已作为私有文件到达 CallVault 的服务器。**已同步**表示通话详情也已镜像，这条录音就处理完了。

私有云备份关闭时，这些都不会运行。上传默认通过 Wi-Fi 进行，同一处有一项设置可以允许使用移动数据。

## 每条音轨各自流转 {#each-track-moves-on-its-own}

一次通话往往有几条音轨，流程会分别处理每一条。音轨依次为等待上传、正在上传、已上传、已同步；彻底停止的音轨则为**失败**。所有音轨都已同步后，录音才算已同步，所以可能会看到某次通话停在“正在上传”，而其中一条音轨已经完成。

## 重试与间隔 {#retry-and-backoff}

连接中断不会让你损失什么，服务器短暂出现问题也不会。音轨会退回上一步，以逐渐延长的间隔重试，上传环节和详情环节各有自己的计数器。连接不稳定时，通常什么都不用做，问题就会自行解决。

## 什么会停止，以及为什么 {#what-stops-and-why}

有些失败不值得无休止地重试。最常见的原因是大小：CallVault 会在开始上传*之前*，对照[每个文件 100 MB 的上限](/user-guide/sync-backup#the-100-mb-per-file-cap)检查文件，所以过大的录音根本不会发送。它会附上原因留在手机上，并出现在[备份与同步状态](/user-guide/sync-backup#sync-health)的**需要处理**中；这是该页面上的一个列表，而不是录音的一种状态。只是没有云端副本，录音本身仍在原处。重试之前，请先看原因。

## 手机上的副本会怎样 {#what-happens-to-the-phone-copy}

在录音完成同步并通过校验和验证之前，CallVault 绝不会将它从手机上移除。无论你选择了什么，这条规则都有效。

你可以选择的，是此后手机保留副本多久，在**设置 → 保留本地文件**中：

- **在这台设备上保留所有录音**，绝不会移除任何内容。
- **同步后从设备移除**，默认选项。
- **同步后保留 7 天**。
- **同步后保留 30 天**。

## 在哪里查看 {#where-you-watch-it}

打开**设置 → 存储与同步 → 备份与同步状态**，它就在**私有云备份**开关旁边。该页面显示队列、重试、你使用的每部手机各一行，以及**需要处理**列表，所有停止的项目都在那里等待，并附有原因。

## 完成下一步 {#complete-the-next-step}

[私有云备份](/user-guide/sync-backup)介绍如何打开这个开关，以及你的套餐允许的用量。
