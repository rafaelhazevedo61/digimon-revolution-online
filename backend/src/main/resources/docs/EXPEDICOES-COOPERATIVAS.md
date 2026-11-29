# Expedição Cooperativa PvE — protótipo

Acesso: **Mais → Expedição Cooperativa**. De 2 a 3 jogadores distintos, com exatamente 1 Digimon por pessoa. Não exige clã e pode misturar membros de clãs diferentes. Não é uma missão temporizada: ao iniciar, os três encontros são resolvidos imediatamente, sem depender de os outros participantes continuarem conectados.

## Preparação da sala

1. Escolha um parceiro, uma dificuldade e se a sala será pública.
2. Crie a sala e convide pelo código hexadecimal de 12 caracteres, ou encontre uma sala pública com vaga.
3. Cada participante confirma seu parceiro e marca pronto, inclusive o líder.
4. Com 2 ou 3 participantes prontos, o líder pode iniciar.

Uma conta só pode estar em uma sala aberta por vez. A interface lista parceiros utilizáveis e sinaliza os que estão em missão. A sala mostra nome, estágio, nível e atributos **base** dos parceiros; os bônus de equipamentos/clã são calculados no início pelo DigimonPowerService, compartilhado com arena e torre.

Entrar, sair ou trocar de Digimon retira a confirmação de toda a equipe. Retirar/confirmar pronto sem trocar de parceiro só altera a própria confirmação. O início verifica a versão da formação; alterações concorrentes exigem atualizar e confirmar novamente. O líder pode cancelar a sala, mas não expulsar participantes ou transferir liderança neste protótipo.

Salas expiram 30 minutos após a criação, independentemente de atividade. A expiração é lógica, sem scheduler: salas vencidas deixam de ser listadas e suas vagas de conta são liberadas quando o jogador cria/entra em outra sala. Não há custo para entrar, confirmar, sair ou cancelar.

## Requisitos e tentativas

| Dificuldade | Estágio mínimo | Nível mínimo | Vitória por participante |
| --- | --- | --- | --- |
| Normal | Rookie | 10 | 800 Bits + 1 Baú de Expedição Cooperativa |
| Avançada | Champion | 20 | 1.600 Bits + 2 Baús de Expedição Cooperativa |

- Limite de **3 tentativas por conta por dia**, compartilhado entre dificuldades, no calendário America/Sao_Paulo. Vale igualmente para contas administradoras neste protótipo.
- Vitória e derrota consomem uma tentativa; falha de validação ou erro transacional não consome.
- Sem gasto de energia e sem cooldown adicional neste primeiro protótipo.
- Parceiros devem pertencer à conta, não ser bots e estar ACTIVE, HATCHED ou STORED. Missão RUNNING ou COMPLETED ainda sem resgate impede participar com aquele Digimon.
- Tudo é revalidado no início: dono, status, estágio/nível, missão e limite diário.
- A preparação não reserva o parceiro. Durante o combate instantâneo, locks nos jogadores e Digimons serializam o uso com outras operações que bloqueiam esses mesmos registros. Após concluir não fica reserva persistente.

## Desafios: Ruínas da Savana

Atributos fixos para **2 participantes**, sem adaptação ao poder dos jogadores:

| Dificuldade | Encontro | Inimigos | HP de cada | ATK de cada | DEF de cada |
| --- | --- | --- | ---: | ---: | ---: |
| Normal | Patrulha da entrada | 2 Goblimon | 100 | 18 | 8 |
| Normal | Máquinas nas ruínas | 2 Hagurumon | 140 | 22 | 12 |
| Normal | Guardião da expedição | 1 Ogremon | 450 | 45 | 18 |
| Avançada | Patrulha blindada | 2 Tankmon | 600 | 70 | 40 |
| Avançada | Defensores das ruínas | 2 Guardromon | 800 | 90 | 60 |
| Avançada | Guardião da expedição | 1 Andromon | 2.200 | 140 | 85 |

Com 3 participantes, o HP de cada inimigo é multiplicado por 1,5; ATK, DEF e quantidade permanecem iguais. As recompensas por pessoa não diminuem com o terceiro participante.

### Combate

Os aliados começam com HP efetivo máximo e atacam primeiro em cada rodada, concentrando ataques no primeiro inimigo vivo. Depois os inimigos vivos atacam alternadamente os aliados vivos. Dano considera ATK menos metade da DEF, arredondado para cima, com mínimo de 10% do ATK e nunca menor que 1.

O HP restante passa ao encontro seguinte. Parceiros derrotados não atacam nem ressuscitam durante a tentativa; ainda recebem recompensa se o grupo vencer. Um encontro termina em derrota ao perder todos os aliados ou alcançar 60 rodadas sem derrotar todos os inimigos. A sequência para na primeira derrota, sem recompensa parcial.

