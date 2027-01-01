---
title: "Pasar de BCR a CallVault"
description: "Cómo pasar de BCR a CallVault, qué cambia cuando lo haces y a quién le conviene quedarse con BCR. Datos comprobados el 26 de diciembre de 2026."
sidebar_label: "BCR"
sidebar_position: 4
topics: [comparar, cambiarse]
---

# Pasar de BCR a CallVault

Basic Call Recorder: una grabadora de código abierto para teléfonos con root o firmware personalizado. Los datos sobre ella salen de <a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">su propia página</a>, comprobada por última vez el 26 de diciembre de 2026. Los precios y la comparación más amplia están en [el sitio de CallVault](https://callvault.aoneahsan.com/compare/bcr).

## ¿Te conviene cambiarte? {#should-you-move}

Quédate con BCR si te reconoces en alguno de estos casos:

- Tu teléfono tiene root o firmware personalizado: BCR funciona a ese nivel, y CallVault funciona como una app común.
- Quieres una app sin ningún permiso de red. Su README dice que no accede ni accederá nunca a la red.
- Quieres leer el código fuente: es GPL-3.0.

Cámbiate si esto te importa más:

- Funciona en un teléfono tal como viene de fábrica, sin root.
- Copia privada opcional y una biblioteca web, algo que una app sin acceso a la red no puede ofrecer.
- CallVault puede importar desde una carpeta compatible con BCR, así que puedes usar las dos.

## ¿Cómo te cambias? {#how-do-you-move}

1. [Instala CallVault](/getting-started/install) y graba una llamada real. Reprodúcela antes de cambiar nada más. Lo que CallVault oye depende de tu teléfono.
2. Deja las grabaciones de BCR donde están hasta que esa llamada de prueba se oiga bien.
3. Para traer las grabaciones anteriores, [indica a CallVault la carpeta donde están](/user-guide/recording#import-from-another-recorder). CallVault lee esos archivos y nunca los modifica. Está pensado para las grabadoras de los fabricantes y las compatibles con BCR, y no hemos probado los archivos de BCR, así que prueba primero con uno.

## ¿En qué se diferencian? {#how-do-they-differ}

| Qué hace | CallVault | BCR |
|---|---|---|
| Graba llamadas telefónicas en Android | Sí | Sí (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) |
| Empieza a grabar automáticamente | Sí | Sí (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) |
| Graba llamadas de WhatsApp y otras llamadas por internet | No | Su sitio no lo indica |
| La otra persona se oye con claridad sin el altavoz | En parte | Su sitio no lo indica |
| Anuncia la grabación en la llamada | No | Su sitio no lo indica |
| Funciona sin root en el teléfono | Sí | No (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) |
| Se instala desde Google Play | No | Su sitio no lo indica |
| Dice que las grabaciones se quedan en el teléfono | Sí | Sí (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) |
| Copia las grabaciones fuera del teléfono | Sí | No (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) |
| Reproduce las grabaciones en una biblioteca web | Sí | Su sitio no lo indica |
| Importa grabaciones hechas por otras apps | Sí | Su sitio no lo indica |
| Escribe una transcripción de la llamada | No | Su sitio no lo indica |
| Sin anuncios de terceros | Sí | Su sitio no lo indica |
| Código abierto | No | Sí (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) |

[Siguiente comparación: CallVault o Phone by Google](/compare/phone-by-google)
