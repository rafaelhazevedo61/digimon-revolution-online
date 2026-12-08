# Loja VIP — packs de baús e pedidos manuais

## Navegação do jogador

A página VIP tem três abas, com **Detalhes** selecionada inicialmente:

- **Detalhes:** status VIP, recarga diária e benefícios existentes.
- **Assinatura:** planos VIP existentes. Seus preços e regras não foram alterados. O botão Exibir QR Code continua demonstrativo; estes planos não usam o fluxo de pedidos de packs.
- **Loja:** catálogo de packs, prévia dos conteúdos e **Meus pedidos**. O catálogo e os pedidos carregam na primeira abertura desta aba. O jogador pode atualizar a lista de pedidos explicitamente.

O catálogo não exige assinatura VIP para criar um pedido: é uma loja dentro da página VIP, disponível a qualquer jogador autenticado. A interface do jogador está em português, inglês e espanhol; o admin permanece em português.

## Catálogo inicial

Cada pedido compra **um pack**, com somente um tipo de baú. Não há combos de itens.

| Código | Baú | Quantidade | Preço inicial |
|---|---|---:|---:|
| VIP_PACK_DIGITAMA | CHEST_DIGITAMA_RANDOM | 100 | R$ 9,90 |
| VIP_PACK_INCUBATOR | CHEST_INCUBATOR | 100 | R$ 9,90 |
| VIP_PACK_ROOKIE | CHEST_FRAGMENT_ROOKIE | 100 | R$ 9,90 |
| VIP_PACK_CHAMPION | CHEST_FRAGMENT_CHAMPION | 100 | R$ 9,90 |
| VIP_PACK_ULTIMATE | CHEST_FRAGMENT_ULTIMATE | 100 | R$ 9,90 |
| VIP_PACK_MEGA | CHEST_FRAGMENT_MEGA | 100 | R$ 9,90 |

A V276 cria o catálogo; a V277 define os preços. Os cards dos seis códigos iniciais também exibem R$ 9,90 se a API retornar preço nulo. Um preço não nulo do admin prevalece. Ofertas personalizadas sem preço mostram “Preço a definir”. Esse valor visual de compatibilidade não autoriza pedidos: o backend exige um preço persistido.

O admin configura baú, quantidade (1–999), preço em centavos (1–100.000.000), limite por conta opcional, ordem e visibilidade. O código é imutável e a versão otimista evita sobrescrita de edições recentes. Ofertas públicas exigem pack, baú e tabela de loot ativos. Não existe bloqueio por estágio do Digimon.

## Habilitar pedidos de um pack

A V278 adiciona o checkout manual. **Todos os packs começam com pedidos desabilitados**, preservando a demonstração até a configuração de pagamento.

No painel **Packs VIP**:

1. Edite o pack e confira o baú, a quantidade e o preço.
2. Hospede a imagem do QR Code real em uma URL HTTPS pública e informe essa URL no campo correspondente. Não é feito upload pelo painel. A URL não pode conter credenciais nem fragmento.
3. Confira manualmente o destinatário e o valor codificados no QR. O jogo não decodifica nem valida o valor Pix da imagem. Use um QR adequado ao preço daquele pack.
4. Marque **Aceitar pedidos com pagamento manual** e mantenha o pack visível; salve.

Preço, visibilidade e QR HTTPS são obrigatórios para habilitar pedidos. Use URLs versionadas e não substitua o conteúdo de uma imagem usada por pedidos anteriores: o pedido congela a URL, não os bytes da imagem. Se precisar corrigir um QR de pedido já criado, trate-o pelo suporte; não peça ao jogador para pagar duas vezes.

Quando pedidos estão desabilitados, Exibir QR Code abre apenas a imagem demonstrativa com nome, quantidade, preço e aviso para não pagar. Os cards não exibem selo nem botão “Em breve”. O aviso geral explica o pagamento manual e a demonstração.

## Jornada do jogador

1. Clique em **Exibir QR Code** em um pack habilitado.
2. Confira o resumo e confirme **Criar pedido e exibir QR Code**.
3. O servidor registra o pedido e retorna seu identificador, o baú, a quantidade, o preço e a URL do QR. O modal usa esses dados registrados, não o catálogo atual.
4. Confira o destinatário e o valor antes de pagar. Se o meio de pagamento permitir, inclua o código do pedido na descrição da transferência.
5. Após pagar, clique **Já paguei** e confirme. Isso declara o pagamento e encaminha o pedido para análise; não comprova recebimento nem libera itens.
6. Acompanhe o resultado em **Meus pedidos**, na mesma aba Loja. Use Atualizar; não há consulta periódica em segundo plano.

