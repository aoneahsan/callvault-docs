---
title: "BCRからCallVaultへの乗り換え"
description: "BCRからCallVaultに乗り換える方法を手順を追って説明します。乗り換えると変わること、BCRを使い続けた方がよい人もわかります。情報の確認日: 2026年12月26日。"
sidebar_label: "BCR"
sidebar_position: 4
topics: [比較, 乗り換え]
---

# BCRからCallVaultへの乗り換え

Basic Call Recorder。root化したスマートフォンやカスタムファームウェア向けの、オープンソースの録音アプリです。このアプリの情報は、<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">公式ページ</a>によるもので、最終確認日は2026年12月26日です。料金とより詳しい比較は、[CallVaultのサイト](https://callvault.aoneahsan.com/compare/bcr)にあります。

## 乗り換えるべきですか？ {#should-you-move}

次のどれかに当てはまるなら、BCRを使い続けてください。

- スマートフォンがroot化済み、またはカスタムファームウェアの場合。BCRはそのレベルで動き、CallVaultは普通のアプリとして動きます。
- ネットワークの権限がまったくないアプリが欲しい場合。READMEには、ネットワークにアクセスせず、今後も決してアクセスしないと書かれています。
- ソースコードを読みたい場合。ライセンスはGPL-3.0です。

次の点の方が大事なら、乗り換えてください。

- root化していない、標準のスマートフォンで動きます。
- 任意の非公開バックアップとウェブのライブラリ。ネットワークにアクセスしないアプリでは提供できないものです。
- CallVaultはBCR互換のフォルダーから取り込めるので、両方を使えます。

## どう乗り換えますか？ {#how-do-you-move}

1. [CallVaultをインストール](/getting-started/install)し、実際の通話を1回録音します。ほかの何かを変える前に、再生してみてください。CallVaultに何が聞こえるかは、スマートフォンによって異なります。
2. そのテスト通話に納得できるまで、BCRの録音は今の場所に残しておきます。
3. これまでの録音を移すには、[その録音が入っているフォルダーをCallVaultに指定します](/user-guide/recording#import-from-another-recorder)。CallVaultはファイルを読み取るだけで、変更することはありません。この機能は、メーカーの録音アプリとBCR互換の録音アプリを中心に作ってきました。BCRのファイルではテストしていないので、まず1件試してください。

## 何が違いますか？ {#how-do-they-differ}

| 機能 | CallVault | BCR |
|---|---|---|
| Androidで電話の通話を録音する | はい | はい（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">出典</a>） |
| 自動で録音を始める | はい | はい（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">出典</a>） |
| WhatsAppなどのインターネット通話を録音する | いいえ | 公式サイトに記載なし |
| スピーカーなしでも相手の声がはっきり入る | 一部 | 公式サイトに記載なし |
| 録音していることを通話中に音声で知らせる | いいえ | 公式サイトに記載なし |
| スマートフォンをroot化しなくても動く | はい | いいえ（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">出典</a>） |
| Google Playからインストールできる | いいえ | 公式サイトに記載なし |
| 録音がスマートフォンに残ると明記している | はい | はい（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">出典</a>） |
| 録音をスマートフォンの外にコピーする | はい | いいえ（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">出典</a>） |
| ウェブのライブラリで録音を再生する | はい | 公式サイトに記載なし |
| ほかのアプリの録音を取り込む | はい | 公式サイトに記載なし |
| 通話を文字に起こす | いいえ | 公式サイトに記載なし |
| 第三者の広告なし | はい | 公式サイトに記載なし |
| オープンソース | いいえ | はい（<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">出典</a>） |

[次の比較: CallVaultとPhone by Google](/compare/phone-by-google)
