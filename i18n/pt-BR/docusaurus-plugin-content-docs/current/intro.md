---
title: "Documentação do CallVault"
description: "Como instalar o CallVault pelo APK assinado, configurar a captura, gravar e encontrar chamadas, ativar o backup privado e usar o painel de administração."
slug: /
sidebar_position: 1
sidebar_label: Introdução
topics: [visão geral, android, gravação de chamadas, tudo no aparelho]
keywords: [callvault, callvault documentation, android call recorder, signed apk, call recording privacy]
---

# Documentação do CallVault

O CallVault é um app Android que grava suas próprias chamadas telefônicas e as guarda no celular. Estas páginas explicam como ele realmente se comporta, incluindo as partes que dependem do seu aparelho, para que você decida quanto ele vale antes de contar com ele.

A documentação foi escrita para três tipos de leitor. Se você está configurando o CallVault no seu próprio celular, os [primeiros passos](/getting-started) mostram como instalar o APK assinado, conferi-lo, passar pela Configuração de captura e fazer uma chamada de teste. Se você cuida de um grupo familiar do Family ou do painel de administração, as páginas de planos e de administração tratam de vagas, concessões e versões. Se você desenvolve, as páginas para desenvolvedores descrevem a API somente leitura, a conexão com assistentes e os webhooks, e [a seção de arquitetura](/architecture) mostra como as gravações são armazenadas e sincronizadas.

Aqui você pode instalar e atualizar o app, ler para que serve cada permissão, entender como uma gravação é armazenada e rotulada, ver o que o backup privado na nuvem envia e quem pode acessá-lo, excluir uma gravação ou uma conta inteira e consultar todas as versões. [A seção de referência](/reference) reúne as perguntas frequentes e a solução de problemas. Quando uma página diz “depende do seu celular”, é isso mesmo: teste uma chamada real antes de qualquer coisa importante.

