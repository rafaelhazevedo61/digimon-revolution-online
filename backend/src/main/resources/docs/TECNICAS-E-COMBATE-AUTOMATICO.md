# Técnicas por espécie e combate automático — piloto

## Escopo

Tela em **Mais → Combate → Técnicas do Digimon**. Treine com Bits e selecione até quatro técnicas na ordem desejada. Nesta entrega o motor é integrado **somente à Arena 1×1**; missões, chefes, torre e expedições continuam com seus motores existentes.

O catálogo inicial cobre uma linha canônica: **Botamon → Koromon → Agumon → Greymon → MetalGreymon → WarGreymon**. Nomes e valores de técnicas são propostas do protótipo, sujeitos a revisão. Outras espécies ainda não têm técnica cadastrada e usam ataque básico, preservando técnicas já aprendidas caso tenham passado por uma forma do piloto.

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

## Técnicas iniciais

Potência efetiva = potência base + crescimento × (nível efetivo − 1). Recarga permanece fixa. Os nomes abaixo são rótulos iniciais do jogo, sem pretensão de catálogo oficial completo.

| Espécie | Técnica | Efeito | Base | Por nível adicional | Recarga |
| --- | --- | --- | ---: | ---: | ---: |
| Botamon | Bolhas Ácidas | Dano (% ATK) | 110% | +8 p.p. | 1 turno |
| Koromon | Fôlego Renovado | Cura (% HP máximo) | 12% | +2 p.p. | 4 turnos |
| Agumon | Chama Bebê | Dano (% ATK) | 140% | +10 p.p. | 2 turnos |
| Greymon | Guarda Jurássica | Redução de dano | 20% | +3 p.p. | 4 turnos |
| MetalGreymon | Garra Perfurante | Dano (% ATK) + redução de defesa | 115% | +8 p.p. | 3 turnos |
| WarGreymon | Força de Gaia | Dano (% ATK) | 180% | +12 p.p. | 4 turnos |

Cura só é usada abaixo de 70% do HP e não ultrapassa o máximo. Guarda protege contra os próximos dois ataques recebidos e não é reaplicada enquanto houver proteção. Garra Perfurante reduz a defesa em 20% + 2 p.p. por nível adicional para os próximos dois ataques recebidos pelo alvo; a técnica não é reaplicada enquanto esse efeito estiver ativo. Esses contadores avançam ao receber dano, não ao curar ou se proteger.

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

75 testes Java direcionados e 5 testes Node de SQL/DOM passaram. Os testes abrangem cap/custos, efeitos, recargas, empate/limite, ownership, duplicidade de loadout, repetição de treino, herança, integração de resultado com Arena, migração/backfill e interface. Layout verificado com API simulada em 1440/1024/768/390 px sem overflow horizontal.

Ainda é necessária homologação com contas reais, PostgreSQL real e aplicação completa, avaliação de balanceamento e teste de carga/concorrência. Expandir o catálogo, criar edição administrativa e integrar outros modos são etapas posteriores.

A interface apresenta a descrição conforme o efeito: percentual do ATK para dano, do HP máximo para cura, redução de dano e duração para guarda, e dano mais redução de defesa para Garra Perfurante. Os textos usam o nível efetivo atual e indicam quando o nível treinado está temporariamente limitado.
