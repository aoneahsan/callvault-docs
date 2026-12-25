---
title: Roles y acceso
description: "CallVault tiene dos roles: usuario y administrador. El acceso de administrador lo da la seguridad a nivel de fila y se comprueba en el servidor cada vez."
sidebar_position: 2
topics: [administración, roles, seguridad, rls]
keywords: [callvault roles, admin role, row level security, access control]
---

# Roles y acceso

CallVault mantiene un modelo de acceso sencillo y lo defiende en varias capas.

## Dos roles {#two-roles}

- **Usuario**: ve y gestiona solo sus propias grabaciones.
- **Administrador**: además ve el [panel de administración](/admin-guide/dashboard) y puede gestionar a otros usuarios.

Tu rol está en tu perfil. Puedes editar tu propio nombre visible, pero **no puedes cambiar tu propio rol ni el estado de tu cuenta**: están bloqueados y solo los puede cambiar una acción con privilegios del lado del servidor.

## Cómo funciona el acceso de administrador {#how-admin-reach-works}

Las apps de CallVault hablan con la base de datos con una clave común que se puede distribuir públicamente. Lo que un administrador puede ver de más lo otorgan las reglas de **seguridad a nivel de fila** de la base de datos: las consultas de un administrador pueden llegar a las filas de todos los usuarios, mientras que las de un usuario normal solo coinciden con las suyas. La comprobación es una prueba en vivo en el servidor, “¿quien hace esta solicitud es administrador?”, y no algo incluido en el token de inicio de sesión, así que retirar el acceso de administrador tiene efecto de inmediato.

## Las acciones con privilegios ocurren en el servidor {#privileged-actions-are-server-side}

Cambiar un rol, deshabilitar una cuenta o eliminar a otro usuario nunca lo hace directamente la app. Eso pasa por **funciones del lado del servidor** dedicadas, que verifican que quien hace la solicitud es administrador antes de actuar. La app nunca tiene las credenciales elevadas que podrían saltarse las reglas.

## Cuentas deshabilitadas {#disabled-accounts}

Una cuenta deshabilitada no coincide con ninguna regla de datos, así que ve cero filas, y la app web la lleva a una pantalla clara de “Cuenta deshabilitada” en lugar de a una app vacía.
