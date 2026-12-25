---
title: "Clés d’accès pour l’API de CallVault"
description: "Créez une clé d’accès CallVault en lecture seule, choisissez ce qu’elle lit et jusqu’à quand, envoyez-la en Bearer et réaffichez-la dans les 10 minutes."
sidebar_label: "Clés d’accès"
sidebar_position: 2
topics: [développeurs, api, clés-d-accès, sécurité]
keywords: [callvault access key, callvault api key, cv_pat, personal access token, show key again]
---

# Clés d’accès

**Une clé d’accès permet à votre propre script ou outil de lire votre compte CallVault par l’[API](/developers/api). Toutes les clés sont en lecture seule.** Vous la créez sous **Autres applis → Clés d’accès**, cochez ce qu’elle peut lire et l’envoyez dans l’en-tête `Authorization` de chaque requête.

## Créer une clé {#making-a-key}

1. Ouvrez **Autres applis → Clés d’accès** dans l’appli ou la [bibliothèque web](https://callvault.aoneahsan.com/app/other-apps?tab=keys).
2. Choisissez **Créer une clé d’accès**.
3. Donnez-lui un nom qui dit où elle sert, comme « Script de sauvegarde sur le NAS ».
4. Sous **Ce qu’elle peut lire**, cochez au moins un élément. Les autorisations sont listées dans [la vue d’ensemble](/developers#what-they-can-read).
5. Sous **Fin de validité**, choisissez **Jamais**, **Dans 30 jours**, **Dans 90 jours** ou **Dans un an**. Toutes les clés sont en lecture seule : chacun de ces choix est permis. Une durée plus courte est plus sûre.
6. Choisissez **Créer la clé**, puis copiez-la.

La clé s’affiche en entier une fois, à cet endroit. CallVault ne garde qu’une empreinte pour la reconnaître et une copie scellée pour la réafficher, et vous prévient par e-mail qu’une clé a été créée.

Une clé se compose de `cv_pat_`, de 43 caractères aléatoires, d’un tiret bas et d’une somme de contrôle de huit caractères :

```text
cv_pat_7Hq2…_3a9f0c1e
```

`cv_pat_` et les quatre caractères suivants sont ce qu’affiche votre liste : vous distinguez ainsi les clés sans en révéler aucune. Grâce à la somme de contrôle, une clé mal saisie est refusée avant même que CallVault la recherche.

## L’envoyer {#sending-it}

Copiez l’**adresse de l’API** depuis [Autres applis → Clés d’accès](https://callvault.aoneahsan.com/app/other-apps?tab=keys), là où vous créez la clé. Les exemples de ces pages gardent cette adresse dans `CALLVAULT_API` :

```bash
export CALLVAULT_API="paste the API address here"
```

Placez la clé dans l’en-tête `Authorization` comme jeton Bearer :

```bash
curl "$CALLVAULT_API/recordings" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Gardez-la sur une machine que vous contrôlez, dans une variable d’environnement ou un gestionnaire de secrets, jamais dans une page web ni dans un dépôt partagé. Toute personne qui la détient lit ce que vous avez coché, jusqu’à la fin de validité de la clé ou jusqu’à ce que vous la désactiviez.

## Vérifier ce qu’une clé peut faire {#checking-what-a-key-can-do}

`GET /token` renvoie les informations de la clé elle-même et compte pour une requête :

```bash
curl "$CALLVAULT_API/token" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{
  "data": {
    "kind": "pat",
    "user_id": "9c2d5e7a-1b3f-4c8d-a6e2-0f4b7d9c1a35",
    "client_id": null,
    "scopes": ["notes:read", "recordings:read"]
  }
}
```

## Réafficher une clé : la règle des 10 minutes {#showing-a-key-again-the-10-minute-rule}

Vous pouvez revoir une clé avec **Réafficher**, mais seulement dans les 10 minutes qui suivent une connexion. Si votre connexion est plus ancienne, CallVault vous demande de vous connecter de nouveau et vous ramène directement à la clé.

Avec la [connexion en deux étapes](/developers/two-step-sign-in) activée, cette nouvelle connexion doit comprendre un code de votre appli d’authentification. Deux choses ne permettent jamais d’afficher une clé, et c’est voulu :

- **Un téléphone ou un navigateur mémorisé.** Il dispense du code pour les connexions ordinaires, pas pour afficher un secret.
- **Un code de récupération.** Il vous fait entrer dans votre compte pour configurer un nouveau téléphone. Il n’affiche ni les clés ni les secrets des webhooks.

Cette règle existe parce qu’une session récupérée par quelqu’un d’autre sur un ordinateur partagé ne doit pas suffire pour lire toutes vos clés.

## Remplacer une clé {#replacing-a-key}

**Remplacer** crée une nouvelle clé avec le même nom et les mêmes autorisations. L’ancienne continue de fonctionner pendant 24 heures, pour que vous puissiez mettre la nouvelle dans votre script sans interruption, puis elle s’arrête. Une clé sans fin de validité reçoit une remplaçante sans fin de validité ; une clé avec une date de fin reçoit une remplaçante qui s’arrête au bout de 90 jours.

## Désactiver une clé {#turning-a-key-off}

**Désactiver** met fin à une clé immédiatement. La requête suivante qui l’utilise est refusée avec `invalid_token`, et tout lien audio qu’elle avait demandé cesse aussi de fonctionner.

## Limites {#limits}

Votre formule fixe le nombre de clés que vous pouvez avoir en même temps : 5 avec Free, 25 avec Pro, 50 avec Family. À la limite, **Créer une clé d’accès** vous le signale ; désactivez-en une pour en créer une autre. Les requêtes de toutes les clés se partagent le quota quotidien de votre formule, décrit dans [la vue d’ensemble](/developers#limits-on-each-plan).
