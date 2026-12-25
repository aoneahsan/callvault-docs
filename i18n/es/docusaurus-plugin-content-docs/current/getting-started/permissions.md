---
title: "Permisos y primeros ajustes"
description: "Qué pide Configuración de captura en CallVault: micrófono, estado del teléfono y notificaciones, más una exención de batería opcional, y qué confirma."
sidebar_position: 2
topics: [permisos, primeros ajustes, privacidad, android]
keywords: [callvault permissions, record audio permission, battery optimization, onboarding]
---

# Permisos y primeros ajustes

CallVault pide el menor conjunto de permisos posible. **Configuración de captura** muestra los cinco que necesitan una decisión tuya, cada uno con su estado actual; la lista completa que declara la app está más abajo en esta página.

## Configuración de captura {#capture-setup}

Ábrela la primera vez que uses la app y cada vez que falte una llamada. Muestra tres filas en **Acceso obligatorio**, que son el micrófono, el estado del teléfono y las notificaciones, cada una con **Permitido** o **Falta algo**. Debajo hay dos filas que no son obligatorias: la exención de batería, con **Permitido** o **Permitir**, y la ayuda de accesibilidad opcional, con **Permitido** o **Abrir configuración de accesibilidad**.

Debajo de las filas está la línea de estado que lo decide todo: **La captura está lista** o **La configuración está incompleta**. Lee esa línea, no las filas. “La captura está lista” significa que las tres filas obligatorias están permitidas. No significa que todas las filas de la pantalla digan Permitido, y nunca lo hará si te saltas a propósito las opcionales.

## Para qué es cada permiso {#what-each-permission-is-for}

Tres de estos son las filas de **Acceso obligatorio** en Configuración de captura, y otros dos (la exención de batería y la ayuda de accesibilidad) son sus filas opcionales. El resto los declara la app y Android los concede sin preguntarte nada.

| Permiso | Estado | Por qué |
|---|---|---|
| Micrófono | Obligatorio | Grabar audio mientras dura una llamada |
| Estado del teléfono | Obligatorio | Saber cuándo empieza y cuándo termina una llamada |
| Notificaciones | Obligatorio | Mostrar la notificación que debe tener el servicio de grabación |
| Servicio en primer plano (micrófono) | Declarado | Seguir grabando mientras usas otra app. Android lo concede al servicio de grabación; no hay ninguna pregunta que responder |
| Ejecutarse al iniciar | Recomendado | Recordarte que reactives la grabación después de un reinicio |
| Ignorar las optimizaciones de batería | Solicitado | Evitar que el sistema cierre la grabadora en segundo plano |
| Modificar los ajustes de audio | En uso | Encender el altavoz cuando activaste esa opción |
| Instalar paquetes | En uso | Abrir el instalador de Android para una actualización verificada |
| Biometría | Opcional | El bloqueo de la app |
| Bloqueo de activación (wake lock) | En uso | Mantener en marcha la tarea de subida |
| Internet y estado de la red | En uso | La copia y la comprobación de actualizaciones |
| Escritura en el almacenamiento, Android 9 y anteriores | En uso | Exportar a Descargas |

## La ayuda de accesibilidad {#the-accessibility-assist}

Está desactivada a menos que la actives en los ajustes de accesibilidad de Android, y vale la pena saber exactamente qué es. Es un servicio de accesibilidad de Android declarado, llamado **Ayuda para la grabación automática**. Recibe eventos de cambio de estado de las ventanas. Nada más. No puede obtener el contenido de las ventanas, leer lo que hay en tu pantalla, hacer gestos ni llegar al audio de llamadas que la plataforma no entrega. Existe para que CallVault siga disponible para las señales del estado de la llamada. Eso es todo lo que hace.

## Restricciones de batería {#battery-restrictions}

Algunos fabricantes detienen los servicios en segundo plano con tanta fuerza que se pierde una grabación. Permite la exención de batería cuando Configuración de captura la ofrezca, deja activada la notificación de grabación y, si el teléfono sigue restringiendo a CallVault, permítelo también en los ajustes de la app en Android.

## Da el siguiente paso {#complete-the-next-step}

Espera a ver **La captura está lista**, haz una llamada real y reprodúcela. [Grabar tus llamadas](/user-guide/recording) explica lo que probablemente oirás.