Para obter o app ou ver quanto custa, acesse o [site do CallVault](https://callvault.aoneahsan.com/), leia os [preços do CallVault](https://callvault.aoneahsan.com/pricing) ou [baixe o APK assinado](https://github.com/aoneahsan/callvault-docs/releases) na página de versões.

:::note
As leis sobre gravação variam; obter o consentimento exigido onde você está é sua responsabilidade. Estas são informações gerais, não aconselhamento jurídico.
:::

## Comece por aqui {#start-here}

1. [Instale o CallVault e confira o APK](./getting-started/install.md) com a linha dele no `SHA256SUMS` antes de abri-lo.
2. [Conceda as permissões de que a gravação precisa](./getting-started/permissions.md); cada uma aparece com o motivo do pedido.
3. [Faça uma chamada de teste](./user-guide/recording.md) e veja quais origens seu celular entregou ao CallVault.
4. [Reproduza a chamada](./user-guide/playback.md), uma faixa por vez ou como gravação combinada.
5. [Ative o backup privado na nuvem](./user-guide/sync-backup.md) só se quiser uma cópia fora do celular.

## O que seu celular consegue e não consegue ouvir {#what-your-phone-can-and-cant-hear}

Um app Android comum não consegue ler o áudio da chamada na rede telefônica. O CallVault grava pelo microfone do celular, então o seu lado é a parte confiável e, em muitos aparelhos, a outra pessoa só fica clara no viva-voz. Uma configuração opcional liga o viva-voz nas chamadas. Os resultados dependem do celular.

Se o gravador do fabricante do seu celular se sair melhor, aponte o CallVault para aquela pasta e ele importa os arquivos; uma importação estéreo é separada nos canais reais. Cada faixa traz a origem que o CallVault de fato encontrou. Uma faixa nunca é rotulada como “quem ligou” ou “outra pessoa” sem que isso esteja verificado.

## Guias mais procurados {#popular-guides}

- [Gravar suas chamadas](./user-guide/recording.md): por que a captura depende do aparelho, a gravação pelo microfone, a importação de outro gravador e o que os rótulos significam.
- [Busca e favoritos](./user-guide/search-favorites.md): encontre uma chamada por número, nome do contato ou nota, reduza a lista com filtros e marque favoritos.
- [Reprodução e velocidade](./user-guide/playback.md): controle de velocidade, reprodução por faixa e o que é uma gravação combinada.
- [Backup privado na nuvem](./user-guide/sync-backup.md): como ativar, o que sai do aparelho, o limite de 100 MB por arquivo e o que acontece quando um limite é atingido.
- [A biblioteca web](./user-guide/web-app.md): o que o navegador mostra depois do login com o Google e por que lista só as gravações sincronizadas.
- [Planos e Family](./user-guide/plans-and-family.md): limites de backup de cada plano, vagas do grupo familiar e o que acontece quando um plano termina.
- [Excluir gravações e sua conta](./user-guide/account-deletion.md): só deste celular, de todos os lugares ou a conta inteira.
- [Segurança e privacidade](./architecture/security-privacy.md): onde o áudio fica, quem pode acessá-lo e o que os serviços de análise nunca recebem.
- [O pipeline de sincronização](./architecture/pipeline.md): os estados pelos quais uma gravação passa até contar como backup feito.
- [Solução de problemas](./reference/troubleshooting.md): chamadas que não foram gravadas, o outro lado muito baixo e backups que nunca acontecem.
- [Migrar de outro gravador](./compare/index.md): para quem é melhor ficar onde está e como trazer as gravações antigas.
- [O painel de administração](./admin-guide/dashboard.md): como entrar, o que você vê e o que um administrador realmente pode acessar.

## A configuração, do download até “A captura está pronta” {#setting-up-from-download-to-capture-is-ready}

As cinco etapas de [Comece por aqui](#start-here) são o caminho inteiro. Esta seção mostra como cada uma aparece no celular, para que você saiba o que deveria estar vendo em cada ponto.

### Confira o APK antes de abri-lo {#check-the-apk-before-you-open-it}

Cada versão na [página de versões](https://github.com/aoneahsan/callvault-docs/releases) traz o APK e um arquivo `SHA256SUMS`. O nome do APK contém a data e a hora da compilação e o número da versão, então basta olhar para saber se você tem o mais novo. Execute `sha256sum` no APK, na pasta em que ele foi salvo, e compare o resultado com a linha dele no `SHA256SUMS`. Se forem diferentes, o arquivo não é o da versão publicada: exclua-o e baixe de novo. [Instalar o CallVault](./getting-started/install.md) traz os comandos.

### Permita as instalações que o Android pergunta {#allow-the-installs-android-asks-about}

O Android pergunta uma vez se seu navegador ou app de arquivos pode instalar apps. Permita para a instalação; mais tarde, o CallVault pede o mesmo para si, porque essa única permissão é o que o atualizador dele precisa. O CallVault precisa do Android 8.0 ou mais recente.

### Passe pela Configuração de captura {#work-through-capture-setup}

Abra o app e vá até **Configuração de captura**. Três linhas ficam em **Acesso obrigatório**: o microfone, o estado do telefone e as notificações. Cada uma mostra **Permitido** ou **Requer ação**. Permita todas as que requerem ação.

Duas linhas ficam à parte e são opcionais. A isenção de bateria impede que alguns fabricantes parem o gravador em segundo plano. O apoio da acessibilidade, **Ajuda para a gravação automática**, só recebe eventos de mudança de estado das janelas; [Permissões e primeiro uso](./getting-started/permissions.md) explica exatamente o que ele não consegue fazer.

Depois, leia a linha de status abaixo delas. **A captura está pronta** significa que as três linhas obrigatórias estão permitidas. **A configuração está incompleta** significa que uma delas ainda requer ação. Espere pela primeira antes de confiar ao CallVault uma chamada que importa.

### Decida sobre a opção do viva-voz {#decide-on-the-speaker-option}

A configuração de viva-voz liga o alto-falante quando uma chamada começa. Em muitos celulares, é a única forma de a voz da outra pessoa chegar com clareza ao microfone. Você pode deixá-la desativada por enquanto e decidir depois da chamada de teste.

## Sua primeira tarefa: uma chamada de teste, reproduzida {#your-first-task-one-test-call-played-back}

Faça uma chamada real, curta, para alguém que saiba do teste, e deixe-a terminar normalmente. Depois, abra a gravação na lista. O que você vê na tela de detalhes mostra como o CallVault se comporta no seu celular.

- **As duas vozes estão claras.** A gravação pelo microfone funciona neste celular. A configuração está concluída.
- **Sua voz está clara, a da outra pessoa está baixa.** É o caso comum em um celular Android comum. Ative a opção do viva-voz e tente de novo.
- **Continua baixa com o viva-voz ligado.** Se o fabricante do seu celular inclui um gravador de chamadas próprio, experimente-o. Ele pode alcançar um áudio que um app comum não consegue, e o CallVault pode [importar os arquivos dele](./user-guide/recording.md#import-from-another-recorder).
- **O CallVault avisa que a captura saiu quase em silêncio.** O microfone talvez não alcance o áudio da chamada neste celular. Abra a Configuração de captura, confira cada linha obrigatória e teste de novo antes de contar com ele.
- **Nada foi gravado.** Abra primeiro a Configuração de captura. Depois de uma reinicialização ou parada forçada, o Android não deixa um app iniciar o microfone em segundo plano, então o CallVault mostra uma notificação pedindo que você o abra; ao abrir, a gravação automática é reativada.

Aproveite para ler os rótulos das faixas. Cada faixa indica a origem que o CallVault de fato encontrou, e uma faixa nunca é rotulada como “quem ligou” ou “outra pessoa” sem que isso esteja verificado.

## Como o CallVault pensa em uma chamada {#how-callvault-thinks-about-a-call}

Poucas ideias explicam quase todas as telas do app. Conhecê-las torna o resto desta documentação mais rápido de ler.

### Uma gravação é formada por faixas e detalhes {#a-recording-is-tracks-plus-details}

Uma gravação é uma chamada. Ela guarda uma ou mais faixas de áudio e os detalhes da chamada: o número, a direção, quando começou, quanto durou, qual chip foi usado, o formato do áudio e o tamanho do arquivo. Uma faixa é uma origem: a gravação do microfone, um arquivo importado ou um canal de uma importação estéreo. Quando uma chamada tem pelo menos duas faixas audíveis ainda no celular, você pode pedir uma gravação combinada, uma única mixagem reproduzível que nunca substitui os arquivos de onde veio. [Camada de dados](./architecture/data-layer.md) lista todos os campos armazenados.

### O celular é a fonte da verdade {#the-phone-is-the-source-of-truth}

Tudo funciona no celular sem rede: gravação, lista, busca, reprodução, notas, favoritos e exportação. O banco de dados do celular é o que vale. O CallVault nunca remove uma cópia do celular antes que aquela gravação esteja sincronizada e com o checksum conferido, seja qual for sua escolha.

### Sem conta e, depois, com a conta conectada {#signed-out-then-signed-in}

Sem uma conta, você pode guardar 100 gravações. Ao chegar a 100, novas gravações ficam pausadas, enquanto reprodução, busca, notas e exportação continuam funcionando, e nada é excluído. **Entrar com o Google** remove esse limite de quantidade e libera o backup privado na nuvem. O Google é a única forma de login.

### O backup é opcional e avança por estados {#backup-is-opt-in-and-it-moves-in-states}

O backup privado na nuvem fica desativado até você ativá-lo. A partir daí, cada faixa passa pelos estados que o [pipeline de sincronização](./architecture/pipeline.md) descreve: gravada, aguardando envio, enviando, enviada, sincronizando e sincronizada. Os envios esperam pelo Wi-Fi por padrão. Uma queda de conexão faz a faixa voltar uma etapa, para nova tentativa após uma espera maior. Uma gravação acima do limite de 100 MB por gravação nunca é enviada e espera em **Requerem atenção**, com o motivo.

Depois que uma gravação é sincronizada, **Configurações → Manter arquivos locais** decide por quanto tempo o celular a guarda: sempre, até sincronizar (o padrão), ou 7 ou 30 dias após a sincronização.

### A biblioteca web é uma visão da cópia na nuvem {#the-web-library-is-a-view-of-the-cloud-copy}

A [biblioteca web](./user-guide/web-app.md) mostra apenas gravações com backup. Ela não grava e não tem uma biblioteca própria, então uma lista vazia ao lado de um celular cheio costuma significar que o backup nunca foi ativado ou que você entrou com outra conta Google.

### Os planos mudam os limites, não a gravação {#plans-change-backup-and-nothing-else}

Free, Pro e Family diferem no espaço na nuvem, nos envios por hora e nos limites da plataforma aberta. Gravação, importação, reprodução, busca, notas, favoritos e exportação são iguais em todos os planos. Um grupo familiar do Family compartilha um plano, e cada membro fica com as próprias gravações. [Planos e Family](./user-guide/plans-and-family.md) traz os números.

### Administradores podem acessar o áudio com backup {#administrators-can-reach-backed-up-audio}

O acesso de um administrador é uma concessão à parte, verificada no servidor toda vez que o painel é aberto. Ele abrange o áudio do seu backup. Não há links públicos para uma gravação nem criptografia de ponta a ponta, e [Segurança e privacidade](./architecture/security-privacy.md) declara os dois limites sem rodeios.

### As atualizações são conferidas, e algumas são obrigatórias {#updates-are-verified-and-some-are-required}

O CallVault se atualiza pela versão publicada no site e confere o arquivo, a versão e o certificado de assinatura antes que o instalador do Android abra. Uma versão obrigatória pausa novas gravações até você instalá-la. Sem conexão, o celular continua gravando por 14 dias por padrão, contados desde a última verificação confirmada.

## Remover uma gravação, de três formas {#removing-a-recording-three-ways}

O CallVault oferece três tamanhos de exclusão, e a diferença importa quando o backup privado na nuvem está ativado.

1. **Remover o áudio da chamada deste aparelho** tira o áudio deste celular e deixa na sua conta a cópia com backup, que a biblioteca web ainda pode reproduzir.
2. **Excluir de todos os lugares** pede ao servidor que remova os arquivos na nuvem e os detalhes da chamada. Em uma gravação com backup, a cópia do celular só sai depois que o servidor confirma. Se o app mostrar “O servidor ainda está processando”, tente de novo na tela de detalhes da gravação.
3. **Excluir conta**, em Perfil, remove suas gravações com backup, os detalhes delas e, depois, o seu login. Você digita DELETE para começar. Quando o resultado de um envio não está claro, o pedido continua aberto até um administrador verificar aquele arquivo; portanto, uma exclusão concluída significa que todos os arquivos na nuvem se foram.

Nenhuma das três toca em uma cópia que você exportou. [Excluir gravações e sua conta](./user-guide/account-deletion.md) explica cada uma.

## Manter sua própria cópia fora do CallVault {#keeping-your-own-copy-outside-callvault}

Na tela de detalhes de uma gravação, você pode compartilhar o áudio com outro app ou salvá-lo em Downloads e, na lista, pode selecionar várias gravações para exportar ou excluir juntas. Um arquivo exportado saiu do armazenamento privado do CallVault: outros apps podem vê-lo, o backup não o acompanha e a exclusão da conta não mexe nele. Trate-o como qualquer outra gravação sensível e leia [Lei sobre gravação de chamadas](./getting-started/legal-disclaimer.md) antes de enviar uma a alguém. [Reprodução e exportação](./user-guide/playback.md) traz as etapas.

## Glossário {#glossary}

| Termo | O que significa no CallVault |
|---|---|
| Gravação | Uma chamada: as faixas de áudio e os detalhes dela. |
| Faixa | Uma origem de áudio em uma gravação. O rótulo indica a origem que o CallVault encontrou. |
| Gravação combinada | Uma mixagem reproduzível das faixas disponíveis de uma chamada, feita a pedido. |
| Configuração de captura | A tela que verifica os acessos de que a gravação precisa. |
| A captura está pronta | A linha de status quando as três linhas obrigatórias estão permitidas. |
| A configuração está incompleta | A linha de status quando uma linha obrigatória ainda requer ação. |
| Gravação automática | O estado de prontidão, sempre visível, em que o CallVault grava as chamadas quando elas começam. |
| Ajuda para a gravação automática | O apoio opcional da acessibilidade. Só recebe eventos de mudança de estado das janelas. |
| Limite de quantidade | As 100 gravações que você pode guardar sem entrar na conta. |
| Backup privado na nuvem | Backup opcional das gravações em arquivos privados; também é o nome da chave. |
| Limite por gravação | O máximo de 100 MB para a cópia na nuvem de uma gravação, em todos os planos. |
| Requerem atenção | A lista em **Situação do backup e da sincronização** com tudo o que parou, cada item com um motivo. |
| Sincronizada | O último estado do pipeline: o áudio foi enviado e os detalhes da chamada foram espelhados. |
| Biblioteca web | A visão das suas gravações com backup no navegador, com a conta conectada. |
| Grupo familiar | Um grupo do Family de até 5 membros, contando o responsável. |
| Vaga | Um lugar pago em um grupo familiar. O Family começa com 3 vagas. |
| Atualização obrigatória | Uma versão que o celular precisa instalar antes de voltar a gravar. |
| Dias sem conexão | Por quanto tempo um celular continua gravando sem uma verificação confirmada de atualização; 14 por padrão. |
| `SHA256SUMS` | O arquivo em cada versão que contém o checksum do APK dela. |

## Onde fica cada configuração {#where-each-setting-lives}

| Configuração | No celular | Na biblioteca web |
|---|---|---|
| Backup privado na nuvem | Configurações → Armazenamento e sincronização | Perfil |
| Enviar só por Wi-Fi | Configurações → Armazenamento e sincronização | Não disponível |
| Situação do backup e da sincronização | Configurações → Armazenamento e sincronização → Situação do backup e da sincronização | Não disponível |
| Manter arquivos locais | Configurações → Manter arquivos locais | Não disponível |
| Configuração de captura | A tela Configuração de captura | Não disponível |
| Plano, data final e grupo familiar | Configurações → Perfil | Perfil |
| Idioma | Configurações → Perfil | Perfil |
| Aparência | O ícone de paleta no topo da tela | O ícone de paleta no topo da tela |
| Login em duas etapas, chaves de acesso, assistentes, webhooks | Configurações → Privacidade e segurança → Segurança e Outros apps | Segurança e Outros apps |
| Excluir conta | Configurações → Perfil → Excluir conta | Perfil → Excluir conta |

## Quando algo dá errado: onde olhar {#when-something-goes-wrong-where-to-look}

| O que você percebe | Olhe aqui primeiro | Depois leia |
|---|---|---|
| Uma chamada não foi gravada | A linha de status da Configuração de captura | [Solução de problemas](./reference/troubleshooting.md#why-are-some-calls-not-recorded) |
| A voz da outra pessoa está baixa | A opção do viva-voz e, depois, o gravador do fabricante | [Gravar suas chamadas](./user-guide/recording.md) |
| O CallVault avisa que uma captura saiu em silêncio | A Configuração de captura e, depois, uma segunda chamada de teste | [Solução de problemas](./reference/troubleshooting.md#the-other-person-is-faint-or-missing) |
| Nada vai para o backup | A chave **Backup privado na nuvem**, o login, o Wi-Fi | [Os backups não acontecem](./reference/troubleshooting.md#backups-arent-happening) |
| Uma gravação nunca vai para o backup | **Requerem atenção**, em Situação do backup e da sincronização | [O limite de 100 MB por arquivo](./user-guide/sync-backup.md#the-100-mb-per-file-cap) |
| A biblioteca web está vazia | A chave e, depois, qual conta Google você usou | [Se a lista estiver vazia](./user-guide/web-app.md#if-the-list-is-empty) |
| A gravação foi pausada | Um aviso de atualização ou o limite de gravações sem conta | [Como atualizo o CallVault?](./getting-started/install.md#how-do-i-update-callvault) |
| A exclusão da conta ainda está em processamento | Abra de novo **Excluir conta** em Perfil | [Excluir gravações e sua conta](./user-guide/account-deletion.md) |

## Uma lista curta antes de uma chamada que importa {#a-short-checklist-before-a-call-that-matters}

Passe por ela uma vez em um celular novo e de novo depois de uma grande atualização do Android, porque é o seu celular, não o CallVault, que decide o que um app comum consegue ouvir.

1. A Configuração de captura mostra **A captura está pronta**.
2. A notificação de gravação aparece quando uma chamada começa. Se não aparecer, abra o CallVault uma vez para reativar a gravação automática.
3. Uma chamada de teste feita nos últimos dias foi reproduzida com as vozes de que você precisa.
4. A opção do viva-voz está como aquela chamada de teste pediu.
5. Se você conta com o backup, a **Situação do backup e da sincronização** não mostra nada em **Requerem atenção**, e a biblioteca web lista sua última chamada com backup.
6. O celular não está esperando uma atualização obrigatória. Quando uma chega, novas gravações ficam pausadas até você instalá-la.

Nada disso substitui pedir o consentimento onde a lei exige. O CallVault mostra um aviso no app e uma notificação durante toda a chamada, e não avisa a outra pessoa.

## Para responsáveis do Family, administradores e desenvolvedores {#for-family-owners-administrators-and-developers}

O responsável por um Family precisa de uma página só: [Planos e Family](./user-guide/plans-and-family.md) trata da criação do grupo familiar, da escolha de 3 a 5 vagas, dos convites, da saída de membros e do que acontece quando o plano termina.

Administradores começam pelo [painel de administração](./admin-guide/dashboard.md). [Gerenciar usuários](./admin-guide/user-management.md) trata das contas, [Funções e acesso](./admin-guide/roles.md) explica como a concessão de administrador é dada e retirada, e [Planos e versões](./admin-guide/plans-and-releases.md) trata dos limites dos planos, das concessões, da publicação de uma versão para Android e do registro de auditoria em que toda alteração privilegiada fica anotada.

Desenvolvedores começam em [CallVault para desenvolvedores](./developers/index.md). Uma chave de acesso, um assistente conectado ou um webhook lê partes de uma conta, somente leitura. Com o [login em duas etapas](./developers/two-step-sign-in.md) ativado, mostrar uma chave de novo pede um código novo. As páginas sobre [a API](./developers/api.md), [assistentes](./developers/assistants.md) e [webhooks](./developers/webhooks.md) trazem os detalhes.

## O que esta documentação não promete {#what-these-docs-wont-promise}

O CallVault não pode prometer que as duas vozes fiquem claras em todos os celulares, porque um app Android comum não consegue ler o áudio da chamada na rede telefônica. Ele não está no Google Play e não tem versão para iPhone. Não grava chamadas do WhatsApp nem outras pela internet. O backup não tem criptografia de ponta a ponta, e um administrador do CallVault pode acessar o áudio com backup. Onde uma página diz “depende do seu celular”, a resposta é a chamada de teste, e [Lei sobre gravação de chamadas](./getting-started/legal-disclaimer.md) trata da parte que depende de onde você mora.

## Perguntas sobre esta documentação {#questions-about-these-docs}

### Por onde começo se acabei de instalar o CallVault? {#where-do-i-start-if-ive-just-installed-callvault}

Abra a Configuração de captura no app e siga-a até ela informar que a captura está pronta; depois, faça uma chamada de teste real. A página de permissões explica cada pedido, e o guia de gravação mostra como deve ser uma gravação concluída.

### Como verifico se o APK que baixei é legítimo? {#how-do-i-check-that-the-apk-i-downloaded-is-genuine}

Baixe o arquivo `SHA256SUMS` da mesma versão, execute `sha256sum` no APK e compare o resultado com a linha dele. Se forem diferentes, não instale; baixe de novo. Depois da primeira instalação, o próprio app confere cada atualização.

### Posso trazer gravações do meu gravador antigo? {#can-i-bring-recordings-from-my-old-recorder}

Sim, se ele salva os arquivos em uma pasta do celular. O CallVault importa do gravador do fabricante do celular ou de uma pasta compatível com o BCR, e os guias de comparação explicam como migrar de 11 outros gravadores.

### Quais páginas são para administradores? {#which-pages-are-for-administrators}

O [guia de administração](/admin-guide) trata do painel, do gerenciamento de usuários, das funções e de como os planos e as versões para Android são publicados. O responsável por um Family só precisa da página de planos e Family.

### Existe uma API do CallVault? {#is-there-an-api-for-callvault}

Sim, e ela é somente leitura. Uma chave de acesso, um assistente conectado, como o Claude ou o ChatGPT, ou um webhook pode ler partes da sua própria conta; nenhum deles pode mudar ou excluir nada. A visão geral para desenvolvedores lista o que cada um vê.

### Onde estão as notas de versão? {#where-are-the-release-notes}

Todas as versões estão no [registro de alterações](./changelog.md), e as [novidades do CallVault](/updates) trazem os textos mais longos de cada versão. O feed do site do CallVault lista as mesmas versões.

## Sobre esta documentação {#about-these-docs}

Última atualização: 21 de dezembro de 2026. Criado por [Ahsan Mahmood](https://aoneahsan.com/) e publicado pela [Zaions](https://zaions.com/). Não há anúncios de terceiros no CallVault. Ele conta o uso com serviços de análise, que nunca recebem gravações, notas, números ou nomes.
