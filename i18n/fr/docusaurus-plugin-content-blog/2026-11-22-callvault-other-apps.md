---
title: "CallVault s’ouvre à vos propres scripts et assistants, en lecture seule"
description: "Clés d’accès, serveur MCP pour Claude, ChatGPT, Claude Code et Cursor, webhooks signés et connexion en deux étapes. Les applis extérieures ne font que lire."
slug: callvault-other-apps
authors:
  - name: "L’équipe CallVault"
    url: https://callvault.aoneahsan.com
date: 2026-11-22
title_meta: "CallVault s’ouvre aux scripts et assistants"
---

Vous pouvez désormais brancher vos propres outils sur votre compte CallVault. Un script de sauvegarde peut lire vos enregistrements avec une clé d’accès, Claude ou ChatGPT peut répondre à « Combien d’appels ai-je enregistrés la semaine dernière ? », et votre serveur peut être prévenu dès que l’envoi de l’audio d’un enregistrement se termine.

<!-- truncate -->

Tout est en lecture seule. Rien, en dehors de CallVault, ne peut modifier ni supprimer un enregistrement, une note ou un réglage. Les noms de contact et les numéros de téléphone ne sortent jamais : un enregistrement parvient à une appli extérieure avec un titre formé de son sens et de son heure, comme « Incoming call, 20 Nov, 16:42 ».

L’audio est le point sur lequel nous avons été particulièrement prudents, parce qu’un appel contient la voix de votre correspondant. Une appli ou un assistant n’obtient l’audio que si vous cochez **Téléchargement de l’audio** pour lui, et seulement sous la forme d’un lien vers l’un de vos propres enregistrements sauvegardés, qui cesse de fonctionner après 10 minutes.

La connexion en deux étapes est arrivée en même temps, sur le téléphone et dans la bibliothèque web. Une fois activée, personne ne peut créer de clé en détenant seulement votre compte Google.

Tout se trouve sous **Autres applis** et **Sécurité**, dans l’appli Android et désormais aussi dans la bibliothèque web. La [documentation pour les développeurs](/developers) couvre l’API, la configuration des assistants pour chaque client, le contrôle de la signature des webhooks en Node et en Python, et la connexion en deux étapes.
