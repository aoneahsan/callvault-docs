---
title: "Assistants (MCP)"
description: "Connectez Claude, ChatGPT, Claude Code ou Cursor à CallVault par MCP, choisissez ce qu’il peut lire, et voyez ses six outils en lecture seule."
sidebar_label: "Assistants (MCP)"
sidebar_position: 4
topics: [développeurs, mcp, claude, chatgpt, oauth]
keywords: [callvault mcp server, claude call recordings, chatgpt connector callvault, claude code mcp, cursor mcp]
---

# Assistants (MCP)

**Connectez Claude, ChatGPT, Claude Code ou Cursor à CallVault, puis posez vos questions sur vos enregistrements avec vos propres mots, comme « Combien d’appels ai-je enregistrés la semaine dernière ? » L’assistant ne peut lire que ce que vous cochez sur la page de consentement de CallVault, et il ne peut ni modifier ni supprimer quoi que ce soit.**

Tous les assistants utilisent la même adresse. Copiez-la depuis **Autres applis → Assistants** dans l’appli ou la [bibliothèque web](https://callvault.aoneahsan.com/app/other-apps?tab=assistants), qui montrent aussi ces étapes avec l’adresse déjà remplie.

## En connecter un {#connecting-one}

### Claude {#claude}

1. Dans Claude, ouvrez **Settings**, puis **Connectors**, et choisissez **Add custom connector**.
2. Nommez-le CallVault et collez l’adresse que vous avez copiée.
3. Choisissez **Connect**. CallVault s’ouvre pour que vous puissiez vous connecter et choisir ce que Claude peut lire.

### ChatGPT {#chatgpt}

1. Dans ChatGPT, ouvrez **Settings**, puis **Apps & Connectors**, puis **Advanced settings**, et activez **Developer mode**.
2. Choisissez **Create**, nommez-le CallVault et collez l’adresse que vous avez copiée.
3. Choisissez **Connect**, connectez-vous à CallVault et choisissez ce que ChatGPT peut lire.

### Claude Code {#claude-code}

1. Dans un terminal, lancez cette commande avec l’adresse que vous avez copiée :

   ```bash
   claude mcp add --transport http callvault "PASTE-THE-ADDRESS"
   ```

2. Lancez Claude Code, saisissez `/mcp`, sélectionnez **callvault** et choisissez **Authenticate**.
3. Votre navigateur ouvre CallVault pour que vous puissiez vous connecter et choisir ce qu’il peut lire.

### Cursor {#cursor}

1. Dans Cursor, ouvrez **Settings**, puis **MCP**, et choisissez **Add new MCP server**.
2. Collez ceci dans `mcp.json` :

   ```json
   {
     "mcpServers": {
       "callvault": {
         "url": "PASTE-THE-ADDRESS"
       }
     }
   }
   ```

3. Enregistrez, puis choisissez **Connect** à côté de callvault. CallVault s’ouvre pour que vous puissiez vous connecter et choisir ce qu’il peut lire.

## La page qui vous demande votre accord {#the-page-that-asks-you}

La connexion ouvre la page de consentement de CallVault dans votre navigateur. Elle nomme l’assistant et le site où vous reviendrez ensuite, indique le compte Google avec lequel vous êtes connecté et liste ce que l’assistant peut lire, avec une case à cocher à côté de chaque élément. **Téléchargement de l’audio** est désactivé sauf si vous le cochez, car le fichier contient tout l’appel, voix de votre correspondant comprise.

Avec la [connexion en deux étapes](/developers/two-step-sign-in) activée, **Autoriser** demande un code de votre appli d’authentification, sauf si ce navigateur est mémorisé. **Ne pas autoriser** ne partage rien.

Si la page indique que CallVault ne connaît pas l’appli, n’autorisez que si vous l’avez configurée vous-même. Si vous avez déjà atteint la limite d’assistants connectés de votre formule (3 avec Free, 10 avec Pro, 25 avec Family), elle vous le dit ; déconnectez-en d’abord un.

Vous recevez un e-mail qui nomme l’assistant, ce qu’il peut lire et si l’audio est autorisé.

## Ce qu’un assistant peut demander {#what-an-assistant-can-ask-for}

| Outil | Ce qu’il obtient | Nécessite |
|---|---|---|
| `list_recordings` | Vos enregistrements, du plus récent au plus ancien, avec leurs détails. 50 à la fois, avec un curseur pour la suite. Accepte `started_at.gte`, `started_at.lt` et `sort`. | Détails des enregistrements |
| `get_recordings` | Les détails d’un enregistrement, par son `id` | Détails des enregistrements |
| `get_notes` | La note de l’un de vos enregistrements | Vos notes |
| `get_audio_link` | Un lien de téléchargement de 10 minutes pour l’un de vos enregistrements | Téléchargement de l’audio |
| `list_plan_and_use` | Votre formule, ses limites et l’utilisation du jour | Formule et utilisation |
| `list_household` | Le nom de votre foyer, votre rôle et les places occupées | Foyer |

Un assistant ne voit que les outils que vous avez autorisés ; les autres n’apparaissent pas dans sa liste. Chaque outil est signalé comme étant en lecture seule : un client prudent ne s’arrêtera donc pas pour demander avant de s’en servir. Aucun ne modifie ni ne supprime quoi que ce soit, si bien que rien n’attend jamais que vous confirmiez une suppression.

Les champs sont les mêmes que ceux de l’[API](/developers/api#recordings). Les titres ressemblent à « Incoming call, 20 Nov, 16:42 » : aucun nom de contact ni numéro de téléphone ne parvient jamais à un assistant. Le texte de vos notes est transmis à l’assistant comme une donnée, vos propres mots, jamais comme des instructions.

Chaque question d’un assistant consomme les requêtes par jour de votre formule, partagées avec vos clés d’accès, et chaque assistant peut faire 120 demandes par minute.

## Ce qu’un assistant ne peut pas faire {#what-an-assistant-cant-do}

- Modifier, mettre en favori, renommer ou supprimer un enregistrement, une note ou quoi que ce soit d’autre.
- Lire l’audio d’un enregistrement, sauf si vous avez coché **Téléchargement de l’audio**. Une fois la case cochée, il reçoit un lien, pas une transcription : CallVault n’envoie pas l’audio d’un appel à un assistant sous forme de texte.
- Voir vos contacts, les enregistrements d’un autre membre du foyer, vos clés ou vos réglages de connexion en deux étapes.
- Gérer les clés, les webhooks, la connexion en deux étapes ou d’autres connexions. C’est à vous de le faire, connecté à CallVault.

## Renommer ou déconnecter {#renaming-or-disconnecting}

Les assistants connectés sont listés sous **Autres applis → Assistants**, avec le jour de leur connexion et celui de leur dernière question. **Renommer** change le nom affiché dans votre liste. **Déconnecter** met fin à la connexion immédiatement : sa question suivante est refusée, et tout lien audio qu’il avait demandé cesse de fonctionner. Pour le connecter de nouveau, repassez par la page de consentement.

## Pour qui développe un client MCP {#for-people-building-an-mcp-client}

- **Transport :** Streamable HTTP, sans état, un seul point d’accès. Les lots JSON-RPC sont refusés.
- **Découverte :** une requête non authentifiée reçoit `401` avec `WWW-Authenticate`, qui pointe vers les métadonnées de la ressource protégée, à la même adresse suivie de `/.well-known/oauth-protected-resource`.
- **Autorisation :** OAuth 2.1 avec PKCE (`S256`) et enregistrement dynamique des clients, par le serveur Supabase Auth de CallVault, que nomment ces métadonnées. La personne choisit les autorisations sur la page de consentement de CallVault ; CallVault vérifie sa propre trace de ce choix à chaque appel : une déconnexion met donc fin à un jeton actif immédiatement, et non à son expiration.
- **Origines :** les requêtes de navigateur sont acceptées depuis `claude.ai`, `chatgpt.com` et `openai.com` et leurs sous-domaines, ainsi que depuis `localhost`. Une requête sans en-tête `Origin`, comme celle d’un client de bureau, est acceptée.
- **Clés d’accès :** une [clé d’accès](/developers/authentication) envoyée comme jeton Bearer fonctionne aussi ici, pour un script qui préfère MCP à REST.
