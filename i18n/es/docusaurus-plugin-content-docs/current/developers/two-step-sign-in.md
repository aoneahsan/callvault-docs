---
title: "Inicio de sesión en dos pasos"
description: "Activa los dos pasos en CallVault: un código de seis dígitos después de Google, diez códigos de recuperación de un solo uso y un dispositivo recordado siete días."
sidebar_label: Inicio de sesión en dos pasos
sidebar_position: 6
topics: [desarrolladores, seguridad, dos pasos, mfa, códigos de recuperación]
keywords: [callvault two-step sign-in, callvault 2fa, authenticator app callvault, recovery codes, lost phone two-step]
---

# Inicio de sesión en dos pasos

**Con el inicio de sesión en dos pasos activado, CallVault pide un código de seis dígitos de una app de autenticación, además de tu cuenta de Google. Quien entre en tu cuenta de Google sigue sin poder abrir tus grabaciones.** Es opcional para todos, y obligatorio para el propio equipo de CallVault.

Está en **Seguridad**: en el teléfono, en Configuración → Privacidad y seguridad → Seguridad; en la [biblioteca web](https://callvault.aoneahsan.com/app/security), en la barra lateral, o en la fila **Seguridad** de la pestaña Perfil en una pantalla angosta. Ambos muestran los mismos ajustes. La app para Android lo incluye desde la versión 1.8.

## Configurarlo {#setting-it-up}

1. Abre **Seguridad** y elige **Configurar el inicio de sesión en dos pasos**.
2. Agrega CallVault a tu app de autenticación. Sirve Google Authenticator, Microsoft Authenticator, 1Password o cualquier app que muestre códigos de seis dígitos.
   - **En el teléfono,** **Abrir en la app de autenticación** lo agrega directamente, o escanea el código QR desde otro dispositivo.
   - **En la biblioteca web,** escanea el código QR con tu teléfono. Si la cámara no lo lee, escribe en la app la clave que aparece debajo.
3. Escribe el código de seis dígitos que muestra y elige **Activar los dos pasos**. Los códigos cambian cada 30 segundos; escribe el que se ve en ese momento.
4. Guarda tus **diez códigos de recuperación**: copia los diez o descárgalos como `callvault-recovery-codes.txt`. Se muestran ahora y nunca más, así que guárdalos en un lugar que no sea este teléfono. Marca **Guardé estos códigos en un lugar seguro** y luego **Terminar**.

Los dos pasos quedan activados cuando se crean los códigos, y CallVault te avisa por correo de que se activaron.

## Iniciar sesión {#signing-in}

Después de iniciar sesión con Google, CallVault pide el código de seis dígitos de tu app de autenticación, tanto en el teléfono como en el navegador. Escríbelo y elige **Continuar**.

## Recordar un teléfono o navegador durante siete días {#remembering-a-phone-or-browser-for-seven-days}

Debajo del código hay una casilla: **Recordar este teléfono durante 7 días** en la app, **Recordar este navegador durante 7 días** en la biblioteca web. Siempre aparece sin marcar. Déjala así en un dispositivo compartido.

Si la marcas, ese teléfono o navegador se salta el código al iniciar sesión durante siete días desde ese momento. Volver a iniciar sesión no extiende el plazo; a los siete días lo pide una vez más. Hay tres cosas que siguen pidiendo un código en un dispositivo recordado:

- volver a mostrar una [clave de acceso](/developers/authentication) o el secreto de un webhook;
- las páginas de administración;
- desactivar los dos pasos o crear códigos de recuperación nuevos.

Un navegador recordado puede **Permitir** un asistente en la [página de consentimiento](/developers/assistants#the-page-that-asks-you) sin un código, porque un asistente solo puede leer.

**Seguridad → Teléfonos y navegadores recordados** muestra cada uno con el día en que deja de recordarse. **Olvidar** termina uno; **Olvidar todos** termina todos. Cerrar sesión en un teléfono o navegador recordado también hace que se olvide.

## Códigos de recuperación {#recovery-codes}

Cada uno de los diez códigos te permite iniciar sesión una vez en lugar del código de seis dígitos: elige **Usar un código de recuperación** y escríbelo, con o sin el guion. **Seguridad** muestra cuántos quedan y te avisa cuando te quedan pocos. **Crear códigos de recuperación nuevos** reemplaza el conjunto entero; pide un código de tu app de autenticación y un inicio de sesión de los últimos 10 minutos, y los códigos anteriores dejan de funcionar en cuanto aparecen los nuevos.

Cuando se usa uno, recibes un correo, así que un código que no usaste tú salta a la vista.

## Si pierdes tu teléfono {#if-you-lose-your-phone}

1. Inicia sesión con Google, elige **Usar un código de recuperación** y escribe uno de tus códigos. Los dos pasos siguen activados.
2. De inmediato, abre **Seguridad** y elige **Cambié de teléfono**. Tienes 10 minutos después del código de recuperación para empezar.
3. Agrega CallVault a la app de autenticación de tu teléfono nuevo y escribe su código. Los códigos del teléfono anterior dejan de funcionar cuando se confirma el nuevo.

Un inicio de sesión con código de recuperación dura 12 horas y permite menos que uno normal: no puede mostrar claves ni secretos de webhooks, y no puede abrir las páginas de administración. Al configurar el teléfono nuevo vuelves a tener un inicio de sesión completo.

## Si pierdes tu teléfono y tus códigos de recuperación {#if-you-lose-your-phone-and-your-recovery-codes}

[Escríbenos](https://callvault.aoneahsan.com/about-developer#contact) desde la dirección de tu cuenta de CallVault. Cuando hayamos comprobado que de verdad eres tú, un administrador de CallVault restablece tu inicio de sesión en dos pasos: desactiva los dos pasos, elimina tus códigos de recuperación y olvida tus teléfonos y navegadores recordados. Recibes un correo cuando está hecho, y puedes configurarlo de nuevo con tu teléfono nuevo.

Los dos pasos de un administrador nunca se restablecen así; solo puede restablecerlos el propietario, en el servidor.

## Desactivarlo {#turning-it-off}

**Desactivar los dos pasos** pide un código de tu app de autenticación, y debes haber iniciado sesión en los últimos 10 minutos. Después, para iniciar sesión basta tu cuenta de Google, tus códigos de recuperación se eliminan y los teléfonos y navegadores recordados se olvidan. CallVault te avisa del cambio por correo.

Las cuentas del equipo no pueden desactivarlo: las páginas de administración siguen bloqueadas hasta que los dos pasos estén activados.

## Inicios de sesión recientes {#recent-sign-ins}

**Seguridad → Inicios de sesión recientes** muestra dónde inició sesión tu cuenta y cómo: con Google, con Google y un código, o con Google y un código de recuperación. **Cerrar sesión en todos los demás lugares** termina todas las demás sesiones y conserva esta.
