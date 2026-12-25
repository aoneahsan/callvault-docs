---
title: "Instalar o CallVault"
description: "Instale o CallVault no Android 8.0 ou mais recente: baixe o APK assinado, confira o SHA-256, conclua a Configuração de captura e teste uma chamada real."
sidebar_position: 1
topics: [instalação, apk, android, atualizações]
keywords: [install apk android, sideload call recorder, verify sha256 apk, update sideloaded app]
---

# Instalar o CallVault

Baixe o APK assinado da página de versões do CallVault, permita que seu navegador instale apps e abra o arquivo. O CallVault não está no Google Play. Ele é distribuído como um APK assinado, que você baixa do site do CallVault. Você precisa de um celular com Android 8.0 ou mais recente.

A versão 1.4.0 é um pré-lançamento para testes em aparelhos; o botão de download do site aparece quando uma versão é marcada como estável e, até lá, pegue o APK na página de versões abaixo.

:::note
As leis sobre gravação variam; obter o consentimento exigido onde você está é sua responsabilidade. Estas são informações gerais, não aconselhamento jurídico.
:::

## Obtenha o APK {#get-the-apk}

1. Abra a [página pública de versões](https://github.com/aoneahsan/callvault-docs/releases).
2. Baixe o APK da versão mais nova. O nome do arquivo traz a data e a hora da compilação e o número da versão.
3. Baixe o arquivo `SHA256SUMS` da mesma versão.

## Confira o que você baixou {#check-what-you-downloaded}

Execute isto na pasta em que o download foi salvo:

```bash
sha256sum callvault-*.apk
```

Compare o resultado que ele mostra com a linha do seu arquivo no `SHA256SUMS`. Ou os dois são iguais, ou o que você baixou não é a versão publicada. Se forem diferentes, não instale. Baixe de novo.

## Instale {#install-it}

1. Abra o APK.
2. Permita que seu navegador ou app de arquivos instale apps quando o Android perguntar.
3. Confirme a instalação.

## Primeiro uso {#first-run}

Abra o CallVault e passe pela **Configuração de captura**. Ela lista o microfone, o estado do telefone e as notificações em **Acesso obrigatório**, cada um com **Permitido** ou **Requer ação**, enquanto a isenção de bateria e o apoio opcional da acessibilidade ficam à parte. Permita tudo o que mostrar **Requer ação** e depois leia a linha de status abaixo: ela mostra **A captura está pronta** ou **A configuração está incompleta**.

Espere por **A captura está pronta** antes de confiar ao CallVault algo importante. Depois, faça uma chamada real e ouça a gravação. Esse teste é a única forma honesta de saber o que seu celular entrega.

## Como atualizo o CallVault? {#how-do-i-update-callvault}

O CallVault se atualiza pela versão publicada no site. Ele consulta a política de versões, baixa o APK, confere o tamanho do arquivo, o SHA-256, o código e o nome da versão com essa política e confirma que o nome do pacote e o certificado de assinatura são os mesmos do app já instalado. Só então abre o instalador do Android. Nada é instalado sem você saber. Se alguma verificação falhar, o download é descartado e nada é instalado; o caminho manual abaixo continua funcionando e, se nenhum dos dois instalar, [escreva para nós](https://callvault.aoneahsan.com/about-developer#contact). O Android pede uma vez que você permita ao CallVault instalar apps, e essa única permissão é o que o atualizador precisa.

A tela de atualização mostra a versão, o arquivo e o tamanho dele, com **Baixar APK verificado** e **Ver notas da versão**.

Quando uma versão se torna obrigatória, novas gravações ficam pausadas assim que o celular fica sabendo, e a biblioteca continua acessível até você instalar. Sem conexão, nada é pausado: o celular continua gravando por 14 dias por padrão (um administrador pode definir de 1 a 30), contados desde a última verificação confirmada, e depois disso pausa novas gravações até se conectar uma vez. Uma falha do servidor nunca consome esses dias.

Prefere fazer você mesmo? Baixe o APK mais novo da página de versões e confira o SHA-256 dele outra vez. Depois, abra-o exatamente como na primeira vez. O Android só substitui um app já instalado quando o certificado de assinatura do novo APK é igual ao do instalado, e a verificação de assinatura do próprio atualizador segue essa mesma regra.

## O que fazer em seguida {#what-to-do-next}

Leia [Permissões e primeiro uso](/getting-started/permissions), que explica o que cada item da Configuração de captura pede.

Travou mais adiante? [A seção de referência do CallVault](/reference) reúne as perguntas frequentes e a solução de problemas.
