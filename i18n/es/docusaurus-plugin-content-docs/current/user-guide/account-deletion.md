---
title: "Eliminar grabaciones y tu cuenta"
description: "Elimina una grabación de este teléfono o pide que se quite su copia en la nube, elimina tu cuenta entera y retoma esa eliminación si necesita otra pasada."
sidebar_position: 7
topics: [eliminar, eliminación de cuenta, privacidad, datos]
keywords: [delete call recording, delete account, remove data, self-service deletion]
---

# Eliminar grabaciones y tu cuenta

Elimina una grabación desde su pantalla de detalle, o inicia la eliminación de la cuenta desde **Perfil**. Si la grabación tiene copia en la nube, CallVault espera la confirmación del servidor antes de quitar cualquier copia local; una solicitud sobre la cuenta también sigue abierta si el resultado de una subida necesita la revisión de un administrador. Lee los pasos de abajo.

## Eliminar una sola grabación {#deleting-a-single-recording}

En la pantalla de detalle de una grabación eliges el alcance:

- **Quitar el audio de la llamada de este dispositivo**: quita el archivo local y su fila de este teléfono, y deja la copia en la nube donde está.
- **Eliminar de todas partes**: pide al servidor que elimine los archivos conocidos de la nube y los detalles de la llamada. En una grabación hecha con la sesión iniciada, la app conserva la copia local, si existe, y el estado de eliminación mientras el servidor comprueba los objetos relacionados y las subidas sin terminar; la app quita la copia local, si existe, solo después de que el servidor confirme la eliminación. Si dice **“El servidor aún lo está procesando”**, reinténtalo desde la pantalla de detalle de esa grabación. Si aparece otro error que no desaparece, [escríbenos](https://callvault.aoneahsan.com/about-developer#contact).

La biblioteca web también puede pedir **Eliminar de todas partes** desde la vista de detalle de una grabación. Si CallVault muestra más espacio disponible en la nube mientras la eliminación sigue en curso, ese número no confirma que todos los archivos relacionados ya no existan. Reinténtalo hasta que el servidor confirme la eliminación.

## Eliminar tu cuenta {#deleting-your-account}

Abre **Perfil** en la app o en la [biblioteca web](/user-guide/web-app), elige **Eliminar cuenta** y escribe DELETE. Puedes iniciar la solicitud tú. Si el resultado de una subida no está claro, es posible que un administrador tenga que comprobar si existe un archivo privado y conciliar ese intento antes de que la solicitud sobre la cuenta pueda terminar.

La eliminación de la cuenta empieza por quitar las grabaciones conocidas de la nube y sus detalles. El servidor registra los intentos de subida sin terminar. Los procesa antes de quitar tu identidad de inicio de sesión. Cuando el servidor no puede confirmar si una subida creó un archivo privado, un administrador debe comprobar qué pasó con ese archivo antes de que la solicitud sobre la cuenta pueda terminar. No se envía ningún correo para confirmar una eliminación que iniciaste en la app.

## Cuándo está terminada de verdad {#when-its-actually-finished}

Perfil muestra que se está procesando mientras la app pide al servidor que quite los archivos con copia. Después muestra un mensaje de éxito o de error. Si dice **“El servidor aún lo está procesando”**, vuelve a abrir **Eliminar cuenta** desde Perfil para retomar la solicitud guardada. Si el error es otro, o si los reintentos siguen sin terminar, [escríbenos](https://callvault.aoneahsan.com/about-developer#contact) desde la dirección de tu cuenta con el asunto **“Eliminar mis datos de CallVault”** para que un administrador compruebe qué pasó. Que una lista de archivos aparezca vacía no es señal de que haya terminado cuando hay una subida sin resolver.

Los archivos locales que ya están en un teléfono los quita la app en ese teléfono. Una copia que exportaste o guardaste en Descargas vive fuera de CallVault y la eliminación de la cuenta no la toca, así que quítala tú si también quieres que desaparezca.

:::warning Esto es permanente
La eliminación de la cuenta no se puede deshacer. Si solo quieres dejar de hacer copias, desactiva **Copia privada en la nube**. Así todas las grabaciones se quedan en el teléfono.
:::

## Da el siguiente paso {#complete-the-next-step}

Si solo querías almacenar menos, [Copia privada en la nube](/user-guide/sync-backup) explica el interruptor y lo que permite tu plan.
