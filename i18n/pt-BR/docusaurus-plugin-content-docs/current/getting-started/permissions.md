---
title: "Permissões e primeiro uso"
description: "O que a Configuração de captura do CallVault pede: microfone, estado do telefone e notificações, a isenção de bateria opcional e o que “A captura está pronta” confirma."
sidebar_position: 2
topics: [permissões, primeiro uso, privacidade, android]
keywords: [callvault permissions, record audio permission, battery optimization, onboarding]
---

# Permissões e primeiro uso

O CallVault pede o menor conjunto de permissões possível. A **Configuração de captura** mostra as cinco que precisam de uma decisão sua, cada uma com o estado atual; a lista completa do que o app declara está mais abaixo nesta página.

## Configuração de captura {#capture-setup}

Abra-a no primeiro uso e sempre que faltar uma chamada. Ela lista três linhas em **Acesso obrigatório**, que são o microfone, o estado do telefone e as notificações, cada uma com **Permitido** ou **Requer ação**. Abaixo delas ficam duas linhas que não são obrigatórias: a isenção de bateria, com **Permitido** ou **Permitir**, e o apoio opcional da acessibilidade, com **Permitido** ou **Abrir configurações de acessibilidade**.

Abaixo das linhas está a linha de status que decide tudo: **A captura está pronta** ou **A configuração está incompleta**. Leia essa, não as outras. “A captura está pronta” significa que as três linhas obrigatórias estão permitidas. Não significa que todas as linhas da tela mostram Permitido, e isso nunca vai acontecer se você pular as opcionais de propósito.

## Para que serve cada permissão {#what-each-permission-is-for}

Três destas são as linhas de **Acesso obrigatório** da Configuração de captura, e outras duas (a isenção de bateria e o apoio da acessibilidade) são as linhas opcionais dela. As demais são declaradas pelo app e concedidas pelo Android sem perguntar nada a você.

| Permissão | Situação | Por quê |
|---|---|---|
| Microfone | Obrigatória | Gravar o áudio enquanto há uma chamada |
| Estado do telefone | Obrigatória | Saber quando uma chamada começa e quando termina |
| Notificações | Obrigatória | Mostrar a notificação que o serviço de gravação precisa exibir |
| Serviço em primeiro plano (microfone) | Declarada | Continuar gravando enquanto você usa outro app. O Android a concede ao serviço de gravação; não há pergunta para responder |
| Executar ao iniciar | Recomendada | Lembrar você de reativar a gravação depois de uma reinicialização |
| Ignorar otimizações de bateria | Solicitada | Impedir que o sistema encerre o gravador em segundo plano |
| Modificar configurações de áudio | Usada | Ligar o viva-voz quando você ativou essa opção |
| Instalar pacotes | Usada | Abrir o instalador do Android para uma atualização verificada |
| Biometria | Opcional | O bloqueio do app |
| Wake lock | Usada | Manter o processo de envio em execução |
| Internet e estado da rede | Usada | Backup e verificações de atualização |
| Gravação no armazenamento, Android 9 e anteriores | Usada | Exportar para Downloads |

## O apoio da acessibilidade {#the-accessibility-assist}

Este fica desativado até você ativá-lo nas configurações de acessibilidade do Android, e vale a pena saber exatamente o que ele é. É um serviço de acessibilidade do Android, declarado, chamado **Ajuda para a gravação automática**. Ele recebe eventos de mudança de estado das janelas. Nada mais. Não consegue obter o conteúdo das janelas, ler o que está na sua tela, fazer gestos nem alcançar o áudio de chamadas que o sistema não entrega. Ele existe para que o CallVault continue disponível para os sinais de estado da chamada. É só isso que ele faz.

## Restrições de bateria {#battery-restrictions}

Alguns fabricantes param os serviços em segundo plano com tanta força que uma gravação se perde. Permita a isenção de bateria quando a Configuração de captura oferecer, deixe a notificação de gravação ativada e, se o celular ainda restringir o CallVault, permita-o também nas configurações de apps do próprio Android.

## Conclua a próxima etapa {#complete-the-next-step}

Espere por **A captura está pronta**, depois faça uma chamada real e ouça a gravação. [Gravar suas chamadas](/user-guide/recording) explica o que você provavelmente vai ouvir.
