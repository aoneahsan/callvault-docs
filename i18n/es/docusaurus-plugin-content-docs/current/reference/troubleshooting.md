---
title: "Solución de problemas"
description: "Soluciones para CallVault: llamadas que no se grabaron, la otra parte que se oye débil, copias que no se hacen, archivos grandes, sesión y biblioteca web vacía."
sidebar_position: 1
topics: [solución de problemas, soporte, ayuda]
keywords: [callvault not recording, other party silent, backup not working, sign in issue]
---

# Solución de problemas

Falta algo que esperabas: una grabación, la voz de la otra persona, una copia o la lista de la biblioteca web. Busca el síntoma abajo; cada sección dice cuál es la causa y qué hacer.

:::note
Las leyes sobre grabación varían; eres responsable de obtener el consentimiento que se exija donde estés. Esto es información general, no asesoría legal.
:::

## ¿Por qué algunas llamadas no se graban? {#why-are-some-calls-not-recorded}

Abre **[Configuración de captura](/getting-started/permissions)**. Cada elemento de **Acceso obligatorio** dice **Permitido** o **Falta algo**; la exención de batería y la ayuda de accesibilidad opcional están aparte. La línea de estado de abajo dice **La captura está lista** o **La configuración está incompleta**. Permite lo que falte y después haz una llamada de prueba.

Hay otras dos causas que son el comportamiento normal de Android:

- Después de un reinicio o de una detención forzada, Android no permite que una app inicie la captura del micrófono en segundo plano. CallVault muestra una notificación que te pide abrirlo, y al abrirlo la captura vuelve a quedar activa.
- Una actualización obligatoria pone en pausa las grabaciones nuevas hasta que la instales; también lo hace pasar sin conexión más tiempo que el margen permitido, hasta que el teléfono se conecte una vez. En ambos casos, la biblioteca se puede seguir consultando.

## La otra persona se oye débil o no se oye {#the-other-person-is-faint-or-missing}

Tu teléfono decide cuánto del otro lado puede oír una app normal. Una app común de Android no puede leer el audio de llamadas de la red telefónica, así que CallVault [graba por la vía del micrófono](/user-guide/recording) y tu propio lado es la parte fiable.

- Activa la opción del altavoz. En muchos teléfonos es la única forma de que la otra persona se oiga con claridad.
- Importa desde la grabadora del fabricante de tu teléfono si lo hace mejor. Un archivo estéreo se separa en sus canales reales.
- Lee las etiquetas de las pistas antes de juzgar el resultado. CallVault indica solo el origen que encontró de verdad.

## Las copias no se hacen {#backups-arent-happening}

- La copia privada en la nube está desactivada hasta que la [actives](/user-guide/sync-backup#turn-it-on): el interruptor está en **Configuración → Almacenamiento y sincronización** en el teléfono y en **Perfil** en la biblioteca web.
- Inicia sesión con Google. La copia necesita una cuenta.
- De forma predeterminada, las subidas esperan a tener Wi-Fi. Permite los datos móviles en el mismo lugar si no quieres que esperen.
- Es posible que estés en el límite de tu plan, donde las copias nuevas se ponen en pausa; no se elimina nada de lo almacenado. Un plan más grande, o un aumento que haga un administrador, amplía el límite.
- Abre **Configuración → Almacenamiento y sincronización → Estado de la copia y la sincronización** para ver la cola, los errores y la lista **Requiere atención**.

## Una grabación nunca llega a la copia {#one-recording-never-backs-up}

Probablemente supera [el límite de 100 MB por grabación](/user-guide/sync-backup#the-100-mb-per-file-cap). Una grabación de ese tamaño se queda en el teléfono, no se sube y aparece en **Requiere atención**, dentro de **Estado de la copia y la sincronización**. Reprodúcela, expórtala o elimínala como siempre. El límite se aplica en todos los planes.

## El inicio de sesión no hace nada {#sign-in-doesnt-do-anything}

Google es el único método de inicio de sesión y necesita una conexión que funcione. Grabar, reproducir, buscar, tomar notas y exportar funciona sin sesión, así que un inicio de sesión fallido solo te deja sin la copia y la biblioteca web. La única excepción es el límite sin cuenta: las grabaciones nuevas se ponen en pausa al llegar a 100, e iniciar sesión las reanuda. Conéctate a una red e inténtalo de nuevo.

## La app web está vacía {#the-web-app-is-empty}

[La biblioteca web](/user-guide/web-app#if-the-list-is-empty) muestra solo las grabaciones con copia. Activa el interruptor, deja que termine una subida o inicia sesión con la cuenta del teléfono; hasta entonces, la lista sigue vacía aunque el teléfono esté lleno.

¿Sigue sin resolverse? [Escríbenos](https://callvault.aoneahsan.com/about-developer#contact) con el modelo de tu teléfono y su versión de Android.
