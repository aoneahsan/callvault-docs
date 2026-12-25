---
title: "Seguridad y privacidad"
description: "CallVault guarda las grabaciones en su almacenamiento privado y las sube solo por HTTPS. No hay cifrado de extremo a extremo; aquí están los límites y las promesas."
sidebar_position: 3
topics: [seguridad, privacidad, cifrado, bloqueo de la app]
keywords: [callvault security, privacy, app lock, https only]
---

# Seguridad y privacidad

Las grabaciones de llamadas están entre lo más delicado que contiene un teléfono. CallVault está hecho en torno a eso, y los límites están en esta página junto a las promesas.

## Lo que CallVault no recopila {#what-callvault-doesnt-collect}

No hay ningún SDK de publicidad. La analítica cuenta solo pantallas y funciones; consulta la Política de privacidad. Mientras la copia privada en la nube está desactivada, que es como está hasta que la actives, nada de una llamada sale del teléfono. La única excepción es Speak: cuando dictas una nota, ese clip se envía para convertirlo en texto, y solo si aceptas. Si no inicias sesión, el teléfono sigue grabando, reproduciendo, buscando y exportando, con espacio para 100 grabaciones.

## En el teléfono {#on-the-phone}

Las grabaciones se escriben en el almacenamiento interno privado de la app. Ninguna otra app del teléfono puede leerlas, y nada las pone en las carpetas multimedia compartidas donde las encontraría una galería o un administrador de archivos. Lo que exportas a Descargas es una copia que tú decidiste sacar.

Un **bloqueo de la app** opcional pone tu huella, tu rostro o el PIN del dispositivo delante de la app. Los datos biométricos nunca salen del teléfono; Android los guarda y responde sí o no.

## En tránsito {#in-transit}

La app rechaza por completo HTTP sin cifrar. El tráfico en texto plano está desactivado para toda la app a nivel de la plataforma, así que un destino mal configurado falla en lugar de recurrir a una conexión sin cifrar, y CallVault confía solo en el almacén de certificados del sistema. No se confía en un certificado que un usuario o un proxy haya instalado en el teléfono, lo que significa que un proxy que intercepte el tráfico no puede ponerse en silencio entre la app y sus subidas.

CallVault no fija certificados (certificate pinning). Confiar en el almacén del sistema y rechazar los que instala el usuario es el límite que de verdad aplica, y aquí se dice en lugar de darlo a entender.

## Quién puede ver qué {#who-can-see-what}

Cada grabación y cada detalle de una llamada pertenecen a la cuenta que los creó. El acceso de administrador es una autorización aparte que se suma a eso, y se comprueba en el servidor cada vez que se abre el panel, en lugar de recordarse de una visita anterior. [Roles y acceso](/admin-guide/roles) explica cómo se da y se retira esa autorización, y cada escritura con privilegios queda en un registro de auditoría en el que solo se puede agregar, descrito en [Planes y versiones](/admin-guide/plans-and-releases).

El [inicio de sesión en dos pasos](/developers/two-step-sign-in) agrega un código de autenticación después de Google, y es obligatorio para los administradores. Las apps y los asistentes que conectas en **Otras apps** solo leen, nunca ven nombres de contacto ni números de teléfono, y llegan al audio solo mediante un enlace de 10 minutos que tú permitiste; [CallVault para desarrolladores](/developers) enumera exactamente qué puede leer cada uno.

## Límites, con honestidad {#honest-limits}

- **No hay cifrado de extremo a extremo.** Si ese es tu requisito, esta no es la herramienta para ti, y deberías leerlo como el límite firme que es.
- **Un administrador de CallVault puede acceder al audio del que haces copia.** No hay enlaces públicos a una grabación, así que nada está a una URL reenviada de un desconocido, pero la autorización en sí es un acceso real a audio real, y un servicio que puede acceder a tu audio debería decirlo.
- **La biblioteca web muestra solo las grabaciones con copia.** No tiene una biblioteca propia. Es así a propósito.
- **La eliminación de la cuenta puede necesitar otra pasada.** Perfil muestra que se está procesando, que terminó o un mensaje de error. Si dice **“El servidor aún lo está procesando”**, vuelve a abrir **Eliminar cuenta** para retomar la solicitud guardada. Si el error es otro o no desaparece, comunícate con CallVault en la dirección que aparece en [Eliminar grabaciones y tu cuenta](/user-guide/account-deletion). Una subida con un resultado poco claro sigue abierta para que la revise un administrador; una lista de archivos vacía no demuestra que su copia en la nube ya no exista.

## Da el siguiente paso {#complete-the-next-step}

[Copia privada en la nube](/user-guide/sync-backup) explica qué activa el interruptor, y [Eliminar grabaciones y tu cuenta](/user-guide/account-deletion) explica cómo retirarlo todo.
