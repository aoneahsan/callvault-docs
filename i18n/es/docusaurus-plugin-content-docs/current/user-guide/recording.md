---
title: "Grabar tus llamadas"
description: "CallVault graba por la vía del micrófono del teléfono y puede importar grabaciones de la grabadora del teléfono o de una compatible con BCR, con su origen."
sidebar_position: 1
topics: [grabación, captura, micrófono, bcr, pistas]
keywords: [record calls android, both sides call recording, mic recording, bcr folder watch]
---

# Grabar tus llamadas

CallVault graba por la vía del micrófono del teléfono, y puede importar grabaciones que ya hizo otra grabadora. La lista, la búsqueda, las notas y la copia son iguales en ambos casos. Solo cambia cómo llegó el audio al teléfono.

:::note
Las leyes sobre grabación varían; eres responsable de obtener el consentimiento que se exija donde estés. Esto es información general, no asesoría legal.
:::

## Por qué la captura depende del dispositivo {#why-capture-is-device-dependent}

Una app común de Android no puede leer el audio de llamadas de la red telefónica, prometa lo que prometa cualquier app. CallVault graba en su lugar por la vía del micrófono del teléfono, así que tu propio lado es la parte fiable, y la otra persona se oye solo tan clara como lo permita el altavoz del teléfono. Un ajuste opcional enciende el altavoz cuando empieza una llamada. Los resultados dependen del teléfono.

## La vía del micrófono {#the-microphone-path}

Es la opción predeterminada y no necesita nada especial del teléfono. Empieza una llamada, CallVault graba, y la grabación termina cuando termina la llamada. En la app aparece un aviso y una notificación persistente se mantiene visible todo el tiempo. CallVault no anuncia la grabación a la otra persona.

Dos cosas la interrumpen, y ambas son reglas de Android, no un error. Después de un reinicio o de una detención forzada, Android no permite que una app inicie la captura del micrófono en segundo plano, así que CallVault te avisa para que lo abras de nuevo. Y una grabación que parece no tener sonido se señala; no se archiva sin decir nada.

## Haz una llamada de prueba y luego decide {#make-one-test-call-then-decide}

Nada en esta página te dice lo que hará tu teléfono. Una llamada real sí.

Graba una y reprodúcela. Si los dos lados se oyen lo bastante claros, la vía del micrófono es la tuya y ya terminaste. Si la otra persona se oye débil, activa la opción del altavoz e inténtalo de nuevo. ¿Sigue débil, y el fabricante de tu teléfono incluye su propia grabadora? Esa grabadora puede llegar a audio que una app común no alcanza, porque la hizo el fabricante y tiene permiso para ello, y la siguiente sección es para ti.

## Importar desde otra grabadora {#import-from-another-recorder}

Si la grabadora del fabricante de tu teléfono lo hace mejor, o usas una compatible con BCR, indica a CallVault la carpeta donde guarda esa grabadora. CallVault importa cada archivo nuevo que encuentra ahí. Lee esos archivos. Nunca modifica ni reemplaza tu grabadora. Una importación estéreo se separa en sus canales reales.

Una importación también puede traer un nombre de contacto, si la grabadora que la hizo guardó uno. Esa es la única forma en que un nombre llega a CallVault, que nunca lee tu libreta de contactos ni pide hacerlo.

¿Vienes de una app en particular? [Cambiarte a CallVault desde otra grabadora](/compare) tiene una guía paso a paso para cada una de 11 grabadoras y dice a quién le conviene quedarse donde está.

## Qué significan las etiquetas {#what-the-labels-mean}

Cada pista lleva el origen que CallVault encontró de verdad. Una pista nunca se etiqueta como “quien llama” o “la otra parte” si eso no está verificado, y por eso algunas aparecen como un canal y no como una persona.

Cuando una llamada tiene al menos dos pistas audibles cuyos archivos siguen en el teléfono, puedes pedir una grabación combinada: una mezcla reproducible, hecha a petición. Una llamada con una sola pista no la tiene, y nada en la pantalla aparenta lo contrario. Lee las etiquetas antes de juzgar el resultado.

## Qué se captura en cada llamada {#what-gets-captured-for-each-call}

Junto al audio, CallVault almacena los detalles de la llamada: el número, la dirección, cuándo empezó, cuánto duró, qué SIM la atendió, el formato de audio y el tamaño del archivo. La lista completa está en [Capa de datos](/architecture/data-layer). También se guarda con la llamada la nota que escribas y el nombre de contacto que venga en un archivo importado. Después, la grabación entra en el [proceso de sincronización](/architecture/pipeline), pero solo si iniciaste sesión y activaste la copia privada en la nube.

## Da el siguiente paso {#complete-the-next-step}

¿Oíste lo que necesitabas? [Reproducción y exportación](/user-guide/playback) explica las pistas y la mezcla combinada. ¿Oíste un problema? [Solución de problemas](/reference/troubleshooting) empieza por el caso de la otra parte que se oye débil.

¿Todavía no lo instalas? [Primeros pasos con CallVault](/getting-started) explica el APK, su suma de verificación y los permisos que necesita la grabación.
