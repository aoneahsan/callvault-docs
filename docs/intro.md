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

## Start here

1. [Install CallVault and check the APK](./getting-started/install.md) against its `SHA256SUMS` line before you open it.
2. [Grant the permissions recording needs](./getting-started/permissions.md); each one is listed with the reason it is asked for.
3. [Make one test call](./user-guide/recording.md) and see which sources your phone gave CallVault.
4. [Play it back](./user-guide/playback.md), one track at a time or as a combined recording.
5. [Turn on private cloud backup](./user-guide/sync-backup.md) only if you want a copy off the phone.

## What your phone can and can't hear

An ordinary Android app can't read the phone network's call audio. CallVault records through the phone's microphone path instead, so your own side is the reliable part, and on many phones the other person is clear only on speaker. An optional setting turns the speaker on for calls. Results depend on the phone.

If your phone maker's own recorder does better, point CallVault at that folder and it imports those files; a stereo import is split into its real channels. Every track carries the source CallVault actually found. A track is never labeled "caller" or "other party" unless that is verified.

## Popular guides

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

## Questions about these docs

### Where do I start if I've just installed CallVault?

Open Capture setup in the app and work through it until it says capture is ready, then make one real test call. The permissions page explains each request, and the recording guide shows what a finished recording should look like.

### How do I check that the APK I downloaded is genuine?

Download the `SHA256SUMS` file from the same release, run `sha256sum` on the APK and compare the result with its line. If they differ, don't install it; download again. After the first install the app checks every update itself.

### Can I bring recordings from my old recorder?

Yes, if it saves files to a folder on the phone. CallVault imports from a phone maker's recorder or a BCR-compatible folder, and the comparison guides explain the move from 11 other recorders.

### Which pages are for administrators?

The admin guide covers the dashboard, user management, roles, and how plans and Android releases are published. A Family owner needs only the plans and Family page.

### Is there an API for CallVault?

Yes, and it is read only. An access key, a connected assistant such as Claude or ChatGPT, or a webhook can read parts of your own account; none of them can change or delete anything. The developer overview lists what each one sees.

### Where are the release notes?

Every version is in [the changelog](./changelog.md), and [CallVault updates](/updates) carries the longer release posts. The CallVault website's feed lists the same releases.

## About these docs

Last updated: 18 December 2026. Built by [Ahsan Mahmood](https://aoneahsan.com/) and published by [Zaions](https://zaions.com/). No third-party ads in CallVault. It counts usage with analytics services, and they never receive recordings, notes, numbers or names.
