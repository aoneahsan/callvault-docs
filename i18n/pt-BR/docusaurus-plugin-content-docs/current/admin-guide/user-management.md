---
title: "Gerenciar usuários"
description: "Na tela de detalhes de um usuário, um administrador do CallVault pode mudar a função, desativar ou reativar a conta ou excluir o usuário com todos os dados dele."
sidebar_position: 3
topics: [administração, usuários, moderação]
keywords: [manage users callvault, disable account, delete user, change role]
---

# Gerenciar usuários

Abra qualquer conta na lista de usuários do [painel de administração](/admin-guide/dashboard) para chegar à tela de detalhes, onde ficam a atividade e os controles da conta.

## O que um administrador pode fazer {#what-an-admin-can-do}

- **Mudar a função**: tornar um usuário administrador ou fazê-lo voltar a ser usuário.
- **Desativar ou reativar**: um usuário desativado perde o acesso imediatamente (não vê nenhum dado, e o app web o leva à tela “Conta desativada”). A reativação restaura o acesso.
- **Excluir o usuário**: remove a conta, o perfil, todos os metadados das gravações dela e o áudio com backup.

## Proteções {#safeguards}

Cada uma dessas ações passa por uma função de servidor que primeiro confirma que quem está chamando é administrador naquele momento e depois faz a mudança com privilégios elevados que o próprio app nunca tem. As caixas de confirmação dizem o nome exato da ação (por exemplo, **Desativar**, em vez de um “confirmar” genérico), para que não haja dúvida sobre o que você está prestes a fazer.

A exclusão de um usuário é permanente, da mesma forma que quando um usuário [exclui a própria conta](/user-guide/account-deletion).
