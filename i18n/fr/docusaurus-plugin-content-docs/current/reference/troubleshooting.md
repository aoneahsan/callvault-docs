---
title: "Dépannage"
description: "Solutions pour CallVault : appels non enregistrés, correspondant à peine audible, sauvegardes absentes, fichiers trop gros, connexion, bibliothèque web vide."
sidebar_position: 1
topics: [dépannage, assistance, aide]
keywords: [callvault not recording, other party silent, backup not working, sign in issue]
---

# Dépannage

Il manque quelque chose que vous attendiez : un enregistrement, la voix de votre correspondant, une sauvegarde ou la liste de la bibliothèque web. Trouvez le symptôme ci-dessous ; chaque section dit d’où il vient et quoi faire.

:::note
Les lois sur l’enregistrement varient ; il vous appartient d’obtenir le consentement requis là où vous êtes. Ces informations sont générales et ne constituent pas un conseil juridique.
:::

## Pourquoi certains appels ne sont-ils pas enregistrés ? {#why-are-some-calls-not-recorded}

Ouvrez **[Configuration de la capture](/getting-started/permissions)**. Chaque élément sous **Accès requis** indique **Autorisé** ou **Action requise** ; l’exemption de batterie et l’aide facultative par l’accessibilité sont à part. La ligne d’état en dessous indique **La capture est prête** ou **La configuration est incomplète**. Autorisez tout ce qui demande une action, puis passez un appel test.

Deux autres causes sont normales :

- Après un redémarrage ou un arrêt forcé, Android ne laisse pas une appli lancer la capture du micro en arrière-plan. CallVault affiche une notification qui vous demande de l’ouvrir, et l’ouvrir réactive la capture.
- Une mise à jour obligatoire suspend les nouveaux enregistrements jusqu’à son installation ; une absence de connexion plus longue que le délai hors ligne aussi, jusqu’à ce que le téléphone se connecte une fois. Dans les deux cas, la bibliothèque reste consultable.

## La voix de votre correspondant est faible ou absente {#the-other-person-is-faint-or-missing}

C’est votre téléphone qui décide de ce qu’une appli normale peut entendre de l’autre côté. Une appli Android ordinaire ne peut pas lire l’audio d’appel du réseau téléphonique : CallVault [enregistre donc par le micro](/user-guide/recording), et votre propre voix est la partie fiable.

- Activez l’option du haut-parleur. Sur beaucoup de téléphones, c’est la seule façon d’entendre nettement votre correspondant.
- Importez depuis l’enregistreur du fabricant de votre téléphone s’il fait mieux. Un fichier stéréo est séparé en ses canaux réels.
- Lisez les étiquettes des pistes avant de juger le résultat. CallVault n’indique que la source réellement trouvée.

## Les sauvegardes ne se font pas {#backups-arent-happening}

- La sauvegarde cloud privée est désactivée tant que vous [ne l’activez pas](/user-guide/sync-backup#turn-it-on) : l’interrupteur se trouve sous **Paramètres → Stockage et synchro** sur le téléphone et dans **Profil** sur la bibliothèque web.
- Connectez-vous avec Google. La sauvegarde a besoin d’un compte.
- Par défaut, les envois attendent le Wi-Fi. Autorisez les données mobiles dans les mêmes réglages si vous ne voulez pas qu’ils attendent.
- Vous êtes peut-être à la limite de votre formule, où les nouvelles sauvegardes sont suspendues ; rien de ce qui est stocké n’est supprimé. Une formule plus grande, ou un relèvement par un administrateur, repousse la limite.
- Ouvrez **Paramètres → Stockage et synchro → État de la sauvegarde et de la synchro** pour voir la file d’attente, les échecs et la liste **À vérifier**.

## Un enregistrement n’est jamais sauvegardé {#one-recording-never-backs-up}

Il dépasse probablement [la limite de 100 Mo par enregistrement](/user-guide/sync-backup#the-100-mb-per-file-cap). Un enregistrement de cette taille reste sur le téléphone, n’est pas envoyé et apparaît sous **À vérifier** dans **État de la sauvegarde et de la synchro**. Écoutez-le, exportez-le ou supprimez-le comme d’habitude. La limite s’applique avec toutes les formules.

## La connexion au compte ne fait rien {#sign-in-doesnt-do-anything}

Google est le seul moyen de connexion et il lui faut un accès à Internet qui fonctionne. L’enregistrement, l’écoute, la recherche, les notes et l’export fonctionnent tous sans compte : une connexion qui échoue vous prive de la sauvegarde et de la bibliothèque web, et de rien d’autre. Seule exception, la limite du mode invité : les nouveaux enregistrements sont suspendus à 100, et vous connecter les relance. Rejoignez un réseau et réessayez.

## L’appli web est vide {#the-web-app-is-empty}

[La bibliothèque web](/user-guide/web-app#if-the-list-is-empty) ne montre que les enregistrements sauvegardés. Activez l’interrupteur, laissez un envoi se terminer ou connectez-vous avec le compte du téléphone ; d’ici là, la liste reste vide alors que le téléphone est plein.

Toujours bloqué ? [Écrivez-nous](https://callvault.aoneahsan.com/about-developer#contact) en indiquant votre modèle de téléphone et sa version d’Android.
