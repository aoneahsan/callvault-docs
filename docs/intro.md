---
title: "CallVault documentation"
description: "How to install CallVault from its signed APK, set up capture, record and find calls, turn on private backup and run the admin dashboard, with the limits stated."
slug: /
sidebar_position: 1
sidebar_label: Introduction
topics: [overview, android, call-recording, local-first]
keywords: [callvault, callvault documentation, android call recorder, signed apk, call recording privacy]
---

# CallVault documentation

CallVault is an Android app that records your own phone calls and keeps them on the phone. These pages explain how it actually behaves, including the parts that depend on your handset, so you can decide what it is worth before you rely on it.

The documentation is written for three kinds of reader. If you are setting CallVault up on your own phone, [getting started](/getting-started) walks through installing the signed APK, checking it, Capture setup and one test call. If you run a Family household or the admin dashboard, the plans and administrator pages cover seats, grants and releases. If you build things, the developer pages describe the read-only API, the assistant connection and webhooks, and [the architecture section](/architecture) shows how recordings are stored and synced.

Here you can install and update the app, read what each permission is for, learn how a recording is stored and labeled, see what private cloud backup sends and who can reach it, delete a recording or a whole account, and look up every release. [The reference section](/reference) collects the FAQ and troubleshooting. When a page says "depends on your phone", it means it: test one real call before anything important.

