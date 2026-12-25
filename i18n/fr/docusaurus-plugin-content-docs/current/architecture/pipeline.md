---
title: "La chaîne de synchronisation"
description: "Un enregistrement CallVault est utilisable dès la fin de l’appel. Chaque piste se sauvegarde seule, et la copie du téléphone reste jusqu’à vérification."
sidebar_position: 1
topics: [architecture, chaîne, machine-à-états, synchronisation]
keywords: [sync pipeline, state machine, retry backoff, offline first pipeline]
---

# La chaîne de synchronisation

Un enregistrement est utilisable dès que l’appel se termine. La sauvegarde vient ensuite, en arrière-plan, et chacune de ses étapes est visible sur un seul écran.

## Le parcours d’un enregistrement {#how-a-recording-moves}

```mermaid
stateDiagram-v2
    [*] --> RECORDED
    RECORDED --> PENDING_UPLOAD
    PENDING_UPLOAD --> UPLOADING
    UPLOADING --> UPLOADED
    UPLOADED --> SYNCING
    SYNCING --> SYNCED
    SYNCED --> [*]

    UPLOADING --> PENDING_UPLOAD: échec passager, nouvel essai après un délai croissant
    SYNCING --> UPLOADED: échec passager, nouvel essai après un délai croissant
```

Ce sont les six états que CallVault stocke réellement pour un enregistrement, et ils se lisent dans l’ordre. **Enregistré** (RECORDED) signifie que le fichier est sur le téléphone. **Envoi en attente** (PENDING_UPLOAD) signifie qu’il attend son tour. **Envoyé** (UPLOADED) signifie que l’audio est arrivé sur les serveurs de CallVault sous forme de fichier privé. **Synchronisé** (SYNCED) signifie que les détails de l’appel sont copiés eux aussi, et que l’enregistrement est terminé.

Rien de tout cela ne se produit tant que la sauvegarde cloud privée est désactivée. Par défaut, les envois se font en Wi-Fi, et un réglage au même endroit autorise les données mobiles.

## Chaque piste avance de son côté {#each-track-moves-on-its-own}

Un appel comporte souvent plusieurs pistes, et la chaîne traite chacune séparément. Une piste est en attente d’envoi, puis en cours d’envoi, puis envoyée, puis synchronisée ; une piste arrêtée pour de bon est en **échec**. L’enregistrement atteint Synchronisé quand toutes ses pistes l’ont atteint : c’est pourquoi un appel peut rester sur Envoi en cours alors qu’une piste est déjà terminée.

## Nouvelles tentatives et délai croissant {#retry-and-backoff}

Une connexion coupée ne vous fait rien perdre. Un bref problème de serveur non plus. La piste recule d’une étape et fait l’objet de nouveaux essais, à intervalles de plus en plus longs, avec des compteurs séparés pour l’envoi et pour les détails. Une connexion instable se règle en général d’elle-même, sans que vous fassiez quoi que ce soit.

## Ce qui s’arrête, et pourquoi {#what-stops-and-why}

Certains échecs ne méritent pas d’être retentés sans fin. Le plus courant est la taille : CallVault contrôle un fichier par rapport à la [limite de 100 Mo par fichier](/user-guide/sync-backup#the-100-mb-per-file-cap) *avant* de commencer l’envoi, si bien qu’un enregistrement trop gros n’est jamais envoyé. Il reste sur le téléphone, avec la raison, et apparaît sous **À vérifier** dans [État de la sauvegarde et de la synchro](/user-guide/sync-backup#sync-health), qui est une liste sur cet écran plutôt qu’un état de l’enregistrement. Seule la copie cloud est ignorée ; l’enregistrement lui-même est là où il a toujours été. Lisez la raison avant de réessayer.

## Ce que devient la copie du téléphone {#what-happens-to-the-phone-copy}

CallVault ne retire jamais un enregistrement du téléphone avant qu’il soit synchronisé et sa somme de contrôle vérifiée. Cette règle vaut quels que soient vos autres choix.

Vous choisissez en revanche combien de temps le téléphone garde une copie ensuite, sous **Paramètres → Conserver les fichiers locaux** :

- **Garder tous les enregistrements sur cet appareil**, qui ne retire jamais rien.
- **Retirer de l’appareil une fois synchronisés**, le réglage par défaut.
- **Garder 7 jours après la synchro**.
- **Garder 30 jours après la synchro**.

## Où le suivre {#where-you-watch-it}

Ouvrez **Paramètres → Stockage et synchro → État de la sauvegarde et de la synchro**, à côté de l’interrupteur **Sauvegarde cloud privée**. L’écran montre la file d’attente, les nouvelles tentatives, une ligne pour chaque téléphone que vous utilisez et la liste **À vérifier**, où tout ce qui s’est arrêté attend avec sa raison.

## Passer à l’étape suivante {#complete-the-next-step}

[Sauvegarde cloud privée](/user-guide/sync-backup) explique comment activer l’interrupteur et ce que permet votre formule.
