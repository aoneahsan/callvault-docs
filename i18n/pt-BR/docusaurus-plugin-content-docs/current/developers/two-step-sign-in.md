---
title: "Login em duas etapas"
description: "Ative o login em duas etapas no CallVault: um código do autenticador depois do Google, dez códigos de recuperação e a opção de lembrar o aparelho por sete dias."
sidebar_label: Login em duas etapas
sidebar_position: 6
topics: [desenvolvedores, segurança, duas etapas, mfa, códigos de recuperação]
keywords: [callvault two-step sign-in, callvault 2fa, authenticator app callvault, recovery codes, lost phone two-step]
---

# Login em duas etapas

**Com o login em duas etapas ativado, entrar no CallVault pede um código de seis dígitos de um app autenticador, além da sua conta Google. Quem conseguir entrar na sua conta Google ainda não consegue abrir suas gravações.** É opcional para todos e obrigatório para a própria equipe do CallVault.

Ele fica em **Segurança**: no celular, em Configurações → Privacidade e segurança → Segurança; na [biblioteca web](https://callvault.aoneahsan.com/app/security), na barra lateral, ou na linha **Segurança** da aba Perfil em uma tela estreita. Os dois mostram as mesmas configurações. O app Android tem isso a partir da versão 1.8.

## Como configurar {#setting-it-up}

1. Abra **Segurança** e escolha **Configurar login em duas etapas**.
2. Adicione o CallVault ao seu autenticador. Google Authenticator, Microsoft Authenticator, 1Password ou qualquer app que mostre códigos de seis dígitos funciona.
   - **No celular,** **Abrir no app autenticador** o adiciona diretamente, ou leia o QR code com outro aparelho.
   - **Na biblioteca web,** leia o QR code com o celular. Se a câmera não conseguir, digite no app a chave que aparece abaixo dele.
3. Digite o código de seis dígitos que ele mostra e escolha **Ativar duas etapas**. Os códigos mudam a cada 30 segundos; digite o que está aparecendo agora.
4. Guarde seus **dez códigos de recuperação**: copie todos os dez ou baixe-os como `callvault-recovery-codes.txt`. Eles aparecem agora e nunca mais, então guarde-os em um lugar longe deste celular. Marque **Guardei estes códigos em um lugar seguro** e depois **Concluir**.

As duas etapas ficam ativadas assim que os códigos são criados, e o CallVault envia um e-mail avisando da ativação.

## Como entrar {#signing-in}

Depois que você entra com o Google, o CallVault pede o código de seis dígitos do seu autenticador, tanto no celular quanto no navegador. Digite-o e escolha **Continuar**.

## Lembrar um celular ou navegador por sete dias {#remembering-a-phone-or-browser-for-seven-days}

Abaixo do código há uma caixa: **Lembrar este celular por 7 dias** no app, **Lembrar este navegador por 7 dias** na biblioteca web. Ela vem desmarcada todas as vezes. Deixe-a desmarcada em um aparelho compartilhado.

Marcada, aquele celular ou navegador dispensa o código no login por sete dias a partir daquele momento. Entrar de novo não estende o prazo; depois de sete dias, ele volta a pedir. Três coisas ainda pedem um código em um aparelho lembrado:

- mostrar de novo uma [chave de acesso](/developers/authentication) ou o segredo de um webhook;
- as páginas de administração;
- desativar as duas etapas ou criar novos códigos de recuperação.

Um navegador lembrado pode **Permitir** um assistente na [página de consentimento](/developers/assistants#the-page-that-asks-you) sem código, porque um assistente só pode ler.

**Segurança → Celulares e navegadores lembrados** lista cada um com o dia em que deixa de ser lembrado. **Esquecer** remove um; **Esquecer todos** remove todos. Sair da conta em um celular ou navegador lembrado também o esquece.

## Códigos de recuperação {#recovery-codes}

Cada um dos dez códigos permite entrar uma vez no lugar do código de seis dígitos: escolha **Usar um código de recuperação** e digite-o, com ou sem o traço. **Segurança** mostra quantos restam e avisa quando estão acabando. **Criar novos códigos de recuperação** substitui o conjunto inteiro; pede um código do seu autenticador e um login feito nos últimos 10 minutos, e os códigos antigos deixam de funcionar assim que os novos aparecem.

O uso de um código gera um e-mail para você, então um que você não usou chama a atenção.

## Se você perder o celular {#if-you-lose-your-phone}

1. Entre com o Google, escolha **Usar um código de recuperação** e digite um dos seus códigos. As duas etapas continuam ativadas.
2. Logo em seguida, abra **Segurança** e escolha **Mudei de celular**. Você tem 10 minutos depois do código de recuperação para começar.
3. Adicione o CallVault ao autenticador do novo celular e digite o código dele. Os códigos do celular antigo deixam de funcionar assim que o novo é confirmado.

Um login com código de recuperação dura 12 horas e permite menos que um normal: não pode mostrar chaves nem segredos de webhooks e não pode abrir páginas de administração. Configurar o novo celular devolve a você um login completo.

## Se você perder o celular e os códigos de recuperação {#if-you-lose-your-phone-and-your-recovery-codes}

[Escreva para nós](https://callvault.aoneahsan.com/about-developer#contact) do endereço da sua conta do CallVault. Depois de verificarmos que é mesmo você, um administrador do CallVault redefine seu login em duas etapas: desativa as duas etapas, exclui seus códigos de recuperação e esquece seus celulares e navegadores lembrados. Você recebe um e-mail quando isso é feito e pode configurar tudo de novo com o novo celular.

As duas etapas de um administrador nunca são redefinidas assim; só o proprietário pode redefini-las, no servidor.

## Como desativar {#turning-it-off}

**Desativar duas etapas** pede um código do seu autenticador, e você precisa ter entrado na conta nos últimos 10 minutos. Depois disso, entrar exige só a sua conta Google, seus códigos de recuperação são excluídos e os celulares e navegadores lembrados são esquecidos. O CallVault envia um e-mail sobre a mudança.

As contas da equipe não podem desativá-lo: as páginas de administração ficam bloqueadas até as duas etapas estarem ativadas.

## Logins recentes {#recent-sign-ins}

**Segurança → Logins recentes** lista onde sua conta entrou e como: Google, Google e um código, ou Google e um código de recuperação. **Sair de todos os outros lugares** encerra todas as outras sessões e mantém esta.