Não é necessário enviar comprovantes ou dados bancários pelo jogo. A conferência ocorre no extrato do recebedor. O jogador não escolhe seu ID na API: a posse vem do JWT validado.

## Estados e transições

| Estado técnico | Exibição | Próxima ação permitida |
|---|---|---|
| WAITING_PAYMENT | Aguardando pagamento | Jogador informa pagamento ou cancela; admin pode cancelar com motivo |
| UNDER_REVIEW | Em análise | Admin aprova a entrega ou cancela com motivo |
| DELIVERED | Entregue | Terminal; repetir a aprovação retorna o pedido sem conceder novamente |
| CANCELLED | Cancelado | Terminal; não pode informar pagamento nem aprovar |

O jogador só cancela antes de informar pagamento e deve fazê-lo somente se não pagou. Depois disso, deve procurar o suporte. Cancelar não reembolsa dinheiro. Pedidos entregues não podem ser cancelados pelo fluxo.

Não há expiração automática nesta versão: pedidos abertos permanecem até conclusão ou cancelamento. Existem no máximo cinco pedidos abertos por jogador e apenas um pedido aberto por pack. Cada pedido corresponde a uma unidade do pack. O limite por conta conta pedidos abertos e entregues; cancelados liberam a reserva. Reduzir o limite no catálogo não invalida pedidos anteriores.

## Conferência administrativa e entrega

Na mesma página **Packs VIP**, a seção **Pedidos da Loja VIP** inicia filtrada em Em análise. Permite filtrar por estado, atualizar e paginar, com vinte linhas por página. Mostra jogador, ID da conta, ID do pedido, baú, quantidade, preço e estado. A listagem do jogador também é paginada em vinte pedidos, restritos à própria conta.

Para aprovar:

1. Localize a transação no extrato e confirme jogador, pedido, destinatário e valor. “Já paguei” é só uma declaração do jogador.
2. Clique **Pagamento conferido · Entregar**.
3. Informe o identificador único da transação (TxId), com 6–120 caracteres alfanuméricos ou `.`, `_`, `:`, `-`; confirme a conferência e envie.

O identificador é normalizado para maiúsculas e não pode ser utilizado em outro pedido. Ele e o responsável pela revisão ficam armazenados, mas não são expostos no DTO do jogador nem no histórico público. O identificador aparece na listagem administrativa de pedidos entregues.

A aprovação trava o pedido e a conta do jogador, verifica a capacidade para o pack inteiro, adiciona o baú ao inventário global e grava entrega, auditoria e histórico na mesma transação. Repetições não entregam novamente. Uma falha, limite de estoque ou identificador de pagamento já utilizado reverte a operação e mantém o pedido em análise. Não há entrega parcial nem descarte de excedentes: o jogador deve liberar espaço para o admin repetir a aprovação.

O baú entregue é o item registrado na criação. Alterar preço, quantidade, QR, visibilidade ou baú do catálogo depois não altera pedidos existentes. Desativar uma oferta impede novos pedidos e não cancela os anteriores. Falta do item original ou mudança de sua categoria exige suporte; não é substituído por outro item silenciosamente.

## Consistência e auditoria

- Criação idempotente por `(player_id, request_id)`. O frontend mantém a chave na sessão para repetir uma tentativa após falha de rede. Reutilizar a chave para outro pack ou preço resulta em conflito.
- O jogador confirma preço e versão do catálogo; se mudarem, deve atualizar a loja antes de criar um novo pedido. Isso também protege mudanças de quantidade ou baú entre a confirmação e o envio.
- Criação trava a conta e a oferta para serializar verificação de limites com pedidos e alterações do catálogo.
- Índice único parcial impede dois pedidos abertos do mesmo pack para a conta.
- Aprovação usa `FOR UPDATE`; a transação engloba inventário, estado, referência única, outbox e histórico.
- Eventos: `VIP_ORDER_CREATED`, `VIP_ORDER_SUBMITTED`, `VIP_ORDER_CANCELLED`, `VIP_ORDER_DELIVERED`, `ADMIN_VIP_ORDER_APPROVED`, `ADMIN_VIP_ORDER_CANCELLED` e `ADMIN_VIP_PACK_SAVED`.
- O histórico do jogador recebe a categoria `VIP_SHOP` somente na entrega, com quantidade, baú e ID do pedido. Dados administrativos de pagamento não são copiados.
- O histórico de atividades segue sua retenção existente; expurgá-lo não apaga o registro do pedido. Não existe rotina de expurgo de pedidos nesta entrega.

## APIs

