---
title: "Sécurité et confidentialité"
description: "CallVault garde les enregistrements dans le stockage privé de l’appli et n’envoie qu’en HTTPS. Pas de chiffrement de bout en bout : les limites sont dites ici."
sidebar_position: 3
topics: [sécurité, confidentialité, chiffrement, verrouillage-appli]
keywords: [callvault security, privacy, app lock, https only]
---

# Sécurité et confidentialité

Les enregistrements d’appels comptent parmi les choses les plus sensibles que contienne un téléphone. CallVault est construit autour de ce constat, et les limites figurent sur cette page à côté des promesses.

## Ce que CallVault ne collecte pas {#what-callvault-doesnt-collect}

Il n’y a aucun SDK publicitaire. Les outils d’analyse comptent uniquement les écrans et les fonctions ; voir la Politique de confidentialité. Tant que la sauvegarde cloud privée est désactivée, ce qui est le cas jusqu’à ce que vous l’activiez, rien de ce qui concerne un appel ne quitte le téléphone. Seule exception : Speak. Quand vous dictez une note, cet extrait est envoyé pour être transformé en texte, et seulement après votre accord. Même sans connexion à un compte, le téléphone enregistre, lit, cherche et exporte, avec de la place pour 100 enregistrements.

## Sur le téléphone {#on-the-phone}

Les enregistrements sont écrits dans le stockage interne privé de l’appli. Aucune autre appli du téléphone ne peut les lire, et rien ne les place dans les dossiers multimédias partagés où une galerie ou un gestionnaire de fichiers les trouverait. Ce que vous exportez vous-même vers Téléchargements est une copie que vous avez choisi de sortir.

Un **verrouillage de l’appli** facultatif demande votre empreinte digitale, votre visage ou le code PIN de l’appareil avant d’ouvrir l’appli. Les données biométriques ne quittent jamais le téléphone ; Android les détient et répond oui ou non.

## Pendant le transfert {#in-transit}

L’appli refuse totalement le HTTP en clair. Le trafic non chiffré est désactivé pour toute l’appli au niveau de la plateforme : un point d’accès mal configuré échoue donc au lieu de se rabattre sur une connexion en clair, et CallVault ne fait confiance qu’au magasin de certificats du système. Un certificat installé sur le téléphone par un utilisateur ou un proxy n’est pas reconnu : un proxy d’interception ne peut donc pas se glisser discrètement entre l’appli et ses envois.

CallVault ne pratique pas l’épinglage de certificats. Faire confiance au magasin du système et refuser les certificats installés par l’utilisateur est la limite réellement appliquée, et elle est énoncée ici plutôt que sous-entendue.

## Qui peut voir quoi {#who-can-see-what}

Chaque enregistrement et chaque détail d’appel appartient au compte qui l’a créé. L’accès d’un administrateur est un droit distinct, en plus, vérifié auprès du serveur à chaque ouverture du tableau de bord au lieu d’être retenu d’une visite précédente. [Rôles et accès](/admin-guide/roles) explique comment ce droit est donné et retiré, et chaque écriture privilégiée s’inscrit dans un journal d’audit en ajout seul, décrit dans [Formules et versions](/admin-guide/plans-and-releases).

La [connexion en deux étapes](/developers/two-step-sign-in) ajoute un code d’authentification après Google, et elle est exigée des administrateurs. Les applis et les assistants que vous connectez sous **Autres applis** sont en lecture seule, ne lisent jamais les noms de contact ni les numéros de téléphone, et n’accèdent à l’audio que par un lien de 10 minutes que vous avez autorisé ; [CallVault pour les développeurs](/developers) liste exactement ce que chacun peut lire.

## Les limites, honnêtement {#honest-limits}

- **Il n’y a pas de chiffrement de bout en bout.** Si c’est une exigence pour vous, cet outil n’est pas le bon, et il faut y voir la limite stricte qu’elle est.
- **Un administrateur de CallVault peut accéder à l’audio que vous sauvegardez.** Il n’existe aucun lien public vers un enregistrement : rien ne se trouve donc à une URL transférée d’un inconnu. Mais ce droit donne un accès réel à de l’audio réel, et un service qui peut accéder à votre audio doit le dire.
- **La bibliothèque web ne montre que les enregistrements sauvegardés.** Elle n’a pas de contenu à elle. C’est voulu.
- **La suppression du compte peut demander une nouvelle tentative.** Profil affiche un traitement en cours, une réussite ou un message d’erreur. S’il indique **« Traitement toujours en cours sur le serveur »**, rouvrez **Supprimer le compte** pour reprendre la demande enregistrée. Pour une autre erreur ou une erreur qui persiste, contactez CallVault à l’adresse indiquée dans [Supprimer des enregistrements et votre compte](/user-guide/account-deletion). Un envoi dont l’issue n’est pas claire reste ouvert pour examen par un administrateur ; une liste de fichiers vide ne prouve pas que sa copie cloud a disparu.

## Passer à l’étape suivante {#complete-the-next-step}

[Sauvegarde cloud privée](/user-guide/sync-backup) explique ce qu’active l’interrupteur, et [Supprimer des enregistrements et votre compte](/user-guide/account-deletion) explique comment tout reprendre.
