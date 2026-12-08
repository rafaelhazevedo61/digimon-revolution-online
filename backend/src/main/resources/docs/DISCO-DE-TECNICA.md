# Disco de Técnica

## Efeito e regras

O **Disco de Técnica** (`SKILL_TRAINING_DISC`) é um consumível lendário raro. Uma unidade aumenta em **exatamente um nível treinado** uma técnica já aprendida pelo Digimon escolhido, **sem cobrar Bits**. Funciona para qualquer espécie e tipo de técnica (dano, cura, proteção ou ruptura), inclusive técnicas aprendidas que não estejam equipadas.

O item não ensina técnicas, não altera a ordem equipada e não aumenta o limite de nível. O treinamento com Bits continua disponível como alternativa.

O limite existente permanece:

```
cap = min(10, min(5, 1 + floor(max(0, nível do Digimon) / 10)) + min(5, max(0, renascimentos)))
```

O limite básico cresce até 5 pelo nível; cada renascimento acrescenta um nível ao limite, até cinco níveis adicionais, com máximo absoluto 10. O nível em uso continua sendo o menor entre o nível treinado e o limite atual. Treinamento preservado acima do limite após renascimento não permite consumir discos até que haja espaço para melhorar novamente.

## Jornada do jogador

1. Abra **Técnicas** e escolha o Digimon.
2. Confira o saldo de Discos de Técnica no resumo.
3. No card da técnica, clique **Usar Disco de Técnica · +1 nível**.
4. Confira Digimon, técnica, níveis antes/depois e descrição do próximo efeito. Confirme o consumo de uma unidade ou cancele.
5. A tela atualiza o nível, o efeito e a quantidade restante.

No inventário, o item tem **Escolher técnica**, que leva à tela de Técnicas sem consumir nada. O endpoint genérico de uso de item recusa o disco para evitar consumo sem uma técnica escolhida.

O botão fica desabilitado quando não há discos ou a técnica já atingiu o limite. O backend repete as verificações; não confia apenas nos botões do navegador. A interface e as descrições do item estão disponíveis em português, inglês e espanhol.

## Como obter

A V279 cadastra uma recompensa adicional em cada baú dos bosses do tipo **DAILY**, em todos os estágios existentes no catálogo. Cada baú aberto tem **1% de chance de conceder um disco**.

A chance é independente dos itens normais da tabela de loot. O disco não substitui uma recompensa, não participa dos pesos relativos de raridade e não reduz a chance dos outros itens. A prévia dos baús mostra **Recompensa rara adicional · 1%**, separada dos pesos normais.

- O sorteio ocorre ao **abrir o baú**, não ao derrotar o boss.
- Abrir N baús executa N tentativas independentes, com no máximo um disco adicional por baú.
- Não existe garantia após cem aberturas, contador de sorte ou compensação por tentativas sem sucesso.
- Baús já no inventário passam a usar a configuração atual quando abertos.
- Não foi adicionado às lojas, comerciante, conquistas ou torre nesta entrega.
- O item não pode ser vendido ou negociado e tem limite de estoque de 999 unidades.

A abertura conserva as regras existentes: normalmente uma falta de espaço reverte a abertura inteira; se o jogador escolheu ignorar itens no limite, o excedente pode ser descartado e é informado no resultado. O sorteio adicional participa do resultado persistido, auditoria e histórico de abertura, como os demais itens.

## Consistência e segurança

Treinar exige Digimon da conta autenticada em estado ACTIVE, STORED ou HATCHED. A requisição usa `requestId`, técnica e nível esperado. Se a técnica não foi aprendida, o nível mudou, o limite foi atingido ou o disco acabou, a operação falha sem consumo.

O servidor trava a conta e o Digimon. Débito de uma unidade, aumento de nível, recibo de treinamento e auditoria `SKILL_TRAINED` são gravados na mesma transação. Falha em qualquer etapa reverte o conjunto. Não há débito de Bits neste caminho.

Bits e disco compartilham `skill_training_receipts`, com `payment_method=BITS|DISC`. O fingerprint inclui Digimon, técnica, nível anterior e método. Repetir a mesma requisição devolve a visão atual sem consumir novamente; reutilizar a chave para outro método, técnica ou nível gera conflito. Recibos anteriores são classificados como BITS pela migration. O frontend mantém chaves distintas por método e reutiliza a chave após falha de rede.

Na abertura, a configuração adicional é lida uma vez para o lote; cada baú recebe seu próprio sorteio com `SecureRandom`, entre 0 e 9.999. Os valores 0–99 ganham quando a configuração é 100 pontos-base. Repetir uma abertura já concluída retorna o resultado original e não sorteia o bônus novamente.

## APIs

- `GET /digimon-skills/{id}`: acrescenta `trainingDiscs` ao saldo e ao repertório existente.
- `POST /digimon-skills/{id}/train/disc`: `{requestId: UUID, code: string, expectedLevel: 1..9}`. Consome uma unidade e melhora uma vez; não recebe quantidade nem preço enviados pelo cliente.
- `POST /digimon-skills/{id}/train`: continua treinando com Bits, com o mesmo contrato.
- `GET /loot/chests/{code}/preview`: acrescenta `bonusItems` com item, raridade, quantidade e `chanceBasisPoints`. Cem pontos-base representam 1%, não 100%.

## Configuração técnica

A V279 cadastra o item, acrescenta o método aos recibos e cria `chest_bonus_drops`. A chave é `(chest_code, item_code)`, com `active`, `item_type`, `rarity`, `chance_basis_points` (0–10.000) e `quantity` (1–999).

Somente os baús diários existentes são vinculados automaticamente na migration. Um novo baú diário criado posteriormente precisa receber seu vínculo. A configuração dos bônus ainda não possui editor administrativo; sua manutenção é por migration/SQL. Os tipos de item devem corresponder ao enum ItemType e códigos reais do catálogo.

Consulta de conferência:

```sql
SELECT chest_code, item_code, chance_basis_points,
       chance_basis_points / 100.0 AS chance_percentual, quantity, active
FROM chest_bonus_drops
WHERE item_code = 'SKILL_TRAINING_DISC'
ORDER BY chest_code;
```

## Testes e homologação

Cobertura de fronteiras do sorteio (exatamente cem resultados vencedores entre dez mil), múltiplos baús, repetição de abertura, treinamento sem Bits, falta de item, posse, técnica desconhecida, nível divergente, cap, repetição de requestId e conflito entre métodos. Testes SQL aplicam todas as 279 migrations e verificam vínculos diários, constraints, consumo por conta e rollback de item/nível. Testes de interface cobrem confirmação/cancelamento, estados de botão, idioma, saldo e identidade de repetição.

Para testar localmente sem depender de sorte, conceda o item pelo grant administrativo existente (`itemCode=SKILL_TRAINING_DISC`, `quantity=1`) e abra Técnicas. Verifique consumo de uma unidade e +1 nível com zero Bits, cancelamento sem consumo e bloqueio no limite. Depois teste a prévia de um baú diário e uma abertura em lote. Não aumente a chance de produção só para testar.

Homologação visual em desktop/celular e concorrência em PostgreSQL real continuam recomendadas. O cache PWA foi atualizado para **v126**.
