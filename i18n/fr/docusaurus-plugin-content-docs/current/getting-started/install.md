---
title: "Installer CallVault"
description: "Installez CallVault sous Android 8.0 ou ultérieur : APK signé depuis la page des versions, contrôle du SHA-256, Configuration de la capture, puis appel test."
sidebar_position: 1
topics: [installation, apk, android, mises-à-jour]
keywords: [install apk android, sideload call recorder, verify sha256 apk, update sideloaded app]
---

# Installer CallVault

Téléchargez l’APK signé depuis la page des versions de CallVault, autorisez votre navigateur à installer des applis et ouvrez le fichier. CallVault n’est pas sur Google Play. L’appli est distribuée sous forme d’APK signé, à télécharger depuis le site de CallVault. Il vous faut un téléphone sous Android 8.0 ou version ultérieure.

La version 1.4.0 est une préversion pour les tests sur appareil ; le bouton de téléchargement du site apparaît dès qu’une version est déclarée stable. D’ici là, prenez l’APK sur la page des versions indiquée ci-dessous.

:::note
Les lois sur l’enregistrement varient ; il vous appartient d’obtenir le consentement requis là où vous êtes. Ces informations sont générales et ne constituent pas un conseil juridique.
:::

## Obtenir l’APK {#get-the-apk}

1. Ouvrez la [page publique des versions](https://github.com/aoneahsan/callvault-docs/releases).
2. Téléchargez l’APK de la version la plus récente. Le nom du fichier contient la date, l’heure et la version de compilation.
3. Téléchargez le fichier `SHA256SUMS` de la même version.

## Vérifier ce que vous avez téléchargé {#check-what-you-downloaded}

Lancez cette commande là où se trouve le téléchargement :

```bash
sha256sum callvault-*.apk
```

Comparez l’empreinte affichée avec la ligne de votre fichier dans `SHA256SUMS`. Soit elles correspondent, soit vous avez téléchargé autre chose que la version publiée. Si elles diffèrent, ne l’installez pas. Téléchargez de nouveau.

## L’installer {#install-it}

1. Ouvrez l’APK.
2. Autorisez votre navigateur ou votre gestionnaire de fichiers à installer des applis quand Android le demande.
3. Confirmez l’installation.

## Premier lancement {#first-run}

Ouvrez CallVault et parcourez **Configuration de la capture**. L’écran liste le micro, l’état du téléphone et les notifications sous **Accès requis**, chacun avec la mention **Autorisé** ou **Action requise** ; l’exemption de batterie et l’aide facultative par l’accessibilité sont à part. Autorisez tout ce qui indique **Action requise**, puis lisez la ligne d’état en dessous : **La capture est prête** ou **La configuration est incomplète**.

Attendez **La capture est prête** avant de confier à CallVault quoi que ce soit d’important. Passez ensuite un vrai appel et écoutez-le. Ce test est la seule façon honnête de savoir ce que votre téléphone vous donne.

## Comment mettre à jour CallVault ? {#how-do-i-update-callvault}

CallVault se met à jour depuis la version publiée sur le site. L’appli consulte les règles de mise à jour, télécharge l’APK, contrôle la taille du fichier, son SHA-256, son code et son nom de version par rapport à ces règles, et confirme que son nom de package et son certificat de signature correspondent à l’appli déjà installée. C’est seulement alors qu’elle ouvre le programme d’installation d’Android. Rien ne s’installe dans votre dos. Si un contrôle échoue, le téléchargement est jeté et rien n’est installé ; la méthode manuelle ci-dessous fonctionne toujours et, si aucune des deux n’aboutit, [écrivez-nous](https://callvault.aoneahsan.com/about-developer#contact). Android demande une fois d’autoriser CallVault à installer des applis, et c’est la seule autorisation dont l’outil de mise à jour a besoin.

L’écran de mise à jour indique la version, le fichier et sa taille, avec **Télécharger l’APK vérifié** et **Voir les notes de version**.

Quand une version devient obligatoire, les nouveaux enregistrements sont suspendus dès que le téléphone l’apprend, et la bibliothèque reste consultable jusqu’à l’installation. Sans connexion, rien n’est suspendu : le téléphone continue d’enregistrer pendant 14 jours hors ligne par défaut (un administrateur peut fixer de 1 à 30), comptés depuis sa dernière vérification réussie ; au-delà, il suspend les nouveaux enregistrements jusqu’à ce qu’il se connecte une fois. Une panne du serveur ne consomme jamais ces jours.

Vous préférez le faire vous-même ? Téléchargez le nouvel APK depuis la page des versions et vérifiez de nouveau son SHA-256. Ouvrez-le ensuite exactement comme la première fois. Android ne remplace une appli en place que si le certificat de signature du nouvel APK correspond à celui de l’appli installée, et c’est cette règle que reprend le contrôle du signataire de l’outil de mise à jour.

## Et ensuite {#what-to-do-next}

Lisez [Autorisations et premier lancement](/getting-started/permissions), qui explique ce que demande chaque élément de Configuration de la capture.

Un blocage plus tard ? [La section Référence de CallVault](/reference) contient la FAQ et le dépannage.
