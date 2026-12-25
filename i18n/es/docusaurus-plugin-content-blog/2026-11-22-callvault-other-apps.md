---
title: CallVault se abre a tus propios scripts y asistentes, en modo de solo lectura
description: "Claves de acceso, un servidor MCP para Claude, ChatGPT, Claude Code y Cursor, webhooks firmados y dos pasos. Otras apps solo leen, nunca cambian ni eliminan."
slug: callvault-other-apps
authors:
  - name: "El equipo de CallVault"
    url: https://callvault.aoneahsan.com
date: 2026-11-22
title_meta: CallVault se abre a scripts y asistentes
---

Ya puedes conectar tus propias herramientas a tu cuenta de CallVault. Un script de copias puede leer tus grabaciones con una clave de acceso, Claude o ChatGPT pueden responder “¿Cuántas llamadas grabé la semana pasada?”, y tu servidor puede enterarse en el momento en que el audio de una grabación termina de subirse.

<!-- truncate -->

Todo es de solo lectura. Nada fuera de CallVault puede cambiar ni eliminar una grabación, una nota o un ajuste. Los nombres de contacto y los números de teléfono nunca salen: una grabación llega a una app externa con un título formado por su dirección y su hora, en inglés, como “Incoming call, 20 Nov, 16:42” (llamada entrante).

Con el audio tuvimos especial cuidado, porque una llamada contiene la voz de la otra persona. Una app o un asistente recibe audio solo si marcas **Descargas de audio** para él, y aun así solo como un enlace a una de tus propias grabaciones con copia que deja de funcionar a los 10 minutos.

El inicio de sesión en dos pasos llegó junto con esto, en el teléfono y en la biblioteca web. Con él activado, nadie que tenga solo tu cuenta de Google puede crear una clave.

Todo está en **Otras apps** y **Seguridad**, en la app de Android y ahora también en la biblioteca web. La [documentación para desarrolladores](/developers) explica la API, la configuración de cada cliente para asistentes, la verificación de la firma de los webhooks en Node y Python, y el inicio de sesión en dos pasos.
