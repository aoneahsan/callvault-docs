---
title: "Formules et versions"
description: "Pour les administrateurs : publier une version depuis ses fichiers GitHub, règles de mise à jour, limites, attributions, usage du cloud et journal d’audit."
sidebar_position: 4
topics: [administration, versions, formules, audit]
keywords: [callvault admin releases, plan limits, grant provenance, audit log]
---

# Formules et versions

Chaque téléphone lit les règles de mise à jour que vous fixez ici, et chaque compte reçoit les limites que vous fixez ici. Ces écrans sont réservés aux administrateurs et s’ouvrent depuis la barre latérale d’administration. Le serveur refuse toute écriture venant de quelqu’un d’autre, et chaque écriture s’inscrit dans le journal d’audit.

## Publier une version {#publish-a-release}

1. Ouvrez **Admin · Versions**.
2. Remplissez **Publier une version** à partir de la version GitHub et de son `SHA256SUMS` : nom de version, code de version, URL de téléchargement, SHA-256, SHA-256 du certificat de signature et taille en octets.
3. Réglez le canal sur **Préversion (tests sur appareil)** ou **Stable**.
4. Choisissez **Publier la ligne de version**.

[L’outil de mise à jour](/getting-started/install#how-do-i-update-callvault) refuse tout APK dont l’empreinte, le code de version ou le signataire diffère de cette ligne, ou dont le nom de package diffère de l’appli installée : publiez donc la ligne à partir des fichiers de la version, pas de mémoire. Un code de version est unique dans son canal. Les lignes ne sont jamais supprimées par l’API ; pour en retirer une, désactivez-la, ce qui la sort immédiatement des règles.

## Fixer les règles de mise à jour {#set-the-release-policy}

**Règles de mise à jour** est ce qui est communiqué à chaque téléphone. On y trouve la dernière version, le code de version minimal pris en charge, la date à partir de laquelle elle est obligatoire, le délai hors ligne en jours (de 1 à 30, 14 par défaut), l’intervalle de vérification en heures (de 1 à 168, 24 par défaut) et l’état activé ou non des règles.

Un téléphone sous le minimum passe en mode mise à jour uniquement. Sa bibliothèque reste consultable et les nouveaux enregistrements sont suspendus jusqu’à l’installation de la mise à jour ; le téléphone l’affiche à l’écran au lieu de se taire. Ne réduisez le délai que pour une bonne raison : c’est lui qui évite à une personne en voyage de se retrouver avec un enregistreur suspendu.

## Changer ce que comprend une formule {#change-what-a-plan-includes}

1. Ouvrez **Admin · Formules**.
2. Remplissez **Créer une formule** : identifiant de la formule, nom affiché, prix par mois, prix par an, stockage cloud en Go, taille par enregistrement en Mo, objets, envois par heure.
3. Choisissez **Enregistrer la formule**.

L’identifiant de la formule est la clé, et il ne change jamais. [Les quatre limites](/user-guide/plans-and-family) de la ligne sont celles que le serveur applique ; c’est pourquoi en relever une se fait par une modification d’administrateur et non par une nouvelle version.

## Donner une formule ou une limite à un seul compte {#give-one-account-a-plan-or-a-limit}

1. **Changer la formule d’un utilisateur** prend le compte, la formule, la date de fin et une note qui apparaît dans la provenance.
2. **Ajuster les limites d’un utilisateur** prend le stockage cloud et les envois par heure pour ce seul compte, avec une raison ; un champ vide garde la valeur de la formule.
3. **Provenance de l’attribution** montre d’où vient la formule actuelle du compte.

Les attributions d’une même formule la prolongent et ne la raccourcissent jamais. Un renouvellement dont la date de fin est plus proche laisse en place la date la plus lointaine. Family est attribuée avec un nombre de places : jamais moins de 3, et jamais moins que le nombre de membres déjà dans le foyer.

## Lire l’usage du cloud {#read-cloud-usage}

**Admin · Usage du cloud** montre l’audio stocké pour l’ensemble des comptes, puis une ligne par compte avec la limite effective, une fois pris en compte sa formule et un éventuel ajustement. **Ajuster les limites** ouvre la page des formules avec ce compte déjà sélectionné.

## Ancien audio {#legacy-audio}

Il n’y a rien à faire ici. **Migrer l’ancien audio**, dans l’onglet **Admin · Usage du cloud**, travaille par lots de 50 au maximum sur l’ensemble des comptes : la fonction copie chaque fichier dans le stockage privé, vérifie la somme de contrôle, supprime le fichier public et efface l’ancien lien public. La migration a eu lieu le 2026-09-17, et il ne reste aucun fichier d’enregistrement public.

## Lire le journal d’audit {#read-the-audit-log}

**Admin · Journal d’audit** est en ajout seul. Chaque écriture privilégiée ajoute une ligne avec l’auteur, l’action, la cible et les valeurs avant et après, et rien ne peut y être modifié ni retiré.
