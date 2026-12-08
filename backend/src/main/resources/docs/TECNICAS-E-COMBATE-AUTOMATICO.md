# Técnicas por espécie e combate automático

## Escopo

Tela em **Mais → Combate → Técnicas do Digimon**. Treine com Bits e selecione até quatro técnicas na ordem desejada. As técnicas são integradas à **Arena 1×1 e à Torre Infinita em equipe**. Missões, chefes e expedições mantêm seus motores existentes. A torre possui iniciativa coletiva e limite de 60 rodadas: consulte [TORRE-INFINITA.md](TORRE-INFINITA.md).

O catálogo cobre **as 310 espécies cadastradas**, com uma técnica por espécie. As seis técnicas iniciais da linha Botamon foram preservadas. A V268 acrescenta as outras 304. Nomes e valores são propostas originais do protótipo, sujeitos a revisão, e não um catálogo de ataques oficiais. Consulte a tabela completa em [CATALOGO-TECNICAS.md](CATALOGO-TECNICAS.md).

## Aprendizado e herança

- Cada espécie do catálogo concede uma técnica no nível treinado 1. Não depende do nome personalizado do parceiro.
- Nascimento inicial e incubação, inclusive resgate automatizado, registram a técnica da espécie.
- Digievolução mantém o repertório anterior e acrescenta a técnica da forma nova, quando cadastrada.
- Novas técnicas ocupam automaticamente o próximo espaço livre até quatro; depois ficam aprendidas para seleção manual.
- O renascimento cria outro registro de Digimon no sistema atual: esta entrega copia níveis treinados e ordem equipada para o novo parceiro antes de aprender a forma Baby.
- A injeção do serviço de técnicas no caso de uso de renascimento é herdada pelo CollectionAwareRebirthUseCase, que é o bean Primary.
- Desquipar não apaga aprendizado. Uma seleção vazia usa somente ataques básicos.

### Contas existentes

A V267 concede, em nível 1, técnicas das formas anteriores da linha canônica até a espécie atual aos Digimons ACTIVE, STORED ou HATCHED que já estão nessa linha. Equipa as primeiras quatro na ordem evolutiva. Não reconstrói caminhos antigos de outros renascimentos ou de ramificações anteriores; não concede retroativamente níveis de treinamento.

A V268 concede a técnica da **espécie atual** a todos os parceiros ACTIVE, STORED ou HATCHED que ainda não a tenham. Não inventa ancestrais de linhas ramificadas. Parceiros sem qualquer aprendizado recebem essa técnica equipada na posição 1. Repertórios e seleções anteriores (inclusive seleção vazia), prioridades e níveis treinados são preservados. Nas próximas evoluções, as técnicas das novas formas serão aprendidas normalmente.

A **V269** complementa essa concessão com uma compensação única para os parceiros existentes: escolhe uma linha que contenha a espécie atual e concede, em nível 1, as técnicas dos passos até essa espécie (inclusive). Prefere linhas ativas; entre elas, escolhe o menor código em ordenação binária (`COLLATE "C"`), usando o ID como último desempate. Se só houver linhas inativas, usa a primeira delas pela mesma ordem. A escolha independe de nomes personalizados, linha acompanhada pelo jogador e histórico real. Espécies sem linha mantêm a técnica atual da V268.

Isso é uma **compensação de implantação**, não uma reconstrução do caminho percorrido. Não concede passos posteriores à forma atual nem repete a concessão a cada acesso. Não altera níveis treinados, técnicas já aprendidas de outras linhas ou slots equipados, inclusive seleção vazia. As técnicas adicionais ficam disponíveis para escolha manual. Não cobra Bits. A regra contempla ACTIVE, STORED e HATCHED; outros estados ficam de fora. Não modifica as migrations V267/V268 já aplicadas.

Por exemplo, Dukemon recebe as técnicas da linha cadastrada que passa por Jyarimon, Gigimon, Guilmon, Growmon e Megalo Growmon, além de manter a técnica própria. Em uma espécie compartilhada entre linhas, só uma delas é escolhida pela regra acima. Parceiros criados depois da migração continuam aprendendo apenas as formas realmente adquiridas, com herança de renascimento já existente.

## Níveis e treinamento

Cap = min(10, min(5, 1 + floor(nível do Digimon / 10)) + min(5, renascimentos)).

| Nível do Digimon | Cap sem renascimento | Com 1 renascimento | Com 5 ou mais |
| --- | ---: | ---: | ---: |
| 1–9 | 1 | 2 | 6 |
| 10–19 | 2 | 3 | 7 |
| 20–29 | 3 | 4 | 8 |
| 30–39 | 4 | 5 | 9 |
| 40+ | 5 | 6 | 10 |

