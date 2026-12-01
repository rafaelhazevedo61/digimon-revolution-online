# Comerciante Itinerante — protótipo

## Experiência do jogador

Acesso em **Mais → Comércio → Comerciante Itinerante**. Sempre disponível, com seis ofertas globais iguais para todos: três essenciais, duas de progressão e uma especial. Bits são a única moeda. O jogador escolhe a quantidade, compra e recebe o item no inventário global; o gasto aparece no histórico de atividades.

O estoque é **individual por conta e por rotação**. Outro jogador não consome suas unidades. Administradores seguem os mesmos limites deste sistema. Quantidades são unidades do item, não pacotes. O preço exibido é por unidade, sem desconto aleatório.

A renovação padrão ocorre às **00h, 06h, 12h e 18h de São Paulo**. A tela mostra o saldo, o contador, a data da próxima renovação e o restante de cada oferta. Ao terminar, bloqueia compras e pede atualização; não faz consultas periódicas ao servidor. Um item pode reaparecer em rotações consecutivas. Não há garantia de que toda rotação inclua baús ou núcleos: a composição garantida é por grupo.

## Catálogo inicial

Preços provisórios para avaliar o protótipo. **Não existe requisito de estágio ou nível para comprar.** Qualquer jogador pode adquirir as ofertas com saldo e estoque disponíveis, inclusive baús de fragmentos de estágios superiores.

| Grupo | Código do item | Bits/unidade | Limite/rotação | Estágio mínimo |
| --- | --- | ---: | ---: | --- |
| Essenciais | CHEST_FRAGMENT_BABY_II | 15.000 | 2 | Baby |
| Essenciais | CHEST_FRAGMENT_ROOKIE | 25.000 | 2 | Baby II |
| Essenciais | CHEST_FRAGMENT_CHAMPION | 45.000 | 2 | Rookie |
| Essenciais | XP_DISC_1 | 12.000 | 3 | Baby |
| Essenciais | XP_DISC_3 | 35.000 | 2 | Baby |
| Essenciais | INCUBATOR_COMMON | 20.000 | 2 | Baby |
| Essenciais | DIGITAMA_FIRE | 25.000 | 1 | Baby |
| Essenciais | DIGITAMA_WATER | 25.000 | 1 | Baby |
| Progressão | CHEST_FRAGMENT_ULTIMATE | 80.000 | 2 | Champion |
| Progressão | CHEST_FRAGMENT_MEGA | 140.000 | 1 | Ultimate |
| Progressão | BASIC_ENHANCEMENT_CORE | 60.000 | 2 | Rookie |
| Progressão | ADVANCED_ENHANCEMENT_CORE | 180.000 | 1 | Champion |
| Progressão | REFINEMENT_PROTECTION | 90.000 | 1 | Rookie |
| Especial | ASCENSION_CORE | 220.000 | 1 | Champion |
| Especial | RARITY_PRESERVATION | 300.000 | 1 | Champion |
| Especial | INCUBATOR_RARE | 120.000 | 1 | Baby |
| Especial | INCUBATOR_EPIC | 280.000 | 1 | Rookie |

Reutiliza as definições, efeitos e conteúdos dos baús existentes. Não vende equipamentos de raids, núcleos supremos ou VIP. A loja convencional não é modificada.

## Renovação e configuração

`dro.merchant.rotation-hours` / variável `DRO_MERCHANT_ROTATION_HOURS` tem padrão **6**. Valores aceitos: 1, 2, 3, 4, 6, 8, 12 ou 24, sempre alinhados à meia-noite de São Paulo. Configuração inválida impede inicializar o componente. Todas as instâncias devem usar a mesma configuração; evite alterar durante uma rotação em produção.

Não é necessário scheduler. No primeiro acesso de cada janela, a aplicação cria a rotação, bloqueia sua linha no PostgreSQL, sorteia o catálogo ativo e salva as seis ofertas. Outros acessos reutilizam esse snapshot. O caminho de leitura de uma rotação já criada não bloqueia a linha da rotação. Reiniciar o servidor não muda ofertas, preços nem compras realizadas.

O sorteio é uniforme dentro de cada grupo, sem repetição de item na janela. A identidade da rotação estabiliza a seleção durante a criação; o snapshot persistido é a fonte de verdade. Alterações de catálogo só entram nas próximas janelas. Nome, descrição, raridade, preço e limite ficam congelados; a concessão usa o código do item existente.

### Gestão no painel administrativo

Acesse **Catálogo → Comerciante Itinerante** no painel Admin. A tela lista ofertas ativas e inativas, permite filtrar por nome/código e grupo e mostra os totais ativos com mínimos 3/2/1.

Para adicionar:
1. Busque um item existente por nome ou código e selecione o resultado (até 40 por busca).
2. Escolha Essenciais, Progressão ou Especial.
3. Informe preço em Bits por unidade, limite individual por rotação (1–99), status.
4. Clique em Adicionar. Para mudar uma entrada existente, use Editar. Ativar/Desativar altera o status desejado sem apagar o cadastro.

O backend impede duplicar o código de um item, inclusive quando o cadastro anterior está inativo. Desativar, trocar de grupo ou editar uma oferta não pode deixar menos de três essenciais, dois de progressão ou um especial ativos. Cadastre/ative a substituição antes de remover um item do sorteio. Não existe exclusão física pela tela.

As gravações administrativas são serializadas com um advisory lock transacional no PostgreSQL, evitando que duas desativações concorrentes ultrapassem o mínimo. Antes de mudar o catálogo, a aplicação garante o snapshot da janela atual usando as definições anteriores, mesmo se nenhum jogador tiver aberto o comerciante. As alterações entram na próxima janela; não refazem ofertas nem restauram limites atuais.

