---
title: "Registro de cambios para desarrolladores"
description: "Cambios en la API, el servidor MCP, los webhooks y el inicio de sesión en dos pasos de CallVault, lo más reciente primero, con la fecha y la parte que tocó cada uno."
sidebar_label: Registro de cambios
sidebar_position: 7
topics: [desarrolladores, registro de cambios]
keywords: [callvault api changelog, callvault mcp changes, callvault webhooks changes]
---

# Registro de cambios para desarrolladores

Cambios en lo que otras apps pueden hacer con CallVault, lo más reciente primero. Las versiones de la propia app están en el [registro de cambios principal](/changelog).

## 22 de noviembre de 2026 {#22-november-2026}

La primera versión.

- **API v1**, de solo lectura: [grabaciones, notas, enlaces de audio, plan y uso, grupo familiar](/developers/api), con páginas por cursor, el [documento OpenAPI 3.1](/developers/api) y [claves de acceso de solo lectura](/developers/authentication) que dejan de funcionar Nunca, en 30 días, en 90 días o en un año.
- **Servidor MCP** para Claude, ChatGPT, Claude Code y Cursor, con seis herramientas de solo lectura y una [página de consentimiento](/developers/assistants#the-page-that-asks-you) donde el audio está desactivado a menos que lo marques.
- **Webhooks**: [`recording.created` y `recording.upload_finished`](/developers/webhooks#events), firmados según Standard Webhooks, con ocho intentos en unas 28 horas.
- **Inicio de sesión en dos pasos** en el teléfono y en la biblioteca web, con diez códigos de recuperación y la opción de recordar un teléfono o navegador durante siete días. [Cómo funciona](/developers/two-step-sign-in).
- **Seguridad** y **Otras apps**, tanto en la biblioteca web como en la app de Android.
