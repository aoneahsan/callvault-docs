---
title: "Le tableau de bord d’administration"
description: "Le tableau de bord d’administration CallVault, sur /admin : totaux, activité récente, puis utilisateurs, formules, versions, usage du cloud et journal d’audit."
sidebar_position: 1
topics: [administration, tableau-de-bord, statistiques]
keywords: [callvault admin, admin dashboard, platform totals, user activity]
---

# Le tableau de bord d’administration

Les administrateurs disposent d’un espace supplémentaire, en plus de l’appli ordinaire. Les autres ne le voient jamais, et le serveur refuse toute écriture privilégiée venant de quelqu’un d’autre, même s’il trouve l’écran.

## Y entrer {#getting-in}

Sur le web, c’est `/admin`. Sur le téléphone, c’est **Paramètres → Panneau d’administration**. L’accès d’un administrateur est un droit vérifié auprès du serveur à chaque ouverture : personne n’y arrive donc en tapant une URL. Une personne sans ce droit voit un simple panneau « Accès administrateur requis » avec un lien de retour vers l’appli, jamais une erreur brute ni les données de quelqu’un d’autre. Il y a toujours un chemin de retour vers vos propres enregistrements, car un administrateur est aussi un utilisateur ordinaire, avec sa propre bibliothèque.

## Ce que vous voyez {#what-you-see}

Le tableau de bord s’ouvre sur **Vue d’ensemble** : le nombre de comptes de la plateforme, combien ont été actifs au cours des 14 derniers jours et un graphique de l’activité récente de l’ensemble.

Il y a six onglets, sur le téléphone comme dans la barre latérale du web :

- **Vue d’ensemble**, les totaux ci-dessus.
- **Utilisateurs** : la liste des comptes, chacun ouvrant son [détail d’utilisateur](/admin-guide/user-management).
- **Formules**, **Versions**, **Usage du cloud** et **le journal d’audit** : les outils d’administration ajoutés dans la 1.3.0, tous décrits dans [Formules et versions](/admin-guide/plans-and-releases).

Qui possède l’accès d’administrateur, et comment il a été accordé, est expliqué dans [Rôles et accès](/admin-guide/roles).

## Ce qu’un administrateur peut réellement atteindre {#what-an-administrator-can-actually-reach}

Soyons clairs sur ce point, comme le sont les pages sur la confidentialité : un administrateur peut ouvrir les fichiers privés qu’un utilisateur a sauvegardés. Aucun n’a de lien public, et rien ne permet d’y accéder sans ce droit, mais le droit lui-même donne un accès réel à de l’audio réel.

Chaque écriture privilégiée s’inscrit dans un journal d’audit en ajout seul, qui porte l’auteur, l’action, la cible et les valeurs avant et après ; rien dans ce journal ne peut être modifié ni retiré. Ce journal consigne les changements. Ce n’est pas un relevé de chaque ouverture de fichier. Si vous avez l’accès d’administrateur, partez du principe que votre travail est consigné, parce qu’il l’est.

## Passer à l’étape suivante {#complete-the-next-step}

[Formules et versions](/admin-guide/plans-and-releases) réunit les règles de mise à jour que lit chaque téléphone, les limites de formule que le serveur applique, les attributions individuelles, l’usage du cloud et le journal d’audit.
