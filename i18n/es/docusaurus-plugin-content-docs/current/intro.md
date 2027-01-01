---
title: "Documentación de CallVault"
description: "Cómo instalar CallVault desde su APK firmado, configurar la captura, grabar y encontrar llamadas, activar la copia privada y usar el panel, con sus límites."
slug: /
sidebar_position: 1
sidebar_label: Introducción
topics: [resumen, android, grabación de llamadas, primero local]
keywords: [callvault, callvault documentation, android call recorder, signed apk, call recording privacy]
---

# Documentación de CallVault

CallVault es una app de Android que graba tus propias llamadas telefónicas y las guarda en el teléfono. Estas páginas explican cómo se comporta de verdad, incluidas las partes que dependen de tu equipo, para que decidas cuánto vale antes de confiar en ella.

La documentación está escrita para tres tipos de lectores. Si vas a configurar CallVault en tu propio teléfono, [los primeros pasos](/getting-started) explican cómo instalar el APK firmado, comprobarlo, pasar por Configuración de captura y hacer una llamada de prueba. Si gestionas un grupo familiar con Family o el panel de administración, las páginas de planes y de administración cubren los lugares, las asignaciones y las versiones. Si creas cosas, las páginas para desarrolladores describen la API de solo lectura, la conexión con asistentes y los webhooks, y [la sección de arquitectura](/architecture) muestra cómo se almacenan y se sincronizan las grabaciones.

Aquí puedes instalar y actualizar la app, leer para qué es cada permiso, saber cómo se almacena y se etiqueta una grabación, ver qué envía la copia privada en la nube y quién puede acceder a ella, eliminar una grabación o una cuenta entera, y consultar todas las versiones. [La sección de referencia](/reference) reúne las preguntas frecuentes y la solución de problemas. Cuando una página dice “depende de tu teléfono”, lo dice en serio: prueba con una llamada real antes de cualquier cosa importante.

