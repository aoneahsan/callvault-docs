---
title: "Verificar uma licença do CallVault"
description: "Como verificar se um CallVault white-label está licenciado, pela chave de licença ou pelo domínio em que funciona, o que cada resposta significa e quem faz a verificação."
sidebar_position: 5
topics: [white-label, licenciamento]
keywords: [verify white label licence, callvault licence check]
---

# Verificar uma licença do CallVault

Abra a [página de verificação de licença](https://callvault.aoneahsan.com/verify-license) e digite uma chave de licença ou um domínio. A verificação é feita pelo nosso serviço de licenciamento.

## Pela chave {#by-key}

Uma chave começa com `CALLVAULT-WL-`. A resposta é uma destas:

| Resposta | Significado |
|---|---|
| Válida | A licença está ativa; a página mostra o licenciado, os domínios dele e a data em que as atualizações terminam |
| Aguardando configuração | Emitida e paga; a implantação ainda não terminou |
| Revogada | A licença não cobre mais nenhuma implantação |
| Não encontrada | Nenhuma licença do CallVault tem esta chave |

## Pelo domínio {#by-domain}

O serviço lê `https://<domain>/.well-known/callvault-white-label-license.json` e verifica a chave indicada ali. Ele informa se o domínio usa um CallVault licenciado, disponibiliza uma licença de outro domínio, disponibiliza uma licença revogada ou não disponibiliza nenhum arquivo de licença.

## Dentro do app {#inside-the-app}

Uma versão white-label verifica a própria licença uma vez ao iniciar e de novo quando volta ao primeiro plano, nunca por temporizador. Se a licença for revogada ou não cobrir o domínio daquela versão, o app mostra “Esta licença não está ativa” com um link para esta verificação. Nada no celular é excluído, e um celular sem conexão continua funcionando.

## Relacionado {#related}

- [Como configurar um CallVault white-label](./setup.md), incluindo onde o arquivo de licença fica disponível.
- [O que as empresas perguntam antes de licenciar o CallVault](./faq.md).
- [Visão geral de white-label e licenciamento](./index.md).
