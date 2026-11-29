# Coleção de Equipamentos

## Escopo

Álbum automático por conta, acessível em **Mais → Coleção de Equipamentos**. Cada modelo corresponde a **set + slot** (arma, armadura ou acessório). Tier e raridade não multiplicam a quantidade de modelos: as quatro raridades têm registros próprios dentro de cada modelo.

Não há consumo de peça, botão de registro, bônus de atributos, pontuação de treinador ou novas recompensas neste primeiro protótipo.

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

## Validação e roteiro

Foram preparados:
- JUnit: contagem de modelos versus raridades, conclusão de sets, álbum vazio e identidade/autorização da consulta.
- SQL/PGlite: ausência de backfill, estoque antigo ignorado, inserção nova, forja de peça antiga, máximos, transferência, exclusão, rollback e catálogo desativado.
- DOM/JSDOM: filtros, texto escapado, modelos ocultos, erro/tentativa, navegação durante carregamento e resposta ultrapassada.

**Nesta sessão não havia ambiente de execução disponível para rodar Maven, PostgreSQL/PGlite ou JSDOM.** Foi feita revisão estática e verificação em JavaScript das funções puras. Executar antes de integrar:

```bash
cd backend
./mvnw -Dtest=EquipmentCollectionServiceTest test
cd ..
npm install --prefix /tmp/dro-equipment-tests jsdom @electric-sql/pglite
NODE_PATH=/tmp/dro-equipment-tests/node_modules node --test scripts/equipment-collection.test.cjs
```

Homologação: guardar uma peça antes de aplicar V261; confirmar álbum vazio e que equipar/refinar essa peça não a registra. Obter uma nova peça, forjar um tier com peças antigas, consultar os marcos e vender/desmontar uma peça registrada. Confirmar permanência e isolamento entre duas contas. Ainda é necessário validar startup e concorrência em PostgreSQL real.
