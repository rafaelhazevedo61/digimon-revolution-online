# Changelog

Todas as mudanças relevantes do **Digimon Revolution Online** são documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
e o projeto segue versionamento incremental por entregas (PRs).

## [Não lançado]

### Adicionado

- **Técnicas por espécie e combate automático na Arena**: piloto Botamon → WarGreymon, treinamento com Bits, quatro técnicas por prioridade, cap por nível e bônus dos cinco primeiros renascimentos. Aprendizado preservado na evolução/renascimento, simulação por rodadas, HP e ações persistidos no resultado/histórico. Regras em `TECNICAS-E-COMBATE-AUTOMATICO.md`.

- **Compras livres no comerciante**: removida a exigência de estágio das compras, dos avisos ao jogador e do formulário administrativo. Continuam os limites de saldo, estoque e inventário.

- **Possíveis ofertas do comerciante**: catálogo ativo consultável na tela do jogador, agrupado por tipo, com raridade, descrição e estágio mínimo, separado das ofertas compráveis da rotação.

- **Gestão do Comerciante no Admin**: busca de itens existentes, cadastro/edição de ofertas, preço, limite, estágio e ativação, com proteção transacional dos mínimos por grupo e alterações apenas na próxima rotação.

- **Comerciante Itinerante**: seis ofertas globais a cada seis horas, estoque individual, compras por Bits e requisitos por estágio. Baús de fragmentos, núcleos, incubadoras e outros materiais, com recibos idempotentes e histórico. Regras em `COMERCIANTE-ITINERANTE.md`.

- **Progressão no histórico**: nascimentos, digievoluções, renascimentos e trocas de fragmentos, com custos e materiais consumidos. Busca por nome de Digimon ou item, filtros aplicados preservados na paginação e validação do período.

- **Histórico de atividades do jogador**: página privada em Mais, filtros por tipo e período, paginação e detalhes de recompensas. Registra novas missões, baús, chefes, torre, conquistas, ferreiro, expedições e missões de clã, com retenção padrão de 90 dias. Regras em `HISTORICO-DE-ATIVIDADES.md`.

- **Expedição Cooperativa PvE**: salas públicas ou por código para 2–3 jogadores, um Digimon por pessoa, confirmação de prontidão e três encontros imediatos com HP contínuo. Duas dificuldades, três tentativas diárias, Bits e baús individuais, resultado persistido e proteção contra resgates repetidos. Regras em `EXPEDICOES-COOPERATIVAS.md`.

- **Conquistas da coleção de equipamentos**: 24 metas de modelos, sets, slots, raridades e aprimoramentos do álbum; Bits, itens e pontos de treinador, processamento agendado e catálogo congelado para metas completas. Total de 125 conquistas.

- **Coleção de Equipamentos**: álbum automático para novas aquisições e forjas de tier, sem registrar o estoque antigo. Modelos por set/slot, raridades, recordes e filtros, com persistência após venda ou consumo. Regras em `COLECAO-DE-EQUIPAMENTOS.md`.

- **Baú de Contribuição**: recompensa pessoal ao resgatar missões de clã, preservando XP e HM do clã; pool de sete itens, apresentação separada das recompensas e resgate transacional com bloqueios contra duplicação. Regras em `BAU-DE-CONTRIBUICAO.md`.

- **Treinador bem informado**: nova conquista por ler os 12 conteúdos do Guia do Treinador, com 500 Bits, 1 Carga de Energia Total e 25 pontos de treinador. Leituras anteriores contam e a conclusão segue o processamento agendado.

- **Guia do Treinador**: tutorial inicial com orientações atualizadas e 12 conteúdos opcionais apresentados após os primeiros marcos, incluindo coleção, conquistas, times, torre e classificação. Leituras salvas por conta, sem refazer etapas concluídas.

