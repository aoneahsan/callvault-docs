---
title: "Webhooks de CallVault"
description: "CallVault envoie à votre serveur un POST signé à l’ajout d’un enregistrement ou à la fin de son envoi : événements, contrôle de signature, test, nouveaux essais."
sidebar_label: "Webhooks"
sidebar_position: 5
topics: [développeurs, webhooks, standard-webhooks, signature]
keywords: [callvault webhooks, verify webhook signature, standard webhooks node, standard webhooks python, recording uploaded webhook]
---

# Webhooks

**Un webhook prévient votre propre serveur dès qu’il se passe quelque chose dans CallVault : un enregistrement est ajouté à votre compte, ou l’envoi de son audio se termine. CallVault envoie un `POST` signé avec les détails de l’enregistrement, jamais un nom de contact, un numéro de téléphone, le texte d’une note ni de l’audio.** Récupérez la note ou l’audio avec une [clé d’accès](/developers/api) quand vous en avez besoin.

Les messages sont signés selon <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a> : toute bibliothèque qui l’applique peut donc les vérifier.

## Ajouter une adresse {#adding-an-address}

1. Ouvrez **Autres applis → Webhooks** dans l’appli ou la [bibliothèque web](https://callvault.aoneahsan.com/app/other-apps?tab=webhooks) et choisissez **Ajouter une adresse**.
2. Collez une adresse `https://`. CallVault n’envoie rien vers du simple `http`.
3. Sous **Envoyer quand**, cochez un événement ou les deux.
4. Choisissez **Ajouter l’adresse**, puis copiez le **Secret de signature** qui apparaît. Il commence par `whsec_`.

CallVault contrôle l’adresse avant de l’enregistrer, puis avant chaque envoi. Il refuse :

- tout ce qui n’est pas `https`, et les ports autres que 443 et 8443 ;
- un nom d’utilisateur ou un mot de passe dans l’adresse (contrôlez plutôt le secret de signature sur votre serveur) ;
- une adresse de plus de 2 048 caractères ;
- un nom qui pointe vers un réseau privé, local ou de bouclage ;
- les propres serveurs de CallVault.

Votre formule fixe le nombre d’adresses que vous pouvez avoir : 3 avec Free, 20 avec Pro, 40 avec Family.

Le secret de signature suit la [règle des 10 minutes](/developers/authentication#showing-a-key-again-the-10-minute-rule) : vous ne pouvez le réafficher que dans les 10 minutes qui suivent une connexion, avec un code quand la connexion en deux étapes est activée.

## À quoi ressemble un message {#what-a-message-looks-like}

```http
POST /hooks/callvault HTTP/1.1
content-type: application/json
user-agent: CallVault-Webhooks/1.0
webhook-id: msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74
webhook-timestamp: 1795269731
webhook-signature: v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=

{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{…}}
```

| Élément | Signification |
|---|---|
| `webhook-id` | L’identifiant de l’événement. Il reste le même à chaque nouvel essai et avec **Renvoyer** : servez-vous-en pour ignorer un doublon. |
| `webhook-timestamp` | Le moment où cette tentative a été signée, en secondes Unix |
| `webhook-signature` | Une ou plusieurs valeurs `v1,<signature>` séparées par des espaces |
| `type` | L’événement, parmi ceux de la liste ci-dessous |
| `timestamp` | Le moment où l’événement a eu lieu |
| `data` | Les détails de l’événement |

## Événements {#events}

### recording.created {#recordingcreated}

Un enregistrement est arrivé sur votre compte CallVault : synchronisé depuis le téléphone ou importé. `data` contient les mêmes champs, sous les mêmes noms, qu’un enregistrement de l’[API](/developers/api#recordings), sans `has_audio` ni `has_note`.

```json
{
  "type": "recording.created",
  "timestamp": "2026-11-21T14:02:11.204Z",
  "data": {
    "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91",
    "title": "Incoming call, 21 Nov, 13:49",
    "started_at": "2026-11-21T13:49:37+00:00",
    "duration_seconds": 734,
    "labels": ["phone_call", "starred", "Pixel 8"]
  }
}
```

### recording.upload_finished {#recordingupload_finished}

L’envoi du fichier audio principal d’un enregistrement vers votre cloud privé est terminé. À partir de maintenant, `GET /audio_link/{id}` a un fichier vers lequel créer un lien. `id` est l’identifiant de l’enregistrement.

```json
{
  "type": "recording.upload_finished",
  "timestamp": "2026-11-21T14:06:48.517Z",
  "data": {
    "id": "3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91",
    "asset_kind": "original",
    "duration_seconds": 734,
    "size_bytes": 5873664,
    "uploaded_at": "2026-11-21T14:06:47+00:00"
  }
}
```

Les deux événements d’un même enregistrement peuvent arriver dans un ordre ou dans l’autre : sur une connexion lente, l’audio peut se terminer avant que les détails de l’enregistrement atteignent le serveur. Ne comptez pas sur l’arrivée de `recording.created` en premier.

### webhook.test {#webhooktest}

Envoyé uniquement quand vous choisissez **Envoyer un test** pour une adresse, et à cette adresse seulement.

```json
{ "type": "webhook.test", "timestamp": "2026-11-21T14:10:02.031Z", "data": { "message": "Test event" } }
```

Rien n’est envoyé pour une personne dont le compte est en cours de suppression, et un changement dont l’enregistrement échoue n’envoie rien : un événement est écrit dans la même opération de base de données que le changement lui-même.

## Vérifier la signature {#checking-the-signature}

La signature est un HMAC-SHA256 en base64 calculé sur `{webhook-id}.{webhook-timestamp}.{raw body}`, avec pour clé la partie de votre secret qui suit `whsec_`, décodée depuis le base64. Contrôlez-la sur les **octets bruts** que vous avez reçus ; analyser le JSON puis le sérialiser de nouveau change les octets et fait échouer le contrôle. Refusez un horodatage qui s’écarte de plus de cinq minutes de votre horloge, pour qu’un ancien message rejoué plus tard soit refusé lui aussi.

### Node {#node}

Aucune dépendance ; Node 18 ou version ultérieure.

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

const TOLERANCE_SECONDS = 300;

/** True when a CallVault webhook is genuine. `rawBody` is the request body as a Buffer. */
export function verifyCallVault(secret, headers, rawBody, now = Math.floor(Date.now() / 1000)) {
  const id = headers['webhook-id'];
  const timestamp = headers['webhook-timestamp'];
  const signatures = headers['webhook-signature'];
  if (!id || !timestamp || !signatures || !/^\d+$/.test(timestamp)) return false;
  if (Math.abs(now - Number(timestamp)) > TOLERANCE_SECONDS) return false;
  const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
  const expected = createHmac('sha256', key).update(`${id}.${timestamp}.`).update(rawBody).digest();
  return signatures.split(' ').some((part) => {
    const [version, value] = part.split(',');
    if (version !== 'v1' || !value) return false;
    const given = Buffer.from(value, 'base64');
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}
```

Avec Express, lisez le corps brut sur cette seule route :

```js
app.post('/hooks/callvault', express.raw({ type: 'application/json' }), (req, res) => {
  if (!verifyCallVault(process.env.CALLVAULT_WEBHOOK_SECRET, req.headers, req.body)) {
    return res.sendStatus(400);
  }
  const event = JSON.parse(req.body.toString('utf8'));
  res.sendStatus(204);
  handle(event); // after answering, so slow work never runs past the 10-second wait
});
```

### Python {#python}

Bibliothèque standard uniquement ; Python 3.9 ou version ultérieure.

```python
import base64
import hashlib
import hmac
import time

TOLERANCE_SECONDS = 300


def verify_callvault(secret, headers, raw_body, now=None):
    """True when a CallVault webhook is genuine. raw_body is the request body as bytes."""
    msg_id = headers.get("webhook-id")
    timestamp = headers.get("webhook-timestamp")
    signatures = headers.get("webhook-signature")
    if not msg_id or not timestamp or not signatures or not timestamp.isdigit():
        return False
    now = int(time.time()) if now is None else now
    if abs(now - int(timestamp)) > TOLERANCE_SECONDS:
        return False
    key = base64.b64decode(secret.removeprefix("whsec_"))
    signed = f"{msg_id}.{timestamp}.".encode() + raw_body
    expected = base64.b64encode(hmac.new(key, signed, hashlib.sha256).digest()).decode()
    for part in signatures.split(" "):
        version, _, value = part.partition(",")
        if version == "v1" and hmac.compare_digest(value, expected):
            return True
    return False
```

Avec Flask, passez `request.headers` et `request.get_data()` ; avec Django, `request.headers` et `request.body`.

### Un message pour vos tests {#a-message-to-test-against}

Les deux fonctions ci-dessus renvoient vrai pour ce message quand `now` vaut `1795269731`, et faux si un seul octet du corps change. Utilisez-le pour vérifier votre propre code avant d’y faire pointer une vraie adresse. Le secret est un exemple ; CallVault ne l’a jamais attribué.

| | Valeur |
|---|---|
| Secret | `whsec_dO3cgGthomKhO8+dbHiKfexif0Uh+oC6f1o5zB6hLQY=` |
| `webhook-id` | `msg_6f1c0e9a4b2d4c7e8a5f3b1d9e0c2a74` |
| `webhook-timestamp` | `1795269731` |
| `webhook-signature` | `v1,KXfyLaCC7f32HlkcICIKQdzHqNy5ZrCVV+Yuevpl9DY=` |

Le corps, exactement, sur une seule ligne :

```json
{"type":"recording.created","timestamp":"2026-11-21T14:02:11.204Z","data":{"id":"3f6b2c1e-8d4a-4e7b-9c15-2a0d7e6f4b91","title":"Incoming call, 21 Nov, 13:49","started_at":"2026-11-21T13:49:37+00:00","duration_seconds":734,"labels":["phone_call","starred","Pixel 8"]}}
```

## Répondre, et les nouveaux essais {#answering-and-retries}

Répondez avec n’importe quel code `2xx` dans les 10 secondes. Toute autre réponse, ou l’absence de réponse, est une tentative échouée, et CallVault réessaie après 5 secondes, 5 minutes, 30 minutes, 2 heures, 5 heures, 10 heures et 10 heures : huit tentatives en tout, la dernière environ 28 heures après la première. Chaque tentative figure sous **Livraisons** pour cette adresse, avec son statut et son heure, et **Renvoyer** en renvoie une avec le même `webhook-id`.

Deux réponses désactivent une adresse :

- **`410 Gone`** la désactive immédiatement. Utilisez-la quand vous mettez le récepteur hors service.
- **Cinq jours de livraisons échouées** la désactivent, et CallVault vous envoie par e-mail la dernière réponse reçue et le nombre de livraisons en attente.

CallVault ne suit jamais une redirection ; un `3xx` compte comme une tentative échouée. Après avoir réparé le récepteur, choisissez **Réactiver**.

## Remplacer le secret {#replacing-the-secret}

**Remplacer le secret** en crée un nouveau. Pendant les 24 heures qui suivent, chaque message porte deux signatures, celle du nouveau secret en premier : votre contrôle réussit donc avec l’un ou l’autre. Mettez le nouveau secret sur votre serveur dans ce délai.

## Suspendre ou retirer une adresse {#pausing-or-removing-an-address}

**Suspendre** arrête les envois : les événements qui se produisent pendant la pause ne seront pas envoyés plus tard à cette adresse. **Reprendre** relance les envois à partir de ce moment. **Retirer l’adresse** y met fin pour de bon.
