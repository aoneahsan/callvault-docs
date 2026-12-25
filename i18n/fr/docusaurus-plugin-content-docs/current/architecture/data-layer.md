---
title: "Couche de données : le téléphone d’abord"
description: "La base de données du téléphone fait référence dans CallVault. Avec la sauvegarde cloud privée, l’audio et les détails d’appel ont aussi une copie privée."
sidebar_position: 2
topics: [architecture, données, sqlite, stockage, sauvegarde]
keywords: [callvault data model, drift sqlite, where are recordings stored, private cloud backup]
sidebar_label: "Couche de données"
---

# Couche de données

CallVault garde vos enregistrements à deux endroits au maximum, et le second est facultatif.

```mermaid
flowchart LR
    A["Téléphone<br/>base de données SQLite locale<br/><i>fait référence</i>"] -->|détails de l’appel| B["Serveurs de CallVault<br/>propres à chaque compte<br/><i>qui, quand, combien de temps</i>"]
    A -->|fichier audio| C["Serveurs de CallVault<br/>fichiers privés<br/><i>l’enregistrement</i>"]
    B -.->|vos propres lignes| D["Bibliothèque web"]
    C -.->|lit ce que vous avez sauvegardé| D
```

## Sur le téléphone, ce qui fait référence {#on-the-phone-the-source-of-truth}

Le téléphone contient une base de données SQLite locale, et c’est la copie qui fait foi. Un enregistrement y est créé, une note ou un favori y est écrit en premier, et toute la bibliothèque continue de fonctionner sans la moindre connexion réseau. On y trouve les détails de chaque appel : le numéro, le sens, l’heure de début, la durée, la SIM utilisée, le format audio et la taille du fichier, ainsi que vos notes et vos favoris, et un petit espace de réglages pour l’apparence, la langue et la préférence d’envoi en Wi-Fi uniquement, par exemple. Un nom de contact y est aussi stocké quand un enregistrement importé en contenait un ; CallVault ne lit jamais votre carnet d’adresses.

En mode invité, on ne va jamais plus loin. Jusqu’à 100 enregistrements restent sur le téléphone sans compte et, à 100, les nouveaux enregistrements sont suspendus, tandis que l’écoute, la recherche et l’export de ce qui est déjà là continuent de fonctionner. Se connecter avec Google supprime la limite du nombre.

## Les détails des appels, une fois la sauvegarde activée {#the-call-details-once-backup-is-on}

Les détails de chaque enregistrement sont copiés sur les serveurs de CallVault et rattachés à votre compte. Il n’y a pas d’audio à cet endroit. Ce ne sont que des faits sur un appel, sensibles en eux-mêmes ; ils sont donc propres à votre compte, exactement comme l’audio.

## L’audio, une fois la sauvegarde activée {#the-audio-once-backup-is-on}

Les fichiers audio vont sur les serveurs de CallVault sous forme de fichiers privés auxquels seuls vous et un administrateur de CallVault pouvez accéder. Aucun n’a de lien public. CallVault contrôle chaque fichier par rapport à la [limite de 100 Mo par fichier](/user-guide/sync-backup#the-100-mb-per-file-cap) avant de l’envoyer, et supprime le fichier stocké quand vous supprimez l’enregistrement partout. Votre usage du cloud est calculé à partir de ce qui est réellement stocké : l’espace libéré apparaît donc dès la lecture suivante.

## Pourquoi cette séparation {#why-the-split}

Séparer l’audio des détails des appels permet à la bibliothèque web de fonctionner à partir de la seule copie cloud, tandis que le téléphone garde la copie hors ligne qui fait foi. Voir [la chaîne de synchronisation](/architecture/pipeline) pour le passage d’un enregistrement de l’un à l’autre.

## Passer à l’étape suivante {#complete-the-next-step}

Lisez [Sauvegarde cloud privée](/user-guide/sync-backup) pour ce que limite votre formule, ou [Sécurité et confidentialité](/architecture/security-privacy) pour savoir qui peut accéder à quoi.