Para obtener la app o ver cuánto cuesta, ve al [sitio web de CallVault](https://callvault.aoneahsan.com/), lee los [precios de CallVault](https://callvault.aoneahsan.com/pricing) o [descarga el APK firmado](https://github.com/aoneahsan/callvault-docs/releases) de la página de versiones.

:::note
Las leyes sobre grabación varían; eres responsable de obtener el consentimiento que se exija donde estés. Esto es información general, no asesoría legal.
:::

## Empieza aquí {#start-here}

1. [Instala CallVault y comprueba el APK](./getting-started/install.md) con su línea de `SHA256SUMS` antes de abrirlo.
2. [Da los permisos que necesita la grabación](./getting-started/permissions.md); cada uno aparece con el motivo por el que se pide.
3. [Haz una llamada de prueba](./user-guide/recording.md) y mira qué fuentes le dio tu teléfono a CallVault.
4. [Reprodúcela](./user-guide/playback.md), pista por pista o como grabación combinada.
5. [Activa la copia privada en la nube](./user-guide/sync-backup.md) solo si quieres una copia fuera del teléfono.

## Lo que tu teléfono puede oír y lo que no {#what-your-phone-can-and-cant-hear}

Una app común de Android no puede leer el audio de llamadas de la red telefónica. CallVault graba en su lugar por la vía del micrófono del teléfono, así que tu propio lado es la parte fiable, y en muchos teléfonos la otra persona solo se oye con claridad con el altavoz. Un ajuste opcional enciende el altavoz en las llamadas. Los resultados dependen del teléfono.

Si la grabadora del fabricante de tu teléfono lo hace mejor, indica a CallVault esa carpeta e importará esos archivos; una importación estéreo se separa en sus canales reales. Cada pista lleva el origen que CallVault encontró de verdad. Una pista nunca se etiqueta como “quien llama” o “la otra parte” si eso no está verificado.

## Guías más leídas {#popular-guides}

- [Grabar tus llamadas](./user-guide/recording.md): por qué la captura depende del dispositivo, la vía del micrófono, la importación desde otra grabadora y qué significan las etiquetas.
- [Búsqueda y favoritos](./user-guide/search-favorites.md): encuentra una llamada por número, nombre de contacto o nota, acota la lista con filtros y marca favoritos.
- [Reproducción y velocidad](./user-guide/playback.md): control de velocidad, reproducción por pista y qué es una grabación combinada.
- [Copia privada en la nube](./user-guide/sync-backup.md): cómo activarla, qué sale del dispositivo, el tope de 100 MB por archivo y qué pasa al llegar a un límite.
- [La biblioteca web](./user-guide/web-app.md): qué muestra el navegador después de iniciar sesión con Google y por qué solo aparecen las grabaciones sincronizadas.
- [Planes y Family](./user-guide/plans-and-family.md): los límites de copia de cada plan, los lugares de un grupo familiar y qué pasa cuando un plan termina.
- [Eliminar grabaciones y tu cuenta](./user-guide/account-deletion.md): solo de este teléfono, de todas partes o la cuenta entera.
- [Seguridad y privacidad](./architecture/security-privacy.md): dónde vive el audio, quién puede acceder a él y qué no recibe nunca la analítica.
- [El proceso de sincronización](./architecture/pipeline.md): los estados por los que pasa una grabación antes de contar como copiada.
- [Solución de problemas](./reference/troubleshooting.md): llamadas que no se grabaron, la otra parte que se oye débil y copias que nunca se hacen.
- [Cambiarte desde otra grabadora](./compare/index.md): a quién le conviene quedarse donde está y cómo traer las grabaciones anteriores.
- [El panel de administración](./admin-guide/dashboard.md): cómo entrar, qué se ve y a qué puede acceder de verdad un administrador.

## La configuración, de la descarga a La captura está lista {#setting-up-from-download-to-capture-is-ready}

Los cinco pasos de [Empieza aquí](#start-here) son todo el camino. Esta sección explica cómo se ve cada uno en el teléfono, para que sepas qué deberías estar viendo en cada momento.

### Comprueba el APK antes de abrirlo {#check-the-apk-before-you-open-it}

Cada versión de la [página de versiones](https://github.com/aoneahsan/callvault-docs/releases) incluye el APK y un archivo `SHA256SUMS`. El nombre del archivo APK contiene la fecha y la hora de compilación y la versión, así que de un vistazo sabes si tienes el más reciente. Ejecuta `sha256sum` sobre el APK donde se descargó y compara el resultado con su línea en `SHA256SUMS`. Si no coinciden, el archivo no es el de la versión: elimínalo y descárgalo de nuevo. Los comandos están en [Instalar CallVault](./getting-started/install.md).

### Permite las instalaciones por las que pregunta Android {#allow-the-installs-android-asks-about}

Android pregunta una vez si tu navegador o tu app de archivos puede instalar apps. Permítelo para la instalación; más adelante CallVault pide lo mismo para sí mismo, porque ese único permiso es lo que necesita su actualizador. CallVault necesita Android 8.0 o posterior.

### Completa Configuración de captura {#work-through-capture-setup}

Abre la app y ve a **Configuración de captura**. Hay tres filas en **Acceso obligatorio**: el micrófono, el estado del teléfono y las notificaciones. Cada una dice **Permitido** o **Falta algo**. Permite todas las filas a las que les falte algo.

Otras dos filas están aparte y son opcionales. La exención de batería evita que algunos fabricantes detengan la grabadora en segundo plano. La ayuda de accesibilidad, **Ayuda para la grabación automática**, solo recibe eventos de cambio de estado de las ventanas; [Permisos y primeros ajustes](./getting-started/permissions.md) explica exactamente lo que no puede hacer.

Después lee la línea de estado que está debajo de las filas. **La captura está lista** significa que las tres filas obligatorias están permitidas. **La configuración está incompleta** significa que a una de ellas todavía le falta algo. Espera a ver la primera antes de confiarle a CallVault una llamada que importe.

### Decide sobre la opción del altavoz {#decide-on-the-speaker-option}

El ajuste del altavoz lo enciende cuando empieza una llamada. En muchos teléfonos es la única forma de que la otra persona llegue con claridad al micrófono. Puedes dejarlo desactivado por ahora y decidir después de tu llamada de prueba.

## Tu primera tarea: una llamada de prueba, reproducida {#your-first-task-one-test-call-played-back}

Haz una llamada real, corta, a alguien que sepa que estás probando, y deja que termine normalmente. Después abre la grabación desde la lista. Lo que veas en su pantalla de detalle te dice cómo se comporta CallVault en tu teléfono.

- **Las dos voces se oyen claras.** La vía del micrófono funciona en este teléfono. Terminaste la configuración.
- **Tu voz se oye clara y la otra, débil.** Es el caso habitual en un teléfono Android común. Activa la opción del altavoz e inténtalo de nuevo.
- **Sigue débil con el altavoz encendido.** Si el fabricante de tu teléfono incluye su propia grabadora de llamadas, pruébala. Puede llegar a audio que una app común no alcanza, y CallVault puede [importar sus archivos](./user-guide/recording.md#import-from-another-recorder).
- **CallVault dice que la captura quedó casi en silencio.** Es posible que la vía del micrófono no llegue al audio de las llamadas en este teléfono. Abre Configuración de captura, comprueba cada fila obligatoria y vuelve a probar antes de confiar en la app.
- **No se grabó nada.** Abre primero Configuración de captura. Después de un reinicio o de una detención forzada, Android no permite que una app inicie el micrófono en segundo plano, así que CallVault muestra una notificación que te pide abrirlo; al abrirlo, la grabación automática vuelve a quedar activa.

Ya que estás ahí, lee las etiquetas de las pistas. Cada pista indica el origen que CallVault encontró de verdad, y una pista nunca se etiqueta como “quien llama” o “la otra parte” si eso no está verificado.

## Cómo entiende CallVault una llamada {#how-callvault-thinks-about-a-call}

Unas cuantas ideas explican casi todas las pantallas de la app. Con ellas, el resto de esta documentación se lee más rápido.

### Una grabación son pistas más detalles {#a-recording-is-tracks-plus-details}

Una grabación es una llamada. Contiene una o más pistas de audio y los detalles de la llamada: el número, la dirección, cuándo empezó, cuánto duró, qué SIM la atendió, el formato de audio y el tamaño del archivo. Una pista es una sola fuente: la vía del micrófono, un archivo importado o un canal de una importación estéreo. Cuando una llamada tiene al menos dos pistas audibles que siguen en el teléfono, puedes pedir una grabación combinada, una mezcla reproducible que nunca reemplaza los archivos de los que salió. [Capa de datos](./architecture/data-layer.md) enumera todos los campos que se almacenan.

### El teléfono es la fuente de verdad {#the-phone-is-the-source-of-truth}

Todo funciona en el teléfono sin red: la grabación, la lista, la búsqueda, la reproducción, las notas, los favoritos y la exportación. La base de datos del teléfono es la que manda. CallVault nunca quita una copia del teléfono antes de que esa grabación esté sincronizada y se haya verificado su suma de verificación, elijas lo que elijas en lo demás.

### Primero sin cuenta, después con la sesión iniciada {#signed-out-then-signed-in}

Sin cuenta puedes guardar 100 grabaciones. Al llegar a 100, las grabaciones nuevas se ponen en pausa, mientras que la reproducción, la búsqueda, las notas y la exportación siguen funcionando, y no se elimina nada. **Iniciar sesión con Google** quita ese límite de cantidad y permite usar la copia privada en la nube. Google es el único método de inicio de sesión.

### La copia es opcional y avanza por estados {#backup-is-opt-in-and-it-moves-in-states}

La copia privada en la nube está desactivada hasta que la actives. A partir de ahí, cada pista pasa por los estados que describe el [proceso de sincronización](./architecture/pipeline.md): grabada, pendiente de subir, subiendo, subida, sincronizando y sincronizada. De forma predeterminada, las subidas esperan a tener Wi-Fi. Si se corta la conexión, la pista retrocede un paso para reintentarse con una espera más larga. Una grabación que supera el límite de 100 MB por grabación nunca se envía y queda en **Requiere atención** con su motivo.

Cuando una grabación ya está sincronizada, **Configuración → Conservar archivos locales** decide cuánto tiempo la guarda el teléfono: siempre, hasta que se sincronice (la opción predeterminada), o 7 o 30 días después de sincronizarse.

### La biblioteca web es una vista de la copia en la nube {#the-web-library-is-a-view-of-the-cloud-copy}

La [biblioteca web](./user-guide/web-app.md) muestra solo las grabaciones con copia. No graba ni tiene una biblioteca propia, así que una lista vacía junto a un teléfono lleno suele significar que la copia nunca estuvo activada, o que iniciaste sesión con otra cuenta de Google.

### Los planes cambian los límites, no la grabación {#plans-change-backup-and-nothing-else}

Free, Pro y Family se diferencian en el espacio en la nube, las subidas por hora y los límites para otras apps. Grabar, importar, reproducir, buscar, tomar notas, marcar favoritos y exportar es igual en todos los planes. Un grupo familiar con Family comparte un plan, y cada integrante conserva sus propias grabaciones. Las cifras están en [Planes y Family](./user-guide/plans-and-family.md).

### Los administradores pueden acceder al audio con copia {#administrators-can-reach-backed-up-audio}

El acceso de un administrador es una autorización aparte, que se comprueba en el servidor cada vez que se abre el panel. Abarca el audio del que hiciste copia. No hay enlaces públicos a ninguna grabación ni cifrado de extremo a extremo, y [Seguridad y privacidad](./architecture/security-privacy.md) dice ambos límites sin rodeos.

### Las actualizaciones se verifican, y algunas son obligatorias {#updates-are-verified-and-some-are-required}

CallVault se actualiza desde la versión publicada en el sitio web y comprueba el archivo, la versión y el certificado de firma antes de que se abra el instalador de Android. Una versión obligatoria pone en pausa las grabaciones nuevas hasta que la instales. Sin conexión, el teléfono sigue grabando 14 días de forma predeterminada, contados desde su última comprobación verificada.

## Quitar una grabación, de tres formas {#removing-a-recording-three-ways}

CallVault ofrece tres tamaños de eliminación, y la diferencia importa cuando la copia privada en la nube está activada.

1. **Quitar el audio de la llamada de este dispositivo** quita el audio de este teléfono y deja en tu cuenta la copia en la nube, que la biblioteca web todavía puede reproducir.
2. **Eliminar de todas partes** pide al servidor que elimine los archivos de la nube y los detalles de la llamada. Si la grabación tiene copia, la del teléfono se elimina solo después de que el servidor lo confirme. Si la app dice “El servidor aún lo está procesando”, reinténtalo desde la pantalla de detalle de la grabación.
3. **Eliminar cuenta**, en Perfil, elimina las grabaciones con copia, sus detalles y después tu acceso. Para empezar, escribes DELETE. Cuando el resultado de una subida no está claro, la solicitud sigue abierta hasta que un administrador comprueba ese archivo, así que una eliminación terminada significa que ya no queda ningún archivo en la nube.

Ninguna de las tres toca una copia que hayas exportado. [Eliminar grabaciones y tu cuenta](./user-guide/account-deletion.md) explica cada una paso a paso.

## Guardar tu propia copia fuera de CallVault {#keeping-your-own-copy-outside-callvault}

Desde la pantalla de detalle de una grabación puedes compartir el audio con otra app o guardarlo en Descargas, y desde la lista puedes seleccionar varias grabaciones para exportarlas o eliminarlas juntas. Un archivo exportado ya salió del almacenamiento privado de CallVault: otras apps pueden verlo, la copia en la nube no lo sigue y la eliminación de la cuenta no lo toca. Trátalo como cualquier otra grabación delicada, y lee [Leyes sobre grabación de llamadas](./getting-started/legal-disclaimer.md) antes de enviarle una a alguien. Los pasos están en [Reproducción y exportación](./user-guide/playback.md).

## Glosario {#glossary}

| Término | Qué significa en CallVault |
|---|---|
| Grabación | Una llamada: sus pistas de audio y sus detalles. |
| Pista | Una fuente de audio dentro de una grabación. Su etiqueta indica el origen que encontró CallVault. |
| Grabación combinada | Una mezcla reproducible de las pistas disponibles de una llamada, hecha a petición. |
| Configuración de captura | La pantalla que comprueba el acceso que necesita la grabación. |
| La captura está lista | La línea de estado cuando las tres filas obligatorias están permitidas. |
| La configuración está incompleta | La línea de estado cuando a una fila obligatoria todavía le falta algo. |
| Grabación automática | El estado visible en el que CallVault está listo y graba las llamadas en cuanto empiezan. |
| Ayuda para la grabación automática | La ayuda de accesibilidad opcional. Solo recibe eventos de cambio de estado de las ventanas. |
| Límite de cantidad | Las 100 grabaciones que puedes guardar sin iniciar sesión. |
| Copia privada en la nube | Una copia opcional de las grabaciones como archivos privados; también es el nombre del interruptor. |
| Límite por grabación | El tope de 100 MB para la copia en la nube de una grabación, en todos los planes. |
| Requiere atención | La lista de **Estado de la copia y la sincronización** con todo lo que se detuvo, cada cosa con su motivo. |
| Sincronizada | El último estado del proceso: el audio se subió y los detalles de la llamada quedaron replicados. |
| Biblioteca web | La vista en el navegador, con la sesión iniciada, de tus grabaciones con copia. |
| Grupo familiar | Un grupo del plan Family de hasta 5 integrantes, contando al titular. |
| Lugar | Un puesto de pago en un grupo familiar. Family empieza con 3 lugares. |
| Actualización obligatoria | Una versión que el teléfono debe instalar antes de volver a grabar. |
| Días sin conexión | Cuánto tiempo sigue grabando un teléfono sin una comprobación verificada de actualizaciones; 14 de forma predeterminada. |
| `SHA256SUMS` | El archivo de cada versión que contiene la suma de verificación de su APK. |

## Dónde está cada ajuste {#where-each-setting-lives}

| Ajuste | En el teléfono | En la biblioteca web |
|---|---|---|
| Copia privada en la nube | Configuración → Almacenamiento y sincronización | Perfil |
| Subir solo con Wi-Fi | Configuración → Almacenamiento y sincronización | No disponible |
| Estado de la copia y la sincronización | Configuración → Almacenamiento y sincronización → Estado de la copia y la sincronización | No disponible |
| Conservar archivos locales | Configuración → Conservar archivos locales | No disponible |
| Configuración de captura | La pantalla Configuración de captura | No disponible |
| Plan, fecha final y grupo familiar | Configuración → Perfil | Perfil |
| Idioma | Configuración → Perfil | Perfil |
| Apariencia | El ícono de paleta del encabezado | El ícono de paleta del encabezado |
| Inicio de sesión en dos pasos, claves de acceso, asistentes, webhooks | Configuración → Privacidad y seguridad → Seguridad y Otras apps | Seguridad y Otras apps |
| Eliminar cuenta | Configuración → Perfil → Eliminar cuenta | Perfil → Eliminar cuenta |

## Cuando algo sale mal: dónde mirar {#when-something-goes-wrong-where-to-look}

| Lo que notas | Mira primero aquí | Después lee |
|---|---|---|
| Una llamada no se grabó | La línea de estado de Configuración de captura | [Solución de problemas](./reference/troubleshooting.md#why-are-some-calls-not-recorded) |
| La otra persona se oye débil | La opción del altavoz y después la grabadora del fabricante de tu teléfono | [Grabar tus llamadas](./user-guide/recording.md) |
| CallVault dice que una captura quedó sin sonido | Configuración de captura y después una segunda llamada de prueba | [Solución de problemas](./reference/troubleshooting.md#the-other-person-is-faint-or-missing) |
| No se hace ninguna copia | El interruptor **Copia privada en la nube**, la sesión y el Wi-Fi | [Las copias no se hacen](./reference/troubleshooting.md#backups-arent-happening) |
| Una grabación nunca llega a la copia | **Requiere atención**, en Estado de la copia y la sincronización | [El tope de 100 MB por archivo](./user-guide/sync-backup.md#the-100-mb-per-file-cap) |
| La biblioteca web está vacía | El interruptor y después qué cuenta de Google usaste | [Si la lista está vacía](./user-guide/web-app.md#if-the-list-is-empty) |
| La grabación está en pausa | Un aviso de actualización o el límite de grabaciones sin cuenta | [¿Cómo actualizo CallVault?](./getting-started/install.md#how-do-i-update-callvault) |
| La eliminación de la cuenta sigue procesándose | Vuelve a abrir **Eliminar cuenta** en Perfil | [Eliminar grabaciones y tu cuenta](./user-guide/account-deletion.md) |

## Una lista corta antes de una llamada que importe {#a-short-checklist-before-a-call-that-matters}

Repásala una vez en un teléfono nuevo, y otra vez después de una actualización grande de Android, porque es tu teléfono, no CallVault, el que decide lo que puede oír una app común.

1. Configuración de captura dice **La captura está lista**.
2. La notificación de grabación aparece cuando empieza una llamada. Si no aparece, abre CallVault una vez para que la grabación automática vuelva a quedar activa.
3. Una llamada de prueba hecha en los últimos días se reprodujo con las voces que necesitas.
4. La opción del altavoz está como la necesitó esa llamada de prueba.
5. Si dependes de la copia, **Estado de la copia y la sincronización** no muestra nada en **Requiere atención**, y en la biblioteca web aparece tu última llamada con copia.
6. El teléfono no está a la espera de una actualización obligatoria. Cuando llega una, las grabaciones nuevas se ponen en pausa hasta que la instales.

Nada de esto sustituye pedir consentimiento donde la ley lo exija. CallVault muestra un aviso y una notificación durante toda la llamada, y no le avisa a la otra persona.

## Para titulares de Family, administradores y desarrolladores {#for-family-owners-administrators-and-developers}

Al titular de un grupo con Family le basta una página: [Planes y Family](./user-guide/plans-and-family.md) explica cómo crear el grupo familiar, elegir de 3 a 5 lugares, las invitaciones, la salida de integrantes y qué pasa cuando el plan termina.

Los administradores empiezan en [el panel de administración](./admin-guide/dashboard.md). [Gestión de usuarios](./admin-guide/user-management.md) trata de las cuentas, [Roles y acceso](./admin-guide/roles.md) explica cómo se da y se retira el acceso de administrador, y [Planes y versiones](./admin-guide/plans-and-releases.md) cubre los límites de los planes, las asignaciones, la publicación de una versión de Android y el registro de auditoría donde queda cada cambio con privilegios.

Los desarrolladores empiezan en [CallVault para desarrolladores](./developers/index.md). Una clave de acceso, un asistente conectado o un webhook lee partes de una sola cuenta, en modo de solo lectura. Si tienes activado el [inicio de sesión en dos pasos](./developers/two-step-sign-in.md), volver a mostrar una clave pide un código nuevo. Los detalles están en las páginas de [la API](./developers/api.md), [los asistentes](./developers/assistants.md) y [los webhooks](./developers/webhooks.md).

## Lo que esta documentación no promete {#what-these-docs-wont-promise}

CallVault no puede prometer que las dos voces se oigan claras en todos los teléfonos, porque una app común de Android no puede leer el audio de llamadas de la red telefónica. No está en Google Play y no tiene versión para iPhone. No graba WhatsApp ni otras llamadas por internet. Su copia no tiene cifrado de extremo a extremo, y un administrador de CallVault puede acceder al audio con copia. Donde una página dice “depende de tu teléfono”, la respuesta es la llamada de prueba, y [Leyes sobre grabación de llamadas](./getting-started/legal-disclaimer.md) trata la parte que depende de dónde vives.

## Preguntas sobre esta documentación {#questions-about-these-docs}

### ¿Por dónde empiezo si acabo de instalar CallVault? {#where-do-i-start-if-ive-just-installed-callvault}

Abre Configuración de captura en la app y complétala hasta que diga que la captura está lista; después haz una llamada de prueba real. La página de permisos explica cada solicitud, y la guía de grabación muestra cómo debería verse una grabación terminada.

### ¿Cómo compruebo que el APK que descargué es auténtico? {#how-do-i-check-that-the-apk-i-downloaded-is-genuine}

Descarga el archivo `SHA256SUMS` de la misma versión, ejecuta `sha256sum` sobre el APK y compara el resultado con su línea. Si no coinciden, no lo instales; descárgalo de nuevo. Después de la primera instalación, la propia app comprueba cada actualización.

### ¿Puedo traer las grabaciones de mi grabadora anterior? {#can-i-bring-recordings-from-my-old-recorder}

Sí, si guarda los archivos en una carpeta del teléfono. CallVault importa desde la grabadora de un fabricante o una carpeta compatible con BCR, y las guías de comparación explican cómo cambiarte desde otras 11 grabadoras.

### ¿Qué páginas son para administradores? {#which-pages-are-for-administrators}

La [guía de administración](/admin-guide) cubre el panel, la gestión de usuarios, los roles y cómo se publican los planes y las versiones de Android. Al titular de un grupo con Family le basta la página de planes y Family.

### ¿CallVault tiene una API? {#is-there-an-api-for-callvault}

Sí, y es de solo lectura. Una clave de acceso, un asistente conectado como Claude o ChatGPT, o un webhook pueden leer partes de tu propia cuenta; ninguno puede cambiar ni eliminar nada. La página general para desarrolladores enumera qué ve cada uno.

### ¿Dónde están las notas de versión? {#where-are-the-release-notes}

Todas las versiones están en [el registro de cambios](./changelog.md), y [las novedades de CallVault](/updates) tienen las publicaciones más largas sobre cada una. El canal del sitio web de CallVault muestra las mismas versiones.

## Sobre esta documentación {#about-these-docs}

Última actualización: 21 de diciembre de 2026. Creada por [Ahsan Mahmood](https://aoneahsan.com/) y publicada por [Zaions](https://zaions.com/). En CallVault no hay anuncios de terceros. Cuenta su uso con servicios de analítica, que nunca reciben grabaciones, notas, números ni nombres.
