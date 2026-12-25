---
title: "Enregistrer vos appels"
description: "CallVault enregistre par le micro du téléphone et peut importer les enregistrements de l’enregistreur du téléphone ou compatibles avec BCR, avec leur source."
sidebar_position: 1
topics: [enregistrement, capture, micro, bcr, pistes]
keywords: [record calls android, both sides call recording, mic recording, bcr folder watch]
---

# Enregistrer vos appels

CallVault enregistre par le micro du téléphone et peut importer des enregistrements déjà faits par un autre enregistreur. La liste, la recherche, les notes et la sauvegarde sont les mêmes dans les deux cas. Seule change la façon dont l’audio est arrivé sur le téléphone.

:::note
Les lois sur l’enregistrement varient ; il vous appartient d’obtenir le consentement requis là où vous êtes. Ces informations sont générales et ne constituent pas un conseil juridique.
:::

## Pourquoi la capture dépend de l’appareil {#why-capture-is-device-dependent}

Une appli Android ordinaire ne peut pas lire l’audio d’appel du réseau téléphonique, quoi que promettent les applis. CallVault enregistre donc par le micro du téléphone : votre propre voix est la partie fiable, et celle de votre correspondant n’est nette que dans la mesure où le haut-parleur du téléphone la rend ainsi. Un réglage facultatif active le haut-parleur au début d’un appel. Les résultats dépendent du téléphone.

## L’enregistrement par le micro {#the-microphone-path}

C’est la méthode par défaut, et elle ne demande rien de particulier au téléphone. Un appel commence, CallVault enregistre, et l’enregistrement se termine avec l’appel. Une bannière s’affiche dans l’appli et une notification persistante reste visible tout du long. CallVault n’annonce pas l’enregistrement à votre correspondant.

Deux choses l’interrompent, et toutes deux relèvent d’une règle d’Android plutôt que d’un bug. Après un redémarrage ou un arrêt forcé, Android ne laisse pas une appli lancer la capture du micro en arrière-plan : CallVault vous envoie donc une notification pour que vous l’ouvriez de nouveau. Et un enregistrement qui semble silencieux est signalé, pas classé sans rien dire.

## Passez un appel test, puis décidez {#make-one-test-call-then-decide}

Rien sur cette page ne vous dit ce que fera votre téléphone. Un vrai appel, si.

Enregistrez-en un et écoutez-le. Si les deux voix sont assez nettes, le micro vous convient et vous avez terminé. Si celle de votre correspondant est faible, activez l’option du haut-parleur et réessayez. Toujours faible, et le fabricant de votre téléphone fournit son propre enregistreur ? Celui-ci peut atteindre un audio inaccessible à une appli ordinaire, parce que le fabricant l’a écrit et en a le droit, et la section suivante est pour vous.

## Importer depuis un autre enregistreur {#import-from-another-recorder}

Si l’enregistreur du fabricant de votre téléphone fait mieux, ou si vous en utilisez un compatible avec BCR, indiquez à CallVault le dossier où cet enregistreur range ses fichiers. CallVault importe chaque nouveau fichier qu’il y trouve. Il lit ces fichiers. Il ne modifie ni ne remplace jamais votre enregistreur. Un import stéréo est séparé en ses canaux réels.

Un import peut aussi apporter un nom de contact, quand l’enregistreur qui l’a produit en a conservé un. C’est la seule façon dont un nom parvient à CallVault, qui ne lit jamais votre carnet d’adresses et ne le demande jamais.

Vous venez d’une appli en particulier ? [Passer d’un autre enregistreur à CallVault](/compare) propose un guide pas à pas pour chacun des 11 enregistreurs, et dit à qui il vaut mieux ne rien changer.

## Ce que signifient les étiquettes {#what-the-labels-mean}

Chaque piste porte la source que CallVault a réellement trouvée. Une piste n’est jamais étiquetée « appelant » ou « correspondant » sans vérification ; c’est pourquoi certaines pistes portent le nom d’un canal et non d’une personne.

Quand un appel a au moins deux pistes audibles dont les fichiers sont encore sur le téléphone, vous pouvez demander un enregistrement combiné : un seul mixage écoutable, créé à la demande. Un appel à une seule piste n’en a pas, et rien à l’écran ne prétend le contraire. Lisez les étiquettes avant de juger le résultat.

## Ce qui est conservé pour chaque appel {#what-gets-captured-for-each-call}

À côté de l’audio, CallVault stocke les détails de l’appel : le numéro, le sens, l’heure de début, la durée, la SIM utilisée, le format audio et la taille du fichier. [Couche de données](/architecture/data-layer) donne la liste complète. Une note que vous écrivez est elle aussi conservée avec l’appel, de même qu’un nom de contact arrivé avec un fichier importé. Un enregistrement entre ensuite dans la [chaîne de synchronisation](/architecture/pipeline), mais seulement si vous vous êtes connecté et avez activé la sauvegarde cloud privée.

## Passer à l’étape suivante {#complete-the-next-step}

Vous avez entendu ce qu’il vous fallait ? [Écoute et export](/user-guide/playback) couvre les pistes et le mixage combiné. Vous avez entendu un problème ? [Dépannage](/reference/troubleshooting) commence par le cas du correspondant à peine audible.

Pas encore installé ? [Premiers pas avec CallVault](/getting-started) couvre l’APK, sa somme de contrôle et les autorisations nécessaires à l’enregistrement.
