---
title: "Documentation de CallVault"
description: "Installer CallVault depuis son APK signé, configurer la capture, enregistrer et retrouver des appels, activer la sauvegarde privée et administrer, limites comprises."
slug: /
sidebar_position: 1
sidebar_label: "Introduction"
topics: [présentation, android, enregistrement-appels, local-d-abord]
keywords: [callvault, callvault documentation, android call recorder, signed apk, call recording privacy]
---

# Documentation de CallVault

CallVault est une appli Android qui enregistre vos propres appels téléphoniques et les garde sur le téléphone. Ces pages expliquent comment elle se comporte vraiment, y compris ce qui dépend de votre appareil, pour que vous puissiez juger de ce qu’elle vaut avant de compter dessus.

La documentation s’adresse à trois types de lecteurs. Si vous configurez CallVault sur votre propre téléphone, [Premiers pas](/getting-started) vous accompagne : installer l’APK signé, le vérifier, passer par Configuration de la capture et faire un appel test. Si vous gérez un foyer Family ou le tableau de bord d’administration, les pages sur les formules et l’administration couvrent les places, les attributions et les versions. Si vous développez, les pages pour les développeurs décrivent l’API en lecture seule, la connexion des assistants et les webhooks, et [la section Architecture](/architecture) montre comment les enregistrements sont stockés et synchronisés.

Vous pouvez ici installer et mettre à jour l’appli, lire à quoi sert chaque autorisation, apprendre comment un enregistrement est stocké et étiqueté, voir ce qu’envoie la sauvegarde cloud privée et qui peut y accéder, supprimer un enregistrement ou un compte entier, et consulter chaque version. [La section Référence](/reference) réunit la FAQ et le dépannage. Quand une page dit « dépend de votre téléphone », c’est à prendre au mot : testez un vrai appel avant tout appel important.

