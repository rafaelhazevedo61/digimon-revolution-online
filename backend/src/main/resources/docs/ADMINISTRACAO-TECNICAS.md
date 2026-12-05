# Administração e balanceamento de técnicas

## Acesso

No painel administrativo, abra **Técnicas de combate**. Pesquise pelo nome da espécie ou da técnica e filtre por tipo. A busca ocorre ao pressionar Enter ou clicar em Buscar, sem filtrar a cada tecla. Limpar restaura o catálogo.

É possível editar nome, potência base, crescimento por nível, recarga e duração em ataques recebidos (esta última aparece para proteção e ruptura). Código, espécie, estágio e tipo de efeito são identificadores do catálogo e não são alterados por esta tela. Não há criação ou exclusão de técnicas neste protótipo.

Os limites são os mesmos do catálogo: nome de 1 a 120 caracteres (sem espaços apenas), potência de 1 a 300, crescimento de 0 a 30, recarga de 0 a 20 ações próprias e duração de 1 a 5 ataques recebidos. Recarga zero permite uso na próxima ação própria; crescimento zero é permitido.

## Prévia

O formulário calcula os valores em níveis efetivos 1, 5 e 10 antes de salvar. Utiliza potência base + crescimento × (nível efetivo − 1), com limite de 60% para cura e proteção. Ruptura mostra dano em % do ATK e redução de defesa de 20% + 2 pontos por nível adicional (máximo de 60%). A recarga é fixa e a duração só se aplica aos efeitos persistentes.

A prévia não aplica defesa/proteção do adversário nem garante a cura completa indicada. O cap do parceiro, a condição de cura abaixo de 70% do HP e as demais regras do motor continuam valendo. Valores acima do limite efetivo de cura/guarda podem produzir o mesmo percentual entre níveis, o que a prévia evidencia.

## Efeito global

Salvar altera a definição compartilhada por todos os parceiros que aprenderam aquela técnica. As próximas leituras do catálogo (página de técnicas, combate e simulador) usam os valores confirmados no banco. Não há cache de definições no backend; uma página já aberta deve ser atualizada para mostrar os novos valores. Para uma comparação no simulador, execute novamente após salvar.

O treinamento dos jogadores, o custo em Bits, a seleção equipada e o cap não são alterados. Os resultados e logs de partidas já gravados contêm snapshots e não são recalculados nem renomeados retroativamente. Não há reembolso de treinamentos ou concessão de níveis nesta ferramenta. A edição não altera o bônus global de vitória garantida ou os motores PvE existentes.

As tabelas em [CATALOGO-TECNICAS.md](CATALOGO-TECNICAS.md) descrevem os **valores iniciais das migrations**. Depois de ajustes administrativos, os valores atuais devem ser consultados no painel/API/banco. Para experimentar, use [SIMULADOR-COMBATE-ADMIN.md](SIMULADOR-COMBATE-ADMIN.md).

## Concorrência e histórico

Cada definição possui uma versão. O servidor bloqueia a linha durante a edição e exige a versão que o administrador carregou. Se outra edição já a tiver alterado, retorna conflito (409) em vez de sobrescrever. O formulário mantém o rascunho; use Recarregar técnica para obter os valores atuais e refazer a alteração desejada.

Cada mudança efetiva grava, na mesma transação, a definição atualizada, o histórico antes/depois e a auditoria `ADMIN_SKILL_UPDATED` pelo outbox existente. Se a gravação falhar, a transação é revertida. Reenviar sem nenhuma mudança não incrementa versão nem gera um histórico redundante. Um envio com versão antiga continua gerando conflito mesmo que os valores coincidam.

O histórico da tela mostra as últimas 50 mudanças, com autor, data, versão e campos alterados. Todos os registros ficam armazenados; não há expurgo específico nesta entrega. O UUID do autor é preservado mesmo se a conta for excluída; o nome exibido é o username atual quando disponível, com fallback para UUID. O histórico não importa alterações antigas feitas antes da V270 nem alterações manuais fora desta API.

## API

Todas as rotas estão sob `/admin/skills`, protegidas pelo `AdminAuthInterceptor` e validação de token existente. Usuário comum não pode ler ou alterar o catálogo por essa API.

| Método | Rota | Função |
| --- | --- | --- |
| GET | `/admin/skills?q=Agumon&kind=DAMAGE` | Catálogo filtrado por nome (busca literal, sem diferenciar caixa) e tipo opcional |
| PUT | `/admin/skills/{code}` | Edita os valores com `expectedVersion` obrigatório |
| GET | `/admin/skills/{code}/history` | Últimas 50 alterações, mais recentes primeiro |

Tipos válidos: DAMAGE, HEAL, GUARD e BREAK. Busca limitada a 100 caracteres. Percentual e underscore na busca são caracteres literais. A busca do servidor não remove acentos.

Exemplo de corpo de edição:

```json
{
  "name": "Chama Bebê",
  "power": 145,
  "growth": 10,
  "cooldown": 2,
  "duration": 1,
  "expectedVersion": 0
}
```

A resposta fornece a definição salva com a nova versão. V270 adiciona `skill_definitions.version` e `skill_definition_changes`; não modifica migrations já aplicadas ou dados de aprendizado/slots.

## Validação

Testes Java cobrem atualização/auditoria com antes/depois, identidade imutável, conflito sem escrita, envio sem mudança, filtros e validação de limites. Testes SQL/PGlite executam a V270 e queries reais do repositório, verificando busca literal, bloqueio, histórico, unicidade de versão, rollback, preservação de treinamento/slots/resultados e autoria após exclusão da conta. Testes DOM cobrem busca explícita, prévia, payload com versão, atualização após salvar, conflito sem perder os campos, escape de conteúdo e descarte de resposta após navegar.

A homologação com a aplicação completa e duas sessões administrativas ainda é recomendada para verificar concorrência e o fluxo visual no ambiente real.

## Revisão de nomes (V271)

O catálogo de referência passa a ter 310 nomes distintos, incluindo comparação sem caixa/acentos, com nomes próprios do jogo ligados a cada espécie e efeito. Os seis nomes iniciais do piloto foram revisados e mantidos; os 304 rótulos genéricos foram substituídos. Não são apresentados como ataques oficiais.

A V271 altera apenas o nome quando ele ainda corresponde exatamente ao rótulo inicial daquela técnica. Nomes personalizados no admin são preservados; por isso uma instalação personalizada pode divergir do catálogo de referência. A versão é incrementada nas linhas renomeadas, impedindo que um formulário antigo sobrescreva silenciosamente o novo nome. Não há criação de auditoria administrativa fictícia para essa revisão de implantação: o mapeamento fica registrado na própria migration. As próximas edições pela API continuam registradas normalmente.

Código, espécie, tipo, potência, crescimento, recarga, duração, treinamento e slots permanecem iguais. Partidas e auditorias antigas mantêm os nomes gravados na época. Reexecutar o SQL não renomeia novamente uma definição que já foi atualizada.
