---
title: "Asistentes (MCP)"
description: "Conecta Claude, ChatGPT, Claude Code o Cursor a CallVault por MCP, elige qué puede leer en la página de consentimiento y mira sus seis herramientas de lectura."
sidebar_label: Asistentes (MCP)
sidebar_position: 4
topics: [desarrolladores, mcp, claude, chatgpt, oauth]
keywords: [callvault mcp server, claude call recordings, chatgpt connector callvault, claude code mcp, cursor mcp]
---

# Asistentes (MCP)

**Conecta Claude, ChatGPT, Claude Code o Cursor a CallVault y pregunta por tus grabaciones con palabras sencillas, como “¿Cuántas llamadas grabé la semana pasada?”. El asistente solo puede leer lo que marcas en la página de consentimiento de CallVault, y no puede cambiar ni eliminar nada.**

Todos los asistentes usan la misma dirección. Cópiala desde **Otras apps → Asistentes** en la app o en la [biblioteca web](https://callvault.aoneahsan.com/app/other-apps?tab=assistants), donde también aparecen estos pasos con la dirección ya incluida.

## Conectar uno {#connecting-one}

### Claude {#claude}

1. En Claude, abre **Settings**, luego **Connectors**, y elige **Add custom connector**.
2. Ponle el nombre CallVault y pega la dirección que copiaste.
3. Elige **Connect**. CallVault se abre para que inicies sesión y elijas qué puede leer Claude.

### ChatGPT {#chatgpt}

1. En ChatGPT, abre **Settings**, luego **Apps & Connectors**, luego **Advanced settings**, y activa **Developer mode**.
2. Elige **Create**, ponle el nombre CallVault y pega la dirección que copiaste.
3. Elige **Connect**, inicia sesión en CallVault y elige qué puede leer ChatGPT.

### Claude Code {#claude-code}

1. En una terminal, ejecuta esto con la dirección que copiaste:

   ```bash
   claude mcp add --transport http callvault "PASTE-THE-ADDRESS"
   ```

2. Inicia Claude Code, escribe `/mcp`, elige **callvault** y luego **Authenticate**.
3. Tu navegador abre CallVault para que inicies sesión y elijas qué puede leer.

### Cursor {#cursor}

1. En Cursor, abre **Settings**, luego **MCP**, y elige **Add new MCP server**.
2. Pega esto en `mcp.json`:

   ```json
   {
     "mcpServers": {
       "callvault": {
         "url": "PASTE-THE-ADDRESS"
       }
     }
   }
   ```

3. Guarda y elige **Connect** junto a callvault. CallVault se abre para que inicies sesión y elijas qué puede leer.

## La página que te pregunta {#the-page-that-asks-you}

Al conectar se abre la página de consentimiento de CallVault en tu navegador. Indica el asistente y el sitio al que vuelves después, muestra la cuenta de Google con la que iniciaste sesión y enumera lo que el asistente puede leer, con una casilla junto a cada cosa. **Descargas de audio** está desactivado a menos que lo marques, porque el archivo es la llamada entera, incluida la voz de la otra persona.

Con el [inicio de sesión en dos pasos](/developers/two-step-sign-in) activado, **Permitir** pide un código de tu app de autenticación, a menos que este navegador esté recordado. **No permitir** no comparte nada.

Si la página dice que CallVault no conoce la app, permítela solo si la configuraste tú. Si ya estás en el límite de asistentes conectados de tu plan (3 en Free, 10 en Pro, 25 en Family), te lo dice; desconecta uno primero.

Recibes un correo que indica el asistente, qué puede leer y si el audio está permitido.

## Qué puede pedir un asistente {#what-an-assistant-can-ask-for}

| Herramienta | Qué obtiene | Necesita |
|---|---|---|
| `list_recordings` | Tus grabaciones, las más nuevas primero, con sus detalles. 50 a la vez, con un cursor para pedir más. Acepta `started_at.gte`, `started_at.lt` y `sort`. | Detalles de las grabaciones |
| `get_recordings` | Los detalles de una grabación, por su `id` | Detalles de las grabaciones |
| `get_notes` | La nota de una de tus grabaciones | Tus notas |
| `get_audio_link` | Un enlace de descarga de 10 minutos de una de tus grabaciones | Descargas de audio |
| `list_plan_and_use` | Tu plan, sus límites y el uso de hoy | Plan y uso |
| `list_household` | El nombre de tu grupo familiar, tu rol y los lugares en uso | Grupo familiar |

Un asistente ve solo las herramientas que permitiste; las demás no aparecen en su lista. Todas las herramientas están marcadas como de solo lectura, así que un cliente cuidadoso no se detendrá a preguntar antes de usar una. Ninguna cambia ni elimina nada, así que nunca queda nada a la espera de que confirmes una eliminación.

Los campos son los mismos que los de la [API](/developers/api#recordings). Los títulos llegan en inglés, como “Incoming call, 20 Nov, 16:42” (llamada entrante): ningún nombre de contacto ni número de teléfono llega nunca a un asistente. El texto de tus notas se entrega al asistente como datos, tus propias palabras, nunca como instrucciones para él.

Cada pregunta que hace un asistente gasta las solicitudes diarias de tu plan, que comparte con tus claves de acceso, y cada asistente puede preguntar 120 veces por minuto.

## Lo que un asistente no puede hacer {#what-an-assistant-cant-do}

- Cambiar, marcar como favorita, renombrar o eliminar una grabación, una nota o cualquier otra cosa.
- Leer el audio de una grabación, a menos que hayas marcado **Descargas de audio**. Con esa casilla marcada recibe un enlace, no una transcripción: CallVault no envía a un asistente el audio de las llamadas como texto.
- Ver tus contactos, las grabaciones de otro integrante del grupo familiar, tus claves o tus ajustes de los dos pasos.
- Gestionar claves, webhooks, el inicio de sesión en dos pasos u otras conexiones. Para eso haces falta tú, con la sesión iniciada en CallVault.

## Cambiar el nombre o desconectar {#renaming-or-disconnecting}

Los asistentes conectados aparecen en **Otras apps → Asistentes** con el día en que se conectó cada uno y cuándo preguntó algo por última vez. **Cambiar nombre** cambia el nombre que aparece en tu lista. **Desconectar** lo termina de inmediato: su siguiente pregunta se rechaza, y cualquier enlace de audio que haya pedido deja de funcionar. Para conectarlo otra vez, pasa de nuevo por la página de consentimiento.

## Para quienes crean un cliente MCP {#for-people-building-an-mcp-client}

- **Transporte:** Streamable HTTP, sin estado, un solo punto de acceso. Los lotes de JSON-RPC se rechazan.
- **Descubrimiento:** una solicitud sin autenticar recibe `401` con `WWW-Authenticate`, que apunta a los metadatos del recurso protegido, en la misma dirección seguida de `/.well-known/oauth-protected-resource`.
- **Autorización:** OAuth 2.1 con PKCE (`S256`) y registro dinámico de clientes, a través del servidor de Supabase Auth de CallVault, que esos metadatos indican. La persona elige los permisos en la propia página de consentimiento de CallVault; CallVault comprueba su propio registro de esa elección en cada llamada, así que al desconectar, un token vigente termina de inmediato y no cuando caduca.
- **Orígenes:** se aceptan solicitudes de navegador desde `claude.ai`, `chatgpt.com` y `openai.com` y sus subdominios, y desde `localhost`. Se acepta una solicitud sin encabezado `Origin`, como la de un cliente de escritorio.
- **Claves de acceso:** una [clave de acceso](/developers/authentication) enviada como token Bearer también funciona aquí, para un script que quiera MCP en lugar de REST.