O nível efetivo é min(nível treinado, cap atual). O treinamento nunca é apagado ao renascer: uma técnica treinada em 7 pode funcionar temporariamente em 3, recuperando potência conforme o parceiro sobe de nível. Renascimento libera potencial, sem conceder treinamento gratuito.

Custo para subir de N para N+1 = **1.000 × N² Bits**. Não usa materiais adicionais no piloto.

| Melhoria | Bits |
| --- | ---: |
| 1 → 2 | 1.000 |
| 2 → 3 | 4.000 |
| 3 → 4 | 9.000 |
| 4 → 5 | 16.000 |
| 5 → 6 | 25.000 |
| 6 → 7 | 36.000 |
| 7 → 8 | 49.000 |
| 8 → 9 | 64.000 |
| 9 → 10 | 81.000 |

## Valores e catálogo completo

Potência efetiva = potência base + crescimento × (nível efetivo − 1). Recarga permanece fixa. Os nomes abaixo são rótulos iniciais do jogo, sem pretensão de catálogo oficial completo.

| Espécie | Técnica | Efeito | Base | Por nível adicional | Recarga |
| --- | --- | --- | ---: | ---: | ---: |
| Botamon | Bolhas Ácidas | Dano (% ATK) | 110% | +8 p.p. | 1 turno |
| Koromon | Fôlego Renovado | Cura (% HP máximo) | 12% | +2 p.p. | 4 turnos |
| Agumon | Chama Bebê | Dano (% ATK) | 140% | +10 p.p. | 2 turnos |
| Greymon | Guarda Jurássica | Redução de dano | 20% | +3 p.p. | 4 turnos |
| MetalGreymon | Garra Perfurante | Dano (% ATK) + redução de defesa | 115% | +8 p.p. | 3 turnos |
| WarGreymon | Força de Gaia | Dano (% ATK) | 180% | +12 p.p. | 4 turnos |

Os valores das seis técnicas iniciais acima continuam válidos. Para as outras espécies, os orçamentos por estágio são:

| Estágio | Dano: base/crescimento/recarga | Cura: base/crescimento/recarga | Guarda: base/crescimento/recarga | Ruptura: base/crescimento/recarga |
| --- | --- | --- | --- | --- |
| Baby | 110/8/1 | 10/2/4 | 12/3/4 | 95/6/3 |
| Baby II | 120/8/1 | 12/2/4 | 15/3/4 | 100/6/3 |
| Rookie | 140/10/2 | 14/2/4 | 18/3/4 | 105/7/3 |
| Champion | 150/10/2 | 16/2/4 | 20/3/4 | 110/7/3 |
| Ultimate | 165/11/3 | 18/2/4 | 23/3/4 | 115/8/3 |
| Mega | 180/12/4 | 20/2/4 | 26/3/4 | 125/8/3 |

Base em percentual e crescimento em pontos percentuais por nível adicional; recarga em ações próprias. Nem todo estágio usa todos os tipos. A distribuição inicial favorece cura para Luz/Madeira em Baby II, Ultimate e Mega; guarda para Terra/Aço ou máquinas em Baby, Champion e Mega; ruptura para Trevas ou insetos em Rookie, Ultimate e Mega; dano nos demais casos. Os seis casos iniciais são exceções preservadas. A afinidade inspira o repertório, sem multiplicador elemental no combate. Não há rolagem aleatória de técnica: cada definição é explícita na migration e compartilhada por todos os parceiros daquela espécie.

Cura só é usada abaixo de 70% do HP e não ultrapassa o máximo. Guarda protege contra os próximos dois ataques recebidos e não é reaplicada enquanto houver proteção. Técnicas BREAK, incluindo Garra Perfurante, reduzem a defesa em 20% + 2 p.p. por nível adicional para os próximos dois ataques recebidos pelo alvo; a técnica não é reaplicada enquanto esse efeito estiver ativo. Esses contadores avançam ao receber dano, não ao curar ou se proteger.

## Resolução da Arena

Cada rodada dá uma ação a cada parceiro vivo. O primeiro a agir é sorteado uma única vez no início do combate; essa ordem é mantida em todas as rodadas, sem ações consecutivas do mesmo parceiro na passagem entre rodadas. A cada ação, o motor percorre as quatro técnicas por prioridade e escolhe a primeira disponível e válida. Se nenhuma puder ser usada, executa ataque básico.

Uma recarga de dois turnos impede usar a técnica nos próximos dois turnos daquele parceiro: uso no turno 1 permite reutilizar no turno 4. A recarga não é tempo real e não consome a energia de entrada nos conteúdos.

Dano base = max(1, floor(ATK × potência / 100) − floor(DEF efetiva / 2)). Ataque básico usa potência 100%. A redução de defesa é aplicada antes do cálculo; a guarda reduz o dano final, ainda com mínimo 1. O dano é limitado ao HP restante. Atributos de equipamento e clã são fornecidos pelo serviço existente de atributos efetivos.

