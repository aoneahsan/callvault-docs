---
title: "L’API de CallVault"
description: "Lisez vos enregistrements, notes, liens audio, formule et foyer CallVault en REST avec une clé d’accès : chaque route avec un exemple curl, erreurs, limites."
sidebar_label: "L’API"
sidebar_position: 3
topics: [développeurs, api, rest, openapi]
keywords: [callvault rest api, call recordings api, download call recording api, openapi callvault]
---

# L’API de CallVault

**L’API de CallVault est une API REST en lecture seule, sur HTTPS. Vous envoyez une [clé d’accès](/developers/authentication) et recevez du JSON : les détails de vos enregistrements, leurs notes, un lien audio de 10 minutes, votre formule et votre foyer.** Il n’y a aucune route d’écriture ni de suppression.

Chaque route ci-dessous se place après l’**adresse de l’API**, que vous copiez depuis [Autres applis → Clés d’accès](https://callvault.aoneahsan.com/app/other-apps?tab=keys). Les exemples de ces pages gardent cette adresse dans `CALLVAULT_API` :

```bash
export CALLVAULT_API="paste the API address here"
```

La description lisible par une machine est le document OpenAPI 3.1 à l’adresse `$CALLVAULT_API/openapi.json`, proposé aussi en Markdown à l’adresse `$CALLVAULT_API/openapi.md`. Les deux répondent sans clé, et les deux sont produits à partir de la même définition que les routes : ils ne peuvent donc pas s’en écarter.

## Routes {#routes}

| Route | Autorisation | Réponse |
|---|---|---|
| `GET /recordings` | `recordings:read` | Une page de vos enregistrements, du plus récent au plus ancien |
| `GET /recordings/{id}` | `recordings:read` | Les détails d’un enregistrement |
| `GET /notes/{id}` | `notes:read` | La note d’un enregistrement |
| `GET /audio_link/{id}` | `audio:read` | Les informations audio d’un enregistrement et un lien de téléchargement de 10 minutes |
| `GET /plan_and_use` | `account:read` | Votre formule, ses limites et l’utilisation du jour |
| `GET /household` | `household:read` | Le foyer dont vous faites partie, le cas échéant |
| `GET /token` | aucune | Ce que la clé envoyée peut faire |
| `GET /openapi.json`, `GET /openapi.md` | aucune, sans clé | La description de cette API |

`{id}` est toujours l’identifiant d’un enregistrement, le champ `id` que renvoie `GET /recordings`.

## Ce que vous recevez {#what-comes-back}

Un élément seul arrive sous la forme `{ "data": { … } }`. Une liste arrive sous la forme `{ "data": [ … ], "meta": { "next_cursor": …, "limit": … } }`. Les réponses ne sont jamais mises en cache (`cache-control: no-store`).

## Erreurs {#errors}

Une erreur arrive sous cette forme :

```json
{
  "error": {
    "code": "scope_required",
    "message": "This credential needs the audio:read permission.",
    "details": { "scope": "audio:read" },
    "correlation_id": "req_4c1f9a0b7e2d6a35"
  }
}
```

| Statut | `code` | Ce qui s’est passé |
|---|---|---|
| 400 | `invalid_request` | Une valeur de la requête est incorrecte, comme `limit=500`, ou le curseur a expiré |
| 401 | `invalid_token` | La clé est absente, mal saisie, inconnue, expirée ou désactivée |
| 403 | `scope_required` | La clé n’a pas reçu l’autorisation dont cette route a besoin |
| 404 | `not_found` | Aucun élément de ce type sur votre compte, ou un enregistrement sans note ou sans audio envoyé |
| 405 | `method_not_allowed` | Toute méthode autre que `GET` |
| 429 | `rate_limited` | Plus de 120 requêtes par minute pour cette clé, ou plus que les requêtes par jour de votre formule |
| 500 | `internal` | L’erreur vient de nous. Envoyez-nous le `correlation_id` et nous pourrons la retrouver |

Le `message` est écrit pour une personne et peut être affiché sans risque. Un élément qui appartient à quelqu’un d’autre donne exactement la même réponse qu’un élément qui n’existe pas.

## Pages de résultats {#pages-of-results}

Les listes renvoient 20 éléments à la fois. Demandez-en jusqu’à 50 avec `limit`. Quand `meta.next_cursor` n’est pas `null`, renvoyez-le dans `cursor` avec les mêmes filtres et le même tri pour obtenir la page suivante :

```bash
curl "$CALLVAULT_API/recordings?limit=50&cursor=$NEXT" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Un curseur dure 15 minutes et ne fonctionne qu’avec les filtres et le tri pour lesquels il a été créé. S’il expire, recommencez sans lui.

## Limites de débit {#rate-limits}

Chaque réponse porte `ratelimit-limit`, `ratelimit-remaining` et `ratelimit-reset` (le nombre de secondes avant la remise à zéro de la fenêtre) pour la plus stricte de vos deux limites : 120 requêtes par minute pour cette clé, et le quota quotidien de votre formule pour l’ensemble des clés et des assistants, remis à zéro à minuit UTC. Une réponse `429` porte aussi `retry-after`. Attendez ce nombre de secondes avant de réessayer : une requête refusée compte quand même, et insister dans une boucle serrée ne fait que prolonger le refus.

## Enregistrements {#recordings}

```bash
curl "$CALLVAULT_API/recordings?started_at.gte=2026-11-01T00:00:00Z&limit=2" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{
  "data": [
    {
      "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91",
      "title": "Incoming call, 21 Nov, 13:49",
      "started_at": "2026-11-21T13:49:37+00:00",
      "duration_seconds": 734,
      "labels": ["phone_call", "starred", "Pixel 8"],
      "has_audio": true,
      "has_note": true,
      "created_at": "2026-11-21T14:02:05+00:00",
      "updated_at": "2026-11-21T14:02:11+00:00"
    },
    {
      "id": "b81e04d7-52c9-4a3e-8f60-d7c2a91e5b08",
      "title": "Outgoing call, 20 Nov, 16:42",
      "started_at": "2026-11-20T16:42:03+00:00",
      "duration_seconds": 95,
      "labels": ["phone_call", "Pixel 8"],
      "has_audio": false,
      "has_note": false,
      "created_at": "2026-11-20T16:44:18+00:00",
      "updated_at": "2026-11-20T16:44:18+00:00"
    }
  ],
  "meta": { "next_cursor": "eyJyIjoicmVjb3JkaW5ncyIs…", "limit": 2 }
}
```

| Champ | Signification |
|---|---|
| `title` | Formé du sens et de l’heure de début dans votre propre fuseau horaire. Jamais un nom de contact ni un numéro. |
| `started_at`, `duration_seconds` | L’heure de début et la durée en secondes entières |
| `labels` | `phone_call` ou `microphone`, `starred` quand vous l’avez mis en favori, et le téléphone utilisé pour l’enregistrement |
| `has_audio` | Indique si l’envoi de son audio vers votre cloud privé est terminé. C’est alors seulement que `/audio_link` a un fichier. |
| `has_note` | Indique si vous y avez enregistré une note |

**Options de requête :** `started_at.gte` et `started_at.lt` prennent une heure ISO 8601 ; `sort` vaut `-started_at` (par défaut, du plus récent au plus ancien) ou `started_at`. Un enregistrement dont vous avez demandé la suppression disparaît aussitôt de toutes les réponses, avant même que ses fichiers soient supprimés.

`GET /recordings/{id}` renvoie l’un de ces éléments.

## Notes {#notes}

```bash
curl "$CALLVAULT_API/notes/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{ "data": { "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91", "note": "Plumber confirmed Thursday 9 am, quote 240." } }
```

La note est le texte que vous avez saisi, ou conservé après l’avoir dicté. Un enregistrement sans note répond `404` ; vérifiez d’abord `has_note` pour économiser une requête.

## Liens audio {#audio-links}

```bash
curl "$CALLVAULT_API/audio_link/3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{
  "data": {
    "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91",
    "asset_kind": "original",
    "mime_type": "audio/mp4",
    "size_bytes": 5873664,
    "duration_seconds": 734,
    "uploaded_at": "2026-11-21T14:02:11+00:00",
    "download_url": "https://…/recording-asset-download?link=cvdl_…",
    "expires_at": "2026-11-21T14:22:40+00:00"
  }
}
```

Chaque requête crée un nouveau lien vers le fichier audio principal de l’enregistrement. Téléchargez-le avec un simple `GET` ; le lien lui-même tient lieu d’identifiant, n’envoyez donc pas de clé avec lui :

```bash
curl -o call.m4a "$DOWNLOAD_URL"
```

Le lien cesse de fonctionner à l’heure `expires_at`, 10 minutes après sa création, ou dès que la clé qui l’a demandé est désactivée, selon ce qui arrive en premier. Un lecteur peut le récupérer par morceaux avec des requêtes `Range` ; après 20 requêtes, le lien est épuisé. Chaque lien que vous demandez est inscrit dans le journal d’audit de votre compte.

`asset_kind` indique quel fichier vous recevez : `original` pour un enregistrement à une seule piste, ou le fichier combiné ou de canal que CallVault garde comme fichier principal d’un enregistrement importé. Un enregistrement dont l’envoi de l’audio n’est pas terminé répond `404`.

## Formule et utilisation {#plan-and-use}

```bash
curl "$CALLVAULT_API/plan_and_use" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Une liste d’un seul élément, le vôtre : `plan_id` et `plan_name`, `via` (d’où vous vient la formule : `grant`, `household`, `override` ou `default`), `plan_ends_at`, les limites et l’utilisation de votre cloud privé en octets et en fichiers, le plus gros fichier que votre formule accepte, et les limites de la plateforme ouverte (`access_keys_max`, `api_requests_per_day`, `webhook_addresses_max`, `assistant_connections_max`) à côté de `requests_today`. Une limite `null` signifie que la formule n’en fixe pas.

## Foyer {#household}

```bash
curl "$CALLVAULT_API/household" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{
  "data": [
    { "id": "e4a7c2f9-3d18-4b6e-9a05-7c1f2b8d6e43", "name": "Harbour Lane", "role": "member", "seat_limit": 5, "seats_used": 4, "created_at": "2026-10-02T08:15:00+00:00" }
  ],
  "meta": { "next_cursor": null, "limit": 20 }
}
```

Une liste vide signifie que vous n’êtes pas dans un [foyer Family](/user-guide/plans-and-family). L’API ne dit jamais qui sont les autres membres et n’accède jamais à leurs enregistrements.
