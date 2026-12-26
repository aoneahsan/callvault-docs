---
title: "CallVault para desarrolladores"
description: "Qué pueden leer de tu cuenta de CallVault tu propio script, un asistente como Claude o ChatGPT, o tu servidor, y qué permite cada plan. Todo de solo lectura."
sidebar_label: Resumen
sidebar_position: 1
slug: /developers
topics: [desarrolladores, api, mcp, webhooks, dos pasos]
keywords: [callvault api, callvault mcp, call recorder api, callvault webhooks, call recording claude]
---

# CallVault para desarrolladores

**Un script con una clave de acceso, un asistente de IA que conectes o tu propio servidor pueden leer partes de tu cuenta de CallVault. Ninguno puede cambiar ni eliminar nada.** Leen los detalles de las grabaciones, tus propias notas, tu plan y tu grupo familiar y, solo si lo marcas, un enlace de descarga de 10 minutos a una de tus propias grabaciones. Los nombres de contacto y los números de teléfono nunca salen de CallVault.

Cada uno se configura en **Otras apps**:

- **App de Android:** Configuración → Privacidad y seguridad → Otras apps. La app para Android lo incluye desde la versión 1.8.
- **Biblioteca web:** [Otras apps](https://callvault.aoneahsan.com/app/other-apps) en la barra lateral de una pantalla ancha, o la fila **Otras apps** de la pestaña Perfil en una angosta.

Ambas muestran la misma lista. Una clave que desactivas en el teléfono también queda desactivada en el navegador.

## Tres formas de entrar {#three-ways-in}

| Quieres | Usa | Página |
|---|---|---|
| Que un script, una tarea de copias o una hoja de cálculo lea tus grabaciones | Una clave de acceso y la API REST | [Claves de acceso](/developers/authentication), [La API](/developers/api) |
| Preguntarles a Claude, ChatGPT, Claude Code o Cursor por tus llamadas | Un asistente conectado por MCP | [Asistentes](/developers/assistants) |
| Que tu servidor se entere en el momento en que llega una grabación | Una dirección de webhook | [Webhooks](/developers/webhooks) |

Cada uno actúa en tu nombre y ve solo tu propia cuenta, y solo las partes que marcaste para él. Las reglas a nivel de fila de tu cuenta deciden cada respuesta, las mismas reglas con las que funciona la app.

## Lo que pueden leer {#what-they-can-read}

Marcas cada cosa por separado al crear una clave o conectar un asistente.

| Casilla | Permiso | Qué lee |
|---|---|---|
| Detalles de las grabaciones | `recordings:read` | Título, fecha, duración y etiquetas. El título se forma con la dirección y la hora, en inglés, como “Incoming call, 20 Nov, 16:42” (llamada entrante). Las etiquetas son `phone_call` o `microphone`, `starred` y el teléfono en el que se grabó. |
| Tus notas | `notes:read` | El texto de una nota que dictaste o escribiste en una de tus propias grabaciones. |
| Descargas de audio | `audio:read` | Un enlace que descarga una de tus propias grabaciones y deja de funcionar a los 10 minutos. |
| Plan y uso | `account:read` | Tu plan, sus límites y cuánto llevas usado. |
| Grupo familiar | `household:read` | Su nombre, tu rol y cuántos lugares están en uso. |

:::warning El audio es la llamada entera
Un archivo de audio es la llamada tal como se grabó, incluida la voz de la otra persona. Marca **Descargas de audio** solo para una app en la que confíes. En la página de consentimiento está desactivado a menos que lo marques.
:::

El audio existe fuera del teléfono solo para las grabaciones que terminaron de subirse a la [copia privada en la nube](/user-guide/sync-backup). Con la copia desactivada, una app externa puede leer los detalles y las notas de lo que copiaste antes, y nada de audio.

## A lo que nunca pueden llegar {#what-they-can-never-reach}

- Cambiar o eliminar algo: grabaciones, notas, etiquetas, tu plan, tu grupo familiar o tus ajustes.
- Tus contactos. Los nombres y los números de teléfono se quedan con tus grabaciones en CallVault y nunca se envían fuera.
- Las grabaciones de otras personas de tu grupo familiar.
- Tus claves, los secretos de tus webhooks, tus códigos de recuperación y tus ajustes de los dos pasos.
- La cuenta de otra persona o las páginas de administración.

## Las direcciones {#the-addresses}

| Qué | Dirección |
|---|---|
| API REST | Copia la **Dirección de la API** desde [Otras apps → Claves de acceso](https://callvault.aoneahsan.com/app/other-apps?tab=keys) |
| Documento OpenAPI 3.1 | La dirección de la API seguida de `/openapi.json`, o de `/openapi.md` para Markdown |
| Servidor MCP para asistentes | Cópiala desde [Otras apps → Asistentes](https://callvault.aoneahsan.com/app/other-apps?tab=assistants) |
| Página de consentimiento | `https://callvault.aoneahsan.com/oauth/consent` (un asistente la abre por ti) |

Las dos direcciones de OpenAPI responden sin clave, así que un generador de código o un agente puede leerlas directamente.

## Límites de cada plan {#limits-on-each-plan}

| Plan | Claves de acceso a la vez | Solicitudes al día | Direcciones de webhook | Asistentes conectados |
|---|---|---|---|---|
| Free | 5 | 5,000 | 3 | 3 |
| Pro | 25 | 50,000 | 20 | 10 |
| Family | 50 | 100,000 | 40 | 25 |

Los límites de Family se aplican a la cuenta propia de cada integrante. Las solicitudes al día suman todas las claves y todos los asistentes de tu cuenta, y se reinician a medianoche UTC. Aparte, cada clave o asistente puede hacer 120 solicitudes por minuto, lo que evita que un bucle fuera de control gaste el día en unos segundos. **Otras apps → Uso** muestra cómo vas. Los planes en sí están en [Planes y Family](/user-guide/plans-and-family).

## Inicio de sesión en dos pasos {#two-step-sign-in}

Sin esto, cualquiera que pueda entrar en tu cuenta de Google podría crear una clave. El [inicio de sesión en dos pasos](/developers/two-step-sign-in) agrega un código de seis dígitos de una app de autenticación y, con él activado, volver a mostrar una clave siempre requiere un código nuevo.

## Cada cambio se avisa por correo {#every-change-is-emailed}

CallVault te envía un correo cuando se crea una clave, cuando se conecta un asistente, cuando los dos pasos se activan o se desactivan, cuando se usa un código de recuperación y cuando una dirección de webhook se desactiva después de fallar. Cada correo indica de dónde vino el cambio, como “la app CallVault en un teléfono Android”, así que uno que no hiciste tú salta a la vista.

Cómo se almacenan, se sincronizan y se protegen los datos que leen estas claves y asistentes está en [la sección de arquitectura de CallVault](/architecture).