Endpoints protegidos pelo AdminAuthInterceptor e pela validação de token:
- GET /admin/traveling-merchant — catálogo completo.
- GET /admin/traveling-merchant/items?q=texto — busca de itens existentes; até 100 caracteres.
- POST /admin/traveling-merchant — cadastro.
- PUT /admin/traveling-merchant/{id} — edição.
- PUT /admin/traveling-merchant/{id}/active — status explícito.

Cadastro/edição recebem itemCode, group (BASIC/PROGRESSION/SPECIAL), priceBits, purchaseLimit, active. O endpoint de status recebe {active:true/false}; repetir o mesmo status não o inverte. Alterações bem-sucedidas geram eventos ADMIN_MERCHANT_CATALOG_* no outbox na mesma transação, com o administrador responsável. Esses eventos não aparecem no histórico privado do jogador.

Não é necessária outra migration para o painel: usa a estrutura V266. O painel administra a participação de itens já cadastrados; criar definições de item, editar efeitos ou conteúdos dos baús continua sendo uma operação separada.

## API e consistência

- `GET /traveling-merchant`: autenticação obrigatória; retorna horários do servidor, identidade da janela, saldo e ofertas com limite pessoal.
- `POST /traveling-merchant/buy`: recebe `{requestId, rotationId, offerId, quantity}`. O jogador vem do token. Quantidade inteira entre 1 e 99, limitada também pelo estoque.
- `requestId`: UUID novo para uma intenção de compra; a interface reutiliza o mesmo UUID e quantidade ao repetir uma falha ambígua enquanto a página está aberta.
- Mesma identidade e mesmo conteúdo retornam o recibo original, mesmo após a rotação, sem nova cobrança. Reutilização com conteúdo diferente gera conflito.
- Compra com janela expirada ou oferta ausente não é aceita. Valida a janela novamente após carregar o estoque. Não verifica estágio.

O serviço bloqueia a linha do jogador, verifica o saldo e as unidades já compradas e concede o item respeitando o limite de estoque do inventário. Concessão, débito, recibo, outbox e histórico pertencem à mesma transação. Falha em qualquer etapa reverte a compra. O total é calculado com long e validado antes de converter para o saldo int. A chave `(player_id,request_id)` impede repetir a cobrança da mesma requisição; as consultas de consumo são por jogador, rotação e oferta.

A proteção contra repetição depende de reutilizar requestId. Recarregar completamente a página ou enviar outro UUID representa uma nova intenção de compra, ainda sujeita ao limite individual.

## Persistência e expurgo

Migration **V266__traveling_merchant.sql** cria catálogo, rotações, ofertas e recibos, além do tipo MERCHANT no histórico. Requer a V265 já existente. Não altera migrations anteriores nem importa compras antigas.

O expurgo de missões e a retenção do histórico não apagam recibos comerciais ou restauram estoque. O protótipo mantém rotações/recibos sem expurgo; definir retenção própria antes de crescimento significativo, preservando a idempotência. Excluir uma conta remove seus recibos por FK; não remove ofertas globais.

## Verificação

46 testes Java direcionados (comerciante e histórico/progressão) e 11 testes Node passaram. Os testes Java cobrem horários/viradas, composição 3+2+1, variação e estabilidade do sorteio, saldo, compras sem exigência de estágio, estoque, item ausente, inventário cheio, idempotência e conflitos. Testes Node executam a migration e SQL em PGlite, isolamento de contas, imutabilidade do preço, rollback, novos registros e estados da interface. Layout conferido com dados simulados em 1440, 1024, 768 e 390 px, sem overflow horizontal.

Ainda necessária homologação com aplicação completa, contas autenticadas e PostgreSQL real. Não foi executado teste de carga ou de concorrência entre múltiplas instâncias. Preços e limites precisam ser avaliados na economia da Alpha.

### Validação da gestão administrativa

Foram adicionados 10 testes Java de cadastro, duplicidade, mínimos por grupo, edição, desativação após substituição, status idempotente e ordem do bloqueio/snapshot. O script scripts/admin-merchant.test.cjs inclui SQL de manutenção do catálogo e cinco cenários de SQL/DOM, com busca, edição, ativação, erro de mínimo, criação e resposta atrasada. A sintaxe JavaScript foi conferida. Na entrega da consulta de possíveis ofertas, a compilação e os testes pendentes foram executados: 31 testes Java de comerciante/Admin e 11 testes Node de SQL/DOM passaram, incluindo os 10 testes administrativos e a consulta do catálogo ativo. A homologação visual/autenticada em aplicação completa continua pendente.

## Catálogo visível ao jogador

Na tela do jogador, a seção expansível **Possíveis ofertas**, abaixo das seis ofertas da janela, mostra todos os itens ativos do catálogo, agrupados em Essenciais, Progressão e Especial. Cada entrada apresenta nome, descrição e raridade. Não há indicação de bloqueio por estágio.

A lista é informativa e não permite compras; apenas as ofertas da rotação atual são compráveis. Mostra o catálogo ativo para os próximos sorteios, que pode diferir do snapshot atual após uma edição administrativa. Não exibe preços futuros, códigos administrativos ou entradas inativas. Atualiza junto com o botão Atualizar, sem polling adicional. O GET do comerciante inclui o campo pool com essa projeção pública; não precisa de nova migration.

## Compras livres de estágio

A exigência de estágio foi removida do servidor, das ofertas do jogador, da lista de possíveis ofertas e do formulário administrativo. Saldo, estoque individual, janela, quantidade e limite do inventário continuam validados. Colunas/campos legados de estágio são mantidos por compatibilidade de dados/API, mas não restringem compras; novos cadastros administrativos usam o valor neutro BABY. Não é necessária nova migration.
