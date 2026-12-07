# Pendências técnicas e evoluções planejadas

Este documento acompanha débitos técnicos, validações e melhorias ainda não concluídas do Digimon Revolution Online. As propostas não representam funcionalidades já disponíveis nem defeitos confirmados.

Revisão de 07/12/2026 sobre a `develop` após o PR #317 (base `aca7d18`). A revisão considera código, migrations, testes e documentação existentes; não substitui homologação com contas reais ou múltiplas instâncias.

## Como acompanhar

- **☐**: pendente. **☑**: concluído.
- Ao iniciar um item, registre o andamento em sua referência/observação, mantendo a caixa desmarcada.
- Marque como concluído somente após atender ao critério de conclusão e registrar o PR, teste ou outra evidência na coluna de referência.
- Remova as linhas concluídas desta lista após conferir a evidência. O histórico fica nos commits e PRs; preserve os IDs das pendências restantes e não reutilize IDs removidos. Novos itens recebem novos IDs.
- As prioridades são sugestões: **Alta** prepara a próxima evolução; **Média** amplia a experiência; **Baixa** pode esperar as etapas anteriores.
- O acompanhamento é manual, atualizado junto às entregas; não há sincronização automática com os PRs.

## Equipamentos

| Check | ID | Prioridade | Pendência | Critério de conclusão | Referência / andamento |
| --- | --- | --- | --- | --- | --- |
| ☐ | EQP-001 | Alta | Implementar no backend os bônus de HP, ATK e DEF para 2 e 3 peças dos sets Overclock, Firewall, Data Breaker, Kernel e Overlord. | Bônus aplicados nos cálculos pertinentes e validados para 1, 2 e 3 peças, conforme a tabela de conjuntos. | [Plano de equipamentos](EQUIPMENT-PLAN.md#bônus-de-conjunto). Item preexistente; revalidar seu estado antes de executar. |

## Torre Infinita — melhorias funcionais

As linhas abaixo registram propostas ainda pendentes para evolução futura. Sua ordem não define automaticamente a ordem de implementação. Etapas já disponíveis são indicadas como contexto, sem serem tratadas como trabalho restante.

| Check | ID | Prioridade | Atividade | Critério de conclusão | Referência / andamento |
| --- | --- | --- | --- | --- | --- |
| ☐ | TOR-001 | Alta | Criar chefes exclusivos para os andares de chefe e marcos. | Seleção própria de guardiões a cada 5 e 10 andares, com prévia na tela e regras documentadas; deixar de usar apenas a rotação comum nesses encontros. | Definir catálogo e distribuição. |
| ☐ | TOR-002 | Alta | Adicionar mecânicas próprias aos chefes. | Mecânicas como ataque em área, escudo, regeneração ou aumento de força com HP baixo implementadas e visíveis na prévia e no resultado; validar interações e limites. | Depende da definição dos encontros em TOR-001. |
| ☐ | TOR-003 | Média | Criar andares com múltiplos inimigos. | Encontros reais da torre com um, dois e três inimigos, com prévia, seleção de alvo, condição de vitória e recompensas validadas para cada composição. | O motor TowerCombat já aceita múltiplos participantes e ordem fixa sorteada; TowerBattleService ainda monta um guardião por andar. Falta integrar os encontros ao modo do jogador. |
| ☐ | TOR-004 | Média | Adicionar modificadores de andar. | Condições como redução de defesa ou bônus de ataque/elemento exibidas antes do desafio e aplicadas de forma consistente para todos os jogadores naquele andar. | Definir modificadores e combinações permitidas. |
| ☐ | TOR-005 | Média | Aplicar vantagens de atributo e elemento. | Relações e multiplicadores definidos, documentados e considerados no combate; interface explica como a composição influencia o desafio. | Avaliar consistência com os demais combates do jogo. |
| ☐ | TOR-006 | Média | Dar uma função ao capitão do time. | Capitão concede um bônus ou estratégia definida, com limites para evitar acúmulo indevido; efeito visível e validado no combate. | Definir ataque concentrado, postura defensiva ou outra regra. |
| ☐ | TOR-007 | Alta | Completar o resumo estatístico do combate. | Exibir totais de dano causado e recebido por membro e inimigos derrotados quando aplicável, calculados a partir dos eventos persistidos, sem contar cura/proteção como dano. | V272 e towerCombatDetails já apresentam iniciativa, técnicas, eventos por rodada e HP final. Não refazer esse log; faltam os totais por membro. |
| ☐ | TOR-008 | Alta | Exibir prévia dos atributos efetivos do time. | Mostrar HP, ATK e DEF de cada membro antes do desafio, com equipamentos e bônus de clã, usando o mesmo cálculo do combate e atualização ao trocar a formação. | TowerService já usa effectiveStats e persiste atributos no snapshot do combate; falta uma prévia para o jogador antes de iniciar. |
| ☐ | TOR-009 | Média | Completar o histórico detalhado de tentativas. | Permitir consultar formações e logs de combates anteriores por tentativa, com paginação, autorização e retenção que preserve o progresso. | O Histórico de Atividades já possui categoria TOWER. A tela da torre e o snapshot V272 guardam apenas o último combate detalhado; complementar o histórico existente sem recriar seu filtro/listagem genéricos. |
| ☐ | TOR-010 | Alta | Diversificar recompensas dos marcos. | Distribuição definida para discos de experiência, dados de raridade, cristais de preservação e incubadoras; prévia e concessão transacional seguem a mesma configuração. | Balancear frequência, quantidade e impacto econômico antes de liberar. |
| ☐ | TOR-011 | Média | Criar moeda e loja da torre. | Moeda obtida por regras definidas, saldo persistente e loja com custos/limites; compra e entrega atômicas, sem duplicação ou saldo negativo. | Avaliar junto à economia de TOR-010. |
| ☐ | TOR-012 | Alta | Integrar conquistas da torre. | Metas de andares, chefes e desafios integradas à rotina agendada de conquistas, com registros duráveis e recompensas únicas; atualizar o catálogo documentado. | Não contar repetição de pedido como novo evento. |
| ☐ | TOR-013 | Média | Criar ranking de progressão. | Ranking paginado pelo maior andar vencido, com desempate explícito e atualização eficiente; decidir elegibilidade de contas administrativas/de teste. | A Classificação de Treinadores já considera a torre na pontuação geral; falta uma classificação específica por maior andar. Priorizar após validar a curva de dificuldade. |
| ☐ | TOR-014 | Média | Adicionar desafios opcionais e revisita de andares. | Desafios como vencer sozinho, com estágio específico ou sem equipamentos; revisita autorizada e recompensa extra única, separada da primeira vitória normal. | Exige controle próprio de objetivos/recompensas para impedir farm indevido. |
| ☐ | TOR-015 | Média | Dar identidade visual às faixas da torre. | Cenários, cores e apresentação por setor/faixa, com boa legibilidade e funcionamento em celular e desktop. | Não alterar a dificuldade apenas por mudar o tema visual. |
| ☐ | TOR-016 | Baixa | Criar torre sazonal paralela. | Temporadas com regras, ranking, início/fim e recompensas próprios; progresso da torre permanente preservado e premiação sem duplicação. | Definir regras após consolidar a torre permanente. |

### Sequência inicial sugerida

1. Chefes exclusivos e mecânicas: **TOR-001 e TOR-002**.
2. Clareza para o jogador: **TOR-007 e TOR-008**.
3. Objetivos de progressão: **TOR-010 e TOR-012**.
4. Competição: **TOR-013**, após validar o balanceamento.

A sequência pode mudar conforme o retorno dos jogadores. Itens dependentes devem ter suas regras definidas antes da implementação.

## Torre Infinita — validações e pendências técnicas

Estes itens complementam as propostas funcionais. São trabalhos de validação e preparação técnica, sem presumir falhas já demonstradas.

| Check | ID | Prioridade | Atividade | Critério de conclusão | Referência / andamento |
| --- | --- | --- | --- | --- | --- |
| ☐ | TEC-TOR-001 | Alta | Concluir a homologação integrada de HP, logs e cooldown. | Registrar validação com conta real de HP após vitória, derrota e timeout, recarga da página, resultados antigos, cooldown ligado/desligado e repetição segura de pedidos. | Já existem TowerServiceTest, TowerCombatTest e scripts/tower.test.cjs cobrindo cenários automatizados. A existência dos testes não comprova esta homologação; manter somente a validação integrada ainda sem evidência registrada. |
| ☐ | TEC-TOR-002 | Alta | Homologar consistência com PostgreSQL real e múltiplas instâncias. | Tentativas simultâneas da mesma conta não duplicam recompensa ou avanço; validar primeira participação, retry, pedidos antigos, inventário cheio, limite de Bits e rollback conjunto de progresso e HP. Registrar evidências. | Os testes iniciais de SQL usaram PGlite; não equivalem a teste de concorrência entre servidores reais. |
| ☐ | TEC-TOR-003 | Alta | Validar a curva de dificuldade e a economia da torre. | Simular e jogar com formações de diferentes estágios, equipamentos e bônus; medir progressão e recursos distribuídos e registrar ajustes aprovados. | Fórmulas e recompensas atuais são iniciais de protótipo. O simulador administrativo já usa o mesmo motor e compara iniciativas por semente (SIMULADOR-TORRE-ADMIN.md); usá-lo como ferramenta, sem recriá-lo ou presumir que o balanceamento já foi aprovado. |
| ☐ | TEC-TOR-004 | Média | Avaliar configuração versionada de encontros e recompensas. | Definir e implementar uma fonte de configuração com validação, prévia consistente e comportamento explícito para mudanças enquanto há tentativas em andamento. | Hoje nomes, perfis, fórmulas e recompensas ficam em TowerRules. Definir abordagem antes de substituir as regras. |
| ☐ | TEC-TOR-005 | Média | Medir desempenho e definir retenção dos dados adicionais. | Medir consultas, bloqueios, payloads e volume de dados com carga representativa; definir índices, paginação e retenção para histórico/rodadas, preservando progresso e controle de recompensas. | O log V272 já é limitado ao último combate (até 240 ações na torre atual); medir seu custo e planejar expansão antes de TOR-009/TOR-013. |

## Jornadas de e-mail — evolução

Confirmação de cadastro, reenvio, recuperação de senha, status do endereço e templates HTML/texto nos três idiomas já foram implementados no PR #317. As linhas abaixo tratam apenas das jornadas adicionais discutidas. A entrega real depende do SMTP configurado; não confundir implementação com homologação de cada provedor.

| Check | ID | Prioridade | Atividade | Critério de conclusão | Referência / andamento |
| --- | --- | --- | --- | --- | --- |
| ☐ | EMAIL-001 | Alta | Avisar sobre alteração ou recuperação concluída da senha. | Enviar aviso ao e-mail da conta após a mudança efetiva, cobrindo troca pelo jogador, recuperação e redefinição administrativa; orientar o que fazer se não reconhecer a ação. Enfileirar junto à transação e evitar duplicação em retries, sem enviar senha ou token de acesso. | Hoje o e-mail contém o link de recuperação; falta a notificação posterior ao sucesso. Integrar ChangePlayerPasswordUseCase, ResetPlayerPasswordUseCase e AccountEmailService.consume. |
| ☐ | EMAIL-002 | Alta | Confirmar o novo e-mail antes de efetivar a troca e avisar o endereço antigo. | Manter o endereço atual até comprovar acesso ao novo, exigindo senha atual para solicitar. Vincular token à conta e ao endereço proposto, com expiração, uso único, limites, cancelamento/substituição e unicidade revalidada ao confirmar. Só então trocar endereço, invalidar sessões/links incompatíveis e avisar o endereço antigo. | ChangePlayerEmailUseCase hoje altera imediatamente; AccountEmailService.emailChanged reinicia a confirmação depois. Evoluir para endereço pendente, preservando acesso quando houver erro de digitação ou expiração. |
| ☐ | EMAIL-003 | Média | Enviar boas-vindas após a confirmação da conta. | Mensagem com primeiros passos e acesso ao Guia do Treinador, nos três idiomas; definir elegibilidade de contas antigas e garantir um único envio por conta, sem reenvio de boas-vindas a cada confirmação/troca de endereço. | Confirmação atual só conclui o estado verificado. Reutilizar identidade visual e entrega em fila existentes. |
| ☐ | EMAIL-004 | Alta | Enviar confirmação de compra aprovada e entrega de pacote. | Após aprovação e entrega confirmadas, enviar pacote, itens/benefícios, referência e data da compra; webhook/retry não pode duplicar entrega nem notificação. Definir tratamento de entrega pendente/falha e atualização do status. | Depende da futura integração de pagamentos/loja VIP. Solicitação ou comprovante enviado pelo usuário não equivalem a pagamento aprovado. |
| ☐ | EMAIL-005 | Média | Avisar sobre vencimento próximo do VIP. | Definir antecedência e executar rotina com fuso/regra explícitos, somente para VIP ativo e jogador que optou por receber; renovação/cancelamento ajustam agendamento. Enviar uma vez por período de assinatura e respeitar descadastro. | Depende de EMAIL-007. Não alterar duração nem benefícios ao enviar lembrete. |
| ☐ | EMAIL-006 | Baixa | Convidar jogadores inativos a retornar. | Definir tempo de inatividade, novidades apresentadas e frequência máxima; excluir quem voltou a jogar, desativou a conta ou não autorizou comunicações. Respeitar descadastro e registrar envios para evitar repetição. | Depende de EMAIL-007 e de uma fonte confiável da última atividade. Não prometer recompensas que não estejam implementadas. |
| ☐ | EMAIL-007 | Alta | Criar preferências e descadastro de comunicações opcionais. | Separar novidades, lembretes de VIP e retorno ao jogo das mensagens necessárias de segurança/transação. Oferecer escolha explícita nas configurações e descadastro seguro pelos e-mails opcionais, preservando a preferência em novos agendamentos e retries; definir padrão sem adesão automática. | Pré-requisito para EMAIL-005/EMAIL-006 e campanhas futuras. Avisos de segurança e confirmação de compra seguem sua finalidade transacional; não incluir publicidade nesses avisos para contornar a preferência. |

### Sequência sugerida para e-mails

1. Segurança da conta: **EMAIL-001 e EMAIL-002**.
2. Orientação inicial: **EMAIL-003**.
3. Preferências antes das comunicações opcionais: **EMAIL-007**, seguido de **EMAIL-005/EMAIL-006**.
4. Confirmação de compra: **EMAIL-004**, junto à implementação dos pagamentos.

## Documentação relacionada

- [Funcionamento da Torre Infinita](TORRE-INFINITA.md): guardiões, perfis, recompensas, fórmulas, API e configuração local.
- [Plano de equipamentos](EQUIPMENT-PLAN.md): conjuntos e seus bônus.
- [Catálogo de conquistas](CONQUISTAS.md): metas existentes e recompensas.

- [Cadastro e e-mail](CADASTRO-E-EMAIL.md): fluxos já implementados, SMTP, limites e homologação.
- [Simulador da Torre](SIMULADOR-TORRE-ADMIN.md): ferramenta existente para avaliar formações e iniciativas.
- [Ranking de Treinadores](RANKING-TREINADORES.md): pontuação, busca, perfil e histórico.
