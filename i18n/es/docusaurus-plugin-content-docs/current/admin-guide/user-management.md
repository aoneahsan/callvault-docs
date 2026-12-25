---
title: Gestión de usuarios
description: "Desde el detalle de un usuario, un administrador de CallVault puede cambiar su rol, deshabilitar o volver a habilitar la cuenta, o eliminarla con todos sus datos."
sidebar_position: 3
topics: [administración, usuarios, moderación]
keywords: [manage users callvault, disable account, delete user, change role]
---

# Gestión de usuarios

Abre cualquier cuenta desde la lista de usuarios del [panel de administración](/admin-guide/dashboard) para llegar a su pantalla de detalle, donde están la actividad y los controles de esa cuenta.

## Lo que puede hacer un administrador {#what-an-admin-can-do}

- **Cambiar el rol**: ascender a un usuario a administrador o devolverlo a usuario.
- **Deshabilitar o volver a habilitar**: un usuario deshabilitado pierde el acceso de inmediato (no ve ningún dato, y la app web lo lleva a la pantalla “Cuenta deshabilitada”). Al volver a habilitarlo, recupera el acceso.
- **Eliminar al usuario**: quita la cuenta, su perfil, todos los metadatos de sus grabaciones y su audio con copia.

## Protecciones {#safeguards}

Cada una de estas acciones pasa por una función del lado del servidor que primero confirma que quien hace la solicitud es administrador en ese momento, y después hace el cambio con privilegios elevados que la app nunca tiene. Los diálogos de confirmación nombran la acción exacta (por ejemplo, **Deshabilitar** en lugar de un “confirmar” genérico), así que no hay duda de lo que estás por hacer.

Eliminar a un usuario es permanente, igual que cuando un usuario [elimina su propia cuenta](/user-guide/account-deletion).
