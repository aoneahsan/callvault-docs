---
title: "Funções e acesso"
description: "O CallVault tem duas funções: usuário e administrador. O acesso de administrador vem da segurança em nível de linha do banco de dados e é verificado ao vivo."
sidebar_position: 2
topics: [administração, funções, segurança, rls]
keywords: [callvault roles, admin role, row level security, access control]
---

# Funções e acesso

O CallVault mantém o modelo de acesso simples e o protege em várias camadas.

## Duas funções {#two-roles}

- **Usuário**: vê e gerencia apenas as próprias gravações.
- **Administrador**: além disso, vê o [painel de administração](/admin-guide/dashboard) e pode gerenciar outros usuários.

Sua função fica no seu perfil. Você pode editar seu próprio nome de exibição, mas **não pode mudar sua própria função nem a situação da sua conta**: elas são bloqueadas e só mudam por uma ação privilegiada, no servidor.

## Como funciona o acesso de administrador {#how-admin-reach-works}

Os apps do CallVault falam com o banco de dados usando uma chave comum, que pode ser distribuída publicamente. O que um administrador vê a mais é concedido pelas regras de **segurança em nível de linha** (row-level security) do banco de dados: as consultas de um administrador podem alcançar os registros de todos os usuários, enquanto as de um usuário comum só correspondem aos próprios. A verificação é um teste ao vivo no servidor, “quem está chamando é administrador?”, e não algo gravado no token de login, então retirar o acesso de administrador vale imediatamente.

## Ações privilegiadas acontecem no servidor {#privileged-actions-are-server-side}

Mudar uma função, desativar uma conta ou excluir outro usuário nunca é feito diretamente pelo app. Isso passa por **funções de servidor** dedicadas, que verificam se quem está chamando é administrador antes de agir. O app nunca tem as credenciais elevadas que poderiam contornar as regras.

## Contas desativadas {#disabled-accounts}

Uma conta desativada não corresponde a nenhuma regra de dados, então vê zero registros, e o app web a leva a uma tela clara de “Conta desativada”, em vez de um app vazio.