| Método | Endpoint | Uso |
|---|---|---|
| GET | /players/me/vip/packs | Catálogo; `purchaseEnabled=true` indica suporte ao fluxo manual, e `ordersEnabled` decide por pack |
| GET | /players/me/vip/orders?page=0 | Pedidos da conta autenticada |
| POST | /players/me/vip/orders | `{requestId, packCode, expectedPriceInCents, expectedVersion}` |
| POST | /players/me/vip/orders/{id}/payment-submitted | Declaração de pagamento pelo proprietário |
| POST | /players/me/vip/orders/{id}/cancel | Cancelamento pelo proprietário enquanto aguarda pagamento |
| GET | /admin/vip-packs | Catálogo completo |
| GET | /admin/vip-packs/chests | Baús elegíveis |
| POST / PUT | /admin/vip-packs e /admin/vip-packs/{code} | Cadastro/edição, incluindo `ordersEnabled` e `qrImageUrl` |
| GET | /admin/vip-orders?status=UNDER_REVIEW&page=0 | Pedidos; sem `status` lista todos |
| POST | /admin/vip-orders/{id}/approve | `{paymentReference}`; exige ADMIN e pedido em análise |
| POST | /admin/vip-orders/{id}/cancel | `{reason}`; exige ADMIN, motivo e pedido ainda não entregue |

As rotas administrativas usam o interceptor `/admin/**` existente; as rotas de jogador extraem a conta do token e consultam o pedido com ID e proprietário. Tentar agir sobre um pedido de outra conta retorna não encontrado.

## Conteúdo dos baús

A prévia continua usando `/loot/chests/{code}/preview`, sem exigir posse ou consumir baús. Os percentuais indicam o primeiro sorteio por baú: peso elegível da raridade × peso relativo do item. Com múltiplos sorteios sem reposição, sorteios seguintes têm probabilidades diferentes. Comprar cem baús não garante um fragmento específico. O loot é resolvido na abertura dos baús, não na compra.

## Validação e teste manual

Cobertura automatizada de criação/repetição, versões e preços divergentes, limites, posse, transições, duplicidade de aprovação e transação de pagamento, falta de espaço, falha de concessão, sanitização, paginação, idiomas, confirmação administrativa e proteção de rotas. O teste SQL aplica todas as 278 migrations em PGlite e usa as consultas reais do repositório para validar snapshots, constraints e rollback. Compilação Java 17 via ECJ e testes Java por Surefire. Interface validada em DOM; homologação visual e concorrência em PostgreSQL real continuam necessárias.

Checklist local:

- [ ] Subir backend com V278 e atualizar frontend/PWA (cache v125).
- [ ] Em demo, confirmar que nenhum pedido é criado e o aviso impede confundir QR falso com pagamento.
- [ ] No admin, configurar uma imagem de teste HTTPS e habilitar um pack; para homologar o fluxo não é necessário transferir dinheiro.
- [ ] Com conta comum, criar pedido, conferir nome/quantidade/preço, abrir QR, informar pagamento e acompanhar Em análise.
- [ ] Em uma segunda conta, confirmar que o pedido da primeira não aparece e que a API não permite modificá-lo.
- [ ] No admin, conferir o pedido e aprovar com referência de teste única. Na produção, aprovar somente após conferir o recebimento real.
- [ ] Verificar os cem baús no inventário, o estado Entregue e o histórico de atividades; repetir a aprovação e conferir que a quantidade não aumenta.
- [ ] Tentar reutilizar a referência em outro pedido: deve haver conflito e nenhuma concessão adicional.
- [ ] Testar inventário no limite, liberar espaço e repetir a aprovação do mesmo pedido.
- [ ] Testar cancelamento antes de informar pagamento, cancelamento administrativo com motivo e filtros/páginas.
- [ ] Alterar catálogo após criar pedido e conferir que o pedido preserva o combinado.
- [ ] Conferir desktop, celular e rótulos pt/en/es.

## Fora deste fluxo

Sem gateway, webhook, leitura automática de extrato, upload de comprovantes, reembolso automático ou compra de assinaturas VIP pelo novo endpoint. Expiração de pedidos, recibo por e-mail e conciliação automática ficam para evolução futura. Ativar pedidos pressupõe que a operação de conferência manual e suporte está disponível.

## Confirmação de edição no admin

Depois de salvar, a oferta permanece selecionada no editor, incluindo a opção Aceitar pedidos e a URL do QR Code. A tela relê o catálogo e só confirma o sucesso quando a configuração retornada corresponde à solicitada. Divergência da API, falha de atualização ou QR inválido aparece junto ao botão Salvar, sem apagar a edição. O botão Atualizar também mantém a oferta selecionada e apresenta os valores atuais do servidor.
