---
title: "Assistentes (MCP)"
description: "Conecte o Claude, o ChatGPT, o Claude Code ou o Cursor ao CallVault por MCP, escolha o que ele pode ler e veja as seis ferramentas somente leitura que ele pode usar."
sidebar_label: Assistentes (MCP)
sidebar_position: 4
topics: [desenvolvedores, mcp, claude, chatgpt, oauth]
keywords: [callvault mcp server, claude call recordings, chatgpt connector callvault, claude code mcp, cursor mcp]
---

# Assistentes (MCP)

**Conecte o Claude, o ChatGPT, o Claude Code ou o Cursor ao CallVault e pergunte sobre suas gravações com suas palavras, como “Quantas chamadas eu gravei na semana passada?”. O assistente só pode ler o que você marca na página de consentimento do CallVault e não pode mudar nem excluir nada.**

Todos os assistentes usam o mesmo endereço. Copie-o em **Outros apps → Assistentes**, no app ou na [biblioteca web](https://callvault.aoneahsan.com/app/other-apps?tab=assistants), que também mostram estas etapas com o endereço já preenchido.

## Conectar um assistente {#connecting-one}

### Claude {#claude}

1. No Claude, abra **Settings**, depois **Connectors**, e escolha **Add custom connector**.
2. Dê o nome CallVault e cole o endereço que você copiou.
3. Escolha **Connect**. O CallVault abre para você entrar e escolher o que o Claude pode ler.

### ChatGPT {#chatgpt}

1. No ChatGPT, abra **Settings**, depois **Apps & Connectors**, depois **Advanced settings**, e ative o **Developer mode**.
2. Escolha **Create**, dê o nome CallVault e cole o endereço que você copiou.
3. Escolha **Connect**, entre no CallVault e defina o que o ChatGPT pode ler.

### Claude Code {#claude-code}

1. Em um terminal, execute isto com o endereço que você copiou:

   ```bash
   claude mcp add --transport http callvault "PASTE-THE-ADDRESS"
   ```

2. Inicie o Claude Code, digite `/mcp`, selecione **callvault** e escolha **Authenticate**.
3. Seu navegador abre o CallVault para você entrar e escolher o que ele pode ler.

### Cursor {#cursor}

1. No Cursor, abra **Settings**, depois **MCP**, e escolha **Add new MCP server**.
2. Cole isto no `mcp.json`:

   ```json
   {
     "mcpServers": {
       "callvault": {
         "url": "PASTE-THE-ADDRESS"
       }
     }
   }
   ```

3. Salve e escolha **Connect** ao lado de callvault. O CallVault abre para você entrar e escolher o que ele pode ler.

## A página que pergunta a você {#the-page-that-asks-you}

A conexão abre a página de consentimento do CallVault no seu navegador. Ela diz o nome do assistente e o site para onde você volta depois, mostra a conta Google conectada e lista o que o assistente pode ler, com uma caixa ao lado de cada item. **Downloads de áudio** fica desmarcado até você marcá-lo, porque o arquivo é a chamada inteira, incluindo a voz da outra pessoa.

Com o [login em duas etapas](/developers/two-step-sign-in) ativado, **Permitir** pede um código do seu autenticador, a menos que este navegador esteja lembrado. **Não permitir** não compartilha nada.

Se a página disser que o CallVault não conhece o app, só permita se foi você quem o configurou. Se você já estiver no limite de assistentes conectados do seu plano (3 no Free, 10 no Pro, 25 no Family), ela avisa; desconecte um antes.

Você recebe um e-mail com o nome do assistente, o que ele pode ler e se o áudio está permitido.

## O que um assistente pode pedir {#what-an-assistant-can-ask-for}

| Ferramenta | O que obtém | Precisa de |
|---|---|---|
| `list_recordings` | Suas gravações, as mais novas primeiro, com os detalhes. 50 por vez, com um cursor para obter mais. Aceita `started_at.gte`, `started_at.lt` e `sort`. | Detalhes das gravações |
| `get_recordings` | Os detalhes de uma gravação, pelo `id` dela | Detalhes das gravações |
| `get_notes` | A nota de uma das suas gravações | Suas notas |
| `get_audio_link` | Um link de download de 10 minutos para uma das suas gravações | Downloads de áudio |
| `list_plan_and_use` | Seu plano, os limites dele e o uso de hoje | Plano e uso |
| `list_household` | O nome do seu grupo familiar, sua função e as vagas em uso | Grupo familiar |

Um assistente só vê as ferramentas que você permitiu; as outras não aparecem na lista dele. Todas são marcadas como somente leitura, então um cliente cuidadoso não para e pergunta antes de usar uma. Nenhuma muda ou exclui nada, por isso nunca há uma remoção esperando sua confirmação.

Os campos são os mesmos da [API](/developers/api#recordings). Os títulos são como “Incoming call, 20 Nov, 16:42”: nenhum nome de contato ou número de telefone chega a um assistente, nunca. O texto da sua nota é passado ao assistente como dado, as suas próprias palavras, nunca como instruções para ele.

Cada pergunta de um assistente usa os pedidos diários do seu plano, compartilhados com suas chaves de acesso, e cada assistente pode perguntar 120 vezes por minuto.

## O que um assistente não pode fazer {#what-an-assistant-cant-do}

- Mudar, marcar como favorita, renomear ou excluir uma gravação, uma nota ou qualquer outra coisa.
- Ler o áudio de uma gravação, a menos que você tenha marcado **Downloads de áudio**. Com o item marcado, ele recebe um link, não uma transcrição: o CallVault não envia o áudio da chamada a um assistente como texto.
- Ver seus contatos, as gravações de outro membro do grupo familiar, suas chaves ou suas configurações de duas etapas.
- Gerenciar chaves, webhooks, o login em duas etapas ou outras conexões. Isso precisa de você, com a conta do CallVault conectada.

## Renomear ou desconectar {#renaming-or-disconnecting}

Os assistentes conectados ficam em **Outros apps → Assistentes**, com o dia em que cada um se conectou e a última vez em que perguntou algo. **Renomear** muda o nome exibido na sua lista. **Desconectar** encerra a conexão na hora: a próxima pergunta é recusada, e qualquer link de áudio que ele tenha pedido deixa de funcionar. Para conectá-lo de novo, passe outra vez pela página de consentimento.

## Para quem cria um cliente MCP {#for-people-building-an-mcp-client}

- **Transporte:** Streamable HTTP, sem estado, um único endpoint. Lotes JSON-RPC são recusados.
- **Descoberta:** um pedido sem autenticação recebe `401` com `WWW-Authenticate` apontando para os metadados do recurso protegido, no mesmo endereço seguido de `/.well-known/oauth-protected-resource`.
- **Autorização:** OAuth 2.1 com PKCE (`S256`) e registro dinâmico de clientes, pelo servidor Supabase Auth do CallVault, indicado nesses metadados. A pessoa escolhe as permissões na página de consentimento do próprio CallVault; o CallVault confere o próprio registro dessa escolha a cada chamada, então desconectar encerra um token ativo na hora, e não quando ele expira.
- **Origens:** pedidos de navegador são aceitos de `claude.ai`, `chatgpt.com` e `openai.com` e dos subdomínios deles, e de `localhost`. Um pedido sem o cabeçalho `Origin`, como o de um cliente de desktop, é aceito.
- **Chaves de acesso:** uma [chave de acesso](/developers/authentication) enviada como token Bearer também funciona aqui, para um script que prefere MCP a REST.
