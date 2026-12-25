---
title: "Mettre en place un CallVault en marque blanche"
title_meta: "Mettre en place votre marque blanche"
description: "De la demande au premier téléchargement par vos utilisateurs : vos informations, le domaine, votre marque, la version signée et la page de téléchargement."
sidebar_position: 3
topics: [marque-blanche, licences]
keywords: [white label app setup, rebrand android app domain]
---

# Mettre en place un CallVault en marque blanche

1. **Envoyez la demande.** Utilisez le formulaire de la [page des tarifs](https://callvault.aoneahsan.com/white-label/pricing). Le paiement en ligne n’est pas encore ouvert pour CallVault : nous vous répondons donc par e-mail avec le devis et ces étapes. Vous payez par virement bancaire Wise, et la licence est émise une fois que nous l’avons confirmé.
2. **Envoyez votre identité visuelle.** Le nom de votre appli, une icône en SVG ou en grand PNG, vos couleurs et le domaine depuis lequel vos utilisateurs téléchargeront.
3. **Faites pointer votre domaine.** Nous vous envoyons l’enregistrement DNS à ajouter. La page de téléchargement, la bibliothèque web et le fichier de licence sont servis depuis ce domaine.
4. **Nous construisons et signons votre APK.** Il porte votre nom, votre nom de package et sa propre clé de licence. Nous le publions avec son fichier `SHA256SUMS` sur votre page de téléchargement.
5. **Testez un vrai appel.** Installez-le sur un téléphone que vous utilisez et passez un appel test avant d’en parler à vos utilisateurs.
6. **Votre période de mises à jour commence** le jour où vous avez payé, pas le jour de la mise en ligne.

Chaque déploiement met à disposition sa licence à l’adresse `/.well-known/callvault-white-label-license.json`, pour que tout le monde puisse [la vérifier](./verify.md).

## Voir aussi {#related}

- [Ce que comprend un CallVault en marque blanche](./delivered.md) : l’APK, la page de téléchargement, la sauvegarde et le tableau de bord que vous mettez en place.
- [Les questions des entreprises avant de prendre une licence de CallVault](./faq.md), du code source au paiement.
