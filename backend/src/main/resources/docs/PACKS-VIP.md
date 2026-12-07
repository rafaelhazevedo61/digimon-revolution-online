# Packs de baús na aba VIP — protótipo

## Escopo disponível

A página VIP possui três abas no topo: **Detalhes** (status, recarga e benefícios), **Assinatura** (planos VIP) e **Loja** (packs). Detalhes é a aba inicial. Alternar abas preserva os componentes e estados de resgate; o catálogo de packs só é carregado na primeira abertura de Loja. As abas aceitam setas, Home/End e expõem seleção/painéis para leitores de tela.

A aba VIP do jogador contém um catálogo de packs de um único tipo de baú. Não há combos de itens. As ofertas mostram quantidade, baú, descrição, preço planejado ou “Preço a definir”, limite planejado por conta quando configurado e prévia do conteúdo com chances. Todas permanecem em “Em breve”.

Este protótipo não cria pedidos, processa pagamentos, concede inventário ou registra compras. O backend retorna `purchaseEnabled=false` e não oferece endpoint de compra. Ativar um pack no admin só o torna visível no catálogo. A compra de packs não exige VIP neste modelo de catálogo; eventual elegibilidade comercial deve ser definida junto à integração de pagamentos. Os planos VIP e a recarga diária existentes não foram alterados.

## Ofertas iniciais — V276

| Código | Baú | Quantidade | Preço |
| --- | --- | --- | --- |
| VIP_PACK_DIGITAMA | CHEST_DIGITAMA_RANDOM | 100 | A definir |
| VIP_PACK_INCUBATOR | CHEST_INCUBATOR | 100 | A definir |
| VIP_PACK_ROOKIE | CHEST_FRAGMENT_ROOKIE | 100 | A definir |
| VIP_PACK_CHAMPION | CHEST_FRAGMENT_CHAMPION | 100 | A definir |
| VIP_PACK_ULTIMATE | CHEST_FRAGMENT_ULTIMATE | 100 | A definir |
| VIP_PACK_MEGA | CHEST_FRAGMENT_MEGA | 100 | A definir |

Os quatro estágios são baús de fragmentos para a evolução indicada, não Digimons prontos. Digitamas usa o baú aleatório já existente, e incubadoras usa o baú comum de incubadoras, não o premium. Os conteúdos e pesos dos baús existentes não são modificados. Nenhum preço de teste foi inventado: preço nulo aparece como “A definir”.

## Administração

No painel, abra **Packs VIP**. É possível cadastrar, editar, ativar e desativar ofertas. Cada registro contém:

- Código interno único e imutável, com letras maiúsculas, números e sublinhado.
- Um único código de baú existente.
- Quantidade entre 1 e 999 (inicialmente 100).
- Preço opcional em centavos de BRL, entre 1 e 100.000.000; no formulário, informe reais como `19,90`, sem separador de milhar. Vazio significa preço ainda não definido.
- Limite planejado por conta opcional entre 1 e 1.000.000. Vazio significa sem limite definido. É apenas configuração para a futura venda, sem contador nem aplicação de limite de compras nesta entrega.
- Visibilidade e ordem de exibição entre 0 e 10.000.

O baú deve estar ativo, com tabela de loot ativa e item associado, para publicar uma oferta. O catálogo do jogador oculta ofertas desativadas e aquelas cujo baú/tabela tenham sido desativados. A prévia pode ficar indisponível se a configuração de drops estiver inválida ou vazia; não é substituída por valores fictícios. Mesmo que o baú tenha sido desativado, o admin ainda pode ocultar a oferta.

Escritas usam versão otimista: se outro administrador salvar primeiro, a edição antiga recebe conflito e deve atualizar o catálogo antes de tentar novamente. Operações são auditadas com administrador, tipo de baú, quantidade, preço, limite planejado, visibilidade, ordem e versão. Não existe exclusão destrutiva de ofertas; desative para ocultar.

## Prévia e probabilidades

A prévia consulta `/loot/chests/{code}/preview`, o catálogo já usado pelo jogo, sem exigir que o jogador possua o baú e sem consumir itens. A interface mostra a quantidade mínima/máxima de entradas sorteadas e a faixa de quantidade por entrada.

