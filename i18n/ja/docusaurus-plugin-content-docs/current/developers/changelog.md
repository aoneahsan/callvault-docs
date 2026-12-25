---
title: "開発者向け変更履歴"
description: "CallVaultのAPI、MCPサーバー、Webhook、2段階ログインの変更を新しい順に。それぞれの変更がサービスに反映された日と、対象の部分を載せています。"
sidebar_label: 変更履歴
sidebar_position: 7
topics: [開発者, 変更履歴]
keywords: [callvault api changelog, callvault mcp changes, callvault webhooks changes]
---

# 開発者向け変更履歴

外部のアプリがCallVaultでできることの変更を、新しい順に載せています。アプリ自体のリリースは、[メインの変更履歴](/changelog)にあります。

## 2026年11月22日 {#22-november-2026}

最初のリリースです。

- **API v1**、読み取り専用: [録音、メモ、音声リンク、プランと使用量、ファミリー](/developers/api)。カーソル方式のページ送り、[OpenAPI 3.1のドキュメント](/developers/api)、[読み取り専用のアクセスキー](/developers/authentication)が付きます。キーの有効期限は、無期限、30日後、90日後、1年後から選べます。
- **MCPサーバー**: Claude、ChatGPT、Claude Code、Cursor向け。6つの読み取り専用ツールと[同意のページ](/developers/assistants#the-page-that-asks-you)があり、音声はチェックを入れない限りオフです。
- **Webhook**: [`recording.created`と`recording.upload_finished`](/developers/webhooks#events)。Standard Webhooksの方式で署名し、約28時間の間に8回まで送信を試みます。
- **2段階ログイン**: スマートフォンとウェブのライブラリの両方で利用できます。10個のリカバリーコードと、スマートフォンまたはブラウザーを7日間記憶する任意の機能があります。[仕組みはこちら](/developers/two-step-sign-in)。
- **セキュリティ**と**他のアプリ**: Androidアプリに加えて、ウェブのライブラリでも利用できます。
