---
title: "Journal des modifications pour développeurs"
description: "Changements de l’API, du serveur MCP, des webhooks et de la connexion en deux étapes de CallVault, du plus récent au plus ancien, avec leur date de mise en service."
sidebar_label: "Journal des modifications"
sidebar_position: 7
topics: [développeurs, journal-des-modifications]
keywords: [callvault api changelog, callvault mcp changes, callvault webhooks changes]
---

# Journal des modifications pour développeurs

Les changements dans ce que les applis extérieures peuvent faire avec CallVault, du plus récent au plus ancien. Les versions de l’appli elle-même sont dans le [journal des modifications principal](/changelog).

## 22 novembre 2026 {#22-november-2026}

La première version.

- **API v1**, en lecture seule : [enregistrements, notes, liens audio, formule et utilisation, foyer](/developers/api), avec pagination par curseur, le [document OpenAPI 3.1](/developers/api) et des [clés d’accès en lecture seule](/developers/authentication) dont la fin de validité est Jamais, dans 30 jours, dans 90 jours ou dans un an.
- **Serveur MCP** pour Claude, ChatGPT, Claude Code et Cursor, avec six outils en lecture seule et une [page de consentement](/developers/assistants#the-page-that-asks-you) où l’audio est désactivé tant qu’il n’est pas coché.
- **Webhooks** : [`recording.created` et `recording.upload_finished`](/developers/webhooks#events), signés selon Standard Webhooks, avec huit tentatives sur environ 28 heures.
- **Connexion en deux étapes** sur le téléphone et dans la bibliothèque web, avec dix codes de récupération et, en option, un téléphone ou un navigateur mémorisé pendant sept jours. [Comment cela fonctionne](/developers/two-step-sign-in).
- **Sécurité** et **Autres applis** dans la bibliothèque web comme dans l’appli Android.
