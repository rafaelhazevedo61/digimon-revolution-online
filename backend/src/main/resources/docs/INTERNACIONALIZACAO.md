# Internacionalização — primeira etapa

## Idiomas e escopo

O jogo passa a oferecer seleção de **português, inglês e espanhol**. Esta entrega cria a estrutura e traduz um primeiro conjunto de interface; não representa a tradução completa do jogo.

| Código salvo | Locale da interface | Opção |
| --- | --- | --- |
| pt | pt-BR | Português (Brasil) |
| en | en | English |
| es | es | Español |

Traduzidos: login, cadastro, labels/placeholders, estados dos botões, mensagens de validação do cliente, credenciais inválidas no login, erros de rede/sessão, barra de atalhos, títulos/descrições/grupos do menu Mais, tela inicial de Configurações e tela Idioma. Labels acessíveis e `html.lang` acompanham a seleção.

**Permanecem para outras etapas:** telas de jogo internas, seleção inicial de Digitama, painéis internos de configurações (senha/sessões/atalhos etc.), itens, técnicas, missões, conquistas, tutorial, resultados/históricos de combate, notificações e mensagens de negócio arbitrárias do servidor. O admin permanece em português. Traduzir o link de uma funcionalidade no menu não traduz seu conteúdo interno. Login, Mais e Idioma exibem um aviso sobre essa cobertura parcial.

## Fluxo do jogador

- Antes de entrar, use os três botões com bandeiras (Brasil, Estados Unidos e Espanha) e nomes dos idiomas no login/cadastro. A opção ativa fica destacada, com estado acessível aria-pressed e navegação por teclado. As bandeiras são SVG locais, sem depender de emojis ou serviços externos. A alteração atualiza os textos sem recriar o formulário: dados preenchidos, aba selecionada e estado de exibição da senha são preservados.
- Autenticado, abra **Mais → Configurações → Idioma do jogo**, escolha e salve. A preferência vale para a conta, em outros dispositivos após nova consulta ao servidor.
- Ao entrar/recarregar, uma preferência já salva na conta prevalece sobre a do navegador. O cache local por conta permite exibir textos sem bloquear a navegação enquanto a consulta ocorre.
- Sem preferência na conta, o cliente inicializa a escolha atual: preferência pública do navegador ou primeiro idioma suportado em `navigator.languages`/`navigator.language`. Regiões são normalizadas, por exemplo en-US → en e es-MX → es. Nenhum idioma suportado resulta em português.
- A inicialização usa uma operação condicional que não sobrescreve uma escolha manual já gravada por outra requisição/dispositivo.
- Ao sair, o cliente volta à preferência pública do navegador ou à detecção inicial, sem reutilizar a preferência de outra conta. Respostas antigas são descartadas quando mudam usuário, token ou escolha local.
- Falha de rede não impede entrar no jogo ou usar o idioma local. Ao salvar manualmente, a tela distingue sucesso na conta de uma escolha mantida só no navegador. O usuário pode tentar salvar novamente. Falha/indisponibilidade do localStorage mantém a escolha em memória; a persistência local não é garantida nesse caso.

A sincronização de preferência ocorre em segundo plano, sem bloquear o startup por falha de rede. Não há atualização em tempo real entre dispositivos: uma nova sessão/recarga consulta novamente a preferência.

## Estrutura de frontend

- `game-frontend/assets/js/i18n-messages.js`: dicionários pt/en/es, com chaves estáveis. Não usar nomes de usuários, Digimons, itens ou conteúdos dinâmicos como chaves.
- `game-frontend/assets/js/i18n.js`: seleção, detecção, fallback, interpolação, cache, sincronização e tela de idioma.
- `game-frontend/assets/css/i18n.css`: seletor, tela de preferência e aviso de cobertura.
- Scripts carregados antes das telas. Arquivos incluídos no precache PWA v109; APIs autenticadas continuam sem cache no service worker.