O combate encerra no primeiro nocaute ou em 40 rodadas. No limite, vence a maior proporção de HP restante; igualdade exata favorece o defensor. Esse critério aparece no resultado. Não há crítico, esquiva, elemento, velocidade, mana ou efeitos fora dos quatro tipos nesta primeira entrega.

HP de combate é temporário e não altera os atributos persistidos. Energia de entrada, limites diários, cooldown por oponente, rating, Bits, moedas e baús continuam nos fluxos existentes. O vencedor simulado substitui o sorteio antigo de vitória; poder relativo no lobby é apenas uma estimativa baseada em atributos, não prevê as técnicas.

### Exceção: bônus global de vitória garantida

Se GlobalDamageBuffService estiver habilitado, a Arena preserva a resolução anterior com vitória garantida para o atacante; esse caminho não gera o registro de técnicas. **Desative o bônus global para homologar o novo combate.** A tela identifica esse resultado pelo caminho sem rodadas. Por padrão o bônus global está desligado.

## Registro e API

- GET /digimon-skills: parceiros jogáveis da conta.
- GET /digimon-skills/{id}: repertório, seleção, cap, níveis treinados/efetivos e custo seguinte.
- PUT /digimon-skills/{id}/loadout: {skills:[código1,código2,...]}, até quatro distintos, em ordem.
- POST /digimon-skills/{id}/train: {requestId:UUID, code, expectedLevel}. Melhora um nível.
- GET /digimon-skills/arena-matches/{id}: resultado persistido, apenas para participantes da partida.

Todos exigem autenticação. Treino e seleção verificam ownership e estado; bloqueiam primeiro o jogador e depois o Digimon. Nível esperado e recibo único por jogador/requestId protegem o débito contra repetição e telas desatualizadas. Repetir o mesmo treinamento retorna o estado atual sem cobrar novamente; reutilizar identidade com conteúdo diferente gera conflito. A interface mantém a identidade de uma tentativa após erro de rede enquanto a página estiver aberta.

Resultado da Arena inclui rodadas, HP restante/máximo, critério da decisão e até 80 ações com lado, técnica, nível, dano/cura/efeito e HP após a ação. O histórico fornece acesso aos detalhes; partidas antigas e resoluções com bônus global não têm esse registro. Nenhum payload de outro jogador fora da própria partida é exposto.

## Persistência e validação

Migration **V267__species_skills_and_arena_combat.sql** cria definições por espécie, aprendizado por parceiro, quatro posições com FK para técnica aprendida, recibos e resultados JSON da Arena. Treinamento/débito/recibo/auditoria compartilham a transação. Geração de novos Digimons faz flush antes da concessão JDBC; o resultado da Arena é salvo após flush da partida, na mesma transação. Apagar a conta/parceiro/partida segue as chaves estrangeiras; não há expurgo específico de recibos novos nesta entrega.

A validação inicial contou com 75 testes Java direcionados e 5 testes Node de SQL/DOM. O ajuste de iniciativa passou em 43 testes Java direcionados. A expansão adiciona um sexto teste Node que executa os seeds reais de espécies e as migrations V267/V268, verifica cobertura de 310/310, concessão a contas existentes, preservação de níveis/seleções, estados inativos e correspondência do catálogo com a documentação. Os testes abrangem cap/custos, efeitos, recargas, empate/limite, ownership, duplicidade de loadout, repetição de treino, herança, integração de resultado com Arena, migração/backfill e interface. Layout verificado com API simulada em 1440/1024/768/390 px sem overflow horizontal.

Ainda é necessária homologação com contas reais, PostgreSQL real e aplicação completa, avaliação de balanceamento e teste de carga/concorrência. A edição administrativa está disponível conforme a seção de balanceamento abaixo; integrar outros modos permanece como etapa posterior. Novas espécies precisam de definição adicional em uma nova migration e de atualização do catálogo documentado; a V268 falha explicitamente se encontrar espécie sem definição. O balanceamento inicial por estágio requer avaliação em partidas reais; cobertura completa não implica equilíbrio competitivo comprovado.

A interface apresenta a descrição conforme o efeito: percentual do ATK para dano, do HP máximo para cura, redução de dano e duração para guarda, e dano mais redução de defesa para técnicas de ruptura. Os textos usam o nível efetivo atual e indicam quando o nível treinado está temporariamente limitado.

A compensação V269 é coberta por teste SQL de linha única, múltiplas linhas, preferência por ativa, desempate por código, limite na forma atual, ausência de linha, estados inativos, preservação de treinamento/slots e repetição sem duplicação.

## Seleção de parceiro

