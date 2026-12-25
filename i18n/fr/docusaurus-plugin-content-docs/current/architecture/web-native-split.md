---
title: "Une base de code, deux versions"
description: "CallVault produit un enregistreur Android natif et un tableau de bord web depuis une seule base de code Flutter, sans code propre à l’appareil côté web."
sidebar_position: 4
topics: [architecture, flutter, web, build]
keywords: [flutter web and native, one codebase two builds, dart io web split]
---

# Une base de code, deux versions

CallVault est une seule base de code Flutter qui donne deux produits très différents :

```mermaid
flowchart TB
    src["Base de code Flutter partagée"]
    src --> apk["flutter build apk<br/><b>Enregistreur natif</b><br/>Enregistrements · Recherche · Stats · Paramètres"]
    src --> web["flutter build web<br/><b>Tableau de bord web</b><br/>Accueil · /app · /admin"]
    apk --> nat["Moteur d’enregistrement Kotlin<br/>(uniquement sur l’appareil)"]
```

- **`flutter build apk`** produit l’enregistreur Android natif, avec un moteur Kotlin pour la capture des appels et toute l’expérience sur l’appareil.
- **`flutter build web`** produit le tableau de bord web : une page d’accueil publique, l’[appli utilisateur](/user-guide/web-app) après connexion sur `/app`, et le [tableau de bord d’administration](/admin-guide/dashboard) sur `/admin`, sous forme d’application monopage.

Un point d’entrée conditionnel choisit la bonne racine de composition au moment de la compilation : les deux versions partagent donc les mêmes modèles, les mêmes écrans et le même code de données partout où c’est pertinent.

## La règle qui rend cela possible {#the-rule-that-makes-it-work}

Tout ce qui touche directement au système de fichiers de l’appareil ne peut fonctionner que sur le téléphone. Si la version web pouvait atteindre ce code, elle ne compilerait tout simplement pas. CallVault garde donc une limite nette :

- Le code de capture et de fichiers propre à l’appareil se trouve dans des modules natifs que la version web n’importe jamais.
- Les écrans partagés (profil, détail d’un enregistrement) sont écrits pour fonctionner sur le web ; l’appli web lit l’audio **en le diffusant depuis une URL**, jamais depuis un fichier local.
- Le client de la sauvegarde cloud privée existe sous une forme adaptée au navigateur et sous une forme native distincte pour le téléphone, qui envoie les fichiers en flux au lieu de garder un enregistrement entier en mémoire.

La version web sert de contrôle : elle est compilée après tout changement que le côté web pourrait atteindre, si bien que la limite ne peut pas s’effacer sans qu’on le voie. C’est ainsi que la même appli peut être à la fois un véritable enregistreur et un tableau de bord dans le navigateur, sans livrer au web les rouages internes de l’appareil.