`gameT(key, params, fallback)` resolve idioma selecionado → português → fallback explícito/chave. Exemplo: `gameT('common.open', {name: 'Arena'})`. A interpolação é texto simples; **não retorna HTML confiável**. Em templates, aplique `escapeHtml`/`escapeAttr`, ou use `textContent`.

Atributos `data-i18n`, `data-i18n-placeholder` e `data-i18n-aria` permitem atualizar somente o texto/atributo, preservando campos, ícones e badges. Títulos com conteúdo adicional devem envolver apenas o texto traduzível em um span próprio. `data-i18n-name-key` fornece o nome localizado para labels como “Abrir {name}”.

Helpers `gameFormatNumber` e `gameFormatDate` estão disponíveis para próximas telas. Esta entrega não converte todos os formatos existentes. Idioma não altera as regras de horário de São Paulo, reset diário, moedas ou valores persistidos. Passe timezone/opções adequados quando uma regra de negócio exigir.

O cliente envia `Accept-Language` nas requisições. Isso prepara as próximas etapas; **não traduz automaticamente as respostas atuais do backend**. Os erros específicos de cadastro/negócio que não foram convertidos podem manter o idioma original.

## Preferência da conta e API

V273 cria `player_language_preferences`, uma linha por jogador, com FK e exclusão em cascata. Não faz backfill: ausência significa “ainda não escolheu”, permitindo detecção no primeiro acesso. A preferência é separada de inventário, saldo, time e demais atributos; não modifica o token/JWT.

| Método | Rota | Resultado |
| --- | --- | --- |
| GET | `/players/me/preferences/language` | `{ "language": "pt" }`, ou language nulo quando não há preferência |
| PUT | `/players/me/preferences/language` | Persiste e retorna o idioma efetivamente salvo |

Corpo normal: `{ "language": "es" }`. Códigos válidos: pt, en e es (regiões não são aceitas na API de persistência). Opcionalmente, `{ "language": "en", "initialize": true }` só inicializa se ainda não existir preferência; caso contrário, retorna a já existente. O modo normal pode atualizá-la.

O jogador é obtido exclusivamente do token autenticado, sem ID de outra conta na rota ou no corpo. Escritas validam o idioma e bloqueiam a linha do jogador na transação; a inicialização condicional é protegida também no UPSERT. A consulta não cria registros. Preferência não fica em cache no servidor.

No navegador: `dro_language_guest_v1` para escolha pública; `dro_language_user_{playerId}` para cache isolado por conta. Não armazenar tokens ou conteúdo sensível nos dicionários.

## Próximas etapas

1. Converter telas principais com chaves e formatos localizados, começando por parceiros, inventário, missões e loja.
2. Traduzir o conteúdo dinâmico por códigos estáveis, preservando nomes de referência e ajustes do admin. Não duplicar itens/técnicas por idioma.
3. Representar mensagens e efeitos de combate por códigos/eventos e parâmetros, em vez de depender da frase em português. Preservar a compatibilidade dos históricos já gravados.
4. Localizar notificações, erros de negócio e demais fluxos; ampliar a cobertura do tutorial e avaliar o admin separadamente.

## Validação e homologação

Testes Java cobrem consulta sem escrita, gravação da própria conta, inicialização sem sobrescrita, códigos inválidos e conta inexistente. Testes SQL/PGlite executam a V273 e o UPSERT real, verificando isolamento entre contas, preservação da escolha manual, restrições, saldo intacto e cascade. Testes DOM cobrem detecção/regiões/fallback, paridade dos dicionários, interpolação, troca em formulário sem perda de dados, menus/badges, conta A/B, respostas atrasadas, alteração manual durante sincronização, falha de rede/localStorage, headers e erros de login.

Homologar com navegador em inglês/espanhol, login em uma conta com preferência diferente, saída e troca de conta no mesmo navegador, segundo dispositivo e falha de conexão ao salvar. Conferir visualmente textos longos em desktop/mobile. Os demais conteúdos em português são uma limitação explícita desta etapa.
