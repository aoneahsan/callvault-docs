---
title: "El proceso de sincronización"
description: "Una grabación se puede usar al terminar la llamada. Cada pista se sube por su cuenta y reintenta; el teléfono no quita su copia sin verificar la suma."
sidebar_position: 1
topics: [arquitectura, proceso, máquina de estados, sincronización]
keywords: [sync pipeline, state machine, retry backoff, offline first pipeline]
---

# El proceso de sincronización

Una grabación se puede usar en cuanto termina la llamada. La copia ocurre después, en segundo plano, y cada paso se ve en una sola pantalla.

## Cómo avanza una grabación {#how-a-recording-moves}

```mermaid
stateDiagram-v2
    [*] --> RECORDED
    RECORDED --> PENDING_UPLOAD
    PENDING_UPLOAD --> UPLOADING
    UPLOADING --> UPLOADED
    UPLOADED --> SYNCING
    SYNCING --> SYNCED
    SYNCED --> [*]

    UPLOADING --> PENDING_UPLOAD: error pasajero, reintento con más espera
    SYNCING --> UPLOADED: error pasajero, reintento con más espera
```

Esos son los seis estados que CallVault almacena de verdad para una grabación, y se leen en orden. **Grabada** significa que el archivo está en el teléfono. **Pendiente de subir** significa que espera su turno. **Subida** significa que el audio llegó a los servidores de CallVault como archivo privado. **Sincronizada** significa que los detalles de la llamada también quedaron replicados y la grabación ya terminó su recorrido.

Nada de esto ocurre mientras la copia privada en la nube está desactivada. De forma predeterminada, las subidas usan Wi-Fi, y un ajuste en el mismo lugar permite usar datos móviles.

## Cada pista avanza por su cuenta {#each-track-moves-on-its-own}

Una llamada suele tener varias pistas, y el proceso trata cada una por separado. Una pista está pendiente de subir, luego subiendo, luego subida y luego sincronizada, y una pista que se detuvo del todo está **con error**. La grabación llega a Sincronizada cuando todas sus pistas llegaron, y por eso una llamada puede quedarse en Subiendo aunque una pista ya haya terminado.

## Reintentos y esperas {#retry-and-backoff}

Una conexión que se corta no te cuesta nada. Un problema breve del servidor, tampoco. La pista retrocede un paso y se reintenta con una espera cada vez mayor, con contadores separados para la parte de la subida y la de los detalles. Una conexión inestable suele resolverse sola sin que hagas nada.

## Qué se detiene y por qué {#what-stops-and-why}

Algunos errores no vale la pena reintentarlos para siempre. El más común es el tamaño: CallVault comprueba un archivo con el [tope de 100 MB por archivo](/user-guide/sync-backup#the-100-mb-per-file-cap) *antes* de empezar a subirlo, así que una grabación demasiado grande nunca se envía. Se queda en el teléfono con su motivo, y aparece en **Requiere atención**, dentro de [Estado de la copia y la sincronización](/user-guide/sync-backup#sync-health), que es una lista de esa pantalla y no un estado de la grabación. Solo se omite la copia en la nube; la grabación en sí está donde siempre estuvo. Lee el motivo antes de reintentar.

## Qué pasa con la copia del teléfono {#what-happens-to-the-phone-copy}

CallVault nunca quita una grabación del teléfono antes de que esa grabación esté sincronizada y se haya verificado su suma de verificación. Esa regla se cumple elijas lo que elijas en lo demás.

Lo que eliges es cuánto tiempo conserva el teléfono una copia después de eso, en **Configuración → Conservar archivos locales**:

- **Conservar todas las grabaciones en este dispositivo**, que nunca quita nada.
- **Quitar del dispositivo una vez sincronizadas**, la opción predeterminada.
- **Conservar 7 días después de sincronizar**.
- **Conservar 30 días después de sincronizar**.

## Dónde lo ves {#where-you-watch-it}

Abre **Configuración → Almacenamiento y sincronización → Estado de la copia y la sincronización**, que está junto al interruptor **Copia privada en la nube**. Muestra la cola, los reintentos, una fila por cada teléfono que usas y la lista **Requiere atención**, donde espera todo lo que se detuvo, cada cosa con su motivo.

## Da el siguiente paso {#complete-the-next-step}

[Copia privada en la nube](/user-guide/sync-backup) explica cómo activar el interruptor y lo que permite tu plan.
