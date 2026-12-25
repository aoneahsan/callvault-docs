---
title: "Questions fréquentes"
description: "Des réponses franches sur CallVault : pourquoi il n’est pas sur Google Play, ce qu’il entend, ce qui quitte votre appareil, le stockage cloud et Family."
sidebar_position: 2
topics: [faq, questions, aide]
keywords: [callvault faq, is call recording legal, both sides recording, call recorder cloud storage]
sidebar_label: "FAQ"
---

# Questions fréquentes

CallVault enregistre vos propres appels Android et les garde sur le téléphone, sauf si vous activez la sauvegarde cloud privée.

## Pourquoi CallVault n’est-il pas sur Google Play ? {#why-isnt-callvault-on-google-play}

CallVault n’est pas sur Google Play. L’appli est distribuée sous forme d’APK signé, à télécharger depuis le site de CallVault. [Installer CallVault](/getting-started/install) explique la marche à suivre.

## CallVault enregistre-t-il les deux côtés d’un appel ? {#does-callvault-record-both-sides-of-a-call}

Il enregistre ce que le micro de votre téléphone laisse entendre. Sur beaucoup de téléphones, votre correspondant ne [s’entend nettement qu’avec le haut-parleur](/reference/troubleshooting#the-other-person-is-faint-or-missing), et un réglage facultatif l’active pendant les appels. Chaque piste est étiquetée avec sa source réelle, et aucune n’est appelée « appelant » ou « correspondant » sans vérification.

## Est-il légal d’enregistrer mes appels ? {#is-recording-my-calls-legal}

Les lois sur l’enregistrement varient ; il vous appartient d’obtenir le consentement requis là où vous êtes. Ces informations sont générales et ne constituent pas un conseil juridique. Lisez la [mise en garde](/getting-started/legal-disclaimer) avant de compter sur un enregistrement pour autre chose que votre propre mémoire.

## L’appli annonce-t-elle que l’appel est enregistré ? {#does-it-announce-that-the-call-is-being-recorded}

Non. CallVault est visible sur votre téléphone, avec une bannière dans l’appli et une notification persistante pendant l’enregistrement, et ne dit rien à votre correspondant.

## Qu’est-ce qui quitte mon appareil ? {#what-leaves-my-device}

Aucun de vos enregistrements, sauf si vous vous connectez et activez la [sauvegarde cloud privée](/user-guide/sync-backup#what-leaves-my-device). L’audio est alors envoyé sous forme de fichiers privés auxquels seuls vous et un administrateur de CallVault pouvez accéder, sans lien public ; la bibliothèque web vous montre cet enregistrement dans tout navigateur où vous vous connectez. CallVault mesure en revanche son utilisation : Google Analytics et Amplitude apprennent quels écrans ont été ouverts et quelles fonctions ont été utilisées, et Microsoft Clarity ne fonctionne que sur les pages publiques, jamais une fois que vous êtes connecté. Aucun d’eux ne reçoit vos enregistrements, vos notes, des numéros de téléphone ni des noms de contact, et il n’y a aucune publicité de tiers. La [Politique de confidentialité](https://callvault.aoneahsan.com/privacy-policy) donne la liste complète. Speak fonctionne à part. Quand vous dictez une note, cet extrait est envoyé pour être transformé en texte, et seulement après votre accord.

## Existe-t-il une version iOS ? {#is-there-an-ios-version}

Non. CallVault n’existe que sur Android, à partir de la version 8.0.

## Puis-je utiliser CallVault sans me connecter ? {#can-i-use-callvault-without-signing-in}

Oui. En mode invité, vous gardez jusqu’à 100 enregistrements sur le téléphone, et vous connecter avec Google supprime la limite du nombre. À 100, les nouveaux enregistrements sont suspendus. Rien n’est supprimé, et l’écoute, la recherche, les notes et l’export continuent de fonctionner.

## Pourquoi un enregistrement est-il limité à 100 Mo ? {#why-is-a-recording-capped-at-100-mb}

Toutes les formules limitent un enregistrement à [100 Mo pour la sauvegarde cloud](/user-guide/sync-backup#the-100-mb-per-file-cap). Un appel plus long reste sur le téléphone et y fonctionne normalement ; seule sa copie cloud est ignorée. Ce plafond est un champ de la ligne de la formule plutôt qu’une valeur figée dans l’appli.

## De combien de stockage cloud est-ce que je dispose ? {#how-much-cloud-storage-do-i-get}

Free comprend 2 Go, Pro 20 Go et Family 30 Go pour chaque membre ; un administrateur peut relever une limite. [Formules et Family](/user-guide/plans-and-family) donne les prix.

## Comment fonctionne la formule Family ? {#how-does-the-family-plan-work}

Une personne est propriétaire du foyer, invite jusqu’à 4 autres personnes par e-mail, et chaque membre bénéficie des [limites de Family](/user-guide/plans-and-family#how-does-the-family-plan-work) ; Family s’achète avec au moins 3 places.

## Comment supprimer mes données ? {#how-do-i-delete-my-data}

Supprimez un enregistrement depuis son écran de détail, ou lancez la [suppression du compte](/user-guide/account-deletion) depuis **Profil**. CallVault supprime par lots les fichiers sauvegardés connus et garde ouvert, pour examen par un administrateur, tout envoi dont l’issue n’est pas claire : un message vous invitant à réessayer ne veut donc pas dire que la copie cloud a déjà disparu. Si la suppression d’un enregistrement indique **« Traitement toujours en cours sur le serveur »**, réessayez depuis l’écran de détail de cet enregistrement. Si c’est la suppression du compte qui affiche ce message, rouvrez **Supprimer le compte** depuis Profil. Pour une autre erreur ou une erreur qui persiste, [écrivez-nous](https://callvault.aoneahsan.com/about-developer#contact) depuis l’adresse de votre compte.

## Comment mettre à jour CallVault ? {#how-do-i-update-callvault}

[L’appli recherche une nouvelle version](/getting-started/install#how-do-i-update-callvault), vérifie le SHA-256 et le certificat de signature du téléchargement, et ouvre pour vous le programme d’installation d’Android : une mise à jour n’arrive donc jamais sans votre confirmation. Android demande une fois d’autoriser CallVault à installer des applis. Vous pouvez aussi prendre un APK plus récent sur la [page des versions](https://github.com/aoneahsan/callvault-docs/releases) et l’ouvrir vous-même.