A chance exibida é a do **primeiro sorteio de cada baú**. O cálculo segue a seleção ponderada de `ChestLootRoller`: peso da raridade dividido pela soma dos pesos positivos de raridades com entradas ativas elegíveis, multiplicado pelo peso da entrada dividido pela soma dos pesos dessa raridade. Raridades sem entradas ativas não participam do denominador.

Se houver vários sorteios no mesmo baú, a entrada já sorteada é removida e as probabilidades seguintes mudam. Por isso, a interface não apresenta esse número como chance acumulada por abertura ou por pack de 100 baús, nem promete quantidades garantidas de drops. A compra futura entregará os baús; os itens serão determinados no uso normal de abertura. As regras internas de Digitamas ou de outros itens eventualmente recebidos não são confundidas com a chance de obtê-los no baú.

Nomes e descrições do catálogo padrão e a interface do jogador usam pt/en/es. O admin continua em português. O visual utiliza o ícone local de baú do jogo; não depende de imagens remotas. O novo catálogo é responsivo em uma, duas ou três colunas; cache PWA v121 inclui o script novo.

## API e persistência

| Método | Rota | Operação |
| --- | --- | --- |
| GET | /players/me/vip/packs | Catálogo autenticado, ofertas visíveis/elegíveis e purchaseEnabled=false |
| GET | /admin/vip-packs | Todas as ofertas para administração |
| GET | /admin/vip-packs/chests | Baús e tabelas ativos para seleção |
| POST | /admin/vip-packs | Criar oferta |
| PUT | /admin/vip-packs/{code} | Editar ou alternar visibilidade, com version |

Rotas administrativas usam o interceptor `/admin/**` existente. A rota do jogador valida o token e não recebe ID de outra conta. V276 cria somente `vip_chest_packs`, com FK para `chest_definitions(code)` e constraints de quantidade, preço, limite e ordem. Não duplica tabelas de loot ou itens. O catálogo preserva as versões e ordena por sort_order/code.

## Validação e próximos passos

Testes Java cobrem catálogo fechado para compras, validação do baú, duplicidade, versão obsoleta e desativação de oferta inválida. Testes DOM verificam idiomas, preço não definido, compra desabilitada, escaping, prévia somente de leitura, cálculo de chances, navegação durante carregamento e edição de pack único. Teste SQL aplica as migrations reais, valida os seis seeds, filtros públicos, constraints e atualização otimista. As chamadas VIP existentes são preservadas pelo teste de invariantes.

Antes de liberar vendas: definir preços e balanceamento de 100 baús; implementar pedidos e integração de pagamentos; confirmar aprovação no servidor; aplicar limites reais por conta e eventual período; conceder os baús com controle de estoque/stack e idempotência; tratar falhas de entrega, cancelamento e reembolso; registrar histórico/recibo e a jornada de e-mail de compra aprovada (EMAIL-004). Tudo isso fica fora do protótipo.

Homologar visualmente em desktop/celular, testar autorização administrativa com conta comum e confirmar os drops de cada baú. Testes DOM/SQL não equivalem à homologação visual nem a uma compra real, que não está disponível.

## Preço inicial e QR Code demonstrativo

A V277 define R$ 9,90 (990 centavos) para cada um dos seis packs iniciais, mantendo 100 baús por pack. O preço continua editável no admin. A migration aplica o preço também aos catálogos já criados pela V276.

O botão **Exibir QR Code** abre um modal nos packs e nos planos de assinatura, com imagem demonstrativa e aviso explícito para não pagar. O QR não aparece diretamente nos cards. Não existe processamento de pagamento nem entrega automática. Os planos preservam os preços existentes. Cache PWA v122.

Os cards dos seis códigos iniciais exibem R$ 9,90 também quando a API retorna preço nulo (compatibilidade com instâncias ainda sem V277). Preços não nulos definidos pelo admin prevalecem. Ofertas personalizadas sem preço continuam com “Preço a definir”. Para manter um pack inicial fora da vitrine, desative a oferta no admin. Cache PWA v123.

Os cards não exibem selo nem botão “Em breve”; mantêm prévia e botão Exibir QR Code. A disponibilidade das compras continua informada pelo aviso geral e pelo modal demonstrativo. Cache PWA v124.
