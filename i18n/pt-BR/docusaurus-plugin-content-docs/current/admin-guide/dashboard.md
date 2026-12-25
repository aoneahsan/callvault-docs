---
title: "O painel de administração"
description: "O painel de administração do CallVault, em /admin: totais e atividade recente, mais as abas de usuários, planos, versões, uso da nuvem e registro de auditoria."
sidebar_position: 1
topics: [administração, painel, estatísticas]
keywords: [callvault admin, admin dashboard, platform totals, user activity]
---

# O painel de administração

Os administradores têm uma área a mais, além do app comum. Ninguém mais a vê, e o servidor recusa uma alteração privilegiada de qualquer outra pessoa, mesmo que ela encontre a tela.

## Como entrar {#getting-in}

Na web, é `/admin`. No celular, é **Configurações → Painel de administração**. O acesso de administrador é uma concessão verificada no servidor toda vez que você abre o painel, então ninguém chega a ele digitando uma URL. Quem não tem a concessão vê um painel simples, “É preciso ter acesso de administrador”, com um link de volta ao app, nunca um erro bruto e nunca os dados de outra pessoa. Sempre há um caminho de volta às suas próprias gravações, porque um administrador também é um usuário comum, com a própria biblioteca.

## O que você vê {#what-you-see}

O painel abre em **Visão geral**: o número de contas na plataforma, quantas estiveram ativas nos últimos 14 dias e um gráfico da atividade recente.

São seis abas, no celular e na barra lateral da web:

- **Visão geral**, com os totais acima.
- **Usuários**: a lista de contas, cada uma abrindo os [detalhes do usuário](/admin-guide/user-management).
- **Planos**, **Versões**, **Uso da nuvem** e **o registro de auditoria**: as ferramentas de administração acrescentadas na 1.3.0, todas explicadas em [Planos e versões](/admin-guide/plans-and-releases).

Quem tem acesso de administrador, e como ele foi concedido, está em [Funções e acesso](/admin-guide/roles).

## O que um administrador realmente pode acessar {#what-an-administrator-can-actually-reach}

É preciso ser claro sobre isto, porque as páginas de privacidade são: um administrador pode abrir os arquivos privados do backup de um usuário. Não há links públicos para nenhum deles, nem forma de acessar um sem essa concessão, mas a concessão em si é um acesso real a áudio real.

Toda alteração privilegiada entra em um registro de auditoria que só aceita acréscimos, com o autor, a ação, o alvo e os valores de antes e depois, e nada nesse registro pode ser editado ou removido. Ele registra alterações. Não é um registro de cada vez que um arquivo é aberto. Se você tem acesso de administrador, considere que seu trabalho fica registrado, porque fica.

## Conclua a próxima etapa {#complete-the-next-step}

[Planos e versões](/admin-guide/plans-and-releases) é onde ficam a política de versões que todo celular lê, os limites dos planos que o servidor aplica, as concessões individuais, o uso da nuvem e o registro de auditoria.
