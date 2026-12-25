---
title: "Preguntas frecuentes"
description: "Respuestas directas sobre CallVault: por qué no está en Google Play, qué puede oír, qué sale de tu dispositivo, el espacio en la nube y el plan Family."
sidebar_position: 2
topics: [preguntas frecuentes, preguntas, ayuda]
keywords: [callvault faq, is call recording legal, both sides recording, call recorder cloud storage]
sidebar_label: Preguntas frecuentes
---

# Preguntas frecuentes

CallVault graba tus propias llamadas en Android y las guarda en el teléfono, a menos que actives la copia privada en la nube.

## ¿Por qué CallVault no está en Google Play? {#why-isnt-callvault-on-google-play}

CallVault no está en Google Play. Es un APK firmado que descargas desde el sitio web de CallVault. [Instalar CallVault](/getting-started/install) lo explica paso a paso.

## ¿CallVault graba los dos lados de la llamada? {#does-callvault-record-both-sides-of-a-call}

Graba lo que ofrece la vía del micrófono de tu teléfono. En muchos teléfonos la otra persona [solo se oye con claridad con el altavoz](/reference/troubleshooting#the-other-person-is-faint-or-missing), y un ajuste opcional lo enciende en las llamadas. Cada pista lleva la etiqueta de su origen real, y ninguna se llama “quien llama” ni “la otra parte” si eso no está verificado.

## ¿Es legal grabar mis llamadas? {#is-recording-my-calls-legal}

Las leyes sobre grabación varían; eres responsable de obtener el consentimiento que se exija donde estés. Esto es información general, no asesoría legal. Lee el [aviso](/getting-started/legal-disclaimer) antes de usar una grabación para algo más que tu propia memoria.

## ¿Anuncia que la llamada se está grabando? {#does-it-announce-that-the-call-is-being-recorded}

No. CallVault está a la vista en tu teléfono, con un aviso en la app y una notificación persistente mientras graba, y no le dice nada a la otra persona.

## ¿Qué sale de mi dispositivo? {#what-leaves-my-device}

Ninguna de tus grabaciones, a menos que inicies sesión y actives la [copia privada en la nube](/user-guide/sync-backup#what-leaves-my-device). En ese caso, el audio se sube como archivos privados a los que solo pueden acceder tú y un administrador de CallVault, sin enlaces públicos; la biblioteca web te muestra esa grabación en cualquier navegador donde inicies sesión. CallVault sí cuenta cómo se usa: Google Analytics y Amplitude saben qué pantallas se abrieron y qué funciones se usaron, y Microsoft Clarity funciona solo en las páginas públicas, nunca una vez que inicias sesión. Ninguno recibe tus grabaciones, notas, números de teléfono ni nombres de contacto, y no hay anuncios de terceros. La lista completa está en la [Política de privacidad](https://callvault.aoneahsan.com/privacy-policy). Speak va aparte: cuando dictas una nota, ese clip se envía para convertirlo en texto, y solo si aceptas.

## ¿Hay versión para iOS? {#is-there-an-ios-version}

No. CallVault es solo para Android, 8.0 o posterior.

## ¿Puedo usar CallVault sin iniciar sesión? {#can-i-use-callvault-without-signing-in}

Sí. Sin cuenta se guardan hasta 100 grabaciones en el teléfono, e iniciar sesión con Google quita el límite de cantidad. Al llegar a 100, las grabaciones nuevas se ponen en pausa. No se elimina nada, y la reproducción, la búsqueda, las notas y la exportación siguen funcionando.

## ¿Por qué una grabación tiene un tope de 100 MB? {#why-is-a-recording-capped-at-100-mb}

Todos los planes limitan cada grabación a [100 MB para la copia en la nube](/user-guide/sync-backup#the-100-mb-per-file-cap). Una llamada más larga se queda en el teléfono y ahí funciona con normalidad; solo se omite la copia en la nube. El tope es un campo en la fila del plan, no algo fijo en la app.

## ¿Cuánto espacio en la nube tengo? {#how-much-cloud-storage-do-i-get}

Free incluye 2 GB, Pro 20 GB y Family 30 GB para cada integrante; un administrador puede aumentar un límite. Los precios están en [Planes y Family](/user-guide/plans-and-family).

## ¿Cómo funciona el plan Family? {#how-does-the-family-plan-work}

Una persona es la titular del grupo familiar, invita por correo hasta a 4 más, y cada integrante tiene [los límites de Family](/user-guide/plans-and-family#how-does-the-family-plan-work); Family se compra con al menos 3 lugares.

## ¿Cómo elimino mis datos? {#how-do-i-delete-my-data}

Elimina una grabación desde su pantalla de detalle, o inicia la [eliminación de la cuenta](/user-guide/account-deletion) desde **Perfil**. CallVault elimina por lotes los archivos con copia conocidos y mantiene abierta, para que la revise un administrador, cualquier subida cuyo resultado no esté claro, así que un mensaje para reintentar no significa que la copia en la nube ya no exista. Si al eliminar una grabación aparece **“El servidor aún lo está procesando”**, reinténtalo desde la pantalla de detalle de esa grabación. Si ese mensaje aparece al eliminar la cuenta, vuelve a abrir **Eliminar cuenta** desde Perfil. Si el error es otro o no desaparece, [escríbenos](https://callvault.aoneahsan.com/about-developer#contact) desde la dirección de tu cuenta.

## ¿Cómo actualizo CallVault? {#how-do-i-update-callvault}

[La app comprueba si hay una versión nueva](/getting-started/install#how-do-i-update-callvault), verifica el SHA-256 y el certificado de firma de la descarga y te abre el instalador de Android, así que una actualización nunca llega sin que la confirmes. Android pregunta una vez si CallVault puede instalar apps. También puedes tomar un APK más reciente de la [página de versiones](https://github.com/aoneahsan/callvault-docs/releases) y abrirlo tú.
