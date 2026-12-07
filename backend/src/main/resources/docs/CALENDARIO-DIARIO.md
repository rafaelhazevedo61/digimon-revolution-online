# Calendário diário — escolha de recompensas

## Fluxo do jogador

Ao atingir a meta de atividade, o botão de resgate abre um modal com três alternativas. O jogador escolhe uma e confirma; somente essa recompensa vai para o inventário global. Fechar o modal ou escolher depois não envia resgate, não consome a recompensa e não incrementa o calendário. A escolha é definitiva depois da confirmação.

O modal mostra categoria, quantidade, nome e descrição do item, com alternativas de rádio, confirmação inicialmente desabilitada, foco contido no diálogo e fechamento por Escape. Durante o envio, os controles ficam desabilitados. O layout usa três colunas em desktop e uma em celular. Texto, categorias e erros conhecidos têm versões pt/en/es.

Nos dias coletados, o calendário mostra quantidade e item escolhidos. Resgates anteriores à V275 continuam coletados e exibem “Baú diário resgatado”, sem inventar uma escolha retroativa. O baú já entregue permanece no inventário. Não há conversão nem novo crédito.

## Opções do protótipo

O catálogo é fixo por dia do mês e igual para todos. Não há sorteio nem requisito por estágio.

| Tipo de dia | Opção 1 | Opção 2 | Opção 3 |
| --- | --- | --- | --- |
| Comum | 3 × ENERGY_CELL | 2 × XP_DISC_1 | 1 × BASIC_ENHANCEMENT_CORE |
| Dias 7, 14, 21 e 28, exceto último dia | 2 × VIP_ENERGY_CHARGE | 2 × XP_DISC_5 | 1 × ADVANCED_ENHANCEMENT_CORE |
| Último dia do mês | 1 × RARITY_PRESERVATION | 2 × INCUBATOR_COMMON | 1 × VIP_DAY_PASS |

O último dia tem prioridade: 28 de fevereiro em ano não bissexto usa as opções de encerramento, não as semanais. O passe concede o benefício pelo uso normal do item; resgatar não ativa VIP automaticamente. As quantidades são iniciais para avaliação do protótipo, sem afirmar equivalência econômica entre alternativas. A regra fica em `CalendarRewardRules.options` e utiliza definições de itens já existentes; não cria itens novos.

A meta, fontes de pontos e baú de conclusão mensal permanecem configurados em `GameplayConfig.ActivityCalendar`. A conclusão mensal continua exigindo todos os resgates do mês e entrega o mesmo baú configurado; ela não abre escolhas. `rewardChestCode` permanece na resposta para compatibilidade, mas não determina os novos resgates diários.

## Data, autorização e entrega

O calendário usa a data de America/Sao_Paulo para pontuação, consulta e resgate. Somente o dia atual pode ser resgatado: dias anteriores continuam perdidos, e dias futuros são recusados no servidor mesmo se o cliente for manipulado. Uma tela aberta antes da meia-noite precisa ser atualizada. Dados antigos não são remapeados entre datas.

O jogador vem exclusivamente do token. `POST /activity-calendar/days/{date}/claim` exige corpo `{ "optionCode": "ENERGY" }`, por exemplo. O backend verifica recurso habilitado, data, meta, ausência de resgate e código pertencente às opções daquele dia. Quantidade, item e destinatário são decididos pelo servidor, nunca por valores enviados pelo navegador. Clientes antigos sem escolha devem atualizar o frontend (cache PWA v115); não existe fallback silencioso para a primeira opção.

O jogador é bloqueado com `findByIdForUpdate` antes de consultar/alterar o dia. Pontuação, resgate diário e mensal seguem a mesma trava para evitar sobrescrita entre atividades e resgates e serializar cliques concorrentes. A concessão pelo `AddItemUseCase`, o snapshot do dia e o contador mensal participam da mesma transação. Falha de inventário ou outra exceção desfaz o conjunto; não há resgate parcial nem substituição automática da escolha.

Uma repetição após sucesso retorna conflito e não entrega de novo. Ao receber conflito, a interface consulta o estado salvo e fecha a seleção caso o dia já esteja coletado. Uma falha de rede não comprova que o servidor falhou: o jogador pode atualizar a tela para consultar o estado real. A trava é de banco, válida entre instâncias, mas sua homologação com servidores concorrentes e PostgreSQL real continua recomendada.

## Persistência e API

V275 adiciona `reward_option_code`, `reward_item_code`, `reward_item_name` e `reward_quantity` ao dia. Um CHECK exige snapshot completo, quantidade positiva e data de resgate quando há escolha; snapshot todo nulo continua permitido para os resgates legados. Os nomes e as quantidades concedidas ficam registrados independentemente de mudanças futuras no catálogo. Não há backfill de escolhas nem alteração de claimed_days históricos.

Cada dia de `GET /activity-calendar/current` passa a conter `rewardOptions` e `claimedReward` (nulo quando não há snapshot). Cada opção possui code, itemCode, name, description e quantity. O calendário carrega as definições distintas em uma consulta de catálogo, em vez de fazer três consultas por dia. Item ausente gera erro no resgate e não concede outra opção no lugar.

Para balancear, editar a regra e atualizar a tabela/documentação e os testes. Mudanças de regra entre abrir o modal e confirmar serão avaliadas pela versão atual do servidor; preferir deploys coordenados e atualização da tela ao alterar quantidades. Configuração pelo painel administrativo e versionamento das ofertas não fazem parte deste protótipo.

## Verificação

- Java: três opções únicas e positivas em todos os meses, ano bissexto, prioridade do último dia, escolha válida, snapshot, contador mensal, repetição, código inválido, meta insuficiente, datas passadas/futuras, legado, recurso desabilitado e falha do inventário. Regressão do baú mensal.
- DOM: três idiomas, cancelamento sem chamada, seleção explícita, payload só com código, bloqueio de clique duplo, retry após falha e exibição de legado/escolha coletada.
- SQL/PGlite: preservação de resgates legados, integridade do snapshot e rollback em falha de entrega. Auditoria das migrations verifica o catálogo de itens existente.

Comandos: `./mvnw -Dtest=ActivityCalendarChoiceTest,CalendarRewardRulesTest test` no backend; `NODE_PATH=<node_modules> node --test scripts/calendar-choice.test.cjs scripts/calendar-choice-sql.test.cjs scripts/i18n.test.cjs scripts/i18n-invariants.test.cjs` na raiz (jsdom, acorn e @electric-sql/pglite como dependências de desenvolvimento).

Homologar com conta real em desktop/celular: navegação por teclado, inventário cheio, dois pedidos simultâneos, mudança do dia em São Paulo, recuperação após perda da resposta e resgate mensal. Testes unitários e PGlite não substituem homologação visual ou teste concorrente entre instâncias.