- **Progresso semanal e variação diária dos treinadores**: modalidade semanal com bases por conta/regra e calendário de São Paulo, além de subida/queda/estabilidade/nova entrada no geral. Trata ausência de histórico, novas contas e rebalanceamento, com testes de datas simuladas.

- **Busca e perfil público de treinadores**: busca parcial com posições globais preservadas, modal com resumo de coleção/conquistas/torre/clã e histórico diário por versão de regra em São Paulo, preparando comparações futuras.

- **Ranking de Treinadores**: aba Jogadores com pontuação por coleção, maestrias, conquistas concluídas e maior andar da torre; posição pessoal, detalhamento e atualização agendada a cada 5 minutos. Exclui administradores, bots e contas de teste marcadas. Regras em `RANKING-TREINADORES.md`.

- **Detalhes do combate da torre**: seção expansível no último resultado com HP restante/máximo e estado de cada Digimon, persistidos na ordem da formação. Resultados antigos permanecem disponíveis sem HP retroativo.

- **Torre Infinita**: desafios permanentes por conta com times de 1–3 Digimons, chefes a cada 5 andares, marcos a cada 10, recompensas automáticas por primeira vitória e cooldown de 30 segundos. Inclui tela, API, persistência transacional, proteção contra pedidos repetidos e documentação em `TORRE-INFINITA.md`.

- **Processamento agendado de conquistas**: fila por conta, lotes configuráveis (padrão: 100 contas a cada 30 segundos), recuperação de falhas e última atualização na página. Consultar ou resgatar não recalcula metas; a captura dos eventos continua imediata.

- **Expansão de conquistas**: 67 novas metas de raridade ao nascer, domínio de espécies, linhas completas, exploração, equipes, conjuntos e chefes. Registros imutáveis impedem que rerolls e compras contem como nascimento ou aprimoramento realizado.

- **Conquistas (protótipo)**: 100 metas permanentes por conta, disponíveis em Mais → Conquistas, com filtros, progresso e resgate único de Bits e itens. Inclui expansores que somam até +20 espaços de storage e contador de missões que sobrevive à limpeza de histórico.
- **Passe VIP de 1 Dia**: recompensa guardada no inventário; ao usar, ativa 24 horas de VIP ou acrescenta esse período à validade existente. Não pode ser vendido ou negociado.

## [0.0.15-SNAPSHOT]

### Adicionado

- **Equipamentos na Casa de Leilões**: o jogador pode anunciar uma peça própria, desequipada e desbloqueada. A peça fica reservada durante o anúncio e é transferida ao comprador na venda ou devolvida ao vendedor no cancelamento ou na expiração.
- **Equipes de missão**: o jogador pode cadastrar equipes de até três Digimons, executar missões em slots paralelos e configurar repetição e resgate automáticos para missões de equipe. O Expansor de Slot de Time amplia a capacidade de equipes cadastradas.
- **Automação da incubadora**: cada incubação pode ter resgate automático e repetição do ciclo quando houver recursos e capacidade para continuar.
- **Calendário de atividades**: atividades do jogo geram pontos para a meta diária. O jogador pode resgatar um baú por dia elegível e outro ao resgatar todas as recompensas diárias do mês.
- **Ferreiro e Storage**: equipamentos ganharam aprimoramento, ascensão com prévia, bloqueio e desmonte individual ou em lote. Digimons armazenados podem ser bloqueados ou, quando elegíveis, sacrificados em troca de Dados Digitais.
- **Conta e acesso à Alpha**: foram adicionadas alterações de e-mail e username e gerenciamento administrativo de convites de uso único vinculados ao e-mail.
- **Clãs e rankings**: Clãs ganharam armazenamento compartilhado de itens. Foram adicionados ranking por poder e ranking sazonal da Arena.
- **Bônus de fim de semana**: XP e Bits em dobro nos fluxos elegíveis, com programação automática e controle manual pelo painel administrativo.

