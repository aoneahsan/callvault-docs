---
title: "CallVault 文档"
description: "如何安装 CallVault 已签名的 APK、完成录音设置、录制和查找通话、开启私有备份，以及使用管理后台。各项限制也一并说明。"
slug: /
sidebar_position: 1
sidebar_label: "简介"
topics: [概览, Android, 通话录音, 本地优先]
keywords: [callvault, callvault documentation, android call recorder, signed apk, call recording privacy]
---

# CallVault 文档

CallVault 是一款 Android 应用，录制你自己的通话并保存在手机上。这些页面如实说明它的实际表现，包括取决于你手机的那些部分，让你在依赖它之前，先判断它对你有多大用处。

文档写给三类读者。如果你要在自己的手机上设置 CallVault，[入门指南](/getting-started)会带你安装并核对已签名的 APK，完成录音设置，再打一次测试电话。如果你管理 Family 家庭组或管理后台，套餐和管理员页面讲解席位、授予和版本发布。如果你做开发，开发者页面介绍只读 API、助手连接和 Webhook，[架构部分](/architecture)则说明录音如何存储和同步。

在这里，你可以安装和更新应用，了解每项权限的用途，了解录音如何存储和标注，看清私有云备份会发送什么、谁能访问，删除一条录音或整个账号，以及查阅每个版本。[参考部分](/reference)收录了常见问题和故障排查。页面上写着“取决于你的手机”时，就是字面意思：在录重要的事之前，先测试一次真实的通话。

