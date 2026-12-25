---
title: "Configurar un CallVault de marca blanca"
description: "Los pasos desde la solicitud de marca blanca hasta la primera descarga de tus usuarios: tus datos, el dominio, la marca, el APK firmado y la página de descarga."
sidebar_position: 3
topics: [marca blanca, licencias]
keywords: [white label app setup, rebrand android app domain]
---

# Configurar un CallVault de marca blanca

1. **Envía la solicitud.** Usa el formulario de la [página de precios](https://callvault.aoneahsan.com/white-label/pricing). El pago en línea de CallVault aún no está abierto, así que te respondemos por correo con la cotización y estos pasos. Pagas por transferencia bancaria de Wise, y la licencia se emite cuando la confirmamos.
2. **Envía tu marca.** El nombre de tu app, un ícono en SVG o en un PNG grande, tus colores y el dominio desde el que descargarán tus usuarios.
3. **Apunta tu dominio.** Te enviamos el registro DNS que debes agregar. La página de descarga, la biblioteca web y el archivo de licencia se ofrecen desde ese dominio.
4. **Generamos y firmamos tu APK.** Lleva tu nombre, tu nombre de paquete y su propia clave de licencia. Lo publicamos con su archivo `SHA256SUMS` en tu página de descarga.
5. **Prueba con una llamada real.** Instálalo en un teléfono que uses y haz una llamada de prueba antes de contárselo a tus usuarios.
6. **Tu período de actualizaciones empieza** el día en que pagaste, no el día en que la app se puso en línea.

Cada despliegue ofrece su licencia en `/.well-known/callvault-white-label-license.json`, así que cualquiera puede [comprobarla](./verify.md).

## Relacionado {#related}

- [Qué incluye un CallVault de marca blanca](./delivered.md): el APK, la página de descarga, la copia y el panel que estás configurando.
- [Lo que preguntan las empresas antes de obtener una licencia de CallVault](./faq.md), del código fuente al pago.
