---
title: "Perguntas frequentes"
description: "Respostas diretas sobre o CallVault: por que não está no Google Play, o que ele consegue ouvir, o que sai do seu aparelho, o espaço na nuvem e o plano Family."
sidebar_position: 2
topics: [perguntas frequentes, dúvidas, ajuda]
keywords: [callvault faq, is call recording legal, both sides recording, call recorder cloud storage]
sidebar_label: Perguntas frequentes
---

# Perguntas frequentes

O CallVault grava suas próprias chamadas no Android e as guarda no celular, a menos que você ative o backup privado na nuvem.

## Por que o CallVault não está no Google Play? {#why-isnt-callvault-on-google-play}

O CallVault não está no Google Play. Ele é distribuído como um APK assinado, que você baixa do site do CallVault. [Instalar o CallVault](/getting-started/install) mostra como.

## O CallVault grava os dois lados de uma chamada? {#does-callvault-record-both-sides-of-a-call}

Ele grava o que chega ao microfone do seu celular. Em muitos aparelhos, a outra pessoa só fica [clara no viva-voz](/reference/troubleshooting#the-other-person-is-faint-or-missing), e uma configuração opcional liga o viva-voz nas chamadas. Cada faixa é rotulada com a origem real, e nenhuma é chamada de “quem ligou” ou “outra pessoa” sem que isso esteja verificado.

## É legal gravar minhas chamadas? {#is-recording-my-calls-legal}

As leis sobre gravação variam; obter o consentimento exigido onde você está é sua responsabilidade. Estas são informações gerais, não aconselhamento jurídico. Leia o [aviso](/getting-started/legal-disclaimer) antes de contar com uma gravação para algo além da sua própria memória.

## Ele anuncia que a chamada está sendo gravada? {#does-it-announce-that-the-call-is-being-recorded}

Não. O CallVault fica visível no seu celular, com um aviso no app e uma notificação persistente enquanto grava, e não diz nada à outra pessoa.

## O que sai do meu aparelho? {#what-leaves-my-device}

Nenhuma das suas gravações, a menos que você entre na conta e ative o [backup privado na nuvem](/user-guide/sync-backup#what-leaves-my-device). A partir daí, o áudio é enviado em arquivos privados que só você e um administrador do CallVault podem acessar, sem links públicos; a biblioteca web mostra essa gravação a você em qualquer navegador em que entrar na conta. O CallVault conta como é usado: o Google Analytics e o Amplitude ficam sabendo quais telas foram abertas e quais recursos foram usados, e o Microsoft Clarity só funciona nas páginas públicas, nunca depois que você entra na conta. Nenhum deles recebe suas gravações, notas, números de telefone ou nomes de contatos, e não há anúncios de terceiros. A [Política de Privacidade](https://callvault.aoneahsan.com/privacy-policy) traz a lista completa. O Speak é à parte: quando você dita uma nota, aquele clipe é enviado para virar texto, e só depois que você concorda.

## Existe uma versão para iOS? {#is-there-an-ios-version}

Não. O CallVault é só para Android, 8.0 ou mais recente.

## Posso usar o CallVault sem entrar em uma conta? {#can-i-use-callvault-without-signing-in}

Sim. Sem conta, você guarda até 100 gravações no celular, e entrar com o Google remove o limite de quantidade. Ao chegar a 100, novas gravações ficam pausadas. Nada é excluído, e reprodução, busca, notas e exportação continuam funcionando.

## Por que uma gravação é limitada a 100 MB? {#why-is-a-recording-capped-at-100-mb}

Todos os planos limitam uma gravação a [100 MB no backup na nuvem](/user-guide/sync-backup#the-100-mb-per-file-cap). Uma chamada mais longa fica no celular e funciona normalmente ali; só a cópia na nuvem é deixada de lado. O limite é um campo no registro do plano, não algo fixo no app.

## Quanto espaço na nuvem eu tenho? {#how-much-cloud-storage-do-i-get}

O Free inclui 2 GB, o Pro 20 GB e o Family 30 GB para cada membro; um administrador pode aumentar um limite. [Planos e Family](/user-guide/plans-and-family) traz os preços.

## Como funciona o plano Family? {#how-does-the-family-plan-work}

Uma pessoa é a responsável pelo grupo familiar, convida até 4 outras por e-mail, e cada membro tem [os limites do Family](/user-guide/plans-and-family#how-does-the-family-plan-work); o Family é contratado com pelo menos 3 vagas.

## Como excluo meus dados? {#how-do-i-delete-my-data}

Exclua uma gravação na tela de detalhes dela ou comece a [exclusão da conta](/user-guide/account-deletion) em **Perfil**. O CallVault remove os arquivos conhecidos com backup em lotes e mantém aberto, para análise de um administrador, um envio com resultado incerto; por isso, uma mensagem para tentar de novo não significa que a cópia na nuvem já se foi. Se a exclusão de uma gravação mostrar **“O servidor ainda está processando”**, tente de novo na tela de detalhes daquela gravação. Se a exclusão da conta mostrar essa mensagem, abra de novo **Excluir conta** em Perfil. Para outro erro, ou um que persista, [escreva para nós](https://callvault.aoneahsan.com/about-developer#contact) do endereço da sua conta.

## Como atualizo o CallVault? {#how-do-i-update-callvault}

[O app procura uma nova versão](/getting-started/install#how-do-i-update-callvault), confere o SHA-256 e o certificado de assinatura do download e abre o instalador do Android para você, então uma atualização nunca chega sem a sua confirmação. O Android pede uma vez que você permita ao CallVault instalar apps. Você também pode pegar um APK mais novo na [página de versões](https://github.com/aoneahsan/callvault-docs/releases) e abri-lo por conta própria.