- **Imagens do catálogo de Digimons**: migration incremental preenche URLs públicas para 63 espécies que estavam sem imagem, preservando URLs já configuradas e cobrindo todo o catálogo atual com referências verificadas da DAPI e do Wikimon.

- **Painel de Primeiros passos recolhível**: o jogador pode minimizar o tutorial no dashboard, mantendo apenas o título e o botão para expandir; a preferência fica persistida no navegador.

- **Digitamas elementais**: Fogo, Água, Planta, Terra, Vento, Luz, Trevas, Trovão, Neutro, Gelo e Metal passaram a ter pools próprios; a seleção inicial exibe todas as opções e bloqueia as que não possuem Digimon BABY elegível.
  - A elegibilidade temporária dos 53 Digimons BABY é controlada por flags booleanas em `application.yml`; entradas `false` não participam do sorteio.
  - O Digitama de Metal fica visível, porém bloqueado, até que um Digimon BABY do elemento `STEEL` seja cadastrado.

- **Incubadora em paralelo**: três slots fixos sempre visíveis, com o slot 1 desbloqueado por padrão e slots 2 e 3 preparados para futura liberação por progressão.
  - Incubações independentes por slot, com timers e claims individuais.
  - Consulta da incubadora retornando estados bloqueado, livre, em andamento e pronto para cada posição.
  - Capacidade de slots desbloqueados persistida por jogador, iniciando em 1 e limitada a 3.
  - A tela dedicada mantém os três slots visíveis; o dashboard resume apenas os slots que possuem incubação ativa ou pronta.
  - Nomes de Digitamas e incubadoras localizados em português no resumo do dashboard.
  - Item consumível **Expansor de Slot de Incubação**, que incrementa em um a capacidade do jogador até o máximo de três slots.

