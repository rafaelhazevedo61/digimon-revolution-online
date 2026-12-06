# Internacionalização do jogo

## Escopo atual

O jogo do jogador oferece português (`pt`, locale `pt-BR`), inglês (`en`) e espanhol (`es`). O painel administrativo permanece em português por decisão de produto.

A seleção com bandeiras está disponível no login/cadastro e em Mais → Configurações → Idioma. A preferência salva na conta prevalece sobre a detecção do navegador. Sem preferência, regiões são normalizadas (en-US → en, es-MX → es); o fallback é português. Falhas de rede ou localStorage permitem continuar com a escolha em memória. A sincronização não bloqueia o acesso e descarta respostas de contas/sessões anteriores. Não existe atualização em tempo real entre dispositivos.

| Área | Conteúdo localizado |
| --- | --- |
| Acesso e navegação | Login, cadastro, menus, labels acessíveis, configurações, VIP |
| Parceiros e progressão | Painel, armazém, Digitamas, incubação, evolução, fragmentos, renascimento, técnicas |
| Economia | Inventário, loja, forja, leilão, comerciante itinerante, baús e equipamentos |
| Combates | Arena, bosses, chefe mundial, torre, expedições, resultados e detalhes conhecidos |
| Comunidade e progresso | Clãs, classificações, perfil público, coleções, conquistas, guia e tutorial |
| Comunicação | Histórico de atividades, calendário, correio automático conhecido e erros de negócio catalogados |

Nomes de jogadores, parceiros, equipes e clãs são preservados, assim como mensagens escritas por jogadores e conteúdo personalizado sem tradução cadastrada. Conteúdo futuro criado no admin precisa ganhar entradas nos catálogos; não há tradução automática de texto livre. Buscas enviadas ao servidor continuam usando o catálogo e a semântica originais; procurar nomes traduzidos no backend ainda exige evolução específica da API.

## Implementação e limites

- `i18n-messages.js`: chaves estáveis para as interfaces em três idiomas.
- `i18n.js`: seleção, persistência, sincronização, interpolação e formatação.
- `i18n-content-messages.js`: nomes e descrições do conteúdo padrão, erros conhecidos e padrões delimitados de históricos automáticos.
- `i18n-content.js`: projeção de apresentação sobre respostas reconhecidas, sem alterar o JSON canônico, códigos ou dados persistidos. Contextos ficam em WeakMap; campos de conteúdo de usuários são preservados.
- `api.js`: envia Accept-Language e mantém `rawMessage` para decisões internas. Erros conhecidos são localizados; erros desconhecidos exibem mensagem genérica localizada conforme o status HTTP.
- `service-worker.js`: precache v112 inclui os dois novos arquivos. APIs autenticadas continuam sem cache.

`gameT(key, params, fallback)` resolve idioma → português → fallback/chave. Interpolações são texto simples e devem passar por escapeHtml/escapeAttr em HTML ou textContent. Atributos data-i18n atualizam labels sem reconstruir campos. Traduções de conteúdo são aplicadas explicitamente nos componentes; não existe substituição arbitrária de texto no DOM.

A apresentação numérica e de datas acompanha o idioma nas telas convertidas. Horário de São Paulo, resets, custos, limites, payloads, identificadores, fórmulas de combate e recompensas permanecem canônicos. Históricos antigos com formatos conhecidos têm padrões de apresentação; formatos não reconhecidos mantêm o texto original. Nomes próprios de espécies permanecem como referência. Não há alteração Java, SQL nem nova migration nesta entrega; V273 continua sendo a migration da preferência.

## Preferência da conta e API

V273 cria `player_language_preferences`, uma linha por jogador, com FK e exclusão em cascata. Não faz backfill: ausência significa “ainda não escolheu”, permitindo detecção no primeiro acesso. A preferência é separada de inventário, saldo, time e demais atributos; não modifica o token/JWT.

| Método | Rota | Resultado |
| --- | --- | --- |
| GET | `/players/me/preferences/language` | `{ "language": "pt" }`, ou language nulo quando não há preferência |
| PUT | `/players/me/preferences/language` | Persiste e retorna o idioma efetivamente salvo |

Corpo normal: `{ "language": "es" }`. Códigos válidos: pt, en e es (regiões não são aceitas na API de persistência). Opcionalmente, `{ "language": "en", "initialize": true }` só inicializa se ainda não existir preferência; caso contrário, retorna a já existente. O modo normal pode atualizá-la.

O jogador é obtido exclusivamente do token autenticado, sem ID de outra conta na rota ou no corpo. Escritas validam o idioma e bloqueiam a linha do jogador na transação; a inicialização condicional é protegida também no UPSERT. A consulta não cria registros. Preferência não fica em cache no servidor.

No navegador: `dro_language_guest_v1` para escolha pública; `dro_language_user_{playerId}` para cache isolado por conta. Não armazenar tokens ou conteúdo sensível nos dicionários.

## Manutenção dos catálogos

Ao adicionar interface, crie a mesma chave nos três idiomas e use gameT no ponto de apresentação. Para conteúdo padrão novo ou renomeado, inclua origem e traduções em GAME_CONTENT_ROWS e, quando houver identificação por código, em GAME_CONTENT_CODES. Preserve o texto português canônico, placeholders, valores e nomes de usuário. Padrões de históricos devem ser ancorados e capturas de nomes próprios devem usar modo opaque.

A fixture `scripts/fixtures/localization-content.json` registra o catálogo público das migrations até V273. A auditoria executa todas as migrations em banco PGlite descartável e verifica 2.384 campos canônicos atuais em português, inglês e espanhol. Não acessa banco de jogadores. Atualize a fixture e traduções ao acrescentar conteúdo; textos definidos em Java (como expedições e guia) também exigem revisão.

A fixture `localization-technical.json` contém hashes de chamadas de API e identificadores técnicos da base 6244580, permitindo detectar alterações acidentais em rotas, payloads, eventos, DOM e storage. Mudanças intencionais futuras nesses contratos exigem revisar a fixture junto com a regra correspondente.

## Validação

Dependências de desenvolvimento: Node.js, jsdom, acorn e @electric-sql/pglite. Exemplo sem alterar dependências de produção:

```sh
npm install --prefix /tmp/dro-localize-tools --no-audit --no-fund jsdom acorn @electric-sql/pglite
NODE_PATH=/tmp/dro-localize-tools/node_modules node --test scripts/i18n.test.cjs scripts/i18n-invariants.test.cjs
NODE_PATH=/tmp/dro-localize-tools/node_modules node scripts/i18n-catalog-audit.cjs
```

Os testes DOM verificam os idiomas, preservação de formulários/contas/dados canônicos, ações com payload original, técnicas, guia, combate da torre, erros e correio. A auditoria cobre 273 migrations e os campos dos catálogos públicos. Testes de invariantes verificam que contratos técnicos das telas não mudaram.

A homologação visual em desktop/mobile e execução dos fluxos com conta real continuam necessárias antes do merge. Conferir textos longos, login e troca de conta, persistência entre dispositivos, ações de combate/economia e atualização do cache PWA. A validação automatizada não equivale à homologação visual completa.
