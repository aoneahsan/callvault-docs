---
title: "Registro de alterações para desenvolvedores"
title_meta: "Alterações da API e dos webhooks"
description: "Mudanças na API, no servidor MCP, nos webhooks e no login em duas etapas do CallVault, as mais novas primeiro, com a data em que cada uma entrou no ar."
sidebar_label: Registro de alterações
sidebar_position: 7
topics: [desenvolvedores, registro de alterações]
keywords: [callvault api changelog, callvault mcp changes, callvault webhooks changes]
---

# Registro de alterações para desenvolvedores

Mudanças no que apps externos podem fazer com o CallVault, as mais novas primeiro. As versões do próprio app estão no [registro de alterações principal](/changelog).

## 22 de novembro de 2026 {#22-november-2026}

A primeira versão.

- **API v1**, somente leitura: [gravações, notas, links de áudio, plano e uso, grupo familiar](/developers/api), com páginas por cursor, o [documento OpenAPI 3.1](/developers/api) e [chaves de acesso somente leitura](/developers/authentication) com validade Nunca, Em 30 dias, Em 90 dias ou Em um ano.
- **Servidor MCP** para Claude, ChatGPT, Claude Code e Cursor, com seis ferramentas somente leitura e uma [página de consentimento](/developers/assistants#the-page-that-asks-you) em que o áudio fica desmarcado até você marcá-lo.
- **Webhooks**: [`recording.created` e `recording.upload_finished`](/developers/webhooks#events), assinados no padrão Standard Webhooks, com oito tentativas em cerca de 28 horas.
- **Login em duas etapas** no celular e na biblioteca web, com dez códigos de recuperação e a opção de lembrar um celular ou navegador por sete dias. [Como funciona](/developers/two-step-sign-in).
- **Segurança** e **Outros apps** na biblioteca web, além do app Android.
