---
title: "Autorisations et premier lancement"
description: "Ce que demande Configuration de la capture : micro, état du téléphone, notifications, exemption de batterie facultative, et ce que confirme « La capture est prête »."
sidebar_position: 2
topics: [autorisations, premier-lancement, confidentialité, android]
keywords: [callvault permissions, record audio permission, battery optimization, onboarding]
---

# Autorisations et premier lancement

CallVault demande le moins d’autorisations possible. **Configuration de la capture** montre les cinq qui attendent une décision de votre part, chacune avec son état actuel ; la liste complète de celles que l’appli déclare se trouve plus bas sur cette page.

## Configuration de la capture {#capture-setup}

Ouvrez cet écran au premier lancement, puis chaque fois qu’un appel manque. Il liste trois lignes sous **Accès requis**, à savoir le micro, l’état du téléphone et les notifications, chacune avec la mention **Autorisé** ou **Action requise**. En dessous se trouvent deux lignes qui ne sont pas requises : l’exemption de batterie, avec la mention **Autorisé** ou **Autoriser**, et l’aide facultative par l’accessibilité, avec la mention **Autorisé** ou **Ouvrir les paramètres d’accessibilité**.

Sous ces lignes se trouve la ligne d’état qui décide de tout : **La capture est prête** ou **La configuration est incomplète**. Lisez cette ligne, pas les autres. « La capture est prête » signifie que les trois lignes requises sont autorisées. Cela ne veut pas dire que toutes les lignes de l’écran indiquent « Autorisé », et ce ne sera jamais le cas si vous laissez volontairement de côté celles qui sont facultatives.

## À quoi sert chaque autorisation {#what-each-permission-is-for}

Trois d’entre elles sont les lignes **Accès requis** de Configuration de la capture, et deux autres (l’exemption de batterie et l’aide par l’accessibilité) en sont les lignes facultatives. Le reste est déclaré par l’appli et accordé par Android sans rien vous demander.

| Autorisation | Statut | Raison |
|---|---|---|
| Micro | Requis | Enregistrer l’audio pendant un appel |
| État du téléphone | Requis | Savoir quand un appel commence et quand il se termine |
| Notifications | Requis | Afficher la notification que le service d’enregistrement doit montrer |
| Service de premier plan (micro) | Déclaré | Continuer d’enregistrer quand vous êtes dans une autre appli. Android l’accorde au service d’enregistrement ; vous n’avez rien à valider |
| Exécution au démarrage | Recommandé | Vous rappeler de réactiver l’enregistrement après un redémarrage |
| Ignorer l’optimisation de la batterie | Demandé | Éviter que le système arrête l’enregistreur en arrière-plan |
| Modifier les réglages audio | Utilisé | Allumer le haut-parleur quand vous avez activé cette option |
| Installer des packages | Utilisé | Ouvrir le programme d’installation d’Android pour une mise à jour vérifiée |
| Biométrie | Facultatif | Le verrouillage de l’appli |
| Maintien en éveil (wake lock) | Utilisé | Laisser la tâche d’envoi se poursuivre |
| Internet et état du réseau | Utilisé | La sauvegarde et la recherche de mises à jour |
| Écriture dans le stockage, Android 9 et versions antérieures | Utilisé | L’export vers Téléchargements |

## L’aide par l’accessibilité {#the-accessibility-assist}

Elle est désactivée sauf si vous l’activez dans les paramètres d’accessibilité d’Android, et mieux vaut savoir exactement ce qu’elle est. C’est un service d’accessibilité Android déclaré, appelé **Aide à l’enregistrement automatique**. Il reçoit les événements de changement d’état des fenêtres. Rien d’autre. Il ne peut pas récupérer le contenu des fenêtres, lire ce qui est affiché sur votre écran, exécuter des gestes ni atteindre l’audio d’appel que la plateforme ne fournit pas. Il existe pour que CallVault reste disponible pour les signaux d’état des appels. C’est tout ce qu’il fait.

## Restrictions de batterie {#battery-restrictions}

Certains fabricants arrêtent les services en arrière-plan au point de faire perdre un enregistrement. Autorisez l’exemption de batterie quand Configuration de la capture la propose, laissez la notification d’enregistrement activée et, si le téléphone restreint encore CallVault, autorisez aussi l’appli dans les paramètres d’applis d’Android.

## Passer à l’étape suivante {#complete-the-next-step}

Attendez **La capture est prête**, puis passez un vrai appel et écoutez-le. [Enregistrer vos appels](/user-guide/recording) explique ce que vous entendrez probablement.
