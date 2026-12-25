---
title: "Planos e versões"
description: "Para administradores do CallVault: publicar uma versão com os arquivos do GitHub, a política de versões, limites, concessões, uso da nuvem e registro de auditoria."
sidebar_position: 4
topics: [administração, versões, planos, auditoria]
keywords: [callvault admin releases, plan limits, grant provenance, audit log]
---

# Planos e versões

Todo celular lê a política de versões que você define aqui, e toda conta recebe os limites que você define aqui. Estas telas são só para administradores e ficam na barra lateral da administração. O servidor recusa qualquer alteração de outra pessoa, e cada alteração entra no registro de auditoria.

## Publique uma versão {#publish-a-release}

1. Abra **Administração · Versões**.
2. Preencha **Publicar uma versão** com os dados da versão no GitHub e do `SHA256SUMS` dela: nome da versão, código da versão, URL de download, SHA-256, SHA-256 do certificado de assinatura e tamanho em bytes.
3. Defina o canal como **Pré-lançamento (testes em aparelhos)** ou **Estável**.
4. Selecione **Publicar registro de versão**.

[O atualizador](/getting-started/install#how-do-i-update-callvault) recusa qualquer APK cujo hash, código da versão ou assinatura seja diferente desse registro, ou cujo nome de pacote seja diferente do app instalado; portanto, publique o registro a partir dos arquivos da versão, não de memória. Um código da versão é único dentro do canal. Os registros nunca são excluídos pela API, então retire um de uso desativando-o, o que o tira da política imediatamente.

## Defina a política de versões {#set-the-release-policy}

A **Política de versões** é o que todo celular recebe. Ela traz a versão mais recente, o código da versão mínima aceita, a data a partir da qual é obrigatória, o prazo sem conexão em dias (de 1 a 30, 14 por padrão), o intervalo de verificação em horas (de 1 a 168, 24 por padrão) e se a política está ativada.

Um celular abaixo da versão mínima entra no modo só atualizador. A biblioteca continua acessível, e novas gravações ficam pausadas até a atualização ser instalada; o celular diz isso na tela, em vez de parar em silêncio. Só reduza o prazo sem conexão se houver um motivo: é ele que separa alguém em viagem de um gravador pausado.

## Mude o que um plano inclui {#change-what-a-plan-includes}

1. Abra **Administração · Planos**.
2. Preencha **Criar um plano**: ID do plano, nome de exibição, preço por mês, preço por ano, armazenamento na nuvem em GB, tamanho por gravação em MB, objetos e envios por hora.
3. Selecione **Salvar plano**.

O ID do plano é a chave e não pode ser mudado. [Os quatro limites](/user-guide/plans-and-family) do registro são o que o servidor aplica, e por isso aumentar um deles é uma edição de administrador, não uma nova versão.

## Dê a uma conta um plano ou um limite {#give-one-account-a-plan-or-a-limit}

1. **Mudar o plano de um usuário** recebe a conta, o plano, a data final e uma nota que aparece na origem da concessão.
2. **Definir exceção nos limites de um usuário** recebe o armazenamento na nuvem e os envios por hora daquela conta, com um motivo; um campo vazio mantém o valor do plano.
3. **Origem da concessão** mostra de onde veio o plano atual da conta.

Concessões do mesmo plano estendem o prazo e nunca o encurtam. Uma renovação com data final anterior mantém a data posterior. O Family é concedido com um número de vagas: nunca abaixo de 3, e nunca abaixo do número de membros que já estão no grupo familiar.

## Leia o uso da nuvem {#read-cloud-usage}

**Administração · Uso da nuvem** mostra o áudio armazenado em todas as contas e, depois, uma linha para cada conta com o limite efetivo após o plano e qualquer exceção. **Ajustar limites** abre a página de planos com essa conta já selecionada.

## Áudio legado {#legacy-audio}

Não há nada a fazer aqui. **Migrar áudio legado**, na aba **Administração · Uso da nuvem**, trabalha em lotes de até 50 em todas as contas: copia cada arquivo para o armazenamento privado, confere o checksum, exclui o arquivo público e apaga o antigo link público. A migração foi feita em 17/09/2026, e não resta nenhum arquivo público de gravação.

## Leia o registro de auditoria {#read-the-audit-log}

**Administração · Registro de auditoria** só aceita acréscimos. Cada alteração privilegiada acrescenta uma linha com o autor, a ação, o alvo e os valores de antes e depois, e nada ali pode ser editado ou removido.
