# Coleção de Equipamentos

## Escopo

Álbum automático por conta, acessível em **Mais → Coleção de Equipamentos**. Cada modelo corresponde a **set + slot** (arma, armadura ou acessório). Tier e raridade não multiplicam a quantidade de modelos: as quatro raridades têm registros próprios dentro de cada modelo.

Não há consumo de peça, botão de registro ou bônus de atributos. A V262 acrescenta 24 conquistas com Bits, itens e pontos de treinador, listadas em `CONQUISTAS.md`.

## Início da contagem — sem retroatividade

A migration V261 cria a coleção vazia. **Não lê nem importa o inventário antigo, histórico de drops, leilões ou auditoria**.

| Evento após implantação | Registra? |
| --- | --- |
| Novo equipamento de missão, boss, baú, loja ou concessão administrativa | Sim, ao inserir a peça |
| Compra/transferência que muda o jogador proprietário | Sim, para o novo dono |
| Forja de tier, inclusive usando peças antigas | Sim, registra o resultado após subir o tier |
| Equipar/desequipar, bloquear, anunciar ou cancelar leilão de peça antiga | Não |
| Refinar ou ascender peça antiga ainda não elegível | Não |
| Refinar ou ascender uma peça já elegível | Atualiza seus recordes |
| Vender, desmontar, destruir ou consumir em forja | Preserva registros anteriores |

A forja atual modifica a peça alvo em vez de inserir uma peça nova. Por isso o aumento de tier é um evento elegível. Ela zera refinamento/ascensão: o registro inicial do resultado usa esses novos valores, sem importar o aprimoramento anterior da peça antiga.

Uma peça antiga que troque efetivamente de dono após implantação é uma nova aquisição para quem a recebe. Retornar do escrow para o mesmo dono não muda propriedade e não gera registro.

## Dados guardados

Por jogador, set, slot e raridade: maior tier, maior refinamento, maior ascensão, primeira e última observação. Os máximos só aumentam; são **recordes independentes**, que podem vir de peças diferentes. Não representam necessariamente uma peça que reuniu todos os valores simultaneamente.

O catálogo agrupa templates ativos por set e slot e usa o nome do menor tier como referência, removendo o sufixo Tn. Modelos já descobertos permanecem visíveis mesmo se seus templates forem desativados. Equipamentos legados sem set válido não entram no álbum.

Um set fica completo ao descobrir seus três slots. Isso não exige as quatro raridades; a contagem de raridades é mostrada separadamente. Filtros não alteram os totais gerais.

## Persistência e transações

Migration: `V261__equipment_collection.sql`.

- `inventory_equipments.collection_tracked`: marcador interno, FALSE para todas as peças existentes; TRUE para inserções e para aquisição/forja posterior.
- `player_equipment_collection`: chave primária composta por conta/modelo/raridade; vinculada à conta, sem FK para a peça, para sobreviver à remoção dela.
- Trigger `trg_equipment_collection`: registra inserções, mudanças de dono e forjas; atualiza recordes de peças elegíveis quando seus dados relevantes mudam. Alterações sem efeito não escrevem no álbum.
- UPSERT com GREATEST mantém máximos em concorrência. Descoberta e equipamento participam da mesma transação PostgreSQL; rollback não deixa descoberta isolada.

O marcador não é mapeado na entidade JPA e fica sob responsabilidade do banco. As entidades existentes não precisam disparar eventos externos, nem há scheduler, polling ou recomposição do inventário durante leituras. Equipamentos produzidos por caminhos futuros que insiram na mesma tabela também ficam cobertos.

## API e interface

`GET /equipment-collection`, autenticado, somente leitura. O dono vem do JWT, nunca de parâmetro fornecido pelo cliente. Retorna modelos descobertos/totais, registros de raridade, sets completos, progresso por set e lista de modelos.

A consulta é vinculada à conta. Modelos desconhecidos aparecem com símbolo de interrogação e nome oculto; os filtros combinam busca, set, slot, estado e raridade obtida. Atualiza ao entrar na tela ou clicar Atualizar. Erro oferece nova tentativa; respostas de telas abandonadas são descartadas. Cache PWA v89.

## Conquistas e processamento agendado

A V262 cria `achievement_equipment_models`, snapshot dos modelos ativos por set/slot na implantação das conquistas. As metas de catálogo, slots e sets usam essa lista e não dependem de alterações posteriores nos templates. Os totais são calculados uma vez na migration e persistidos nas definições. As metas comuns de quantidade de modelos, maestrias e Lendários podem contar modelos futuros; tier/refinamento/ascensão consultam os máximos permanentes do álbum.

O trigger do álbum apenas enfileira a conta. A rotina existente de conquistas calcula progresso em lote; não há processamento de conquistas dentro da ação de gameplay nem novo scheduler. A alteração do catálogo enfileira as contas uma vez, aproveitando álbuns já iniciados na V261, sem recuperar estoque anterior.

## Validação e roteiro

Executados: compilação Java; testes JUnit da coleção e do processamento de conquistas; testes SQL/PGlite e DOM/JSDOM do álbum; integração SQL da V262, com catálogo real de 27 modelos/9 sets, metas congeladas, raridades, máximos, exclusão e fila agendada.

```bash
cd backend
./mvnw -Dtest=EquipmentCollectionServiceTest,AchievementProcessorTest,AchievementServiceTest,AchievementProcessingJobTest test
cd ..
npm install --prefix /tmp/dro-equipment-tests jsdom @electric-sql/pglite
NODE_PATH=/tmp/dro-equipment-tests/node_modules node --test scripts/equipment-collection.test.cjs scripts/equipment-achievements.test.cjs
```

Homologação: guardar uma peça antes de aplicar V261; confirmar álbum vazio e que equipar/refinar essa peça não a registra. Obter uma nova peça, forjar um tier com peças antigas, consultar os marcos e vender/desmontar uma peça registrada. Aplicar V262, aguardar o lote de conquistas e conferir progresso/resgate. Confirmar isolamento entre duas contas. Startup completo e carga concorrente com múltiplas instâncias em PostgreSQL real não foram executados; PGlite não substitui essa homologação.
