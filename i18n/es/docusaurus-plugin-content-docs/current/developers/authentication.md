---
title: "Claves de acceso para la API de CallVault"
description: "Crea una clave de solo lectura, elige qué puede leer y cuándo deja de funcionar, envíala como token Bearer y vuelve a verla dentro de 10 minutos de iniciar sesión."
sidebar_label: Claves de acceso
sidebar_position: 2
topics: [desarrolladores, api, claves de acceso, seguridad]
keywords: [callvault access key, callvault api key, cv_pat, personal access token, show key again]
---

# Claves de acceso

**Una clave de acceso permite que tu propio script o herramienta lea tu cuenta de CallVault mediante la [API](/developers/api). Todas las claves son de solo lectura.** La creas en **Otras apps → Claves de acceso**, marcas lo que puede leer y la envías en el encabezado `Authorization` de cada solicitud.

## Crear una clave {#making-a-key}

1. Abre **Otras apps → Claves de acceso** en la app o en la [biblioteca web](https://callvault.aoneahsan.com/app/other-apps?tab=keys).
2. Elige **Crear una clave de acceso**.
3. Ponle un nombre que te diga dónde se usa, como “Script de copias en el NAS”.
4. En **Qué puede leer**, marca al menos una cosa. Los permisos están en [el resumen](/developers#what-they-can-read).
5. En **Deja de funcionar**, elige **Nunca**, **En 30 días**, **En 90 días** o **En un año**. Todas las claves son de solo lectura, así que se permite cualquiera de estas opciones. Una vida más corta es más segura.
6. Elige **Crear clave** y cópiala.

La clave se muestra completa una vez, ahí mismo. CallVault conserva solo un hash para reconocerla y una copia sellada para volver a mostrarla, y te avisa por correo de que se creó una clave.

Una clave es `cv_pat_`, 43 caracteres aleatorios, un guion bajo y una suma de verificación de ocho caracteres:

```text
cv_pat_7Hq2…_3a9f0c1e
```

`cv_pat_` y los cuatro caracteres siguientes son lo que muestra tu lista, para que distingas las claves sin revelar ninguna. Gracias a la suma de verificación, una clave mal escrita se rechaza antes de que CallVault la busque.

## Enviarla {#sending-it}

Copia la **Dirección de la API** desde [Otras apps → Claves de acceso](https://callvault.aoneahsan.com/app/other-apps?tab=keys), donde creas la clave. Los ejemplos de estas páginas guardan esa dirección en `CALLVAULT_API`:

```bash
export CALLVAULT_API="paste the API address here"
```

Pon la clave en el encabezado `Authorization` como token Bearer:

```bash
curl "$CALLVAULT_API/recordings" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

Guárdala en un equipo que controles, en una variable de entorno o un almacén de secretos, nunca en una página web ni en un repositorio compartido. Quien la tenga lee lo que marcaste hasta que deje de funcionar o la desactives.

## Comprobar qué puede hacer una clave {#checking-what-a-key-can-do}

`GET /token` responde con los datos de la propia clave y cuenta como una solicitud:

```bash
curl "$CALLVAULT_API/token" \
  -H "Authorization: Bearer $CALLVAULT_KEY"
```

```json
{
  "data": {
    "kind": "pat",
    "user_id": "9c2d5e7a-1b3f-4c8d-a6e2-0f4b7d9c1a35",
    "client_id": null,
    "scopes": ["notes:read", "recordings:read"]
  }
}
```

## Volver a ver una clave: la regla de los 10 minutos {#showing-a-key-again-the-10-minute-rule}

Puedes ver otra vez una clave con **Volver a mostrar**, pero solo dentro de los 10 minutos posteriores a iniciar sesión. Si iniciaste sesión hace más tiempo, CallVault te pide hacerlo una vez más y te lleva directamente de vuelta a la clave.

Con el [inicio de sesión en dos pasos](/developers/two-step-sign-in) activado, ese inicio de sesión reciente debe incluir un código de tu app de autenticación. Hay dos cosas que nunca muestran una clave, a propósito:

- **Un teléfono o navegador recordado.** Se salta el código en los inicios de sesión comunes, no para mostrar un secreto.
- **Un código de recuperación.** Te deja entrar en tu cuenta para que puedas configurar un teléfono nuevo. No muestra claves ni secretos de webhooks.

La regla existe porque una sesión que otra persona encontró abierta en una computadora compartida no debería bastar para leer todas tus claves.

## Reemplazar una clave {#replacing-a-key}

**Reemplazar** crea una clave nueva con el mismo nombre y los mismos permisos. La anterior sigue funcionando 24 horas, para que puedas poner la nueva en tu script sin interrupción, y después deja de funcionar. Una clave que nunca deja de funcionar recibe un reemplazo que tampoco deja de funcionar; una clave con fecha final recibe un reemplazo que deja de funcionar en 90 días.

## Desactivar una clave {#turning-a-key-off}

**Desactivar** termina una clave de inmediato. La siguiente solicitud con ella se rechaza con `invalid_token`, y cualquier enlace de audio que haya pedido también deja de funcionar.

## Límites {#limits}

Tu plan define cuántas claves puedes tener a la vez: 5 en Free, 25 en Pro, 50 en Family. En el límite, **Crear una clave de acceso** te lo dice; desactiva una para crear otra. Las solicitudes de todas las claves comparten la cuota diaria de tu plan, descrita en [el resumen](/developers#limits-on-each-plan).
