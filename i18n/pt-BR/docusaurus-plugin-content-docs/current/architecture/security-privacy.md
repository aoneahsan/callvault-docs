---
title: "Segurança e privacidade"
description: "O CallVault guarda as gravações no armazenamento privado do app e só envia por HTTPS. Não há criptografia de ponta a ponta; aqui os limites estão ao lado das promessas."
sidebar_position: 3
topics: [segurança, privacidade, criptografia, bloqueio do app]
keywords: [callvault security, privacy, app lock, https only]
---

# Segurança e privacidade

As gravações de chamadas estão entre as coisas mais sensíveis que um celular guarda. O CallVault é feito com isso em mente, e os limites estão nesta página, ao lado das promessas.

## O que o CallVault não coleta {#what-callvault-doesnt-collect}

Não há SDK de publicidade. Os serviços de análise contam só telas e recursos; veja a Política de Privacidade; enquanto o backup privado na nuvem está desativado, que é o estado dele até você ativá-lo, nada sobre uma chamada sai do celular. A única exceção é o Speak: quando você dita uma nota, aquele clipe é enviado para virar texto, e só depois que você concorda. Sem entrar em uma conta, o celular continua gravando, reproduzindo, buscando e exportando, com espaço para 100 gravações.

## No celular {#on-the-phone}

As gravações são salvas no armazenamento interno privado do app. Nenhum outro app do celular consegue lê-las, e nada as coloca nas pastas de mídia compartilhadas, onde uma galeria ou um gerenciador de arquivos as encontraria. O que você mesmo exporta para Downloads é uma cópia que você escolheu tirar dali.

Um **bloqueio do app** opcional coloca sua impressão digital, seu rosto ou o PIN do aparelho à frente do app. Os dados biométricos nunca saem do celular; o Android os guarda e responde sim ou não.

## Em trânsito {#in-transit}

O app recusa HTTP simples por completo. O tráfego sem criptografia é desativado no app inteiro, no nível do sistema, então um endpoint mal configurado falha em vez de passar para uma conexão insegura, e o CallVault confia apenas nos certificados do sistema. Um certificado instalado no celular por um usuário ou proxy não é aceito, o que significa que um proxy de interceptação não consegue se colocar em silêncio entre o app e os envios dele.

O CallVault não faz fixação de certificados. Confiar nos certificados do sistema e recusar os instalados pelo usuário é o limite que ele de fato aplica, e isso está dito aqui, não subentendido.

## Quem pode ver o quê {#who-can-see-what}

Cada gravação e cada detalhe de chamada pertence à conta que a fez. O acesso de administrador é uma concessão separada, além disso, verificada no servidor toda vez que o painel é aberto, e não lembrada de uma visita anterior. [Funções e acesso](/admin-guide/roles) explica como essa concessão é dada e retirada, e toda alteração privilegiada entra em um registro de auditoria que só aceita acréscimos, descrito em [Planos e versões](/admin-guide/plans-and-releases).

O [login em duas etapas](/developers/two-step-sign-in) acrescenta um código do autenticador depois do Google e é obrigatório para administradores. Os apps e assistentes que você conecta em **Outros apps** só leem, nunca nomes de contatos ou números de telefone, e só chegam ao áudio por um link de 10 minutos que você permitiu; [CallVault para desenvolvedores](/developers) lista exatamente o que cada um pode ler.

## Limites, com honestidade {#honest-limits}

- **Não há criptografia de ponta a ponta.** Se isso é um requisito para você, esta é a ferramenta errada, e você deve entender isso como o limite firme que é.
- **Um administrador do CallVault pode acessar o áudio do seu backup.** Não há links públicos para uma gravação, então nada está a uma URL encaminhada de um estranho, mas a concessão em si é um acesso real a áudio real, e um serviço que pode acessar seu áudio deve dizer isso.
- **A biblioteca web mostra apenas gravações com backup.** Ela não tem uma biblioteca própria. É assim de propósito.
- **A exclusão da conta pode precisar de outra passagem.** O Perfil mostra o processamento, o sucesso ou uma mensagem de erro. Se mostrar **“O servidor ainda está processando”**, abra de novo **Excluir conta** para retomar o pedido salvo. Para outro erro, ou um que persista, fale com o CallVault pelo endereço que está em [Excluir gravações e sua conta](/user-guide/account-deletion). Um envio com resultado incerto continua aberto para análise de um administrador; uma lista de arquivos vazia não prova que a cópia dele na nuvem se foi.

## Conclua a próxima etapa {#complete-the-next-step}

[Backup privado na nuvem](/user-guide/sync-backup) explica o que a chave ativa, e [Excluir gravações e sua conta](/user-guide/account-deletion) explica como desfazer tudo.
