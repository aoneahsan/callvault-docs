---
title: "Passer de BCR à CallVault"
description: "Comment passer de BCR à CallVault étape par étape, ce qui change et qui a intérêt à garder BCR. Faits vérifiés le 26 décembre 2026."
sidebar_label: "BCR"
sidebar_position: 4
topics: [comparer, changer]
---

# Passer de BCR à CallVault

Basic Call Recorder : un enregistreur open source pour les téléphones rootés ou sous firmware personnalisé. Les informations à son sujet viennent de <a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">sa propre page</a>, vérifiée pour la dernière fois le 26 décembre 2026. Les prix et la comparaison plus large sont sur [le site de CallVault](https://callvault.aoneahsan.com/compare/bcr).

## Faut-il changer ? {#should-you-move}

Gardez BCR si vous vous reconnaissez ici :

- Votre téléphone est rooté ou sous un firmware personnalisé : BCR travaille à ce niveau, et CallVault fonctionne comme une appli ordinaire.
- Vous voulez une appli sans aucune autorisation réseau. Son README indique qu’elle n’accède pas au réseau et n’y accédera jamais.
- Vous voulez lire le code source : il est sous GPL-3.0.

Changez si ceci compte davantage :

- Il fonctionne sur un téléphone d’origine, sans root.
- Une sauvegarde privée facultative et une bibliothèque web, ce qu’une appli sans accès au réseau ne peut pas offrir.
- CallVault peut importer depuis un dossier compatible avec BCR : vous pouvez donc utiliser les deux.

## Comment changer ? {#how-do-you-move}

1. [Installez CallVault](/getting-started/install) et enregistrez un vrai appel. Écoutez-le avant de changer quoi que ce soit d’autre. Ce que CallVault entend dépend de votre téléphone.
2. Laissez les enregistrements de BCR où ils sont tant que cet appel test ne s’écoute pas bien.
3. Pour reprendre d’anciens enregistrements, [indiquez à CallVault le dossier où ils se trouvent](/user-guide/recording#import-from-another-recorder). CallVault lit ces fichiers et ne les modifie jamais. L’import est conçu pour les enregistreurs des fabricants de téléphones et pour ceux compatibles avec BCR ; nous n’avons pas testé les fichiers de BCR, alors essayez d’abord avec un seul.

## Qu’est-ce qui les distingue ? {#how-do-they-differ}

| Ce que fait l’appli | CallVault | BCR |
|---|---|---|
| Enregistre les appels téléphoniques sur Android | Oui | Oui (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">source</a>) |
| Commence à enregistrer toute seule | Oui | Oui (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">source</a>) |
| Enregistre les appels WhatsApp et autres appels par Internet | Non | Non précisé sur son site |
| Le correspondant s’entend nettement sans haut-parleur | En partie | Non précisé sur son site |
| Annonce l’enregistrement pendant l’appel | Non | Non précisé sur son site |
| Fonctionne sans rooter le téléphone | Oui | Non (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">source</a>) |
| S’installe depuis Google Play | Non | Non précisé sur son site |
| Indique que les enregistrements restent sur le téléphone | Oui | Oui (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">source</a>) |
| Copie les enregistrements hors du téléphone | Oui | Non (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">source</a>) |
| Lit les enregistrements dans une bibliothèque web | Oui | Non précisé sur son site |
| Importe des enregistrements faits par d’autres applis | Oui | Non précisé sur son site |
| Rédige une transcription de l’appel | Non | Non précisé sur son site |
| Aucune publicité de tiers | Oui | Non précisé sur son site |
| Open source | Non | Oui (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">source</a>) |

[Comparaison suivante : CallVault ou Phone by Google](/compare/phone-by-google)
