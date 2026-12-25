---
title: "El panel de administración"
description: "El panel de administración de CallVault: totales de la plataforma, actividad reciente y pestañas de usuarios, planes, versiones, nube y auditoría, en /admin."
sidebar_position: 1
topics: [administración, panel, estadísticas]
keywords: [callvault admin, admin dashboard, platform totals, user activity]
---

# El panel de administración

Los administradores tienen un espacio adicional sobre la app común. Nadie más lo ve, y el servidor rechaza una escritura con privilegios de cualquier otra persona, aunque encuentre la pantalla.

## Cómo entrar {#getting-in}

En la web es `/admin`. En el teléfono es **Configuración → Panel de administración**. El acceso de administrador es una autorización que se comprueba en el servidor cada vez que lo abres, así que nadie llega a él escribiendo una URL. Quien no tiene esa autorización ve un panel claro que dice “Se necesita acceso de administrador”, con un enlace para volver a la app, nunca un error en bruto y nunca los datos de otra persona. Siempre hay forma de volver a tus propias grabaciones, porque un administrador también es un usuario común con su propia biblioteca.

## Qué se ve {#what-you-see}

El panel se abre en **Resumen**: el número de cuentas de la plataforma, cuántas estuvieron activas en los últimos 14 días y un gráfico de la actividad reciente de toda la plataforma.

Hay seis pestañas, tanto en el celular como en la barra lateral de la web:

- **Resumen**, los totales de arriba.
- **Usuarios**: la lista de cuentas; cada una abre su [detalle de usuario](/admin-guide/user-management).
- **Planes**, **Versiones**, **Uso de la nube** y **el registro de auditoría**: las herramientas de administración que se agregaron en la 1.3.0, todas explicadas en [Planes y versiones](/admin-guide/plans-and-releases).

Quién tiene acceso de administrador, y cómo se le otorgó, está en [Roles y acceso](/admin-guide/roles).

## A qué puede acceder de verdad un administrador {#what-an-administrator-can-actually-reach}

Hay que decirlo sin rodeos, como lo dicen las páginas de privacidad: un administrador puede abrir los archivos privados de los que un usuario hizo copia. No hay enlaces públicos a ninguno, ni forma de llegar a ellos sin esa autorización, pero la autorización en sí es un acceso real a audio real.

Cada escritura con privilegios queda en un registro de auditoría en el que solo se puede agregar, con quién la hizo, la acción, el objetivo y los valores de antes y después, y nada de ese registro se puede editar ni quitar. Ese registro anota los cambios. No anota cada vez que se abre un archivo. Si tienes acceso de administrador, da por hecho que tu trabajo queda registrado, porque así es.

## Da el siguiente paso {#complete-the-next-step}

En [Planes y versiones](/admin-guide/plans-and-releases) están la política de versiones que lee cada teléfono, los límites de los planes que aplica el servidor, las asignaciones individuales, el uso de la nube y el registro de auditoría.
