---
title: Un código, dos versiones
description: "CallVault genera una grabadora nativa para Android y un panel web desde un único código en Flutter, separados al dejar fuera de la web lo exclusivo del dispositivo."
sidebar_position: 4
topics: [arquitectura, flutter, web, compilación]
keywords: [flutter web and native, one codebase two builds, dart io web split]
---

# Un código, dos versiones

CallVault es un único código en Flutter que genera dos productos muy distintos:

```mermaid
flowchart TB
    src["Código compartido en Flutter"]
    src --> apk["flutter build apk<br/><b>Grabadora nativa</b><br/>Grabaciones · Buscar · Estadísticas · Configuración"]
    src --> web["flutter build web<br/><b>Panel web</b><br/>Página de inicio · /app · /admin"]
    apk --> nat["Motor de grabación en Kotlin<br/>(solo en el dispositivo)"]
```

- **`flutter build apk`** genera la grabadora nativa para Android, con un motor en Kotlin para capturar las llamadas y la experiencia completa en el dispositivo.
- **`flutter build web`** genera el panel web (una página de inicio pública, la [app del usuario](/user-guide/web-app) con sesión en `/app` y el [panel de administración](/admin-guide/dashboard) en `/admin`) como una aplicación de una sola página.

Un punto de entrada condicional elige la raíz de composición correcta al compilar, así que las dos versiones comparten los mismos modelos, pantallas y código de datos donde tiene sentido.

## La regla que lo hace funcionar {#the-rule-that-makes-it-work}

Todo lo que toca directamente el sistema de archivos del dispositivo solo puede ejecutarse en el teléfono. Si la versión web pudiera llegar a ese código, simplemente no compilaría. Por eso CallVault mantiene un límite claro:

- El código de captura y de archivos, exclusivo del dispositivo, vive en módulos solo nativos que la versión web nunca importa.
- Las pantallas compartidas (el perfil, el detalle de una grabación) están escritas para funcionar en la web sin problemas; la app web reproduce el audio **transmitiéndolo desde una URL**, nunca desde un archivo local.
- El cliente de la copia privada en la nube tiene una forma apta para la web, para el navegador, y otra nativa, para el teléfono, que transmite las subidas en lugar de tener una grabación entera en memoria.

La versión web es la comprobación: se compila después de cualquier cambio al que pueda llegar el lado web, así que el límite no puede desviarse sin que se note. Por eso la misma app puede ser a la vez una grabadora de verdad y un panel en el navegador, sin llevar a la web las partes internas del dispositivo.
