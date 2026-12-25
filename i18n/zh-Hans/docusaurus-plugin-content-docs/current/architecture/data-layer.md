---
title: "数据层：以手机上的数据库为准"
description: "手机自己的数据库是 CallVault 的权威数据来源。开启私有云备份后，每条录音及其通话详情还会以私有文件的形式保存。"
sidebar_position: 2
topics: [架构, 数据, sqlite, 存储, 备份]
keywords: [callvault data model, drift sqlite, where are recordings stored, private cloud backup]
sidebar_label: "数据层"
---

# 数据层

CallVault 最多在两个地方保存你的录音，其中第二个是可选的。

```mermaid
flowchart LR
    A["手机<br/>本地 SQLite 数据库<br/><i>权威数据来源</i>"] -->|通话详情| B["CallVault 的服务器<br/>限于所属账号<br/><i>谁、何时、多久</i>"]
    A -->|音频文件| C["CallVault 的服务器<br/>私有文件<br/><i>录音</i>"]
    B -.->|你自己的行| D["网页录音库"]
    C -.->|播放你备份过的内容| D
```

## 手机上：权威数据来源 {#on-the-phone-the-source-of-truth}

手机中有一个本地 SQLite 数据库，它就是权威副本。录音在那里创建，备注或收藏先写入那里，整个录音库在完全没有网络连接时也能使用。它保存每次通话的详情：号码、方向、开始时间、时长、使用的 SIM 卡、音频格式和文件大小，还有你的备注和收藏，以及一个小型的设置存储，用于外观、语言和仅通过 Wi-Fi 上传等偏好。如果导入的录音带有联系人姓名，也会一并存储；CallVault 绝不会读取你的通讯录。

访客的数据只到这一步。没有账号时，手机上最多可保留 100 条录音；达到 100 条后，新的录音会暂停，已有的内容仍可播放、搜索和导出。使用 Google 登录后，数量上限解除。

## 开启备份后的通话详情 {#the-call-details-once-backup-is-on}

每条录音的详情会镜像到 CallVault 的服务器，并限定在你的账号范围内。那里没有音频，只有关于通话的各项信息。这些信息本身就很敏感，所以与音频一样，限定在所属账号范围内。

## 开启备份后的音频 {#the-audio-once-backup-is-on}

音频文件以私有文件的形式进入 CallVault 的服务器，只有你和 CallVault 管理员可以访问，而且都没有公开链接。CallVault 会在上传前对照[每个文件 100 MB 的上限](/user-guide/sync-backup#the-100-mb-per-file-cap)检查每个文件，并在你从所有位置删除录音时删除已存储的文件。你的云端用量按实际存储的内容合计，所以下次读取时，空间就会释放出来。

## 为什么分开存放 {#why-the-split}

把音频与通话详情分开，网页录音库就可以只靠云端副本运行，手机则保留权威的离线副本。录音如何在两者之间流转，见[同步流程](/architecture/pipeline)。

## 完成下一步 {#complete-the-next-step}

阅读[私有云备份](/user-guide/sync-backup)，了解你的套餐有哪些限额；或阅读[安全与隐私](/architecture/security-privacy)，了解谁能访问什么。
