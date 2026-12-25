---
title: "Planes y versiones"
description: "Para administradores de CallVault: publicar una versión con sus archivos de GitHub, la política de actualización, los límites, las asignaciones y la auditoría."
sidebar_position: 4
topics: [administración, versiones, planes, auditoría]
keywords: [callvault admin releases, plan limits, grant provenance, audit log]
---

# Planes y versiones

Cada teléfono lee la política de versiones que defines aquí, y cada cuenta recibe los límites que defines aquí. Estas pantallas son solo para administradores y se abren desde la barra lateral de administración. El servidor rechaza cualquier escritura de otra persona, y cada escritura queda en el registro de auditoría.

## Publicar una versión {#publish-a-release}

1. Abre **Administración · Versiones**.
2. Llena **Publicar una versión** con los datos de la versión en GitHub y su `SHA256SUMS`: nombre de la versión, código de la versión, URL de descarga, SHA-256, SHA-256 del certificado de firma y tamaño en bytes.
3. Pon el canal en **Preliminar (pruebas en dispositivos)** o **Estable**.
4. Selecciona **Publicar fila de versión**.

[El actualizador](/getting-started/install#how-do-i-update-callvault) rechaza cualquier APK cuyo hash, código de versión o firmante no coincida con esa fila, o cuyo nombre de paquete no coincida con el de la app instalada, así que publica la fila a partir de los archivos de la versión y no de memoria. Un código de versión es único dentro de su canal. Las filas nunca se eliminan por la API, así que retira una deshabilitándola, lo que la saca de la política de inmediato.

## Definir la política de versiones {#set-the-release-policy}

**Política de versiones** es lo que se le dice a cada teléfono. Contiene la versión más reciente, el código de versión mínimo compatible, la fecha a partir de la cual es obligatoria, el margen sin conexión en días (de 1 a 30, 14 de forma predeterminada), el intervalo de comprobación en horas (de 1 a 168, 24 de forma predeterminada) y si la política está habilitada.

Un teléfono por debajo del mínimo entra en un modo de solo actualización. Su biblioteca se puede seguir consultando y las grabaciones nuevas se ponen en pausa hasta que se instale la actualización, y el teléfono lo dice en pantalla en lugar de quedarse callado. Baja el margen solo si hay una razón: es lo que separa a alguien que está de viaje de una grabadora en pausa.

## Cambiar lo que incluye un plan {#change-what-a-plan-includes}

1. Abre **Administración · Planes**.
2. Llena **Crear un plan**: id del plan, nombre visible, precio al mes, precio al año, almacenamiento en la nube en GB, por grabación en MB, objetos, subidas por hora.
3. Selecciona **Guardar plan**.

El id del plan es la clave que no se puede cambiar. [Los cuatro límites](/user-guide/plans-and-family) de la fila son los que aplica el servidor, y por eso aumentar uno es un cambio de administración y no una versión nueva.

## Dar a una cuenta un plan o un límite {#give-one-account-a-plan-or-a-limit}

1. **Cambiar el plan de un usuario** pide la cuenta, el plan, la fecha final y una nota que aparece en el origen.
2. **Ajustar los límites de un usuario** pide el almacenamiento en la nube y las subidas por hora de esa única cuenta, con un motivo; un campo vacío conserva el valor del plan.
3. **Origen de la asignación** muestra de dónde salió el plan actual de la cuenta.

Las asignaciones del mismo plan extienden y nunca acortan. Una renovación con una fecha final anterior deja vigente la posterior. Family se asigna con un número de lugares: nunca menos de 3, y nunca menos que los integrantes que ya están en el grupo familiar.

## Leer el uso de la nube {#read-cloud-usage}

**Administración · Uso de la nube** muestra el audio almacenado de todas las cuentas y después una fila por cuenta con el límite efectivo, una vez aplicados su plan y cualquier ajuste. **Ajustar límites** abre la página de planes con esa cuenta ya seleccionada.

## Audio antiguo {#legacy-audio}

Aquí no hay nada que hacer. **Migrar audio antiguo**, en la pestaña **Administración · Uso de la nube**, trabaja en lotes de hasta 50 entre todas las cuentas: copia cada archivo al almacenamiento privado, verifica la suma de verificación, elimina el archivo público y borra el enlace público anterior. La migración se ejecutó el 17 de septiembre de 2026, y no queda ningún archivo de grabación público.

## Leer el registro de auditoría {#read-the-audit-log}

En **Administración · Registro de auditoría** solo se puede agregar. Cada escritura con privilegios agrega una fila con quién la hizo, la acción, el objetivo y los valores de antes y después, y nada de lo que hay ahí se puede editar ni quitar.
