# Simulador administrativo da Torre Infinita

## Acesso e objetivo

No painel administrativo, abra **Simulador da Torre**, ou use o atalho no simulador de combate 1×1. A ferramenta permite configurar uma formação de até três aliados e confrontá-la com um andar real da torre, sem alterar contas, progresso, tentativas, cooldown, energia, Bits ou inventário. Não cria Digimons, concede aprendizado/recompensas ou grava resultados. Não há migration nova nesta entrega.

Utiliza `TowerRules.floor`, `TowerBattleService.enemySkills` e `TowerCombat.fight`, os mesmos componentes usados pelo desafio real. Fórmula de atributos, tipo do andar, guardião, repertório inimigo, duração dos efeitos, iniciativa fixa, alvos por formação, recargas e limite de 60 rodadas seguem [TORRE-INFINITA.md](TORRE-INFINITA.md). O modo 1×1 da Arena permanece disponível e não foi substituído.

## Configuração

1. Informe o andar e clique em **Carregar guardião do andar** para visualizar os atributos e técnicas antes do teste. A simulação também carrega esses dados automaticamente, mesmo sem clicar no botão.
2. Escolha de um a três aliados. A primeira posição da formação recebe ataques antes das seguintes; mudar a iniciativa não altera essa prioridade de alvo.
3. Para cada aliado, informe nome, HP máximo, ATK, DEF, nível do Digimon e renascimentos. São atributos finais manuais, sem cálculo automático de equipamento, clã, raridade ou IV.
4. Selecione até quatro técnicas distintas em prioridade e seus níveis treinados. O repertório é livre para experimentar combinações; não exige que pertençam a uma mesma linha evolutiva. O nível em uso respeita o cap por nível/renascimentos, mostrado no resultado.
5. Informe uma semente inteira e clique em **Simular andar**. Digitar não dispara simulações ou troca de andar automaticamente.

Os slots dos aliados desativados não participam da validação/envio. Vagas de técnicas vazias são ignoradas; nenhuma técnica selecionada resulta em ataque básico. Nomes podem se repetir, mas os relatórios identificam os aliados pelas posições de formação.

## Semente e comparação exaustiva

A semente controla o único embaralhamento inicial do combate detalhado, usando `java.util.Random(seed)`. Mesma semente, mesma formação/configuração, mesmas definições de técnicas e mesma versão do motor reproduzem a iniciativa e o resultado. O relatório devolve a semente utilizada; não há sorteio adicional por rodada.

Por padrão, **Comparar todas as ordens possíveis** está marcado. Com um guardião e até três aliados, existem:

| Aliados | Participantes | Ordens únicas |
| ---: | ---: | ---: |
| 1 | 2 | 2 |
| 2 | 3 | 6 |
| 3 | 4 | 24 |

Cada permutação é avaliada uma vez, sem repetição. O combate da semente é reaproveitado quando sua ordem aparece na lista. Desmarcar a comparação executa somente o combate da semente.

A comparação não faz simulações aleatórias repetidas e **não representa uma taxa de vitória dos jogadores**. Mostra a distribuição exata entre as ordens possíveis daquela configuração e daquele catálogo, útil para avaliar sensibilidade à iniciativa. A semente não altera o conjunto de resultados da comparação completa, apenas qual deles aparece detalhado.

## Resultados

- Guardião/andar e técnicas carregados do catálogo atual.
- Vitória/derrota, rodadas, decisão e HP por participante em cada ordem.
- Quantidade de vitórias/derrotas e mínimo/máximo/média de rodadas.
- Média do HP final total dos aliados e média do HP restante do guardião, arredondadas para duas casas decimais.
- Combate detalhado da semente: ordem fixa, repertórios/níveis efetivos, cap dos aliados, ações/alvos, dano/cura/proteção/ruptura e HP após cada ação.

O relatório mantém os parâmetros efetivamente usados no snapshot do combate; editar o formulário não altera o resultado já exibido. Execute novamente para comparar outra configuração. O estado dos participantes é reiniciado com HP completo em cada ordem. Nenhuma saúde/recarga de um cenário é carregada para o seguinte.

Andar e semente são transportados como strings para evitar arredondamento de inteiros acima do limite seguro do JavaScript. Atributos do guardião e médias de HP também são strings decimais; a interface formata sem converter valores grandes para Number. A precisão BigDecimal do motor e os campos de HP/dano do log são preservados.

## Catálogo e consistência

A simulação lê o catálogo e o repertório inimigo uma vez por requisição, em transação somente de leitura com isolamento REPEATABLE_READ. Todas as ordens do relatório usam as mesmas definições, mesmo se outro administrador editar o catálogo durante o processamento. Uma nova requisição pode refletir o balanceamento atualizado.

A prévia do guardião é uma requisição independente e pode ficar desatualizada se o catálogo mudar antes da execução; o relatório sempre mostra os valores usados na simulação. Tanemon mantém o fallback de ataque básico previsto pela torre enquanto não possuir definição no catálogo. O bônus global de vitória garantida não é aplicado.

## API, proteção e limites

Rotas sob `/admin/tower-simulator`, protegidas pelo `AdminAuthInterceptor` e validação de token existentes. Não há rota equivalente para jogador comum.

| Método | Rota | Função |
| --- | --- | --- |
| GET | `/admin/tower-simulator/floor?floor=21` | Prévia do andar e repertório do guardião |
| POST | `/admin/tower-simulator` | Execução da semente e comparação opcional das iniciativas |

O catálogo dos seletores continua vindo de `GET /admin/skill-simulator/catalog`.

```json
{
  "floor": "21",
  "seed": "42",
  "compareAllOrders": true,
  "allies": [{
    "name": "Aliado 1", "hp": 1000, "attack": 100, "defense": 50,
    "level": 40, "rebirths": 0,
    "skills": [{"code": "AGUMON_PEPPER_BREATH", "trainedLevel": 5}]
  }]
}
```

Andar: inteiro de 1 a 9223372036854775806. Semente: inteiro com sinal de 64 bits, de -9223372036854775808 a 9223372036854775807. Até três aliados, cada um com nome obrigatório de até 60 caracteres; HP/ATK de 1 a 1.000.000; DEF de 0 a 1.000.000; nível de 1 a 1.000; renascimentos de 0 a 10.000. Até quatro códigos existentes e distintos por aliado, com nível treinado de 1 a 10. Campos/listas/entradas obrigatórios não aceitam nulo.

A comparação é limitada a 24 ordens × 60 rodadas × 4 participantes, com log completo apenas do cenário da semente. Não aceita quantidade arbitrária de execuções, andares em lote ou aumento do tamanho dos times. Requisições inválidas são rejeitadas.

## Validação e homologação

Testes cobrem todas as permutações (2/6/24), resumo exato, reprodução de semente incluindo Long.MIN_VALUE, equivalência com o motor real, cap das técnicas, códigos inválidos/duplicados, validação aninhada, limites de andar/semente e ausência de chamadas que gravem dados de jogo. Testes DOM verificam formação ativa, prévia explícita, payload sem arredondamento, duplo envio, erros sem perder campos, escape do relatório e descarte de respostas após navegação.

Homologação recomendada com um administrador: comparar as 24 ordens, repetir uma semente e alterar somente a formação/repertório; depois conferir o mesmo andar na torre real considerando que a iniciativa real é aleatória e o time pode possuir atributos efetivos diferentes dos informados manualmente.
