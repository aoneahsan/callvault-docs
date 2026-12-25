---
title: "Supprimer des enregistrements et votre compte"
title_meta: "Supprimer enregistrements et compte"
description: "Supprimez un enregistrement de ce téléphone ou demandez la suppression de sa copie cloud, supprimez tout votre compte et reprenez une suppression à terminer."
sidebar_position: 7
topics: [suppression, suppression-compte, confidentialité, données]
keywords: [delete call recording, delete account, remove data, self-service deletion]
---

# Supprimer des enregistrements et votre compte

Supprimez un enregistrement depuis son écran de détail, ou lancez la suppression du compte depuis **Profil**. Pour un enregistrement sauvegardé, CallVault attend la confirmation du serveur avant de retirer la copie locale éventuelle ; une demande concernant le compte reste elle aussi ouverte si l’issue d’un envoi doit être examinée par un administrateur. Lisez les étapes ci-dessous.

## Supprimer un seul enregistrement {#deleting-a-single-recording}

Depuis l’écran de détail d’un enregistrement, vous choisissez l’étendue :

- **Retirer l’audio de l’appel de cet appareil** : supprime le fichier local et sa ligne de ce téléphone, et laisse la copie sauvegardée où elle est.
- **Supprimer partout** : demande au serveur de supprimer les fichiers cloud connus et les détails de l’appel. Pour un enregistrement fait avec un compte connecté, l’appli garde la copie locale éventuelle et l’état de la suppression pendant que le serveur vérifie les objets associés et les envois inachevés ; elle ne retire la copie locale éventuelle qu’une fois que le serveur a confirmé la suppression. Si elle indique **« Traitement toujours en cours sur le serveur »**, réessayez depuis l’écran de détail de cet enregistrement. Pour une autre erreur qui persiste, [écrivez-nous](https://callvault.aoneahsan.com/about-developer#contact).

La bibliothèque web permet elle aussi de demander **Supprimer partout** depuis la vue de détail d’un enregistrement. Si CallVault affiche davantage d’espace cloud disponible alors que la suppression est encore en cours, ce chiffre ne confirme pas que tous les fichiers associés ont disparu. Réessayez jusqu’à ce que le serveur confirme la suppression.

## Supprimer votre compte {#deleting-your-account}

Ouvrez **Profil** dans l’appli ou la [bibliothèque web](/user-guide/web-app), choisissez **Supprimer le compte** et saisissez DELETE. Vous pouvez lancer la demande vous-même. Si l’issue d’un envoi n’est pas claire, un administrateur devra peut-être vérifier si un fichier privé existe et régulariser cette tentative avant que la demande puisse aboutir.

La suppression du compte commence par supprimer les enregistrements cloud connus et leurs détails. Le serveur consigne les tentatives d’envoi inachevées. Il les traite avant de supprimer votre identifiant de connexion. Quand le serveur ne peut pas confirmer si un envoi a créé un fichier privé, un administrateur doit vérifier ce qu’il est advenu de ce fichier avant que la demande puisse aboutir. Aucun e-mail n’est envoyé pour confirmer une suppression que vous avez lancée dans l’appli.

## Quand c’est vraiment terminé {#when-its-actually-finished}

Profil affiche un état de traitement pendant que l’appli demande au serveur de supprimer les fichiers sauvegardés. Il affiche ensuite une confirmation ou un message d’erreur. S’il indique **« Traitement toujours en cours sur le serveur »**, rouvrez **Supprimer le compte** depuis Profil pour reprendre la demande enregistrée. Pour une autre erreur, ou si les nouvelles tentatives n’aboutissent toujours pas, [écrivez-nous](https://callvault.aoneahsan.com/about-developer#contact) depuis l’adresse de votre compte avec pour objet **« Suppression de mes données CallVault »**, afin qu’un administrateur vérifie ce qui s’est passé. Une liste de fichiers vide ne signale pas la fin de la suppression tant que l’issue d’un envoi n’est pas établie.

Les fichiers locaux déjà présents sur un téléphone sont supprimés par l’appli de ce téléphone. Une copie que vous avez exportée ou enregistrée dans Téléchargements se trouve hors de CallVault et n’est pas touchée par la suppression du compte : supprimez-la vous-même si vous voulez qu’elle disparaisse aussi.

:::warning C’est définitif
La suppression du compte est irréversible. Si vous voulez seulement arrêter les sauvegardes, désactivez plutôt **Sauvegarde cloud privée**. Tous les enregistrements restent alors sur le téléphone.
:::

## Passer à l’étape suivante {#complete-the-next-step}

Si vous vouliez seulement stocker moins, [Sauvegarde cloud privée](/user-guide/sync-backup) explique l’interrupteur et ce que permet votre formule.
