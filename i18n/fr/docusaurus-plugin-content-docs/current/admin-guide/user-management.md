---
title: "Gestion des utilisateurs"
description: "Depuis le détail d’un utilisateur, un administrateur de CallVault peut changer son rôle, désactiver ou réactiver le compte, ou le supprimer avec ses données."
sidebar_position: 3
topics: [administration, utilisateurs, modération]
keywords: [manage users callvault, disable account, delete user, change role]
---

# Gestion des utilisateurs

Ouvrez un compte depuis la liste des utilisateurs du [tableau de bord d’administration](/admin-guide/dashboard) pour arriver à son écran de détail, où se trouvent l’activité et les commandes de ce compte.

## Ce qu’un administrateur peut faire {#what-an-admin-can-do}

- **Changer le rôle** : promouvoir un utilisateur administrateur ou le ramener au rôle d’utilisateur.
- **Désactiver / réactiver** : un utilisateur désactivé perd immédiatement l’accès (il ne voit aucune donnée et l’appli web l’envoie vers l’écran « Compte désactivé »). La réactivation rétablit l’accès.
- **Supprimer l’utilisateur** : supprime le compte, son profil, toutes les métadonnées de ses enregistrements et son audio sauvegardé.

## Garde-fous {#safeguards}

Chacune de ces actions passe par une fonction côté serveur qui confirme d’abord que l’appelant est bien administrateur à cet instant, puis effectue le changement avec des privilèges élevés que l’appli elle-même ne détient jamais. Les boîtes de dialogue de confirmation nomment l’action exacte (par exemple **Désactiver** plutôt qu’un simple « confirmer ») : il n’y a donc aucune ambiguïté sur ce que vous allez faire.

La suppression d’un utilisateur est définitive, au même titre que celle d’un utilisateur qui [supprime son propre compte](/user-guide/account-deletion).
