---
title: "Connexion en deux étapes"
description: "La connexion en deux étapes de CallVault : un code à six chiffres après Google, dix codes de récupération à usage unique et un appareil mémorisé sept jours."
sidebar_label: "Connexion en deux étapes"
sidebar_position: 6
topics: [développeurs, sécurité, deux-étapes, mfa, codes-de-récupération]
keywords: [callvault two-step sign-in, callvault 2fa, authenticator app callvault, recovery codes, lost phone two-step]
---

# Connexion en deux étapes

**Avec la connexion en deux étapes activée, se connecter à CallVault demande un code à six chiffres d’une appli d’authentification en plus de votre compte Google. Quelqu’un qui s’introduit dans votre compte Google ne peut toujours pas ouvrir vos enregistrements.** Elle est facultative pour tout le monde, et obligatoire pour l’équipe de CallVault.

Elle se trouve sous **Sécurité** : sur le téléphone, dans Paramètres → Confidentialité et sécurité → Sécurité, et dans la [bibliothèque web](https://callvault.aoneahsan.com/app/security), dans la barre latérale ou, sur un écran étroit, sur la ligne **Sécurité** de l’onglet Profil. Les deux montrent les mêmes réglages. L’appli Android le propose à partir de la version 1.8.

## La configurer {#setting-it-up}

1. Ouvrez **Sécurité** et choisissez **Configurer la connexion en deux étapes**.
2. Ajoutez CallVault à votre appli d’authentification. Google Authenticator, Microsoft Authenticator, 1Password ou toute appli qui affiche des codes à six chiffres convient.
   - **Sur le téléphone,** **Ouvrir dans l’appli d’authentification** l’ajoute directement ; vous pouvez aussi scanner le QR code depuis un autre appareil.
   - **Dans la bibliothèque web,** scannez le QR code avec votre téléphone. Si l’appareil photo ne le lit pas, saisissez plutôt dans l’appli la clé affichée en dessous.
3. Saisissez le code à six chiffres affiché, et choisissez **Activer les deux étapes**. Les codes changent toutes les 30 secondes ; saisissez celui qui est affiché à cet instant.
4. Mettez de côté vos **dix codes de récupération** : copiez-les tous les dix, ou téléchargez-les dans le fichier `callvault-recovery-codes.txt`. Ils sont affichés maintenant et ne le seront plus jamais : gardez-les donc ailleurs que sur ce téléphone. Cochez **J’ai rangé ces codes en lieu sûr**, puis **Terminer**.

La connexion en deux étapes est active dès que les codes sont créés, et CallVault vous prévient par e-mail de son activation.

## Se connecter {#signing-in}

Après votre connexion avec Google, CallVault demande le code à six chiffres de votre appli d’authentification, sur le téléphone comme dans le navigateur. Saisissez-le et choisissez **Continuer**.

## Mémoriser un téléphone ou un navigateur pendant sept jours {#remembering-a-phone-or-browser-for-seven-days}

Sous le code se trouve une case : **Mémoriser ce téléphone pendant 7 jours** dans l’appli, **Mémoriser ce navigateur pendant 7 jours** dans la bibliothèque web. Elle est décochée à chaque fois. Laissez-la ainsi sur un appareil partagé.

Une fois la case cochée, ce téléphone ou ce navigateur est dispensé du code à la connexion pendant sept jours à partir de ce moment. Se connecter de nouveau ne prolonge pas ce délai ; au bout de sept jours, le code est redemandé. Trois choses demandent quand même un code sur un appareil mémorisé :

- réafficher une [clé d’accès](/developers/authentication) ou le secret d’un webhook ;
- les pages d’administration ;
- désactiver la connexion en deux étapes ou créer de nouveaux codes de récupération.

Un navigateur mémorisé permet d’**Autoriser** un assistant sur la [page de consentement](/developers/assistants#the-page-that-asks-you) sans code, parce qu’un assistant peut seulement lire.

**Sécurité → Téléphones et navigateurs mémorisés** liste chacun d’eux avec le jour où il cesse d’être mémorisé. **Oublier** met fin à l’un d’eux ; **Tout oublier** met fin à tous. Se déconnecter sur un téléphone ou un navigateur mémorisé l’oublie aussi.

## Codes de récupération {#recovery-codes}

Chacun des dix codes vous connecte une fois à la place du code à six chiffres : choisissez **Utiliser plutôt un code de récupération**, puis saisissez-le, avec ou sans le tiret. **Sécurité** indique combien il en reste et vous avertit quand il n’en reste plus beaucoup. **Créer de nouveaux codes de récupération** remplace toute la série ; il faut pour cela un code de votre appli d’authentification et une connexion datant de moins de 10 minutes, et les anciens codes cessent de fonctionner dès que les nouveaux apparaissent.

Chaque utilisation vous vaut un e-mail : vous repérez ainsi un code que vous n’avez pas utilisé.

## Si vous perdez votre téléphone {#if-you-lose-your-phone}

1. Connectez-vous avec Google, choisissez **Utiliser plutôt un code de récupération** et saisissez l’un de vos codes. La connexion en deux étapes reste activée.
2. Ouvrez aussitôt **Sécurité** et choisissez **J’ai changé de téléphone**. Vous avez 10 minutes après le code de récupération pour commencer.
3. Ajoutez CallVault à l’appli d’authentification de votre nouveau téléphone et saisissez son code. Les codes de l’ancien téléphone cessent de fonctionner une fois le nouveau confirmé.

Une connexion par code de récupération dure 12 heures et permet moins de choses qu’une connexion normale : elle ne peut pas afficher les clés ni les secrets des webhooks, ni ouvrir les pages d’administration. Configurer le nouveau téléphone vous rend une connexion complète.

## Si vous perdez votre téléphone et vos codes de récupération {#if-you-lose-your-phone-and-your-recovery-codes}

[Écrivez-nous](https://callvault.aoneahsan.com/about-developer#contact) depuis l’adresse de votre compte CallVault. Une fois que nous avons vérifié qu’il s’agit bien de vous, un administrateur de CallVault réinitialise votre connexion en deux étapes : elle est désactivée, vos codes de récupération sont supprimés et vos téléphones et navigateurs mémorisés sont oubliés. Vous recevez un e-mail quand c’est fait, et vous pouvez la configurer de nouveau avec votre nouveau téléphone.

La connexion en deux étapes d’un administrateur n’est jamais réinitialisée de cette façon ; seul le propriétaire peut la réinitialiser, sur le serveur.

## La désactiver {#turning-it-off}

**Désactiver les deux étapes** demande un code de votre appli d’authentification, et vous devez vous être connecté au cours des 10 dernières minutes. Ensuite, votre compte Google suffit pour vous connecter, vos codes de récupération sont supprimés et les téléphones et navigateurs mémorisés sont oubliés. CallVault vous signale le changement par e-mail.

Les comptes de l’équipe ne peuvent pas la désactiver : les pages d’administration restent verrouillées tant que la connexion en deux étapes n’est pas activée.

## Connexions récentes {#recent-sign-ins}

**Sécurité → Connexions récentes** liste où votre compte s’est connecté, et comment : Google, Google et un code, ou Google et un code de récupération. **Se déconnecter partout ailleurs** met fin à toutes les autres sessions et garde celle-ci.
