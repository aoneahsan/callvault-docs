---
title: "アシスタント（MCP）"
description: "Claude、ChatGPT、Claude Code、CursorをMCPでCallVaultに接続し、読み取りを許可するものを同意のページで選びます。アシスタントが使える6つの読み取り専用ツールも紹介します。"
sidebar_label: アシスタント（MCP）
sidebar_position: 4
topics: [開発者, MCP, Claude, ChatGPT, OAuth]
keywords: [callvault mcp server, claude call recordings, chatgpt connector callvault, claude code mcp, cursor mcp]
---

# アシスタント（MCP）

**Claude、ChatGPT、Claude Code、CursorをCallVaultに接続すると、「先週は何件の通話を録音した？」のように、普段の言葉で録音について質問できます。アシスタントが読み取れるのは、CallVaultの同意のページでチェックを入れたものだけで、何かを変更したり削除したりはできません。**

どのアシスタントでも、使うアドレスは同じです。アプリまたは[ウェブのライブラリ](https://callvault.aoneahsan.com/app/other-apps?tab=assistants)の**他のアプリ → アシスタント**からコピーしてください。そこには、アドレスを入れた状態で同じ手順も表示されます。

## 接続する {#connecting-one}

### Claude {#claude}

1. Claudeで**Settings**、**Connectors**の順に開き、**Add custom connector**を選びます。
2. 名前をCallVaultにし、コピーしたアドレスを貼り付けます。
3. **Connect**を選びます。CallVaultが開くので、ログインして、Claudeに読み取りを許可するものを選びます。

### ChatGPT {#chatgpt}

1. ChatGPTで**Settings**、**Apps & Connectors**、**Advanced settings**の順に開き、**Developer mode**をオンにします。
2. **Create**を選び、名前をCallVaultにして、コピーしたアドレスを貼り付けます。
3. **Connect**を選び、CallVaultにログインして、ChatGPTに読み取りを許可するものを選びます。

### Claude Code {#claude-code}

1. ターミナルで、コピーしたアドレスを入れて次のコマンドを実行します。

   ```bash
   claude mcp add --transport http callvault "PASTE-THE-ADDRESS"
   ```

2. Claude Codeを起動し、`/mcp`と入力して**callvault**を選び、**Authenticate**を選びます。
3. ブラウザーでCallVaultが開くので、ログインして、読み取りを許可するものを選びます。

### Cursor {#cursor}

1. Cursorで**Settings**、**MCP**の順に開き、**Add new MCP server**を選びます。
2. 次の内容を`mcp.json`に貼り付けます。

   ```json
   {
     "mcpServers": {
       "callvault": {
         "url": "PASTE-THE-ADDRESS"
       }
     }
   }
   ```

3. 保存してから、callvaultの隣の**Connect**を選びます。CallVaultが開くので、ログインして、読み取りを許可するものを選びます。

## 許可を求めるページ {#the-page-that-asks-you}

接続すると、ブラウザーでCallVaultの同意のページが開きます。アシスタントの名前と、終わった後に戻るサイト、ログイン中のGoogleアカウント、そしてアシスタントが読み取れるものが、チェック欄とともに並びます。**音声のダウンロード**は、チェックを入れない限りオフです。ファイルは相手の声も含めた通話そのものだからです。

[2段階ログイン](/developers/two-step-sign-in)がオンのときは、このブラウザーが記憶済みでない限り、**許可**を選ぶと認証アプリのコードを求められます。**許可しない**を選ぶと、何も共有されません。

CallVaultが把握していないアプリだと表示された場合は、ご自分で設定したときにのみ許可してください。接続できるアシスタントの数がプランの上限（Freeは3、Proは10、Familyは25）に達しているときは、その旨が表示されます。先に1つ接続を解除してください。

アシスタントの名前、読み取れるもの、音声を許可したかどうかを書いたメールが届きます。

## アシスタントが取得できるもの {#what-an-assistant-can-ask-for}

| ツール | 取得するもの | 必要な許可 |
|---|---|---|
| `list_recordings` | 録音の一覧と詳細を、新しい順に50件ずつ。続きはカーソルで取得します。`started_at.gte`、`started_at.lt`、`sort`を指定できます。 | 録音の詳細 |
| `get_recordings` | `id`で指定した録音1件の詳細 | 録音の詳細 |
| `get_notes` | 自分の録音1件に付けたメモ | あなたのメモ |
| `get_audio_link` | 自分の録音1件を10分間ダウンロードできるリンク | 音声のダウンロード |
| `list_plan_and_use` | プランとその上限、今日の使用量 | プランと使用量 |
| `list_household` | ファミリーの名前、あなたの役割、使用中の枠数 | ファミリー |

アシスタントに見えるのは、許可したツールだけです。ほかのツールは一覧に現れません。すべてのツールに読み取り専用の印が付いているので、慎重なクライアントでも、使う前に確認を求めて止まることはありません。どれも変更や削除をしないため、削除の確認を待つこともありません。

項目は[API](/developers/api#recordings)と同じです。タイトルは「Incoming call, 20 Nov, 16:42」のような形で、連絡先名や電話番号がアシスタントに届くことは決してありません。メモの本文は、あなた自身の言葉のデータとして渡され、アシスタントへの指示として渡されることはありません。

アシスタントが質問するたびに、プランの1日のリクエスト数を使います。この数はアクセスキーと共通です。各アシスタントは、1分間に120回まで問い合わせできます。

## アシスタントにできないこと {#what-an-assistant-cant-do}

- 録音、メモ、その他のものを変更する、お気に入りに入れる、名前を変える、削除する。
- **音声のダウンロード**にチェックを入れていないのに、録音の音声を読み取る。チェックを入れた場合でも、受け取るのは文字起こしではなくリンクです。CallVaultが通話の音声をテキストにしてアシスタントに送ることはありません。
- 連絡先、ファミリーのほかのメンバーの録音、キー、2段階ログインの設定を見る。
- キー、Webhook、2段階ログイン、ほかの接続を管理する。これらには、CallVaultにログインしたあなた本人の操作が必要です。

## 名前の変更と接続の解除 {#renaming-or-disconnecting}

接続済みのアシスタントは**他のアプリ → アシスタント**に、接続した日と最後に質問した日時とともに並びます。**名前を変更**を使うと、一覧に表示される名前が変わります。**接続を解除**すると、すぐに接続が終わります。次の質問は拒否され、そのアシスタントが取得した音声リンクも使えなくなります。もう一度接続するには、同意のページからやり直してください。

## MCPクライアントを開発する方へ {#for-people-building-an-mcp-client}

- **トランスポート:** Streamable HTTP、ステートレス、エンドポイントは1つ。JSON-RPCのバッチは拒否します。
- **ディスカバリー:** 認証のないリクエストには`401`を返し、`WWW-Authenticate`で保護対象リソースのメタデータを示します。場所は、同じアドレスの後に`/.well-known/oauth-protected-resource`を付けたものです。
- **認可:** PKCE（`S256`）と動的クライアント登録を使うOAuth 2.1。メタデータに示されている、CallVaultのSupabase Authサーバーを通します。権限は、利用者がCallVault自身の同意のページで選びます。CallVaultは呼び出しのたびに、その選択の記録を自分で確認します。そのため接続を解除すると、有効なトークンも期限を待たずにすぐ終わります。
- **オリジン:** ブラウザーからのリクエストは、`claude.ai`、`chatgpt.com`、`openai.com`とそのサブドメイン、および`localhost`から受け付けます。デスクトップクライアントのように`Origin`ヘッダーのないリクエストも受け付けます。
- **アクセスキー:** Bearerトークンとして送る[アクセスキー](/developers/authentication)も、ここで使えます。RESTではなくMCPを使いたいスクリプト向けです。