Não há alteração de HP persistido fora da expedição, XP de Digimon ou registro como missão normal/de clã neste protótipo. Não há habilidades manuais, cura entre encontros, chat ou decisões durante o combate.

## Baú de Expedição Cooperativa

Item `CHEST_COOPERATIVE_EXPEDITION`, não vendável/não negociável, empilhável até 999, sem venda em loja. Abre pelo fluxo existente do inventário, incluindo prévia, abertura em lote, histórico e auditoria. Abertura exige o parceiro ativo conforme as regras normais de baús.

Cada baú sorteia um tipo de prêmio, com quantidade uniforme no intervalo:

| Chance | Prêmio | Quantidade |
| --- | --- | --- |
| 50% | Célula de Energia | 2–4 |
| 35% | Disco de XP +3% | 1–2 |
| 14% | Cristal de Preservação de Raridade | 1 |
| 1% | Núcleo de Ascensão | 1 |

Bits e baús são entregues automaticamente a cada participante após vitória, sem ranking de dano. Se qualquer participante não puder receber por limite de estoque/saldo, **a transação inteira é revertida**: sala permanece disponível, sem tentativas ou recompensas parciais. O participante precisa liberar espaço/saldo antes de tentar iniciar novamente.

## Persistência, concorrência e privacidade

Migration V263 cria salas, participantes, tentativas diárias, item e pool. Resultado JSON contém pedido idempotente, vitória/derrota, recompensa por pessoa, nomes e HP máximo/restante de cada parceiro e snapshots dos encontros/inimigos. Consulta posterior não refaz combate nem credita prêmios.

A sala é bloqueada durante entrada, confirmação, saída e início. O início bloqueia contas e parceiros em ordem estável; verifica formação, disponibilidade e limite, simula, entrega recompensas, registra tentativas, resultado e outbox na mesma transação. O resultado só fica visível após commit. Repetir o pedido UUID original retorna o resultado salvo; outro pedido numa sala encerrada é rejeitado.

Índice parcial de participação ativa impede uma conta em duas salas. Cada sala também exige Digimons e contas distintos. Capacidade de três pessoas é validada sob lock da sala. O banco limita tentativas diárias a 3. A identidade vem do JWT; cliente nunca escolhe quem receberá recompensas. Resultado privado só pode ser consultado por participantes. Sala pública aberta pode ser visualizada antes de entrar; após finalizar o resultado também fica restrito aos participantes.

### API

| Método | Caminho | Uso |
| --- | --- | --- |
| GET | `/expeditions` | Catálogo, parceiros, salas públicas (até 20), sala ativa, últimas 10 tentativas e limite pessoal |
| POST | `/expeditions` | Criar: difficulty, publicRoom, digimonId |
| GET | `/expeditions/{code}` | Consultar sala/resultado autorizado |
| POST | `/expeditions/{code}/join` | Entrar com digimonId |
| POST | `/expeditions/{code}/ready` | Confirmar/trocar parceiro: digimonId, ready |
| POST | `/expeditions/{code}/leave` | Sair; se líder, cancelar |
| POST | `/expeditions/{code}/start` | Iniciar: requestId UUID e expectedVersion |

A tela atualiza apenas a sala aberta a cada 5 segundos, suspende em aba oculta e encerra ao sair da tela/terminar a sala. Há atualização manual; não há websocket. Catálogo e histórico não fazem polling. Dados históricos são retidos; rotina de expurgo e busca paginada ficam para uma evolução posterior.

## Validação e homologação

Testes JUnit cobrem combate, HP entre encontros, KO, escala 2/3, teto de rodadas, liderança, versão, confirmação, dono, parceiro ocupado, limite, falha de recompensa, repetição, derrota, três participantes e serialização. SQL/PGlite cobre migration/pool, índices de unicidade, cap diário, rollback e consultas reais de salas/histórico. JSDOM cobre controles, HP, escape, respostas atrasadas e envio de pedido/versão.

```bash
cd backend
./mvnw -Dtest=ExpeditionRulesTest,ExpeditionServiceTest test
cd ..
npm install --prefix /tmp/dro-coop-tests jsdom @electric-sql/pglite
NODE_PATH=/tmp/dro-coop-tests/node_modules node --test scripts/cooperative-expeditions.test.cjs
```

Para avaliar: aplicar V263; usar dois navegadores/perfis com contas diferentes; criar/entrar por código, confirmar e iniciar. Testar terceiro jogador, alteração de formação, participante em missão, estoque cheio, repetição do início e derrota. Conferir Bits/baús e histórico de cada conta. Testes de unidade e PGlite não substituem homologação ponta a ponta e carga concorrente com múltiplas instâncias em PostgreSQL real.
