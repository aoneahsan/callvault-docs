---
title: "CallVault para desenvolvedores"
description: "O que seu script, um assistente como o Claude ou o ChatGPT ou seu servidor pode ler da sua conta do CallVault, e o que cada plano permite. Tudo somente leitura."
sidebar_label: Visão geral
sidebar_position: 1
slug: /developers
topics: [desenvolvedores, api, mcp, webhooks, duas etapas]
keywords: [callvault api, callvault mcp, call recorder api, callvault webhooks, call recording claude]
---

# CallVault para desenvolvedores

**Um script com uma chave de acesso, um assistente de IA que você conecta ou seu próprio servidor pode ler partes da sua conta do CallVault. Nenhum deles pode mudar ou excluir nada.** Eles leem os detalhes das gravações, suas próprias notas, seu plano e seu grupo familiar e, só se você marcar, um link de download de 10 minutos para uma das suas próprias gravações. Nomes de contatos e números de telefone nunca saem do CallVault.

Você configura cada um em **Outros apps**:

- **App Android:** Configurações → Privacidade e segurança → Outros apps. O app Android tem isso a partir da versão 1.8.
- **Biblioteca web:** [Outros apps](https://callvault.aoneahsan.com/app/other-apps) na barra lateral em uma tela larga, ou a linha **Outros apps** na aba Perfil em uma estreita.

Os dois mostram a mesma lista. Uma chave que você desativa no celular também fica desativada no navegador.

## Três formas de entrar {#three-ways-in}

| Você quer | Use | Página |
|---|---|---|
| Que um script, uma rotina de backup ou uma planilha leia suas gravações | Uma chave de acesso e a API REST | [Chaves de acesso](/developers/authentication), [A API](/developers/api) |
| Perguntar ao Claude, ChatGPT, Claude Code ou Cursor sobre suas chamadas | Um assistente conectado por MCP | [Assistentes](/developers/assistants) |
| Que seu servidor saiba no momento em que uma gravação chega | Um endereço de webhook | [Webhooks](/developers/webhooks) |

Cada um age em seu nome e vê só a sua própria conta, e só as partes que você marcou para ele. As regras em nível de linha da sua conta decidem cada resposta, as mesmas regras sob as quais o app funciona.

## O que eles podem ler {#what-they-can-read}

Você marca estes itens um por um ao criar uma chave ou conectar um assistente.

| Item | Permissão | O que lê |
|---|---|---|
| Detalhes das gravações | `recordings:read` | Título, data, duração e rótulos. O título é formado pela direção e pelo horário, como “Incoming call, 20 Nov, 16:42”. Os rótulos são `phone_call` ou `microphone`, `starred` e o celular em que foi gravada. |
| Suas notas | `notes:read` | O texto de uma nota que você falou ou digitou em uma das suas próprias gravações. |
| Downloads de áudio | `audio:read` | Um link que baixa uma das suas próprias gravações e deixa de funcionar depois de 10 minutos. |
| Plano e uso | `account:read` | Seu plano, os limites dele e quanto você já usou. |
| Grupo familiar | `household:read` | O nome do grupo, sua função e quantas vagas estão em uso. |

:::warning O áudio é a chamada inteira
Um arquivo de áudio é a chamada como foi gravada, incluindo a voz da outra pessoa. Marque **Downloads de áudio** só para um app em que você confia. Na página de consentimento, esse item fica desmarcado até você marcá-lo.
:::

O áudio só existe fora do celular para gravações que terminaram de ser enviadas para o [backup privado na nuvem](/user-guide/sync-backup). Com o backup desativado, um app externo pode ler os detalhes e as notas do que já tinha backup antes, e nenhum áudio.

## O que eles nunca alcançam {#what-they-can-never-reach}

- Mudar ou excluir qualquer coisa: gravações, notas, rótulos, seu plano, seu grupo familiar ou suas configurações.
- Seus contatos. Nomes e números de telefone ficam com suas gravações no CallVault e nunca são enviados para fora.
- Gravações feitas por outras pessoas do seu grupo familiar.
- Suas chaves, os segredos dos webhooks, os códigos de recuperação e as configurações de duas etapas.
- A conta de outra pessoa ou as páginas de administração.

## Os endereços {#the-addresses}

| O quê | Endereço |
|---|---|
| API REST | Copie o **Endereço da API** em [Outros apps → Chaves de acesso](https://callvault.aoneahsan.com/app/other-apps?tab=keys) |
| Documento OpenAPI 3.1 | O endereço da API seguido de `/openapi.json`, ou `/openapi.md` para Markdown |
| Servidor MCP para assistentes | Copie em [Outros apps → Assistentes](https://callvault.aoneahsan.com/app/other-apps?tab=assistants) |
| Página de consentimento | `https://callvault.aoneahsan.com/oauth/consent` (um assistente a abre para você) |

Os dois endereços OpenAPI respondem sem chave, então um gerador de código ou um agente pode lê-los diretamente.

## Limites de cada plano {#limits-on-each-plan}

| Plano | Chaves de acesso ao mesmo tempo | Pedidos por dia | Endereços de webhook | Assistentes conectados |
|---|---|---|---|---|
| Free | 5 | 5.000 | 3 | 3 |
| Pro | 25 | 50.000 | 20 | 10 |
| Family | 50 | 100.000 | 40 | 25 |

Os limites do Family valem para a conta de cada membro. Os pedidos por dia somam todas as chaves e todos os assistentes da sua conta e recomeçam à meia-noite UTC. Além disso, cada chave ou assistente pode fazer 120 pedidos por minuto, o que impede um loop descontrolado de gastar o dia em poucos segundos. **Outros apps → Uso** mostra quanto você já usou. Os planos em si estão em [Planos e Family](/user-guide/plans-and-family).

## Login em duas etapas {#two-step-sign-in}

Sem ele, qualquer pessoa que consiga entrar na sua conta Google poderia criar uma chave. O [login em duas etapas](/developers/two-step-sign-in) acrescenta um código de seis dígitos de um app autenticador e, com ele ativado, mostrar uma chave de novo sempre exige um código novo.

## Toda mudança gera um e-mail {#every-change-is-emailed}

O CallVault envia um e-mail quando uma chave é criada, quando um assistente se conecta, quando as duas etapas são ativadas ou desativadas, quando um código de recuperação é usado e quando um endereço de webhook é desativado depois de falhar. Cada e-mail diz de onde veio a mudança, como “App CallVault em um celular Android”, então uma que você não fez chama a atenção.

Como os dados que essas chaves e assistentes leem são armazenados, sincronizados e protegidos está na [seção de arquitetura do CallVault](/architecture).
