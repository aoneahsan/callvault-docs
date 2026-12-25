---
title: "Comprobar una licencia de CallVault"
description: "Cómo comprobar que un CallVault de marca blanca tiene licencia, por su clave o por el dominio donde funciona, qué significa cada respuesta y quién lo verifica."
sidebar_position: 5
topics: [marca blanca, licencias]
keywords: [verify white label licence, callvault licence check]
---

# Comprobar una licencia de CallVault

Abre la [página de comprobación de licencias](https://callvault.aoneahsan.com/verify-license) y escribe una clave de licencia o un dominio. La verificación la hace nuestro servicio de licencias.

## Por clave {#by-key}

Una clave empieza con `CALLVAULT-WL-`. La respuesta es una de estas:

| Respuesta | Significado |
|---|---|
| Válida | La licencia está activa; la página muestra a nombre de quién está, sus dominios y la fecha en que terminan las actualizaciones |
| En espera de la configuración | Emitida y pagada; el despliegue aún no está terminado |
| Revocada | La licencia ya no cubre ningún despliegue |
| No encontrada | Ninguna licencia de CallVault tiene esta clave |

## Por dominio {#by-domain}

El servicio lee `https://<domain>/.well-known/callvault-white-label-license.json` y comprueba la clave que indica. Informa si el dominio usa un CallVault con licencia, ofrece una licencia de otro dominio, ofrece una licencia revocada o no ofrece ningún archivo de licencia.

## Dentro de la app {#inside-the-app}

Una versión de marca blanca comprueba su propia licencia una vez al iniciarse y otra vez cuando vuelve al primer plano, nunca con un temporizador. Si la licencia está revocada o no cubre el dominio de esa versión, la app muestra “Esta licencia no está activa” con un enlace a esta comprobación. No se elimina nada del teléfono, y un teléfono sin conexión sigue funcionando.

## Relacionado {#related}

- [Cómo se configura un CallVault de marca blanca](./setup.md), incluido dónde se ofrece el archivo de licencia.
- [Lo que preguntan las empresas antes de obtener una licencia de CallVault](./faq.md).
- [Resumen de marca blanca y licencias](./index.md).