Pour obtenir l’appli ou voir ce qu’elle coûte, allez sur le [site de CallVault](https://callvault.aoneahsan.com/), lisez les [tarifs de CallVault](https://callvault.aoneahsan.com/pricing) ou [téléchargez l’APK signé](https://github.com/aoneahsan/callvault-docs/releases) depuis la page des versions.

:::note
Les lois sur l’enregistrement varient ; il vous appartient d’obtenir le consentement requis là où vous êtes. Ces informations sont générales et ne constituent pas un conseil juridique.
:::

## Par où commencer {#start-here}

1. [Installez CallVault et vérifiez l’APK](./getting-started/install.md) avec sa ligne dans `SHA256SUMS` avant de l’ouvrir.
2. [Accordez les autorisations nécessaires à l’enregistrement](./getting-started/permissions.md) ; chacune est accompagnée de la raison pour laquelle elle est demandée.
3. [Passez un appel test](./user-guide/recording.md) et voyez quelles sources votre téléphone a données à CallVault.
4. [Écoutez-le](./user-guide/playback.md), piste par piste ou sous forme d’enregistrement combiné.
5. [Activez la sauvegarde cloud privée](./user-guide/sync-backup.md) seulement si vous voulez une copie hors du téléphone.

## Ce que votre téléphone peut entendre, ou non {#what-your-phone-can-and-cant-hear}

Une appli Android ordinaire ne peut pas lire l’audio d’appel du réseau téléphonique. CallVault enregistre donc par le micro du téléphone : votre propre voix est la partie fiable et, sur beaucoup de téléphones, votre correspondant ne s’entend nettement qu’avec le haut-parleur. Un réglage facultatif active le haut-parleur pendant les appels. Les résultats dépendent du téléphone.

Si l’enregistreur du fabricant de votre téléphone fait mieux, indiquez son dossier à CallVault, qui importe ses fichiers ; un import stéréo est séparé en ses canaux réels. Chaque piste porte la source que CallVault a réellement trouvée. Une piste n’est jamais étiquetée « appelant » ou « correspondant » sans vérification.

## Guides les plus lus {#popular-guides}

- [Enregistrer vos appels](./user-guide/recording.md) : pourquoi la capture dépend de l’appareil, l’enregistrement par le micro, l’import depuis un autre enregistreur et ce que signifient les étiquettes.
- [Recherche et favoris](./user-guide/search-favorites.md) : retrouver un appel par numéro, nom de contact ou note, réduire la liste avec des filtres et marquer des favoris.
- [Écoute et vitesse](./user-guide/playback.md) : réglage de la vitesse, écoute piste par piste et ce qu’est un enregistrement combiné.
- [Sauvegarde cloud privée](./user-guide/sync-backup.md) : l’activer, ce qui quitte l’appareil, la limite de 100 Mo par fichier et ce qui se passe quand une limite est atteinte.
- [La bibliothèque web](./user-guide/web-app.md) : ce que montre le navigateur après connexion avec Google, et pourquoi il ne liste que les enregistrements synchronisés.
- [Formules et Family](./user-guide/plans-and-family.md) : les limites de sauvegarde de chaque formule, les places d’un foyer et ce qui se passe quand une formule se termine.
- [Supprimer des enregistrements et votre compte](./user-guide/account-deletion.md) : de ce téléphone uniquement, de partout, ou le compte entier.
- [Sécurité et confidentialité](./architecture/security-privacy.md) : où se trouve l’audio, qui peut y accéder et ce que les outils d’analyse ne reçoivent jamais.
- [La chaîne de synchronisation](./architecture/pipeline.md) : les états par lesquels passe un enregistrement avant d’être considéré comme sauvegardé.
- [Dépannage](./reference/troubleshooting.md) : les appels non enregistrés, un correspondant à peine audible et les sauvegardes qui ne se font jamais.
- [Venir d’un autre enregistreur](./compare/index.md) : à qui il vaut mieux ne rien changer, et comment reprendre d’anciens enregistrements.
- [Le tableau de bord d’administration](./admin-guide/dashboard.md) : y entrer, ce que vous y voyez et ce qu’un administrateur peut réellement atteindre.

## Du téléchargement à « La capture est prête » {#setting-up-from-download-to-capture-is-ready}

Les cinq étapes de [Par où commencer](#start-here) constituent tout le parcours. Cette section décrit ce que chacune donne sur le téléphone, pour que vous sachiez à tout moment ce que vous devriez voir.

### Vérifier l’APK avant de l’ouvrir {#check-the-apk-before-you-open-it}

Chaque version de la [page des versions](https://github.com/aoneahsan/callvault-docs/releases) est accompagnée de l’APK et d’un fichier `SHA256SUMS`. Le nom du fichier APK contient la date, l’heure et la version de compilation : vous voyez d’un coup d’œil si vous avez la plus récente. Lancez `sha256sum` sur l’APK, là où il a été téléchargé, et comparez le résultat avec sa ligne dans `SHA256SUMS`. Une différence signifie que le fichier n’est pas celui de la version : supprimez-le et téléchargez-le de nouveau. [Installer CallVault](./getting-started/install.md) donne les commandes.

### Autoriser les installations quand Android le demande {#allow-the-installs-android-asks-about}

Android demande une fois si votre navigateur ou votre gestionnaire de fichiers peut installer des applis. Autorisez-le pour l’installation ; plus tard, CallVault demande la même chose pour lui-même, car c’est la seule autorisation dont son outil de mise à jour a besoin. CallVault exige Android 8.0 ou version ultérieure.

### Parcourir Configuration de la capture {#work-through-capture-setup}

Ouvrez l’appli et allez dans **Configuration de la capture**. Trois lignes figurent sous **Accès requis** : le micro, l’état du téléphone et les notifications. Chacune indique **Autorisé** ou **Action requise**. Autorisez toutes les lignes qui demandent une action.

Deux lignes sont à part et facultatives. L’exemption de batterie évite que certains fabricants arrêtent l’enregistreur en arrière-plan. L’aide par l’accessibilité, **Aide à l’enregistrement automatique**, ne reçoit que les événements de changement d’état des fenêtres ; [Autorisations et premier lancement](./getting-started/permissions.md) explique exactement ce qu’elle ne peut pas faire.

Lisez ensuite la ligne d’état sous ces lignes. **La capture est prête** signifie que les trois lignes requises sont autorisées. **La configuration est incomplète** signifie que l’une d’elles demande encore une action. Attendez la première avant de confier à CallVault un appel qui compte.

### Choisir pour le haut-parleur {#decide-on-the-speaker-option}

Le réglage du haut-parleur l’allume au début d’un appel. Sur beaucoup de téléphones, c’est la seule façon pour la voix de votre correspondant d’arriver nettement au micro. Vous pouvez le laisser désactivé pour l’instant et décider après votre appel test.

## Votre première tâche : un appel test, puis son écoute {#your-first-task-one-test-call-played-back}

Passez un vrai appel, court, à quelqu’un qui sait que vous faites un test, et laissez-le se terminer normalement. Ouvrez ensuite l’enregistrement dans la liste. Ce que montre son écran de détail vous dit comment CallVault se comporte sur votre téléphone.

- **Les deux voix sont nettes.** L’enregistrement par le micro fonctionne sur ce téléphone. La configuration est terminée.
- **Votre voix est nette, l’autre est faible.** C’est le cas courant sur un téléphone Android ordinaire. Activez l’option du haut-parleur et réessayez.
- **Toujours faible avec le haut-parleur.** Si le fabricant de votre téléphone fournit son propre enregistreur d’appels, essayez-le. Il peut atteindre un audio inaccessible à une appli ordinaire, et CallVault peut [importer ses fichiers](./user-guide/recording.md#import-from-another-recorder).
- **CallVault dit que l’enregistrement est presque silencieux.** Sur ce téléphone, le micro n’atteint peut-être pas l’audio de l’appel. Ouvrez Configuration de la capture, vérifiez chaque ligne requise et refaites un test avant de compter dessus.
- **Rien n’a été enregistré.** Ouvrez d’abord Configuration de la capture. Après un redémarrage ou un arrêt forcé, Android ne laisse pas une appli lancer le micro en arrière-plan : CallVault affiche donc une notification qui vous demande de l’ouvrir, et l’ouvrir réactive l’enregistrement automatique.

Profitez-en pour lire les étiquettes des pistes. Chaque piste indique la source que CallVault a réellement trouvée, et une piste n’est jamais étiquetée « appelant » ou « correspondant » sans vérification.

## Comment CallVault voit un appel {#how-callvault-thinks-about-a-call}

Quelques idées expliquent presque tous les écrans de l’appli. Les connaître rend le reste de cette documentation plus rapide à lire.

### Un enregistrement, ce sont des pistes et des détails {#a-recording-is-tracks-plus-details}

Un enregistrement correspond à un appel. Il contient une ou plusieurs pistes audio et les détails de l’appel : le numéro, le sens, l’heure de début, la durée, la SIM utilisée, le format audio et la taille du fichier. Une piste correspond à une source : le micro, un fichier importé ou un canal d’un import stéréo. Quand un appel a au moins deux pistes audibles encore sur le téléphone, vous pouvez demander un enregistrement combiné, un seul mixage écoutable qui ne remplace jamais les fichiers dont il est issu. [Couche de données](./architecture/data-layer.md) liste tous les champs stockés.

### Le téléphone fait référence {#the-phone-is-the-source-of-truth}

Tout fonctionne sur le téléphone sans réseau : l’enregistrement, la liste, la recherche, l’écoute, les notes, les favoris et l’export. C’est la base de données du téléphone qui fait foi. CallVault ne retire jamais la copie du téléphone avant que l’enregistrement soit synchronisé et sa somme de contrôle vérifiée, quels que soient vos autres choix.

### Sans compte, puis connecté {#signed-out-then-signed-in}

Sans compte, vous pouvez garder 100 enregistrements. À 100, les nouveaux enregistrements sont suspendus, tandis que l’écoute, la recherche, les notes et l’export continuent de fonctionner, et rien n’est supprimé. **Se connecter avec Google** supprime cette limite du nombre et rend la sauvegarde cloud privée disponible. Google est le seul moyen de connexion.

### La sauvegarde est facultative et avance par états {#backup-is-opt-in-and-it-moves-in-states}

La sauvegarde cloud privée est désactivée tant que vous ne l’activez pas. Ensuite, chaque piste passe par les états que décrit la [chaîne de synchronisation](./architecture/pipeline.md) : enregistré, envoi en attente, envoi en cours, envoyé, synchronisation et synchronisé. Par défaut, les envois attendent le Wi-Fi. Une connexion coupée fait reculer une piste d’une étape, avec un nouvel essai après un délai plus long. Un enregistrement qui dépasse la limite de 100 Mo par enregistrement n’est jamais envoyé et attend sous **À vérifier**, avec la raison.

Une fois un enregistrement synchronisé, **Paramètres → Conserver les fichiers locaux** décide combien de temps le téléphone le garde : toujours, jusqu’à la synchronisation (par défaut), ou 7 ou 30 jours après la synchro.

### La bibliothèque web est une vue de la copie cloud {#the-web-library-is-a-view-of-the-cloud-copy}

La [bibliothèque web](./user-guide/web-app.md) ne montre que les enregistrements sauvegardés. Elle n’enregistre pas et n’a pas de contenu à elle : une liste vide à côté d’un téléphone bien rempli signifie en général que la sauvegarde n’a jamais été activée, ou que vous vous êtes connecté avec un autre compte Google.

### Les formules changent les limites, pas l’enregistrement {#plans-change-backup-and-nothing-else}

Free, Pro et Family diffèrent par l’espace cloud, les envois par heure et les limites de la plateforme ouverte. L’enregistrement, l’import, l’écoute, la recherche, les notes, les favoris et l’export sont les mêmes avec toutes les formules. Un foyer Family partage une formule, et chaque membre garde ses propres enregistrements. [Formules et Family](./user-guide/plans-and-family.md) donne les chiffres.

### Les administrateurs peuvent accéder à l’audio sauvegardé {#administrators-can-reach-backed-up-audio}

L’accès d’un administrateur est un droit distinct, vérifié sur le serveur à chaque ouverture du tableau de bord. Il couvre l’audio que vous avez sauvegardé. Il n’y a ni lien public vers un enregistrement, ni chiffrement de bout en bout, et [Sécurité et confidentialité](./architecture/security-privacy.md) énonce clairement ces deux points.

### Les mises à jour sont vérifiées, et certaines sont obligatoires {#updates-are-verified-and-some-are-required}

CallVault se met à jour depuis la version publiée sur le site et contrôle le fichier, la version et le certificat de signature avant que le programme d’installation d’Android ne s’ouvre. Une version obligatoire suspend les nouveaux enregistrements jusqu’à son installation. Sans connexion, le téléphone continue d’enregistrer pendant 14 jours hors ligne par défaut, comptés depuis sa dernière vérification réussie.

## Retirer un enregistrement, de trois façons {#removing-a-recording-three-ways}

CallVault propose trois niveaux de suppression, et la différence compte une fois la sauvegarde cloud privée activée.

1. **Retirer l’audio de l’appel de cet appareil** enlève l’audio de ce téléphone et laisse dans votre compte la copie sauvegardée, que la bibliothèque web peut toujours lire.
2. **Supprimer partout** demande au serveur de supprimer les fichiers cloud et les détails de l’appel. Pour un enregistrement sauvegardé, la copie du téléphone ne disparaît qu’après la confirmation du serveur. Si l’appli indique « Traitement toujours en cours sur le serveur », réessayez depuis l’écran de détail de l’enregistrement.
3. **Supprimer le compte**, dans Profil, supprime vos enregistrements sauvegardés, leurs détails, puis votre identifiant de connexion. Vous saisissez DELETE pour lancer la suppression. Quand l’issue d’un envoi n’est pas claire, la demande reste ouverte jusqu’à ce qu’un administrateur vérifie ce fichier : une suppression terminée veut donc dire que tous les fichiers cloud ont disparu.

Aucune des trois ne touche une copie que vous avez exportée. [Supprimer des enregistrements et votre compte](./user-guide/account-deletion.md) détaille chacune.

## Garder votre propre copie hors de CallVault {#keeping-your-own-copy-outside-callvault}

Depuis l’écran de détail d’un enregistrement, vous pouvez partager l’audio vers une autre appli ou l’enregistrer dans Téléchargements ; depuis la liste, vous pouvez sélectionner plusieurs enregistrements pour les exporter ou les supprimer ensemble. Un fichier exporté a quitté le stockage privé de CallVault : d’autres applis peuvent le voir, la sauvegarde ne le suit pas et la suppression du compte n’y touche pas. Traitez-le comme tout autre enregistrement sensible, et lisez [La loi sur l’enregistrement des appels](./getting-started/legal-disclaimer.md) avant de l’envoyer à quelqu’un. [Écoute et export](./user-guide/playback.md) donne les étapes.

## Glossaire {#glossary}

| Terme | Ce qu’il signifie dans CallVault |
|---|---|
| Enregistrement | Un appel : ses pistes audio et ses détails. |
| Piste | Une source audio d’un enregistrement. Son étiquette indique la source que CallVault a trouvée. |
| Enregistrement combiné | Un mixage écoutable des pistes disponibles d’un appel, créé à la demande. |
| Configuration de la capture | L’écran qui vérifie les accès dont l’enregistrement a besoin. |
| La capture est prête | La ligne d’état quand les trois lignes requises sont autorisées. |
| La configuration est incomplète | La ligne d’état quand une ligne requise demande encore une action. |
| Enregistrement automatique | L’état visible dans lequel CallVault est prêt et enregistre les appels dès qu’ils commencent. |
| Aide à l’enregistrement automatique | L’aide facultative par l’accessibilité. Elle ne reçoit que les événements de changement d’état des fenêtres. |
| Limite du nombre | Les 100 enregistrements que vous pouvez garder sans vous connecter. |
| Sauvegarde cloud privée | La sauvegarde facultative des enregistrements sous forme de fichiers privés ; c’est aussi le nom de l’interrupteur. |
| Limite par enregistrement | Le plafond de 100 Mo pour la copie cloud d’un enregistrement, avec toutes les formules. |
| À vérifier | La liste, dans **État de la sauvegarde et de la synchro**, de tout ce qui s’est arrêté, avec la raison à chaque fois. |
| Synchronisé | Le dernier état de la chaîne : l’audio est envoyé et les détails de l’appel sont copiés. |
| Bibliothèque web | La vue de vos enregistrements sauvegardés dans le navigateur, une fois connecté. |
| Foyer | Un groupe Family de 5 membres au maximum, propriétaire compris. |
| Place | Une place payante dans un foyer. Family commence à 3 places. |
| Mise à jour obligatoire | Une version que le téléphone doit installer avant d’enregistrer de nouveau. |
| Jours hors ligne | La durée pendant laquelle un téléphone continue d’enregistrer sans vérification réussie des mises à jour ; 14 par défaut. |
| `SHA256SUMS` | Le fichier joint à chaque version, qui contient la somme de contrôle de son APK. |

## Où se trouve chaque réglage {#where-each-setting-lives}

| Réglage | Sur le téléphone | Dans la bibliothèque web |
|---|---|---|
| Sauvegarde cloud privée | Paramètres → Stockage et synchro | Profil |
| Envoyer en Wi-Fi uniquement | Paramètres → Stockage et synchro | Non disponible |
| État de la sauvegarde et de la synchro | Paramètres → Stockage et synchro → État de la sauvegarde et de la synchro | Non disponible |
| Conserver les fichiers locaux | Paramètres → Conserver les fichiers locaux | Non disponible |
| Configuration de la capture | L’écran Configuration de la capture | Non disponible |
| Formule, date de fin et foyer | Paramètres → Profil | Profil |
| Langue | Paramètres → Profil | Profil |
| Apparence | L’icône de palette dans l’en-tête | L’icône de palette dans l’en-tête |
| Connexion en deux étapes, clés d’accès, assistants, webhooks | Paramètres → Confidentialité et sécurité → Sécurité et Autres applis | Sécurité et Autres applis |
| Supprimer le compte | Paramètres → Profil → Supprimer le compte | Profil → Supprimer le compte |

## En cas de problème : où regarder {#when-something-goes-wrong-where-to-look}

| Ce que vous remarquez | Regardez d’abord ici | Puis lisez |
|---|---|---|
| Un appel n’a pas été enregistré | La ligne d’état de Configuration de la capture | [Dépannage](./reference/troubleshooting.md#why-are-some-calls-not-recorded) |
| La voix de votre correspondant est faible | L’option du haut-parleur, puis l’enregistreur du fabricant de votre téléphone | [Enregistrer vos appels](./user-guide/recording.md) |
| CallVault dit qu’un enregistrement est silencieux | Configuration de la capture, puis un second appel test | [Dépannage](./reference/troubleshooting.md#the-other-person-is-faint-or-missing) |
| Rien n’est sauvegardé | L’interrupteur **Sauvegarde cloud privée**, la connexion au compte, le Wi-Fi | [Les sauvegardes ne se font pas](./reference/troubleshooting.md#backups-arent-happening) |
| Un enregistrement n’est jamais sauvegardé | **À vérifier** dans État de la sauvegarde et de la synchro | [La limite de 100 Mo par fichier](./user-guide/sync-backup.md#the-100-mb-per-file-cap) |
| La bibliothèque web est vide | L’interrupteur, puis le compte Google utilisé | [Si la liste est vide](./user-guide/web-app.md#if-the-list-is-empty) |
| L’enregistrement est suspendu | Un avis de mise à jour, ou la limite du mode invité | [Comment mettre à jour CallVault ?](./getting-started/install.md#how-do-i-update-callvault) |
| La suppression du compte est toujours en cours | Rouvrez **Supprimer le compte** dans Profil | [Supprimer des enregistrements et votre compte](./user-guide/account-deletion.md) |

## Une courte liste avant un appel qui compte {#a-short-checklist-before-a-call-that-matters}

Parcourez-la une fois sur un nouveau téléphone, puis après chaque grande mise à jour d’Android, car c’est votre téléphone, et non CallVault, qui décide de ce qu’une appli ordinaire peut entendre.

1. Configuration de la capture indique **La capture est prête**.
2. La notification d’enregistrement apparaît au début d’un appel. Sinon, ouvrez CallVault une fois pour réactiver l’enregistrement automatique.
3. Un appel test fait ces derniers jours s’écoute avec les voix dont vous avez besoin.
4. L’option du haut-parleur est réglée comme cet appel test le demandait.
5. Si vous comptez sur la sauvegarde, **État de la sauvegarde et de la synchro** ne montre rien sous **À vérifier**, et la bibliothèque web liste votre dernier appel sauvegardé.
6. Le téléphone n’attend pas de mise à jour obligatoire. Quand il en arrive une, les nouveaux enregistrements sont suspendus jusqu’à son installation.

Rien de tout cela ne dispense de demander le consentement là où la loi l’exige. CallVault affiche une bannière et une notification pendant tout l’appel, et ne prévient pas votre correspondant.

## Pour les propriétaires de foyer, les administrateurs et les développeurs {#for-family-owners-administrators-and-developers}

Un propriétaire de foyer Family n’a besoin que d’une page : [Formules et Family](./user-guide/plans-and-family.md) explique comment créer le foyer, choisir de 3 à 5 places, inviter, ce qui se passe quand un membre s’en va et quand la formule se termine.

Les administrateurs commencent par [le tableau de bord d’administration](./admin-guide/dashboard.md). [Gestion des utilisateurs](./admin-guide/user-management.md) porte sur les comptes, [Rôles et accès](./admin-guide/roles.md) sur la façon dont le droit d’administrateur est donné et retiré, et [Formules et versions](./admin-guide/plans-and-releases.md) sur les limites des formules, les attributions, la publication d’une version Android et le journal d’audit où s’inscrit chaque écriture privilégiée.

Les développeurs commencent par [CallVault pour les développeurs](./developers/index.md). Une clé d’accès, un assistant connecté ou un webhook lit des parties d’un seul compte, en lecture seule. Avec la [connexion en deux étapes](./developers/two-step-sign-in.md) activée, réafficher une clé demande un nouveau code. Les pages sur [l’API](./developers/api.md), [les assistants](./developers/assistants.md) et [les webhooks](./developers/webhooks.md) donnent les détails.

## Ce que cette documentation ne promet pas {#what-these-docs-wont-promise}

CallVault ne peut pas promettre que les deux voix soient nettes sur tous les téléphones, car une appli Android ordinaire ne peut pas lire l’audio d’appel du réseau téléphonique. L’appli n’est pas sur Google Play et n’a pas de version iPhone. Elle n’enregistre pas WhatsApp ni les autres appels par Internet. Sa sauvegarde n’a pas de chiffrement de bout en bout, et un administrateur de CallVault peut accéder à l’audio sauvegardé. Quand une page dit « dépend de votre téléphone », la réponse est l’appel test, et [La loi sur l’enregistrement des appels](./getting-started/legal-disclaimer.md) traite de ce qui dépend de l’endroit où vous vivez.

## Questions sur cette documentation {#questions-about-these-docs}

### Par où commencer si je viens d’installer CallVault ? {#where-do-i-start-if-ive-just-installed-callvault}

Ouvrez Configuration de la capture dans l’appli et suivez l’écran jusqu’à ce qu’il indique que la capture est prête, puis passez un vrai appel test. La page des autorisations explique chaque demande, et le guide de l’enregistrement montre à quoi doit ressembler un enregistrement terminé.

### Comment vérifier que l’APK téléchargé est authentique ? {#how-do-i-check-that-the-apk-i-downloaded-is-genuine}

Téléchargez le fichier `SHA256SUMS` de la même version, lancez `sha256sum` sur l’APK et comparez le résultat avec sa ligne. S’ils diffèrent, ne l’installez pas ; téléchargez-le de nouveau. Après la première installation, l’appli vérifie elle-même chaque mise à jour.

### Puis-je reprendre les enregistrements de mon ancien enregistreur ? {#can-i-bring-recordings-from-my-old-recorder}

Oui, s’il range ses fichiers dans un dossier du téléphone. CallVault importe depuis l’enregistreur d’un fabricant ou un dossier compatible avec BCR, et les guides de comparaison expliquent comment venir de 11 autres enregistreurs.

### Quelles pages s’adressent aux administrateurs ? {#which-pages-are-for-administrators}

Le [guide de l’administrateur](/admin-guide) couvre le tableau de bord, la gestion des utilisateurs, les rôles et la façon dont les formules et les versions Android sont publiées. Un propriétaire de foyer Family n’a besoin que de la page sur les formules et Family.

### CallVault a-t-il une API ? {#is-there-an-api-for-callvault}

Oui, en lecture seule. Une clé d’accès, un assistant connecté comme Claude ou ChatGPT, ou un webhook peut lire des parties de votre propre compte ; aucun ne peut modifier ni supprimer quoi que ce soit. La présentation pour les développeurs indique ce que voit chacun.

### Où sont les notes de version ? {#where-are-the-release-notes}

Toutes les versions sont dans [le journal des modifications](./changelog.md), et [les nouveautés de CallVault](/updates) contiennent les articles de version plus longs. Le flux du site de CallVault liste les mêmes versions.

## À propos de cette documentation {#about-these-docs}

Dernière mise à jour : 21 décembre 2026. Développé par [Ahsan Mahmood](https://aoneahsan.com/) et publié par [Zaions](https://zaions.com/). Aucune publicité de tiers dans CallVault. L’appli mesure son utilisation avec des services d’analyse, qui ne reçoivent jamais d’enregistrements, de notes, de numéros ni de noms.
