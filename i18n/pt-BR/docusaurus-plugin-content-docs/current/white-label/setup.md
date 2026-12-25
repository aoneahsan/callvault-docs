---
title: "Como configurar um CallVault white-label"
description: "As etapas de uma solicitação white-label até o primeiro download do CallVault pelos seus usuários: seus dados, o domínio, a marca, o APK assinado e a página de download."
sidebar_position: 3
topics: [white-label, licenciamento]
keywords: [white label app setup, rebrand android app domain]
---

# Como configurar um CallVault white-label

1. **Envie a solicitação.** Use o formulário da [página de preços](https://callvault.aoneahsan.com/white-label/pricing). O pagamento on-line ainda não está aberto para o CallVault, então respondemos por e-mail com o orçamento e estas etapas. Você paga por transferência bancária pela Wise, e a licença é emitida assim que a confirmarmos.
2. **Envie sua marca.** O nome do seu app, um ícone em SVG ou um PNG grande, suas cores e o domínio de onde seus usuários vão baixar.
3. **Aponte seu domínio.** Enviamos o registro DNS a adicionar. A página de download, a biblioteca web e o arquivo de licença são disponibilizados nesse domínio.
4. **Geramos e assinamos seu APK.** Ele leva seu nome, seu nome de pacote e uma chave de licença própria. Nós o publicamos com o arquivo `SHA256SUMS` na sua página de download.
5. **Teste uma chamada real.** Instale-o em um celular que você usa e faça uma chamada de teste antes de contar aos seus usuários.
6. **Seu período de atualizações começa** no dia em que você pagou, não no dia em que o app entrou no ar.

Cada implantação disponibiliza a licença em `/.well-known/callvault-white-label-license.json`, então qualquer pessoa pode [verificá-la](./verify.md).

## Relacionado {#related}

- [O que um CallVault white-label inclui](./delivered.md): o APK, a página de download, o backup e o painel que você está configurando.
- [O que as empresas perguntam antes de licenciar o CallVault](./faq.md), do código-fonte ao pagamento.