- **Modo Arena / PvP assíncrono** (#32): desafie o Digimon ativo de outro jogador; o resultado é resolvido no servidor comparando o poder efetivo (stats + equipamentos) com a mesma fórmula dos bosses, mais um fator de aleatoriedade.
  - Rating por Digimon estilo **ELO** (inicial 1000, K=32, piso 100), com vitórias e derrotas registradas.
  - **Matchmaking** por janela de rating (±200 pts) e por stage (mesmo stage ou adjacente).
  - **Bits de vitória proporcionais** à diferença de rating: `clamp(100 + (ratingOponente − seuRating) × 0.25, 25, 200)`.
  - Custo de **10 de energia** por desafio; usuários `ADMIN` não consomem energia.
  - **Bots de preenchimento**: pool fixo de 30 bots, cinco por stage, com ratings entre 860 e 1140. Eles entram no lobby apenas quando há menos de 10 oponentes reais, não alteram rating e não aparecem nos rankings.
  - Endpoints `GET /arena/lobby`, `POST /arena/challenge`, `GET /arena/ranking` e `GET /arena/history`.
  - Telas de Arena no game frontend: lobby, resultado do duelo, ranking e histórico.
  - Migrations `V74` (rating, estatísticas e tabela `arena_matches`) e `V75`/`V76` (flag `is_bot`, jogador de sistema e seed de bots).

### Alterado

- **Inventário e saldo da conta**: itens, equipamentos e Bits passaram a pertencer ao jogador. Equipar uma peça continua vinculando seu uso a um Digimon.
- **Energia reativada**: o consumo voltou a ser habilitado por padrão, inclusive no perfil Alpha. A capacidade máxima passa a crescer com o nível do Digimon e a recuperação ocorre ao longo do tempo.
- **Duração das missões**: a migration V239 ajusta as missões existentes do catálogo para dez minutos.
- **Coleção de Digimons**: descobertas passaram a ser registradas automaticamente no resgate da incubação, na evolução e no Rebirth.


### Corrigido

- **Referência funcional**: o `FUNCIONALIDADES.md` foi atualizado para refletir as regras e funcionalidades implementadas na `develop`. A seção de migrations passou a apontar para o diretório versionado.

- **Digitama de Gelo**: corrigido o binding das flags YAML para nomes de Digimons BABY com espaços, fazendo `Yukimi Botamon` ser reconhecido corretamente como elegível quando sua flag está `true`.

- **Tela de Missões**: áreas agora aparecem da maior progressão para a menor e, dentro de cada área, as missões são ordenadas pelo maior requisito de nível para o menor, usando o número da missão como desempate; cada missão também permite consultar suas recompensas possíveis em um modal, exibindo XP/Bits e o conteúdo do baú atual, ou itens fixos e loot aleatório apenas no fluxo legado de missões sem baú.
- **Navegação principal do game frontend**: Inventário passou a ocupar o atalho de Digimon na barra de rodapé, enquanto o acesso a Storage passou a ocupar o botão de Digimon nas ações do dashboard; a tela de seleção de Digimons permanece reservada a fluxos internos.
- **Atalho de incubação no inventário**: Incubadoras exibem o botão Usar, que encaminha o jogador para a tela de Incubação sem consumir o item diretamente; Digitamas permanecem sem esse botão.
- **Ativo único e Storage**: o jogador passa a ter no máximo um Digimon ativo; o Digimon recém-chocado fica em estado `HATCHED` até a escolha entre `Tornar ativo` e `Enviar para Storage`, e a troca envia o parceiro anterior para o Storage automaticamente. A tela de Storage exibe a imagem dos Digimons e usa a ação `Tornar ativo`.
- **Premiação global de eventos**: administradores podem selecionar todos os jogadores do servidor, visualizar a quantidade elegível antes da confirmação e gerar uma mensagem individual para cada conta do tipo `PLAYER`.
- **Busca de jogadores nas ferramentas administrativas**: a etapa de seleção do jogador no fluxo de grant agora mantém o filtro por username, exibe o total encontrado e permite navegar entre páginas de resultados, sem limitar o operador aos dez primeiros jogadores.
- **Identificador de origem da premiação**: o formulário administrativo agora oferece geração automática de identificador, mantendo a edição manual e a idempotência por jogador.
- **Seleção de itens na premiação de eventos**: o item deixou de depender de uma lista fixa no formulário e passou a ser escolhido em modal com pesquisa, catálogo pré-carregado, paginação e resumo do item selecionado.
- **Catálogo completo na premiação de eventos**: o modal passou a exibir todas as definições de `item_definitions`, incluindo itens específicos como fragmentos e baús, com entrega persistida pelo código da definição.
- **Múltiplos itens por premiação**: administradores podem adicionar até 10 itens distintos no mesmo envio e definir a quantidade individual de cada item.
- **Produtos de itens específicos na loja**: o cadastro aceita `itemDefinitionCode` sem exigir um `itemType` genérico incompatível; o tipo é derivado automaticamente para itens como o Expansor de Slot de Incubação.
- **Repetição de missões**: o modal de recompensa agora permite iniciar novamente a mesma missão diretamente, sem retornar ao menu de missões.
- **Abertura direta de baús de missão**: recompensas de baú agora exibem um botão para abrir o baú no próprio modal, com o loot apresentado pelo fluxo existente de inventário.
- **Abertura em lote de baús**: o jogador pode informar a quantidade de baús do mesmo tipo no inventário ou abrir em lote a quantidade recebida na recompensa, com consolidação do loot e retry idempotente.
- **Discos de XP instantâneo**: adicionados os seis itens `XP_DISC_1`, `XP_DISC_3`, `XP_DISC_5`, `XP_DISC_10`, `XP_DISC_15` e `XP_DISC_20`, que concedem imediatamente o percentual correspondente da XP necessária para o próximo nível do Digimon.
  - Uso individual ou em lotes de até 100 unidades do mesmo tipo, com consumo atômico, XP total e quantidade processada informados na resposta.
- **Restart automático de bosses no alpha**: após a derrota, o Boss Mundial e a Raid de Clã passam a abrir um novo ciclo automaticamente quando `dro.gameplay.auto-boss-respawn-after-defeat-enabled` está ativo; a flag permanece desligada por padrão fora do perfil alpha.
- **Cooldown da Raid de Clã**: reativado o intervalo entre ataques com a mesma regra do Boss Mundial, usando cinco minutos como configuração do boss e como fallback para valores antigos.
- **Flags de cooldown dos bosses**: adicionada `DRO_BOSS_COOLDOWN_ENABLED`/`dro.gameplay.boss-cooldown-enabled` como controle global, além de `DRO_WORLD_BOSS_COOLDOWN_ENABLED`/`dro.gameplay.world-boss.cooldown-enabled` e `DRO_CLAN_RAID_COOLDOWN_ENABLED`/`dro.gameplay.clan-raid.cooldown-enabled` para controle individual por tipo; `cooldown_enabled` foi removido do banco e `cooldown_minutes` continua definindo a duração no catálogo.
- **Tentativas de Boss Mundial e Raid de Clã**: removido o limite diário de ataques do backend, frontend, contratos e configuração; ambos os sistemas agora ficam limitados somente pelo cooldown efetivo e pela derrota do ciclo.

## [0.0.3-SNAPSHOT]

Versão focada em estabilidade dos fluxos de incubação e autenticação.

### Corrigido

- **Contador da incubação**: dashboard e tela dedicada passaram a compartilhar um único controlador de timer, com atualização imediata, contagem baseada no restante real informado pelo servidor e encerramento correto ao trocar de rota.
- **Claim do Digimon**: o Digimon recém-chocado passou a ser confirmado visualmente, com acesso direto para selecioná-lo como parceiro ativo ou visualizá-lo na coleção.
- **Visibilidade do recém-chocado**: a coleção destaca o Digimon novo e navega até o card correspondente, evitando a impressão de que o registro desapareceu quando outro parceiro continua ativo.
- **Estados da incubação**: a tela dedicada passou a considerar também a incubação pronta (`READY`) durante a transição após expiração.
- **Reautenticação após sessão expirada ou revogada**: login e cadastro deixaram de enviar o token antigo armazenado no navegador, permitindo obter uma nova sessão normalmente.
- **Interceptor de versão de sessão**: as rotas públicas de autenticação (`/auth/**`) não são mais bloqueadas pela versão de um token antigo.
- **Atualização do PWA**: cache do game frontend atualizado para `dro-game-v39`, incluindo os scripts necessários para distribuir as correções de sessão e incubação.

## [0.0.2-SNAPSHOT]

Versão de expansão dos sistemas de progressão, coleção, administração e segurança.

### Adicionado

#### Onboarding e economia

- **Tutorial inicial** (#31): checklist “Primeiros Passos” no dashboard, com seis passos do ciclo principal marcados automaticamente e recompensas por passo.
- Missões passaram a redirecionar para o dashboard ao iniciar e a exibir “Missões em Andamento” com resgate.
- Missões passaram a conceder **Bits** além de XP, com recompensa configurável por missão através da coluna `base_bits`.

#### Sistema de Digimons

- **Slots ativos e Storage** (#22): três slots ativos por jogador e Storage para 50 Digimons.
- Ações para guardar e retirar Digimons, com desequipamento automático quando necessário.
- Evolução, rebirth, renomeação, personalidade, traits, raridade, grade, IVs e progressão individual.
- Claim de incubação bloqueado quando os slots ativos estão cheios.

#### Bosses e equipamentos

- **Sistema de bosses** (#17): combate instantâneo por poder, drops e administração.
- **Raridade separada do template** (#21): raridade como propriedade da instância, perfis de raridade por tipo de boss e loot tables de equipamentos.
- **Sets, tiers e refinamento de equipamentos** (#16).

#### Comunidade e conteúdo

- Loja, inventário, Pokedex, rankings, correio, clãs e atividades de progressão.
- Estrutura de administração para gerenciamento de conteúdo e ferramentas de operação.

### Corrigido e reforçado

- **Segurança de sessões**: invalidação de tokens após troca de senha, com opção de encerrar todas as sessões do jogador.
- **Segurança dos frontends**: helpers de escape centralizados, campos controlados por usuários tratados antes da renderização HTML e handlers inline frágeis substituídos por atributos e listeners seguros.
- **Collections da API**: gerador ajustado para delimitar assinaturas dos controllers, derivar corpos de exemplo dos DTOs e manter collections curl e Postman sincronizadas.
- **Superfície administrativa**: autorização administrativa consultando o `userType` atual no banco, auditoria para ações destrutivas e grants e confirmação explícita para wipe.
- **Proteção de ferramentas internas**: simulador de hatch de traits movido para `/admin/digimon/simulator/trait-hatch` e protegido para usuários `ADMIN`.
- **Expiração de sessão**: game e admin passaram a validar a expiração do JWT antes de carregar telas protegidas, redirecionar após 401/403 com aviso e distinguir falhas de rede.
- **Ownership e autorização** (#29): endpoints de grant de equipamentos, grant de inventário e add XP movidos para `/admin/**`; `GET /digimon/{id}` passou a exigir JWT e `refine-preview` passou a validar propriedade.
- **Transações** (#28): `@Transactional` aplicado a 21 casos de uso críticos, incluindo missões, bosses, incubação, equipamentos, registro e recompensas.
- **Proteção do admin** (#27): interceptor de `/admin/**` validando JWT e `userType = ADMIN`, com login no admin frontend.

### Ferramentas e documentação

- **Tipo de usuário ADMIN e wipe** (#24): admins sem cooldown, consumo de energia ou tempo de incubação; endpoint `POST /admin/players/wipe` preservando o conteúdo do jogo.
- **Documento funcional** (#23): `backend/src/main/resources/docs/FUNCIONALIDADES.md`.
- **Game frontend PWA** (#8–#15): Login, Starter, Dashboard, Missões, Loja, Inventário, Equipamentos, Evolução, Rebirth, Ranking, Incubação e Pokédex.
- Simulador de criação de Digimon no admin.

## [0.0.1-SNAPSHOT]

Versão de fundação da conta, da jornada inicial e da estrutura de conteúdo do jogo.

### Adicionado

#### Primeiros passos do jogador

- Criação de conta, autenticação e inicialização da jornada do Tamer.
- Seleção e hatch do Digitama inicial com criação do primeiro Digimon.
- Dashboard com parceiro ativo, recursos e navegação principal.
- Modelo inicial de progressão com atributos, energia, experiência e evolução básica do Digimon.

#### Frontend e experiência base

- Estrutura inicial do **game frontend PWA** para acesso pelo navegador e dispositivos móveis.
- Fluxos iniciais de Login, Starter, Dashboard, Missões, Loja, Inventário, Incubação e Pokédex.
- Catálogo inicial de Digimons, itens, missões e equipamentos.

#### Migração e administração de conteúdo

- Catálogos de missões, loja e equipamentos migrados do código para tabelas (#1–#3).
- CRUD administrativo de `EquipmentTemplate`, `ShopProducts` e `MissionCatalog` (#4–#6).
- Novas missões cobrindo as seis áreas do jogo (#7).

[Não lançado]: https://github.com/rafaelhazevedo61/digimon-revolution-online/compare/develop...HEAD
[0.0.3-SNAPSHOT]: https://github.com/rafaelhazevedo61/digimon-revolution-online/releases/tag/0.0.3-SNAPSHOT
[0.0.2-SNAPSHOT]: https://github.com/rafaelhazevedo61/digimon-revolution-online/releases/tag/0.0.2-SNAPSHOT
[0.0.1-SNAPSHOT]: https://github.com/rafaelhazevedo61/digimon-revolution-online/releases/tag/0.0.1-SNAPSHOT
