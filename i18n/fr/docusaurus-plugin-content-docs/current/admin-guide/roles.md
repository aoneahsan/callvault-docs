---
title: "Rôles et accès"
description: "CallVault a deux rôles, utilisateur et administrateur. L’accès d’administrateur vient de la sécurité au niveau des lignes, vérifiée en direct par le serveur."
sidebar_position: 2
topics: [administration, rôles, sécurité, rls]
keywords: [callvault roles, admin role, row level security, access control]
---

# Rôles et accès

CallVault garde un modèle d’accès simple et le protège à plusieurs niveaux.

## Deux rôles {#two-roles}

- **Utilisateur** : voit et gère uniquement ses propres enregistrements.
- **Administrateur** : voit en plus le [tableau de bord d’administration](/admin-guide/dashboard) et peut gérer les autres utilisateurs.

Votre rôle est inscrit dans votre profil. Vous pouvez modifier votre propre nom affiché, mais **vous ne pouvez changer ni votre rôle ni l’état de votre compte** : ils sont verrouillés et ne peuvent être changés que par une action privilégiée, côté serveur.

## Comment fonctionne l’accès d’administrateur {#how-admin-reach-works}

Les applis CallVault communiquent avec la base de données au moyen d’une clé ordinaire, qui peut être distribuée publiquement. Ce qu’un administrateur peut voir en plus est accordé par les règles de **sécurité au niveau des lignes** de la base de données : les requêtes d’un administrateur peuvent atteindre les lignes de tous les utilisateurs, tandis que celles d’un utilisateur normal ne correspondent qu’aux siennes. Le contrôle repose sur un test en direct sur le serveur, « l’appelant est-il administrateur ? », et non sur une donnée inscrite dans le jeton de connexion : retirer le droit d’administrateur prend donc effet immédiatement.

## Les actions privilégiées se font côté serveur {#privileged-actions-are-server-side}

Changer un rôle, désactiver un compte ou supprimer un autre utilisateur n’est jamais fait directement par l’appli. Ces actions passent par des **fonctions côté serveur** dédiées, qui vérifient que l’appelant est administrateur avant d’agir. L’appli ne détient jamais les identifiants privilégiés qui permettraient de contourner les règles.

## Comptes désactivés {#disabled-accounts}

Un compte désactivé ne correspond à aucune règle d’accès aux données : il voit donc zéro ligne, et l’appli web l’amène à un écran clair, « Compte désactivé », plutôt qu’à une appli vide.
