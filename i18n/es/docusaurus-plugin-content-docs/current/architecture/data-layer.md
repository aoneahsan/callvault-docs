---
title: "Capa de datos: primero la base de datos del teléfono"
title_meta: "Capa de datos en el teléfono"
description: "La base de datos del teléfono es la fuente de verdad de CallVault. Con la copia activada, cada grabación y sus detalles se guardan también en archivos privados."
sidebar_position: 2
topics: [arquitectura, datos, sqlite, almacenamiento, copia]
keywords: [callvault data model, drift sqlite, where are recordings stored, private cloud backup]
sidebar_label: Capa de datos
---

# Capa de datos

CallVault guarda tus grabaciones en dos lugares como máximo, y el segundo es opcional.

```mermaid
flowchart LR
    A["Teléfono<br/>base de datos SQLite local<br/><i>fuente de verdad</i>"] -->|detalles de la llamada| B["Servidores de CallVault<br/>limitado a tu cuenta<br/><i>quién, cuándo, cuánto duró</i>"]
    A -->|archivo de audio| C["Servidores de CallVault<br/>archivos privados<br/><i>la grabación</i>"]
    B -.->|tus propias filas| D["Biblioteca web"]
    C -.->|reproduce lo que copiaste| D
```

## En el teléfono, la fuente de verdad {#on-the-phone-the-source-of-truth}

El teléfono tiene una base de datos SQLite local, y esa es la copia que manda. Una grabación se crea ahí, una nota o un favorito se escribe primero ahí, y toda la biblioteca sigue funcionando sin ninguna conexión de red. Contiene los detalles de cada llamada: el número, la dirección, cuándo empezó, cuánto duró, qué SIM la atendió, el formato de audio y el tamaño del archivo, además de tus notas y favoritos, y un pequeño almacén de ajustes para cosas como la apariencia, el idioma y la preferencia de subir solo con Wi-Fi. También se almacena un nombre de contacto cuando una grabación importada traía uno; CallVault nunca lee tu libreta de contactos.

Quien no tiene cuenta nunca pasa de este punto. Hasta 100 grabaciones se quedan en el teléfono sin una cuenta, y al llegar a 100 las grabaciones nuevas se ponen en pausa, mientras que todo lo que ya está ahí se puede seguir reproduciendo, buscando y exportando. Iniciar sesión con Google quita el límite de cantidad.

## Los detalles de la llamada, con la copia activada {#the-call-details-once-backup-is-on}

Los detalles de cada grabación se replican en los servidores de CallVault, limitados a tu cuenta. Ahí no hay audio. Son solo los datos de una llamada, que ya son delicados por sí mismos, así que están limitados a la cuenta igual que el audio.

## El audio, con la copia activada {#the-audio-once-backup-is-on}

Los archivos de audio van a los servidores de CallVault como archivos privados a los que solo pueden acceder tú y un administrador de CallVault. No hay enlaces públicos a ninguno. CallVault comprueba cada archivo con el [tope de 100 MB por archivo](/user-guide/sync-backup#the-100-mb-per-file-cap) antes de subirlo, y elimina el archivo almacenado cuando eliminas la grabación de todas partes. Tu uso de la nube se suma a partir de lo que está almacenado de verdad, así que el espacio vuelve en la siguiente lectura.

## Por qué la separación {#why-the-split}

Mantener el audio aparte de los detalles de la llamada permite que la biblioteca web funcione solo con la copia en la nube, mientras el teléfono conserva la copia sin conexión, que es la que manda. Consulta [el proceso de sincronización](/architecture/pipeline) para ver cómo pasa una grabación de un lugar al otro.

## Da el siguiente paso {#complete-the-next-step}

Lee [Copia privada en la nube](/user-guide/sync-backup) para saber qué limita tu plan, o [Seguridad y privacidad](/architecture/security-privacy) para saber quién puede acceder a qué.