To get the app or see what it costs, go to the [CallVault website](https://callvault.aoneahsan.com/), read [CallVault pricing](https://callvault.aoneahsan.com/pricing), or [download the signed APK](https://github.com/aoneahsan/callvault-docs/releases) from the releases page.

:::note
Recording laws vary; you are responsible for getting any consent required where you are. This is general information, not legal advice.
:::

## Start here {#start-here}

1. [Install CallVault and check the APK](./getting-started/install.md) against its `SHA256SUMS` line before you open it.
2. [Grant the permissions recording needs](./getting-started/permissions.md); each one is listed with the reason it is asked for.
3. [Make one test call](./user-guide/recording.md) and see which sources your phone gave CallVault.
4. [Play it back](./user-guide/playback.md), one track at a time or as a combined recording.
5. [Turn on private cloud backup](./user-guide/sync-backup.md) only if you want a copy off the phone.

## What your phone can and can't hear {#what-your-phone-can-and-cant-hear}

An ordinary Android app can't read the phone network's call audio. CallVault records through the phone's microphone path instead, so your own side is the reliable part, and on many phones the other person is clear only on speaker. An optional setting turns the speaker on for calls. Results depend on the phone.

If your phone maker's own recorder does better, point CallVault at that folder and it imports those files; a stereo import is split into its real channels. Every track carries the source CallVault actually found. A track is never labeled "caller" or "other party" unless that is verified.

## Popular guides {#popular-guides}

- [Recording your calls](./user-guide/recording.md): why capture depends on the device, the microphone path, importing from another recorder and what the labels mean.
- [Search and favorites](./user-guide/search-favorites.md): find a call by number, contact name or note, narrow the list with filters, and mark favorites.
- [Playback and speed](./user-guide/playback.md): speed control, per-track playback and what a combined recording is.
- [Private cloud backup](./user-guide/sync-backup.md): turning it on, what leaves the device, the 100 MB per-file cap and what happens at a limit.
- [The web library](./user-guide/web-app.md): what the browser shows after Google sign-in, and why it lists only synced recordings.
- [Plans and Family](./user-guide/plans-and-family.md): backup limits per plan, household seats and what happens when a plan ends.
- [Deleting recordings and your account](./user-guide/account-deletion.md): from this phone only, from everywhere, or the whole account.
- [Security and privacy](./architecture/security-privacy.md): where audio lives, who can reach it and what analytics never receive.
- [The sync pipeline](./architecture/pipeline.md): the states a recording passes through before it counts as backed up.
- [Troubleshooting](./reference/troubleshooting.md): calls that weren't recorded, a faint other side, and backups that never happen.
- [Moving from another recorder](./compare/index.md): who should stay put, and how to bring old recordings across.
- [The admin dashboard](./admin-guide/dashboard.md): getting in, what you see, and what an administrator can actually reach.

## Setting up, from download to Capture is ready {#setting-up-from-download-to-capture-is-ready}

The five steps in [Start here](#start-here) are the whole path. This section fills in what each one looks like on the phone, so you know what you should be seeing at every point.

### Check the APK before you open it {#check-the-apk-before-you-open-it}

Each release on the [releases page](https://github.com/aoneahsan/callvault-docs/releases) carries the APK and a `SHA256SUMS` file. The APK's file name holds the build date, time and version, which tells you at a glance whether you have the newest one. Run `sha256sum` on the APK where it landed and compare the result with its line in `SHA256SUMS`. A mismatch means the file is not the release: delete it and download again. [Install CallVault](./getting-started/install.md) has the commands.

### Allow the installs Android asks about {#allow-the-installs-android-asks-about}

Android asks once whether your browser or files app may install apps. Allow it for the install, and later CallVault asks the same thing for itself, because that one permission is what its updater needs. CallVault needs Android 8.0 or newer.

### Work through Capture setup {#work-through-capture-setup}

Open the app and go to **Capture setup**. Three rows sit under **Required access**: the microphone, the phone state and notifications. Each one reads **Allowed** or **Needs action**. Allow every row that needs action.

Two rows sit apart and are optional. The battery exemption keeps some phone makers from stopping the recorder in the background. The accessibility assist, **Call monitoring aid**, only receives window-state change events; [Permissions and onboarding](./getting-started/permissions.md) explains exactly what it can't do.

Then read the status line under the rows. **Capture is ready** means the three required rows are allowed. **Setup is incomplete** means one of them still needs action. Wait for the first before you trust CallVault with a call that matters.

### Decide on the speaker option {#decide-on-the-speaker-option}

The speaker setting turns the speaker on when a call starts. On many phones it is the only way the other person reaches the microphone clearly. You can leave it off for now and decide after your test call.

## Your first task: one test call, played back {#your-first-task-one-test-call-played-back}

Make a real call, a short one to someone who knows you are testing, and let it end normally. Then open the recording from the list. What you see on its detail screen tells you how CallVault behaves on your phone.

- **Both voices are clear.** The microphone path works on this phone. You are done with setup.
- **Your voice is clear, theirs is faint.** That is the common case on an ordinary Android phone. Turn on the speaker option and try again.
- **Still faint with the speaker on.** If your phone maker ships its own call recorder, try it. It may reach audio an ordinary app can't, and CallVault can [import its files](./user-guide/recording.md#import-from-another-recorder).
- **CallVault says the capture was almost silent.** The microphone route may not reach call audio on this phone. Open Capture setup, check every required row, and test again before you rely on it.
- **Nothing was recorded.** Open Capture setup first. After a restart or a force stop, Android won't let an app start the microphone in the background, so CallVault posts a notification asking you to open it; opening it re-arms monitoring.

Read the track labels while you are there. Each track names the source CallVault actually found, and a track is never labeled "caller" or "other party" unless that is verified.

## How CallVault thinks about a call {#how-callvault-thinks-about-a-call}

A handful of ideas explain almost every screen in the app. Knowing them makes the rest of these docs quicker to read.

### A recording is tracks plus details {#a-recording-is-tracks-plus-details}

A recording is one call. It holds one or more audio tracks and the call's details: the number, the direction, when it started, how long it ran, which SIM handled it, the audio format and the file size. A track is one source: the microphone path, an imported file, or one channel of a stereo import. When a call has at least two audible tracks still on the phone, you can ask for a combined recording, one playable mix that never replaces the files it came from. [Data layer](./architecture/data-layer.md) lists every stored field.

### The phone is the source of truth {#the-phone-is-the-source-of-truth}

Everything works on the phone without a network: recording, the list, search, playback, notes, favorites and export. The database on the phone is authoritative. CallVault never removes a phone copy before that recording is synced and its checksum verified, whatever else you choose.

### Signed out, then signed in {#signed-out-then-signed-in}

Without an account you can keep 100 recordings. At 100, new recording pauses while playback, search, notes and export keep working, and nothing is deleted. **Sign in with Google** removes that count limit and makes private cloud backup available. Google is the only sign-in method.

### Backup is opt-in, and it moves in states {#backup-is-opt-in-and-it-moves-in-states}

Private cloud backup is off until you turn it on. Then each track moves through the states the [sync pipeline](./architecture/pipeline.md) describes: recorded, pending upload, uploading, uploaded, syncing and synced. Uploads wait for Wi-Fi by default. A dropped connection sends a track back a step to be retried on a longer delay. A recording over the 100 MB per-recording limit is never sent and waits under **Needs attention** with its reason.

After a recording is synced, **Settings → Keep local files** decides how long the phone keeps it: always, until synced (the default), or 7 or 30 days after sync.

### The web library is a view of the cloud copy {#the-web-library-is-a-view-of-the-cloud-copy}

The [web library](./user-guide/web-app.md) shows only backed-up recordings. It doesn't record and keeps no library of its own, so an empty list beside a full phone usually means backup was never on, or you signed in with a different Google account.

### Plans change limits, not recording {#plans-change-backup-and-nothing-else}

Free, Pro and Family differ in cloud space, uploads an hour and the open-platform limits. Recording, import, playback, search, notes, favorites and export are the same on every plan. A Family household shares a plan, and each member keeps their own recordings. [Plans and Family](./user-guide/plans-and-family.md) has the numbers.

### Administrators can reach backed-up audio {#administrators-can-reach-backed-up-audio}

An administrator's reach is a separate grant, checked on the server every time the dashboard opens. It covers audio you backed up. There are no public links to a recording and no end-to-end encryption, and [Security and privacy](./architecture/security-privacy.md) states both limits plainly.

### Updates are verified, and some are required {#updates-are-verified-and-some-are-required}

CallVault updates itself from the website release and checks the file, the version and the signing certificate before Android's installer opens. A required release pauses new recording until you install it. Away from a connection, the phone keeps recording for 14 offline days by default, counted from its last verified check.

## Removing a recording, three ways {#removing-a-recording-three-ways}

CallVault keeps deletion in three sizes, and the difference matters once private cloud backup is on.

1. **Remove call audio from this device** takes the audio off this phone and leaves the backed-up copy in your account, where the web library can still play it.
2. **Delete everywhere** asks the server to remove the cloud files and the call's details. For a backed-up recording, the phone copy goes only after the server confirms. If the app says "Still processing on the server", retry from the recording's detail screen.
3. **Delete account**, in Profile, removes your backed-up recordings, their details and then your sign-in. You type DELETE to start it. When an upload's outcome is unclear, the request stays open until an administrator checks that file, so a finished deletion means every cloud file is gone.

None of the three touches a copy you exported. [Deleting recordings and your account](./user-guide/account-deletion.md) walks through each one.

## Keeping your own copy outside CallVault {#keeping-your-own-copy-outside-callvault}

From a recording's detail screen you can share the audio to another app or save it to Downloads, and from the list you can select several recordings to export or delete together. An exported file has left CallVault's app-private storage: other apps can see it, backup doesn't track it, and account deletion leaves it alone. Treat it like any other sensitive recording, and read [Call-recording law](./getting-started/legal-disclaimer.md) before you send one on. [Playback and export](./user-guide/playback.md) has the steps.

## Glossary {#glossary}

| Term | What it means in CallVault |
|---|---|
| Recording | One call: its audio tracks and its details. |
| Track | One audio source in a recording. Its label names the source CallVault found. |
| Combined recording | A playable mix of a call's available tracks, made on request. |
| Capture setup | The screen that checks the access recording needs. |
| Capture is ready | The status line when the three required rows are allowed. |
| Setup is incomplete | The status line when a required row still needs action. |
| Monitoring | The visible ready state in which CallVault records calls as they start. |
| Call monitoring aid | The optional accessibility assist. It receives window-state change events only. |
| Count limit | The 100 recordings you can keep without signing in. |
| Private cloud backup | Opt-in backup of recordings as private files; also the switch's name. |
| Per-recording limit | The 100 MB cap on one recording's cloud copy, on every plan. |
| Needs attention | The list in **Backup & sync health** for anything that stopped, each with a reason. |
| Synced | The last pipeline state: the audio is uploaded and the call's details are mirrored. |
| Web library | The signed-in browser view of your backed-up recordings. |
| Household | A Family group of up to 5 members, its owner included. |
| Seat | One paid place in a household. Family starts at 3 seats. |
| Required update | A release the phone must install before it records again. |
| Offline days | How long a phone keeps recording without a verified update check; 14 by default. |
| `SHA256SUMS` | The file on each release that holds the checksum for its APK. |

## Where each setting lives {#where-each-setting-lives}

| Setting | On the phone | In the web library |
|---|---|---|
| Private cloud backup | Settings → Storage & sync | Profile |
| Upload on Wi-Fi only | Settings → Storage & sync | Not available |
| Backup & sync health | Settings → Storage & sync → Backup & sync health | Not available |
| Keep local files | Settings → Keep local files | Not available |
| Capture setup | The Capture setup screen | Not available |
| Plan, end date and household | Settings → Profile | Profile |
| Language | Settings → Profile | Profile |
| Appearance | The palette icon in the header | The palette icon in the header |
| Two-step sign-in, access keys, assistants, webhooks | Settings → Privacy & security → Security and Other apps | Security and Other apps |
| Delete account | Settings → Profile → Delete account | Profile → Delete account |

## When something goes wrong: where to look {#when-something-goes-wrong-where-to-look}

| What you notice | Look here first | Then read |
|---|---|---|
| A call wasn't recorded | Capture setup's status line | [Troubleshooting](./reference/troubleshooting.md#why-are-some-calls-not-recorded) |
| The other person is faint | The speaker option, then your phone maker's recorder | [Recording your calls](./user-guide/recording.md) |
| CallVault says a capture was silent | Capture setup, then a second test call | [Troubleshooting](./reference/troubleshooting.md#the-other-person-is-faint-or-missing) |
| Nothing backs up | The **Private cloud backup** switch, sign-in, Wi-Fi | [Backups aren't happening](./reference/troubleshooting.md#backups-arent-happening) |
| One recording never backs up | **Needs attention** in Backup & sync health | [The 100 MB per-file cap](./user-guide/sync-backup.md#the-100-mb-per-file-cap) |
| The web library is empty | The switch, then which Google account you used | [If the list is empty](./user-guide/web-app.md#if-the-list-is-empty) |
| Recording paused | An update notice, or the guest count limit | [How do I update CallVault?](./getting-started/install.md#how-do-i-update-callvault) |
| Account deletion is still processing | Reopen **Delete account** in Profile | [Deleting recordings and your account](./user-guide/account-deletion.md) |

## A short checklist before a call that matters {#a-short-checklist-before-a-call-that-matters}

Run through this once on a new phone, and again after a big Android update, because your phone, not CallVault, decides what an ordinary app can hear.

1. Capture setup reads **Capture is ready**.
2. The recording notification appears when a call starts. If it doesn't, open CallVault once to re-arm monitoring.
3. A test call made in the last few days played back with the voices you need.
4. The speaker option is set the way that test call needed it.
5. If you rely on backup, **Backup & sync health** shows nothing waiting under **Needs attention**, and the web library lists your last backed-up call.
6. The phone isn't waiting on a required update. When one arrives, new recording pauses until you install it.

None of this replaces asking for consent where the law requires it. CallVault shows a banner and a notification for the whole call, and it doesn't tell the other person.

## For Family owners, administrators and developers {#for-family-owners-administrators-and-developers}

A Family owner needs one page: [Plans and Family](./user-guide/plans-and-family.md) covers creating the household, choosing 3 to 5 seats, invites, members leaving, and what happens when the plan ends.

Administrators start at [the admin dashboard](./admin-guide/dashboard.md). [User management](./admin-guide/user-management.md) covers accounts, [Roles and access](./admin-guide/roles.md) covers how the administrator grant is given and taken away, and [Plans and releases](./admin-guide/plans-and-releases.md) covers plan limits, grants, publishing an Android release and the audit log every privileged write lands in.

Developers start at [CallVault for developers](./developers/index.md). An access key, a connected assistant or a webhook reads parts of one account, read only. With [two-step sign-in](./developers/two-step-sign-in.md) on, showing a key again asks for a fresh code. [The API](./developers/api.md), [assistants](./developers/assistants.md) and [webhooks](./developers/webhooks.md) pages carry the details.

## What these docs won't promise {#what-these-docs-wont-promise}

CallVault can't promise that both voices are clear on every phone, because an ordinary Android app can't read the phone network's call audio. It isn't on Google Play and has no iPhone version. It doesn't record WhatsApp or other internet calls. Its backup has no end-to-end encryption, and a CallVault administrator can reach backed-up audio. Where a page says "depends on your phone", the test call is the answer, and [Call-recording law](./getting-started/legal-disclaimer.md) covers the part that depends on where you live.

## Questions about these docs {#questions-about-these-docs}

### Where do I start if I've just installed CallVault? {#where-do-i-start-if-ive-just-installed-callvault}

Open Capture setup in the app and work through it until it says capture is ready, then make one real test call. The permissions page explains each request, and the recording guide shows what a finished recording should look like.

### How do I check that the APK I downloaded is genuine? {#how-do-i-check-that-the-apk-i-downloaded-is-genuine}

Download the `SHA256SUMS` file from the same release, run `sha256sum` on the APK and compare the result with its line. If they differ, don't install it; download again. After the first install the app checks every update itself.

### Can I bring recordings from my old recorder? {#can-i-bring-recordings-from-my-old-recorder}

Yes, if it saves files to a folder on the phone. CallVault imports from a phone maker's recorder or a BCR-compatible folder, and the comparison guides explain the move from 11 other recorders.

### Which pages are for administrators? {#which-pages-are-for-administrators}

The [admin guide](/admin-guide) covers the dashboard, user management, roles, and how plans and Android releases are published. A Family owner needs only the plans and Family page.

### Is there an API for CallVault? {#is-there-an-api-for-callvault}

Yes, and it is read only. An access key, a connected assistant such as Claude or ChatGPT, or a webhook can read parts of your own account; none of them can change or delete anything. The developer overview lists what each one sees.

### Where are the release notes? {#where-are-the-release-notes}

Every version is in [the changelog](./changelog.md), and [CallVault updates](/updates) carries the longer release posts. The CallVault website's feed lists the same releases.

## About these docs {#about-these-docs}

Last updated: 21 December 2026. Built by [Ahsan Mahmood](https://aoneahsan.com/) and published by [Zaions](https://zaions.com/). No third-party ads in CallVault. It counts usage with analytics services, and they never receive recordings, notes, numbers or names.
