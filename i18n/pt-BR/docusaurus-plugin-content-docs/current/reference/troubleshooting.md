---
title: "Solução de problemas"
description: "Soluções para o CallVault: chamadas que não foram gravadas, a outra pessoa muito baixa, backups que não acontecem, arquivos grandes demais, login e biblioteca web vazia."
sidebar_position: 1
topics: [solução de problemas, suporte, ajuda]
keywords: [callvault not recording, other party silent, backup not working, sign in issue]
---

# Solução de problemas

Algo que você esperava não está lá: uma gravação, a voz da outra pessoa, um backup ou a lista da biblioteca web. Encontre o sintoma abaixo; cada seção diz a causa e o que fazer.

:::note
As leis sobre gravação variam; obter o consentimento exigido onde você está é sua responsabilidade. Estas são informações gerais, não aconselhamento jurídico.
:::

## Por que algumas chamadas não são gravadas? {#why-are-some-calls-not-recorded}

Abra a **[Configuração de captura](/getting-started/permissions)**. Cada item em **Acesso obrigatório** mostra **Permitido** ou **Requer ação**; a isenção de bateria e o apoio opcional da acessibilidade ficam à parte. A linha de status abaixo deles mostra **A captura está pronta** ou **A configuração está incompleta**. Permita o que requer ação e depois faça uma chamada de teste.

Outras duas causas são normais:

- Depois de uma reinicialização ou parada forçada, o Android não deixa um app iniciar a captura do microfone em segundo plano. O CallVault mostra uma notificação pedindo que você o abra, e ao abrir a captura é reativada.
- Uma atualização obrigatória pausa novas gravações até você instalá-la; ficar sem conexão além do prazo permitido também, até o celular se conectar uma vez. Nos dois casos, a biblioteca continua acessível.

## A voz da outra pessoa está baixa ou não aparece {#the-other-person-is-faint-or-missing}

É o seu celular que decide quanto do outro lado um app normal consegue ouvir. Um app Android comum não consegue ler o áudio da chamada na rede telefônica, então o CallVault [grava pelo microfone](/user-guide/recording), e o seu lado é a parte confiável.

- Ative a opção do viva-voz. Em muitos celulares, é a única forma de a outra pessoa sair com clareza.
- Importe do gravador do fabricante do seu celular, se ele se sair melhor. Um arquivo estéreo é separado nos canais reais.
- Leia os rótulos das faixas antes de julgar o resultado. O CallVault só indica a origem que de fato encontrou.

## Os backups não acontecem {#backups-arent-happening}

- O backup privado na nuvem fica desativado até você [ativá-lo](/user-guide/sync-backup#turn-it-on): a chave fica em **Configurações → Armazenamento e sincronização** no celular e em **Perfil** na biblioteca web.
- Entre com o Google. O backup precisa de uma conta.
- Os envios esperam pelo Wi-Fi por padrão. Permita dados móveis nas mesmas configurações se não quiser que esperem.
- Talvez você tenha chegado ao limite do seu plano, em que novos backups são pausados; nada do que está armazenado é excluído. Um plano maior, ou um aumento feito por um administrador, amplia o limite.
- Abra **Configurações → Armazenamento e sincronização → Situação do backup e da sincronização** para ver a fila, as falhas e a lista **Requerem atenção**.

## Uma gravação nunca vai para o backup {#one-recording-never-backs-up}

Ela provavelmente passa do [limite de 100 MB por gravação](/user-guide/sync-backup#the-100-mb-per-file-cap). Uma gravação desse tamanho fica no celular, não é enviada e aparece em **Requerem atenção**, na **Situação do backup e da sincronização**. Reproduza, exporte ou exclua como sempre. O limite vale em todos os planos.

## O login não faz nada {#sign-in-doesnt-do-anything}

O Google é a única forma de login e precisa de uma conexão que funcione. Gravação, reprodução, busca, notas e exportação funcionam sem conta, então um login que falha tira de você o backup e a biblioteca web, e nada mais. A única exceção é o limite de gravações sem conta: novas gravações são pausadas ao chegar a 100, e entrar na conta as retoma. Conecte-se a uma rede e tente de novo.

## O app web está vazio {#the-web-app-is-empty}

[A biblioteca web](/user-guide/web-app#if-the-list-is-empty) mostra apenas gravações com backup. Ative a chave, deixe um envio terminar ou entre com a conta do celular; até lá, a lista fica vazia enquanto o celular está cheio.

Ainda sem solução? [Escreva para nós](https://callvault.aoneahsan.com/about-developer#contact) com o modelo do seu celular e a versão do Android.
