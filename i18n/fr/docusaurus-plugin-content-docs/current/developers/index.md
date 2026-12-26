---
title: "CallVault pour les développeurs"
description: "Ce que votre script, un assistant comme Claude ou ChatGPT, ou votre serveur peut lire de votre compte CallVault, et ce que permet chaque formule."
sidebar_label: "Vue d’ensemble"
sidebar_position: 1
slug: /developers
topics: [développeurs, api, mcp, webhooks, deux-étapes]
keywords: [callvault api, callvault mcp, call recorder api, callvault webhooks, call recording claude]
---

# CallVault pour les développeurs

**Un script muni d’une clé d’accès, un assistant IA que vous connectez ou votre propre serveur peut lire des parties de votre compte CallVault. Aucun ne peut modifier ni supprimer quoi que ce soit.** Ils lisent les détails des enregistrements, vos propres notes, votre formule et votre foyer et, seulement si vous le cochez, un lien de téléchargement de 10 minutes vers l’un de vos propres enregistrements. Les noms de contact et les numéros de téléphone ne quittent jamais CallVault.

Vous configurez chacun sous **Autres applis** :

- **Appli Android :** Paramètres → Confidentialité et sécurité → Autres applis. L’appli Android le propose à partir de la version 1.8.
- **Bibliothèque web :** [Autres applis](https://callvault.aoneahsan.com/app/other-apps) dans la barre latérale sur un écran large, ou la ligne **Autres applis** de l’onglet Profil sur un écran étroit.

Les deux montrent la même liste. Une clé que vous désactivez sur le téléphone est aussi désactivée dans le navigateur.

## Trois façons d’y accéder {#three-ways-in}

| Vous voulez | Utilisez | Page |
|---|---|---|
| Qu’un script, une tâche de sauvegarde ou un tableur lise vos enregistrements | Une clé d’accès et l’API REST | [Clés d’accès](/developers/authentication), [L’API](/developers/api) |
| Interroger Claude, ChatGPT, Claude Code ou Cursor sur vos appels | Un assistant connecté par MCP | [Assistants](/developers/assistants) |
| Que votre serveur soit prévenu dès qu’un enregistrement arrive | Une adresse de webhook | [Webhooks](/developers/webhooks) |

Chacun agit en votre nom et ne voit que votre propre compte, et uniquement les parties que vous avez cochées pour lui. Ce sont les règles au niveau des lignes de votre compte qui décident de chaque réponse, les mêmes que celles de l’appli.

## Ce qu’ils peuvent lire {#what-they-can-read}

Vous cochez ces éléments un par un quand vous créez une clé ou connectez un assistant.

| Case | Autorisation | Ce qu’elle lit |
|---|---|---|
| Détails des enregistrements | `recordings:read` | Titre, date, durée et étiquettes. Le titre est formé du sens et de l’heure de l’appel, comme « Incoming call, 20 Nov, 16:42 ». Les étiquettes : `phone_call` ou `microphone`, `starred`, et le téléphone utilisé pour l’enregistrement. |
| Vos notes | `notes:read` | Le texte d’une note que vous avez dictée ou saisie sur l’un de vos propres enregistrements. |
| Téléchargement de l’audio | `audio:read` | Un lien qui télécharge l’un de vos propres enregistrements et cesse de fonctionner après 10 minutes. |
| Formule et utilisation | `account:read` | Votre formule, ses limites et la part que vous en avez utilisée. |
| Foyer | `household:read` | Son nom, votre rôle et le nombre de places occupées. |

:::warning L’audio, c’est tout l’appel
Un fichier audio est l’appel tel qu’il a été enregistré, voix de votre correspondant comprise. Ne cochez **Téléchargement de l’audio** que pour une appli en laquelle vous avez confiance. La case est désactivée sur la page de consentement sauf si vous la cochez.
:::

L’audio n’existe en dehors du téléphone que pour les enregistrements dont l’envoi vers la [sauvegarde cloud privée](/user-guide/sync-backup) est terminé. Avec la sauvegarde désactivée, une appli extérieure peut lire les détails et les notes de ce que vous aviez sauvegardé auparavant, et aucun audio.

## Ce qu’ils ne peuvent jamais atteindre {#what-they-can-never-reach}

- Modifier ou supprimer quoi que ce soit : enregistrements, notes, étiquettes, votre formule, votre foyer ou vos réglages.
- Vos contacts. Les noms et les numéros de téléphone restent avec vos enregistrements dans CallVault et ne sont jamais transmis.
- Les enregistrements faits par d’autres personnes de votre foyer.
- Vos clés, les secrets des webhooks, vos codes de récupération et vos réglages de connexion en deux étapes.
- Le compte d’une autre personne, ni les pages d’administration.

## Les adresses {#the-addresses}

| Quoi | Adresse |
|---|---|
| API REST | Copiez **Adresse de l’API** depuis [Autres applis → Clés d’accès](https://callvault.aoneahsan.com/app/other-apps?tab=keys) |
| Document OpenAPI 3.1 | L’adresse de l’API suivie de `/openapi.json`, ou de `/openapi.md` pour le Markdown |
| Serveur MCP pour les assistants | Copiez-la depuis [Autres applis → Assistants](https://callvault.aoneahsan.com/app/other-apps?tab=assistants) |
| Page de consentement | `https://callvault.aoneahsan.com/oauth/consent` (l’assistant l’ouvre pour vous) |

Les deux adresses OpenAPI répondent sans clé : un générateur de code ou un agent peut donc les lire directement.

## Les limites de chaque formule {#limits-on-each-plan}

| Formule | Clés d’accès simultanées | Requêtes par jour | Adresses de webhook | Assistants connectés |
|---|---|---|---|---|
| Free | 5 | 5 000 | 3 | 3 |
| Pro | 25 | 50 000 | 20 | 10 |
| Family | 50 | 100 000 | 40 | 25 |

Les limites de Family s’appliquent au compte de chaque membre. Les requêtes par jour comptent ensemble toutes les clés et tous les assistants de votre compte et repartent de zéro à minuit UTC. Par ailleurs, chaque clé ou assistant peut faire 120 requêtes par minute, ce qui empêche une boucle folle d’épuiser la journée en quelques secondes. **Autres applis → Utilisation** montre où vous en êtes. Les formules elles-mêmes sont décrites dans [Formules et Family](/user-guide/plans-and-family).

## Connexion en deux étapes {#two-step-sign-in}

Sans elle, toute personne capable de se connecter à votre compte Google pourrait créer une clé. La [connexion en deux étapes](/developers/two-step-sign-in) ajoute un code à six chiffres fourni par une appli d’authentification et, une fois activée, réafficher une clé demande toujours un nouveau code.

## Chaque changement est annoncé par e-mail {#every-change-is-emailed}

CallVault vous envoie un e-mail quand une clé est créée, quand un assistant se connecte, quand la connexion en deux étapes est activée ou désactivée, quand un code de récupération est utilisé et quand une adresse de webhook est désactivée après des échecs. Chaque e-mail indique d’où vient le changement, par exemple « CallVault app on an Android phone » : vous repérez ainsi tout de suite celui qui ne vient pas de vous.

La façon dont sont stockées, synchronisées et protégées les données que lisent ces clés et ces assistants est décrite dans [la section Architecture de CallVault](/architecture).
