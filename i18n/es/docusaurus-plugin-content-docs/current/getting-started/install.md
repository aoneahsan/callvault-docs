---
title: "Instalar CallVault"
description: "Instala CallVault en Android 8.0 o posterior: descarga el APK firmado, comprueba su SHA-256, completa Configuración de captura y prueba con una llamada real."
sidebar_position: 1
topics: [instalación, apk, android, actualizaciones]
keywords: [install apk android, sideload call recorder, verify sha256 apk, update sideloaded app]
---

# Instalar CallVault

Descarga el APK firmado de la página de versiones de CallVault, permite que tu navegador instale apps y abre el archivo. CallVault no está en Google Play. Es un APK firmado que descargas desde el sitio web de CallVault. Necesitas un teléfono con Android 8.0 o posterior.

La versión 1.4.0 es preliminar, para pruebas en dispositivos; el botón de descarga del sitio web aparece cuando una versión se marca como estable y, hasta entonces, toma el APK de la página de versiones que se indica abajo.

:::note
Las leyes sobre grabación varían; eres responsable de obtener el consentimiento que se exija donde estés. Esto es información general, no asesoría legal.
:::

## Obtén el APK {#get-the-apk}

1. Abre la [página pública de versiones](https://github.com/aoneahsan/callvault-docs/releases).
2. Descarga el APK de la versión más reciente. El nombre del archivo contiene la fecha y la hora de compilación y la versión.
3. Descarga el archivo `SHA256SUMS` de la misma versión.

## Comprueba lo que descargaste {#check-what-you-downloaded}

Ejecuta esto donde quedó la descarga:

```bash
sha256sum callvault-*.apk
```

Compara el resumen que muestra con la línea de tu archivo en `SHA256SUMS`. O coinciden, o descargaste algo que no es la versión publicada. Si no coinciden, no lo instales. Descárgalo de nuevo.

## Instálalo {#install-it}

1. Abre el APK.
2. Permite que tu navegador o tu app de archivos instale apps cuando Android lo pregunte.
3. Confirma la instalación.

## La primera vez {#first-run}

Abre CallVault y completa **Configuración de captura**. Muestra el micrófono, el estado del teléfono y las notificaciones en **Acceso obligatorio**, cada uno con **Permitido** o **Falta algo**, mientras que la exención de batería y la ayuda de accesibilidad opcional están aparte. Permite todo lo que diga **Falta algo** y luego lee la línea de estado de abajo: dice **La captura está lista** o **La configuración está incompleta**.

Espera a ver **La captura está lista** antes de confiarle a CallVault algo importante. Después haz una llamada real y reprodúcela. Esa prueba es la única forma honesta de saber lo que te da tu teléfono.

## ¿Cómo actualizo CallVault? {#how-do-i-update-callvault}

CallVault se actualiza desde la versión publicada en el sitio web. Consulta la política de versiones, descarga el APK, comprueba el tamaño del archivo, su SHA-256, el código y el nombre de la versión con esa política, y confirma que el nombre de paquete y el certificado de firma coinciden con los de la app ya instalada. Solo entonces abre el instalador de Android. Nada se instala a tus espaldas. Si falla una comprobación, la descarga se descarta y no se instala nada; el método manual de abajo sigue funcionando y, si ninguno de los dos instala, [escríbenos](https://callvault.aoneahsan.com/about-developer#contact). Android pregunta una vez si CallVault puede instalar apps, y ese único permiso es lo que necesita el actualizador.

La pantalla de actualización indica la versión, el archivo y su tamaño, con **Descargar APK verificado** y **Ver las novedades de la versión**.

Cuando una versión pasa a ser obligatoria, las grabaciones nuevas se ponen en pausa en cuanto el teléfono se entera, y la biblioteca se puede seguir consultando hasta que la instales. Sin conexión no se pausa nada: el teléfono sigue grabando 14 días de forma predeterminada (un administrador puede fijar de 1 a 30), contados desde su última comprobación verificada, y pasado ese plazo pone en pausa las grabaciones nuevas hasta que se conecte una vez. Una caída del servidor nunca consume esos días.

¿Prefieres hacerlo tú? Descarga el APK más reciente de la página de versiones y vuelve a comprobar su SHA-256. Luego ábrelo igual que la primera vez. Android reemplaza una app ya instalada solo cuando el certificado de firma del APK nuevo coincide con el de la instalada, y esa es la misma regla que aplica el actualizador al comprobar la firma.

## Qué hacer después {#what-to-do-next}

Lee [Permisos y primeros ajustes](/getting-started/permissions), que explica qué pide cada elemento de Configuración de captura.

¿Te atascas más adelante? [La sección de referencia de CallVault](/reference) tiene las preguntas frecuentes y la solución de problemas.