A lista mostra primeiro o parceiro indicado por `players.active_digimon_id`, identificado como “Ativo”, seguido dos demais por nome e ID para desempate. O campo de busca filtra pelo nome exibido, sem diferenciar maiúsculas e acentos, somente ao pressionar Enter ou clicar em Buscar. Digitar não filtra, não troca o parceiro e não faz requisições. Mantém o parceiro selecionado enquanto ele corresponder ao filtro; caso contrário, carrega o primeiro resultado. Sem resultados, limpa os detalhes e informa a ausência de correspondências. O botão Limpar apaga o texto e restaura a lista sem precisar confirmar outra busca. A pesquisa é local e não altera o Digimon ativo da conta.

## Resumo e prévia de treinamento

A página exibe as quatro posições da seleção salva, com espécie, nível efetivo, descrição do efeito e recarga. Posições livres são identificadas; mudanças nos seletores só aparecem como equipadas após salvar com sucesso. Ataque básico é a alternativa quando nenhuma técnica equipada está disponível e válida, não uma ação adicional por vaga livre.

Cada card mostra o efeito do próximo nível treinável e o custo antes do gasto, inclusive quando faltam Bits. A prévia usa o nível efetivo seguinte limitado pelo cap e as mesmas fórmulas das descrições atuais: dano, cura, guarda e ruptura, respeitando limites de percentual. A recarga não muda com treinamento. No limite atual, informa que o próximo nível está indisponível, sem prometer ganho acima do cap. O treinamento e débito continuam validados pelo servidor.

## Laboratório administrativo

O painel inclui o **Simulador de combate**, com atributos finais e até quatro técnicas configuráveis por lado, cap real de técnicas e comparação das duas iniciativas pelo mesmo motor da Arena. Não escreve nas contas nem concede recompensas. Consulte [SIMULADOR-COMBATE-ADMIN.md](SIMULADOR-COMBATE-ADMIN.md) para API, limites, estatísticas e interpretação dos resultados.

## Consumo de efeitos no histórico

Novos combates registram, em `events[].details`, mensagens de consumo de proteção e redução de defesa no golpe que utiliza o efeito. Cada mensagem identifica o lado afetado, o percentual e quantos ataques recebidos restam; ao consumir o último, informa “efeito encerrado”. Proteção e ruptura continuam sem acumular, e cura/guarda não consomem esses contadores. O golpe de aplicação de ruptura não consome uma carga da redução que acabou de aplicar. Se os dois efeitos forem consumidos no mesmo golpe, ambos são registrados. As mensagens não adicionam ações nem alteram dano, recarga ou estatísticas.

Arena e simulador exibem esses detalhes abaixo da ação, separadamente do valor do dano. O dano continua limitado ao HP restante do alvo. Históricos antigos sem `details` continuam legíveis, sem reconstrução retroativa dos contadores. Nenhuma migration é necessária.

## Balanceamento administrativo

O painel **Técnicas de combate** permite editar nome, potência, crescimento, recarga e duração, com prévia nos níveis efetivos 1/5/10, controle de versão e histórico de autoria/valores. Leia [ADMINISTRACAO-TECNICAS.md](ADMINISTRACAO-TECNICAS.md). As tabelas deste documento e do catálogo representam valores iniciais; após edição, os valores atuais são os do banco. Treinamento e slots permanecem intactos, e resultados antigos não são recalculados.

## Identidade dos nomes (V271)

O catálogo documentado contém 310 nomes próprios distintos; a V271 substitui 304 nomes genéricos e mantém os seis nomes do piloto. O objetivo é distinguir as técnicas de uma mesma linha sem depender de um sufixo com a espécie. Elemento, características e efeito orientam a identidade: por exemplo, Lalamon usa Semente Sonora, Sunflowmon usa Facho de Fotossíntese e Rosemon usa Bálsamo da Rosa Soberana. São criações do jogo, não nomes oficiais de ataques.

A concessão e o treinamento continuam ligados ao código estável da técnica. A migration preserva nomes que já tenham sido personalizados no admin e incrementa a versão somente quando renomeia a definição. Logs de combates existentes não são reescritos. Consulte o catálogo para os nomes de referência e o painel para as definições atuais da instalação.

## Treinamento por Disco de Técnica

Além dos Bits, o jogador pode consumir um **Disco de Técnica** para subir uma técnica aprendida em um nível. Não cobra Bits e respeita o mesmo cap, incluindo os renascimentos. O inventário encaminha à tela de Técnicas, onde há escolha do parceiro, botão por técnica e confirmação do consumo. O saldo aparece no resumo; itens e Bits não são gastos duas vezes em uma repetição de requisição. Cada baú de boss diário tem chance adicional independente de 1% de conceder uma unidade. Consulte [DISCO-DE-TECNICA.md](DISCO-DE-TECNICA.md) para regras, APIs, configuração de drops e homologação.