要获取应用或了解价格，请前往 [CallVault 网站](https://callvault.aoneahsan.com/)，查看 [CallVault 价格](https://callvault.aoneahsan.com/pricing)，或从发布页面[下载已签名的 APK](https://github.com/aoneahsan/callvault-docs/releases)。

:::note
各地关于录音的法律不同，你有责任按所在地的要求取得必要的同意。以上为一般信息，不构成法律意见。
:::

## 从这里开始 {#start-here}

1. [安装 CallVault 并核对 APK](./getting-started/install.md)：打开之前，先与 `SHA256SUMS` 中对应的一行比对。
2. [授予录音所需的权限](./getting-started/permissions.md)；每项权限都列出了请求的原因。
3. [打一次测试电话](./user-guide/recording.md)，看看你的手机让 CallVault 得到了哪些音源。
4. [播放录音](./user-guide/playback.md)，可以逐条播放音轨，也可以播放混音。
5. [开启私有云备份](./user-guide/sync-backup.md)，仅在你想要一份手机以外的副本时才需要。

## 你的手机能录到什么，录不到什么 {#what-your-phone-can-and-cant-hear}

普通 Android 应用无法读取电话网络的通话音频。CallVault 改为通过手机的麦克风路径录音，所以可靠的是你自己这一方的声音，在许多手机上，只有开免提才能听清对方。有一项可选设置会在通话时自动打开免提。效果取决于手机。

如果手机厂商自带的录音功能效果更好，就让 CallVault 读取它的文件夹，CallVault 会导入那些文件；立体声文件会拆分成真实的声道。每条音轨都带有 CallVault 实际找到的来源。除非经过验证，音轨绝不会标为“来电方”或“对方”。

## 热门指南 {#popular-guides}

- [录制你的通话](./user-guide/recording.md)：为什么录音效果因设备而异、麦克风路径、从其他录音应用导入，以及标签的含义。
- [搜索和收藏](./user-guide/search-favorites.md)：按号码、联系人姓名或备注查找通话，用筛选缩小范围，并收藏录音。
- [播放和倍速](./user-guide/playback.md)：倍速控制、逐条播放音轨，以及什么是混音。
- [私有云备份](./user-guide/sync-backup.md)：如何开启、哪些内容会离开设备、每个文件 100 MB 的上限，以及达到限额时会怎样。
- [网页录音库](./user-guide/web-app.md)：使用 Google 登录后浏览器中显示什么，以及为什么只列出已同步的录音。
- [套餐与 Family](./user-guide/plans-and-family.md)：各套餐的备份限额、家庭组席位，以及套餐结束后会怎样。
- [删除录音和账号](./user-guide/account-deletion.md)：只从这部手机删除、从所有位置删除，或删除整个账号。
- [安全与隐私](./architecture/security-privacy.md)：音频存放在哪里、谁能访问，以及分析服务绝不会收到什么。
- [同步流程](./architecture/pipeline.md)：录音在算作已备份之前经过的各个状态。
- [故障排查](./reference/troubleshooting.md)：没有录上的通话、对方声音太小，以及始终没有进行的备份。
- [从其他录音应用迁移](./compare/index.md)：哪些人应该留在原来的应用，以及如何把以前的录音带过来。
- [管理后台](./admin-guide/dashboard.md)：如何进入、能看到什么，以及管理员实际能访问什么。

## 设置过程：从下载到“录音已就绪” {#setting-up-from-download-to-capture-is-ready}

[从这里开始](#start-here)中的五个步骤就是全部流程。本节补充每一步在手机上的样子，让你随时知道应该看到什么。

### 打开 APK 之前先核对 {#check-the-apk-before-you-open-it}

[发布页面](https://github.com/aoneahsan/callvault-docs/releases)上的每个版本都附有 APK 和一个 `SHA256SUMS` 文件。APK 的文件名包含构建日期、时间和版本，一眼就能看出是不是最新版。在 APK 的下载位置对它运行 `sha256sum`，将结果与 `SHA256SUMS` 中对应的一行比对。如果不一致，说明这个文件不是发布的版本：请删除后重新下载。命令见[安装 CallVault](./getting-started/install.md)。

### 允许 Android 询问的安装权限 {#allow-the-installs-android-asks-about}

Android 会询问一次，是否允许你的浏览器或文件应用安装应用。请允许这次安装；之后 CallVault 也会为自己提出同样的请求，因为它的更新程序需要的就是这一项权限。CallVault 需要 Android 8.0 或更高版本。

### 完成录音设置 {#work-through-capture-setup}

打开应用，进入**录音设置**。**必需权限**下有三行：麦克风、电话状态和通知。每一行会显示**已允许**或**需要操作**。请允许每一行需要操作的权限。

另有两行单独列出，是可选的。电池优化豁免可以防止某些厂商的手机在后台停止录音。无障碍辅助名为**自动录音辅助**，只接收窗口状态变化事件；[权限与首次设置](./getting-started/permissions.md)准确说明了它不能做什么。

然后看这些行下面的状态行。**录音已就绪**表示三项必需权限都已允许。**设置未完成**表示其中还有一项需要操作。看到前者之后，再把重要的通话交给 CallVault。

### 决定是否使用免提选项 {#decide-on-the-speaker-option}

免提设置会在通话开始时打开免提。在许多手机上，只有这样麦克风才能清楚地收到对方的声音。你可以先不开启，打完测试电话再决定。

## 第一件事：打一次测试电话，再播放听听 {#your-first-task-one-test-call-played-back}

打一次真实的电话，简短即可，对方要知道你在测试，然后正常挂断。接着从列表中打开这条录音。详情页面上看到的内容，会告诉你 CallVault 在你的手机上表现如何。

- **双方的声音都清楚**。麦克风路径在这部手机上可行，设置到此完成。
- **你的声音清楚，对方的声音很小**。这是普通 Android 手机上的常见情况。打开免提选项，再试一次。
- **开了免提，对方的声音还是很小**。如果手机厂商自带通话录音功能，不妨试试。它可能录得到普通应用拿不到的音频，CallVault 可以[导入它的文件](./user-guide/recording.md#import-from-another-recorder)。
- **CallVault 提示录音几乎没有声音**。这部手机的麦克风可能录不到通话音频。请打开录音设置，检查每一行必需权限，再次测试后再依赖它。
- **什么都没有录到**。先打开录音设置。手机重启或应用被强行停止后，Android 不允许应用在后台启动麦克风，所以 CallVault 会发一条通知，请你打开它；打开后，自动录音会重新启动。

顺便看看音轨标签。每条音轨都写明 CallVault 实际找到的来源；除非经过验证，音轨绝不会标为“来电方”或“对方”。

## CallVault 如何看待一次通话 {#how-callvault-thinks-about-a-call}

应用里几乎每个页面，都可以用几个概念来解释。了解它们之后，再读其他文档会快得多。

### 一条录音就是音轨加详情 {#a-recording-is-tracks-plus-details}

一条录音就是一次通话，包含一条或多条音轨，以及通话详情：号码、呼入或呼出、开始时间、时长、使用的 SIM 卡、音频格式和文件大小。一条音轨对应一个来源：麦克风路径、一个导入的文件，或立体声导入文件的一个声道。如果一次通话至少有两条有声音的音轨仍在手机上，你就可以生成混音，这是一份可播放的合成音频，绝不会替换源文件。[数据层](./architecture/data-layer.md)列出了存储的每个字段。

### 以手机上的数据为准 {#the-phone-is-the-source-of-truth}

所有功能在手机上都不需要网络：录音、列表、搜索、播放、备注、收藏和导出。手机上的数据库是权威数据。无论你选择了什么，在录音完成同步并通过校验和验证之前，CallVault 绝不会移除手机上的副本。

### 登录之前与登录之后 {#signed-out-then-signed-in}

没有账号时，你可以保留 100 条录音。达到 100 条后，新的录音会暂停，播放、搜索、备注和导出照常可用，也不会删除任何内容。**使用 Google 登录**后，数量上限解除，私有云备份也可以使用了。Google 是唯一的登录方式。

### 备份需主动开启，并按状态推进 {#backup-is-opt-in-and-it-moves-in-states}

私有云备份在你开启之前一直关闭。开启后，每条音轨会依次经过[同步流程](./architecture/pipeline.md)中说明的状态：已录音、等待上传、正在上传、已上传、正在同步和已同步。上传默认等待 Wi-Fi。连接中断时，音轨会退回上一步，隔更长的时间后重试。超过 100 MB 单条录音上限的录音绝不会发送，会留在**需要处理**中，并附上原因。

录音同步后，由**设置 → 保留本地文件**决定手机保留多久：始终保留、保留到同步为止（默认），或同步后保留 7 天或 30 天。

### 网页录音库是云端副本的视图 {#the-web-library-is-a-view-of-the-cloud-copy}

[网页录音库](./user-guide/web-app.md)只显示已备份的录音。它不能录音，也没有另外的录音库，所以手机里存满录音而列表为空，通常说明从未开启备份，或者你登录了另一个 Google 账号。

### 套餐改变限额，不影响录音 {#plans-change-backup-and-nothing-else}

Free、Pro 和 Family 的区别在于云端空间、每小时上传次数和开放平台的限额。录音、导入、播放、搜索、备注、收藏和导出在每个套餐中都一样。Family 家庭组共享套餐，每位成员各自保有自己的录音。具体数字见[套餐与 Family](./user-guide/plans-and-family.md)。

### 管理员可以访问已备份的音频 {#administrators-can-reach-backed-up-audio}

管理员的访问权限是单独授予的，每次打开管理后台时都会在服务器上检查。它涵盖你备份的音频。录音没有公开链接，也没有端到端加密，[安全与隐私](./architecture/security-privacy.md)如实说明了这两点限制。

### 更新经过验证，有些更新是必需的 {#updates-are-verified-and-some-are-required}

CallVault 通过网站发布的版本更新自己，并在 Android 安装程序打开之前检查文件、版本和签名证书。必需更新会暂停新的录音，直到你安装为止。没有网络连接时，手机默认可以继续录音 14 个离线日，从上次通过验证的检查算起。

## 移除录音的三种方式 {#removing-a-recording-three-ways}

CallVault 的删除分为三种范围，开启私有云备份后，它们的区别就很重要。

1. **从这台设备移除通话音频**会把音频从这部手机上移除，已备份的副本仍留在你的账号中，网页录音库还可以播放。
2. **从所有位置删除**会请求服务器移除云端文件和通话详情。对于已备份的录音，服务器确认后，手机上的副本才会移除。如果应用显示“服务器仍在处理”，请在该录音的详情页面重试。
3. **删除账号**在“个人资料”中，会先移除已备份的录音及其详情，再移除你的登录信息。需要输入 DELETE 才会开始。如果某次上传的结果不明，请求会一直保持未完成状态，直到管理员核查该文件，因此删除完成就意味着所有云端文件都已移除。

这三种方式都不会影响你导出的副本。[删除录音和账号](./user-guide/account-deletion.md)逐一讲解了每种方式。

## 在 CallVault 之外保留自己的副本 {#keeping-your-own-copy-outside-callvault}

在录音的详情页面，你可以将音频分享到其他应用或保存到“下载”；在列表中，可以选择多条录音一起导出或删除。导出的文件已离开 CallVault 的应用私有存储空间：其他应用可以看到它，备份不会跟踪它，删除账号也不会影响它。请像对待其他敏感录音一样妥善保管，发送给别人之前，先阅读[通话录音法律](./getting-started/legal-disclaimer.md)。步骤见[播放和导出](./user-guide/playback.md)。

## 术语表 {#glossary}

| 用语 | 在 CallVault 中的含义 |
|---|---|
| 录音 | 一次通话：它的音轨和详情。 |
| 音轨 | 录音中的一个音频来源，标签写明 CallVault 找到的来源。 |
| 混音 | 由一次通话的可用音轨合成的可播放音频，按需生成。 |
| 录音设置 | 检查录音所需权限的页面。 |
| 录音已就绪 | 三项必需权限都已允许时的状态行。 |
| 设置未完成 | 仍有必需权限需要操作时的状态行。 |
| 自动录音 | 可见的就绪状态，在此状态下，通话一开始 CallVault 就会录音。 |
| 自动录音辅助 | 可选的无障碍辅助，只接收窗口状态变化事件。 |
| 数量上限 | 不登录时最多可保留 100 条录音。 |
| 私有云备份 | 将录音备份为私有文件，需主动开启；也是该开关的名称。 |
| 单条录音上限 | 一条录音的云端副本最大 100 MB，所有套餐都一样。 |
| 需要处理 | **备份与同步状态**中的列表，列出所有停止的项目及各自的原因。 |
| 已同步 | 流程的最后一个状态：音频已上传，通话详情也已同步。 |
| 网页录音库 | 登录后在浏览器中查看你已备份的录音。 |
| 家庭组 | 最多 5 位成员的 Family 群组，包括所有者。 |
| 席位 | 家庭组中的一个付费名额，Family 3 个席位起。 |
| 必需更新 | 手机必须安装后才能再次录音的版本。 |
| 离线日 | 手机在没有通过验证的更新检查时可以继续录音的天数，默认 14 天。 |
| `SHA256SUMS` | 每个版本附带的文件，其中有该版本 APK 的校验和。 |

## 各项设置在哪里 {#where-each-setting-lives}

| 设置 | 在手机上 | 在网页录音库中 |
|---|---|---|
| 私有云备份 | 设置 → 存储与同步 | 个人资料 |
| 仅通过 Wi-Fi 上传 | 设置 → 存储与同步 | 不可用 |
| 备份与同步状态 | 设置 → 存储与同步 → 备份与同步状态 | 不可用 |
| 保留本地文件 | 设置 → 保留本地文件 | 不可用 |
| 录音设置 | “录音设置”页面 | 不可用 |
| 套餐、结束日期和家庭组 | 设置 → 个人资料 | 个人资料 |
| 语言 | 设置 → 个人资料 | 个人资料 |
| 外观 | 顶部的调色板图标 | 顶部的调色板图标 |
| 两步登录、访问密钥、助手、Webhook | 设置 → 隐私与安全 →“安全”和“其他应用” | “安全”和“其他应用” |
| 删除账号 | 设置 → 个人资料 → 删除账号 | 个人资料 → 删除账号 |

## 出现问题时看哪里 {#when-something-goes-wrong-where-to-look}

| 你看到的情况 | 先看这里 | 再阅读 |
|---|---|---|
| 某次通话没有录上 | 录音设置的状态行 | [故障排查](./reference/troubleshooting.md#why-are-some-calls-not-recorded) |
| 对方声音很小 | 免提选项，然后是手机厂商自带的录音功能 | [录制你的通话](./user-guide/recording.md) |
| CallVault 提示录音没有声音 | 录音设置，然后再打一次测试电话 | [故障排查](./reference/troubleshooting.md#the-other-person-is-faint-or-missing) |
| 什么都没有备份 | **私有云备份**开关、登录状态、Wi-Fi | [备份没有进行](./reference/troubleshooting.md#backups-arent-happening) |
| 有一条录音始终不备份 | “备份与同步状态”中的**需要处理** | [每个文件 100 MB 的上限](./user-guide/sync-backup.md#the-100-mb-per-file-cap) |
| 网页录音库是空的 | 先看开关，再看你用的是哪个 Google 账号 | [如果列表为空](./user-guide/web-app.md#if-the-list-is-empty) |
| 录音已暂停 | 更新通知，或访客录音上限 | [如何更新 CallVault？](./getting-started/install.md#how-do-i-update-callvault) |
| 账号删除仍在处理 | 在“个人资料”中重新打开**删除账号** | [删除录音和账号](./user-guide/account-deletion.md) |

## 重要通话之前的简短检查清单 {#a-short-checklist-before-a-call-that-matters}

在新手机上检查一遍，Android 大版本更新后再检查一遍，因为普通应用能录到什么，由你的手机决定，而不是 CallVault。

1. 录音设置显示**录音已就绪**。
2. 通话开始时会出现录音通知。如果没有出现，请打开 CallVault 一次，重新启动自动录音。
3. 最近几天内打过测试电话，播放时能听到你需要的声音。
4. 免提选项已按那次测试的需要设置好。
5. 如果你依赖备份，**备份与同步状态**的**需要处理**中没有等待的项目，网页录音库中能看到你最近备份的通话。
6. 手机没有等待安装的必需更新。有必需更新时，新的录音会暂停，直到你安装为止。

这些都不能代替法律要求的征得同意。CallVault 在整个通话期间显示横幅和通知，但不会告知对方。

## 写给 Family 所有者、管理员和开发者 {#for-family-owners-administrators-and-developers}

Family 所有者只需要看一页：[套餐与 Family](./user-guide/plans-and-family.md) 讲解如何创建家庭组、选择 3 到 5 个席位、邀请、成员退出，以及套餐结束后会怎样。

管理员从[管理后台](./admin-guide/dashboard.md)开始。[用户管理](./admin-guide/user-management.md)讲解账号，[角色与访问权限](./admin-guide/roles.md)讲解管理员权限如何授予和收回，[套餐与版本发布](./admin-guide/plans-and-releases.md)讲解套餐限额、授予、发布 Android 版本，以及记录每次特权写入的审计日志。

开发者从 [CallVault 开发者说明](./developers/index.md)开始。访问密钥、已连接的助手和 Webhook 只能读取一个账号的部分内容，都是只读的。开启[两步登录](./developers/two-step-sign-in.md)后，再次显示密钥需要新的验证码。详细内容见 [API](./developers/api.md)、[助手](./developers/assistants.md)和 [Webhook](./developers/webhooks.md) 页面。

## 这些文档不会承诺什么 {#what-these-docs-wont-promise}

CallVault 无法承诺在每部手机上都能听清双方，因为普通 Android 应用无法读取电话网络的通话音频。它不在 Google Play 上架，也没有 iPhone 版。它不录制 WhatsApp 或其他网络通话。它的备份没有端到端加密，CallVault 管理员可以访问已备份的音频。页面上写着“取决于你的手机”时，测试电话就是答案；取决于你所在地的部分，见[通话录音法律](./getting-started/legal-disclaimer.md)。

## 关于这些文档的问题 {#questions-about-these-docs}

### 刚装好 CallVault，从哪里开始？ {#where-do-i-start-if-ive-just-installed-callvault}

在应用中打开录音设置，一步步完成，直到显示录音已就绪，然后打一次真实的测试电话。权限页面解释了每项请求，录音指南说明了一条完成的录音应该是什么样子。

### 怎样确认下载的 APK 是真的？ {#how-do-i-check-that-the-apk-i-downloaded-is-genuine}

从同一个版本下载 `SHA256SUMS` 文件，对 APK 运行 `sha256sum`，将结果与对应的一行比对。如果不一致，就不要安装，请重新下载。首次安装后，应用会自己检查每次更新。

### 可以把旧录音应用里的录音带过来吗？ {#can-i-bring-recordings-from-my-old-recorder}

可以，前提是它把文件保存到手机上的某个文件夹。CallVault 可以从手机厂商自带的录音功能或与 BCR 兼容的文件夹导入，对比指南讲解了如何从 11 款其他录音应用迁移。

### 哪些页面是给管理员看的？ {#which-pages-are-for-administrators}

[管理员指南](/admin-guide)讲解管理后台、用户管理、角色，以及套餐和 Android 版本如何发布。Family 所有者只需要看“套餐与 Family”页面。

### CallVault 有 API 吗？ {#is-there-an-api-for-callvault}

有，而且是只读的。访问密钥、已连接的助手（例如 Claude 或 ChatGPT）和 Webhook 都可以读取你自己账号的部分内容，但都不能更改或删除任何内容。开发者概览列出了它们各自能看到什么。

### 版本说明在哪里？ {#where-are-the-release-notes}

每个版本都在[更新日志](./changelog.md)中，[CallVault 更新动态](/updates)则有更详细的版本文章。CallVault 网站的版本动态列出的是相同的版本。

## 关于这些文档 {#about-these-docs}

最后更新：2026年12月21日。由 [Ahsan Mahmood](https://aoneahsan.com/) 开发，[Zaions](https://zaions.com/) 发布。CallVault 没有第三方广告。它用分析服务统计使用情况，这些服务绝不会收到录音、备注、号码或姓名。
