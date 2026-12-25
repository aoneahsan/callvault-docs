---
title: "Vérifier une licence CallVault"
description: "Comment vérifier qu’un CallVault en marque blanche est sous licence, par clé ou par domaine, ce que signifie chaque réponse et qui effectue la vérification."
sidebar_position: 5
topics: [marque-blanche, licences]
keywords: [verify white label licence, callvault licence check]
---

# Vérifier une licence CallVault

Ouvrez la [page de vérification de licence](https://callvault.aoneahsan.com/verify-license) et saisissez une clé de licence ou un domaine. La vérification est assurée par notre service de licences.

## Par clé {#by-key}

Une clé commence par `CALLVAULT-WL-`. La réponse est l’une des suivantes :

| Réponse | Signification |
|---|---|
| Valide | La licence est active ; la page affiche le titulaire, ses domaines et la date de fin des mises à jour |
| En attente de configuration | Émise et payée ; le déploiement n’est pas encore terminé |
| Révoquée | La licence ne couvre plus aucun déploiement |
| Introuvable | Aucune licence CallVault ne porte cette clé |

## Par domaine {#by-domain}

Le service lit `https://<domain>/.well-known/callvault-white-label-license.json` et vérifie la clé qui y figure. Il indique si le domaine utilise un CallVault sous licence, met à disposition une licence prévue pour un autre domaine, met à disposition une licence révoquée ou ne met à disposition aucun fichier de licence.

## Dans l’appli {#inside-the-app}

Une version en marque blanche vérifie sa propre licence une fois à son lancement, puis quand elle revient au premier plan, jamais à intervalles réguliers. Si la licence est révoquée ou ne couvre pas le domaine de cette version, l’appli affiche « Cette licence n’est pas active » avec un lien vers cette vérification. Rien n’est supprimé sur le téléphone, et un téléphone hors ligne continue de fonctionner.

## Voir aussi {#related}

- [Comment se met en place un CallVault en marque blanche](./setup.md), y compris l’endroit où le fichier de licence est mis à disposition.
- [Les questions des entreprises avant de prendre une licence de CallVault](./faq.md).
- [Présentation de la marque blanche et des licences](./index.md).
