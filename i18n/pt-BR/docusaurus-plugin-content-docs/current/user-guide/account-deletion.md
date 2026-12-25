---
title: "Excluir gravações e sua conta"
description: "Exclua uma gravação deste celular ou peça a remoção da cópia na nuvem, exclua sua conta inteira e retome a exclusão da conta se ela precisar de outra passagem."
sidebar_position: 7
topics: [excluir, exclusão da conta, privacidade, dados]
keywords: [delete call recording, delete account, remove data, self-service deletion]
---

# Excluir gravações e sua conta

Exclua uma gravação na tela de detalhes dela ou comece a exclusão da conta em **Perfil**. Em uma gravação com backup, o CallVault espera a confirmação do servidor antes de remover qualquer cópia local; um pedido de exclusão da conta também continua aberto se o resultado de um envio precisar da análise de um administrador. Leia as etapas abaixo.

## Excluir uma única gravação {#deleting-a-single-recording}

Na tela de detalhes de uma gravação, você escolhe o alcance:

- **Remover o áudio da chamada deste aparelho**: remove o arquivo local e o registro dele neste celular, e deixa a cópia com backup onde está.
- **Excluir de todos os lugares**: pede ao servidor que remova os arquivos conhecidos na nuvem e os detalhes da chamada. Em uma gravação feita com a conta conectada, o app mantém qualquer cópia local e o estado da exclusão enquanto o servidor verifica os objetos relacionados e os envios não concluídos; o app só remove a cópia local depois que o servidor confirma a remoção. Se ele mostrar **“O servidor ainda está processando”**, tente de novo na tela de detalhes daquela gravação. Para outro erro que persista, [escreva para nós](https://callvault.aoneahsan.com/about-developer#contact).

A biblioteca web também pode pedir **Excluir de todos os lugares** na tela de detalhes de uma gravação. Se o CallVault mostrar mais espaço disponível na nuvem enquanto a exclusão ainda está em andamento, esse número não confirma que todos os arquivos relacionados se foram. Tente de novo até o servidor confirmar a remoção.

## Excluir sua conta {#deleting-your-account}

Abra **Perfil** no app ou na [biblioteca web](/user-guide/web-app), escolha **Excluir conta** e digite DELETE. Você mesmo pode iniciar o pedido. Se o resultado de um envio não estiver claro, um administrador pode precisar verificar se existe um arquivo privado e resolver aquela tentativa antes que o pedido da conta possa terminar.

A exclusão da conta começa removendo as gravações conhecidas na nuvem e os detalhes delas. O servidor registra as tentativas de envio não concluídas. Ele resolve cada uma antes de remover sua identidade de login. Quando o servidor não consegue confirmar se um envio criou um arquivo privado, um administrador precisa verificar o que aconteceu com esse arquivo antes que o pedido da conta possa terminar. Nenhum e-mail é enviado para confirmar uma exclusão que você iniciou no app.

## Quando ela realmente termina {#when-its-actually-finished}

O Perfil mostra um estado de processamento enquanto o app pede ao servidor que remova os arquivos com backup. Depois, mostra sucesso ou uma mensagem de erro. Se mostrar **“O servidor ainda está processando”**, abra de novo **Excluir conta** em Perfil para retomar o pedido salvo. Para outro erro, ou se as novas tentativas ainda não conseguirem terminar, [escreva para nós](https://callvault.aoneahsan.com/about-developer#contact) do endereço da sua conta com o assunto **“Excluir meus dados do CallVault”**, para que um administrador verifique o que aconteceu. Uma lista de arquivos vazia não é sinal de conclusão quando há um envio não resolvido.

Os arquivos locais que já estão em um celular são removidos pelo app naquele celular. Uma cópia que você exportou ou salvou em Downloads fica fora do CallVault e não é afetada pela exclusão da conta, então remova-a você mesmo se quiser que ela também desapareça.

:::warning Isto é permanente
A exclusão da conta não pode ser desfeita. Se você só quer parar de fazer backup, desative **Backup privado na nuvem**. Assim, todas as gravações continuam no celular.
:::

## Conclua a próxima etapa {#complete-the-next-step}

Se você só queria armazenar menos, [Backup privado na nuvem](/user-guide/sync-backup) explica a chave e o que seu plano permite.
