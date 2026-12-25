---
title: "Security & privacy"
description: "CallVault keeps recordings in app-private storage and uploads over HTTPS only. There is no end-to-end encryption; this page puts the limits beside the promises."
sidebar_position: 3
topics: [security, privacy, encryption, app-lock]
keywords: [callvault security, privacy, app lock, https only]
---

# Security & privacy

Call recordings are among the most sensitive things a phone holds. CallVault is built around that, and the limits are on this page beside the promises.

## What CallVault doesn't collect {#what-callvault-doesnt-collect}

There's no advertising SDK. Analytics counts screens and features only; see the Privacy Policy; while private cloud backup is off, which is its state until you turn it on, nothing about a call leaves the phone. The one exception is Speak: when you dictate a note, that clip is sent to be turned into text, and only after you agree. Stay signed out and the phone still records, plays, searches and exports, with room for 100 recordings.

## On the phone {#on-the-phone}

Recordings are written to app-private internal storage. No other app on the phone can read them, and nothing puts them in the shared media folders where a gallery or a file manager would find them. What you export to Downloads yourself is a copy you have chosen to move out.

An optional **app lock** puts your fingerprint, your face or the device PIN in front of the app. The biometric data never leaves the phone; Android holds it and answers yes or no.

## In transit {#in-transit}

The app refuses plaintext HTTP entirely. Cleartext traffic is disabled app-wide at the platform level, so a misconfigured endpoint fails rather than falling back, and CallVault trusts only the system certificate store. A certificate a user or a proxy has installed on the phone is not trusted, which means an intercepting proxy cannot quietly sit between the app and its uploads.

CallVault does not pin certificates. Trusting the system store and refusing user-installed ones is the boundary it actually enforces, and it is stated here rather than implied.

## Who can see what {#who-can-see-what}

Every recording and every call detail belongs to the account that made it. Administrator reach is a separate grant on top of that, checked against the server each time the dashboard is opened rather than remembered from a previous visit. [Roles & access](/admin-guide/roles) covers how that grant is given and taken away, and every privileged write lands in an append-only audit log described on [Plans and releases](/admin-guide/plans-and-releases).

[Two-step sign-in](/developers/two-step-sign-in) adds an authenticator code after Google, and is required for administrators. Apps and assistants you connect under **Other apps** read only, never contact names or phone numbers, and reach audio only through a 10-minute link you allowed; [CallVault for developers](/developers) lists exactly what each can read.

## Honest limits {#honest-limits}

- **There is no end-to-end encryption.** If that is your requirement, this is the wrong tool for you, and you should read that as the hard limit it is.
- **A CallVault administrator can reach the audio you back up.** There are no public links to a recording, so nothing is one forwarded URL away from a stranger, but the grant itself is real reach over real audio, and a service that can reach your audio should say so.
- **The web library shows only backed-up recordings.** It keeps no library of its own. That is by design.
- **Account deletion can need another pass.** Profile shows processing, success or an error message. If it says **"Still processing on the server"**, reopen **Delete account** to resume the saved request. For another error or one that persists, contact CallVault using the address on [Deleting recordings and your account](/user-guide/account-deletion). An upload with an unclear outcome remains open for administrator review; an empty file listing does not prove its cloud copy is gone.

## Complete the next step {#complete-the-next-step}

[Private cloud backup](/user-guide/sync-backup) covers what the switch turns on, and [Deleting recordings and your account](/user-guide/account-deletion) covers taking it all back.
