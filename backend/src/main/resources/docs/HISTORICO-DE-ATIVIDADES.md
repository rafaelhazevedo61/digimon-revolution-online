# Histórico de atividades do jogador

## Objetivo e acesso

Protótipo privado disponível em **Mais → Histórico de atividades**. Cada conta consulta apenas seus próprios registros; a API extrai o jogador do token e não recebe um identificador de outra conta. A auditoria administrativa existente continua separada. Esta entrega não cria uma nova tela administrativa.

## Cobertura

| Tipo | Momento registrado | Detalhes |
| --- | --- | --- |
| Missões | Resgate concluído | Nome, Bits, experiência e itens efetivamente entregues |
| Baús | Abertura concluída | Baú, quantidade e itens creditados; aviso de excedentes descartados |
| Chefes | Desafio ou ataque concluído | Chefe, resultado e recompensas, incluindo chefe mundial |
| Torre | Desafio concluído | Andar, resultado, rodadas e recompensas |
| Equipamentos | Refinamento, ascensão ou forja de tier | Nome, resultado, nível/tier, custos e materiais aplicáveis |
| Conquistas | Recompensa resgatada | Nome da conquista, Bits e itens |
| Expedições | Combate cooperativo concluído | Resultado e recompensa pessoal, um registro por participante |
| Clã | Missão aceita anteriormente e resgatada | Baú pessoal, XP e HM destinados ao clã |
| Nascimentos | Nascimento inicial ou resgate da incubação, manual/automático | Digimon, raridade, grade e digitama |
| Digievoluções | Evolução concluída | Espécie anterior → nova, nome do parceiro, nível e materiais consumidos |
| Renascimentos | Rebirth concluído | Parceiro anterior → novo, contagem, raridade, grade, custos e preservação |
| Trocas de fragmentos | Troca concluída | Quantidades entregues e quantidade/nome do fragmento recebido |

Arena, compras, uso genérico de itens e demais ações fora dessa lista ainda não são cobertas. Eventos anteriores à implantação não são importados. A tela vazia é esperada até uma atividade coberta acontecer.

## Consulta

`GET /players/me/activities` requer autenticação.

- `type`: ALL (padrão), MISSION, BOSS, CHEST, TOWER, EQUIPMENT, ACHIEVEMENT, EXPEDITION, CLAN, BIRTH, EVOLUTION, REBIRTH ou FRAGMENT_EXCHANGE.
- `q`: busca parcial em título, resumo e detalhes (incluindo itens), sem diferenciar maiúsculas/minúsculas, até 100 caracteres após remover espaços nas pontas. `%`, `_` e `!` são literais, não curingas. Combina com tipo, período e cursor, mantendo o isolamento por conta. Não remove acentos.
- `from` e `to`: datas ISO YYYY-MM-DD, inclusivas, interpretadas em America/Sao_Paulo. Padrão: últimos 30 dias, incluindo hoje.
- `size`: padrão 20, mínimo 1, máximo 50.
- `cursor`: continuação opaca retornada em `nextCursor`; paginação por ID decrescente, sem OFFSET.

A resposta contém registros, próximo cursor, retenção e datas aplicadas. Filtros inválidos retornam 400. Atualização manual e aplicação de filtros fazem novas consultas; não há polling contínuo.

## Persistência e privacidade

Migration **V264__player_activity_history.sql** cria uma projeção PostgreSQL própria. **V265__activity_history_progression.sql** amplia os tipos sem alterar a migration anterior. Aplicar ambas antes de usar os novos eventos. O registro participa da mesma transação da operação e da publicação do evento de auditoria: falhas revertem o conjunto. A chave única por jogador/evento impede duplicação da projeção. A idempotência da operação continua sendo responsabilidade do fluxo de origem.

Somente eventos e campos explicitamente permitidos produzem descrições. Payloads brutos, tokens, IPs, identificadores internos e dados de outros participantes não são copiados para os textos apresentados. Nomes e recompensas são capturados no momento da ação; alterações futuras do catálogo não reescrevem os registros. Listas de itens mostram até 100 linhas e indicam truncamento quando necessário.

Não há dependência das instâncias de missão, do MongoDB ou da permanência do outbox. Expurgar missões não elimina este histórico. Excluir a conta remove seus registros por chave estrangeira.

## Retenção configurável

| Propriedade | Padrão | Comportamento |
| --- | --- | --- |
| dro.activity-history.retention-days | 90 | Limitada entre 1 e 3650 dias; também restringe a consulta |
| dro.activity-history.cleanup-delay-ms | 3600000 | Intervalo da limpeza agendada |

A limpeza remove até quatro lotes de 5.000 linhas por execução, com SKIP LOCKED. Em grande volume, a eliminação física pode exigir mais de uma execução; registros fora da retenção já não aparecem na consulta. Índices apoiam consultas por jogador/tipo e a limpeza por data.

## Validação

Na primeira entrega, 76 testes Java direcionados passaram, incluindo missão, baú, chefe, torre, clã, conquista, expedição e novas regras do histórico. Cinco testes Node cobrem SQL com PGlite, isolamento entre contas, cursor, filtros, unicidade, rollback, retenção, escape HTML e estados da interface. Layout conferido com API simulada em 1440, 1024, 768 e 390 px, sem transbordamento horizontal.

Na ampliação de progressão/busca, foram adicionados testes de snapshots, novos tipos, consumo de materiais, filtro literal, privacidade e paginação com filtros aplicados. O ambiente de execução estava indisponível nesta etapa: esses testes e a compilação das novas alterações ainda não foram executados. A sintaxe JavaScript e as alterações foram revisadas sem executar a aplicação.

Ainda é necessária homologação com aplicação completa, banco PostgreSQL real e contas autenticadas. Não foi executado teste de carga ou de múltiplas instâncias.

## Custos e volume

Os novos eventos são gravados apenas após a ação bem-sucedida e revertem junto com ela. Não registram ganhos individuais de XP nem atualizações parciais de progresso. Nascimentos usam a identidade do novo Digimon para evitar duplicação; renascimento não é contado como nascimento. Evolução e troca geram uma identidade por operação real. A busca compara texto nas linhas limitadas por conta/período; não há índice global de texto no protótipo. Acompanhar custo antes de ampliar retenção/volume.
