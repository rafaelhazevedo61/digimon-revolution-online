# Cadastro, confirmação de e-mail e recuperação de senha

## Comportamento

Novas contas recebem uma solicitação de confirmação quando o envio está habilitado. `verification-required` determina se precisam confirmar antes do primeiro login. A exigência é gravada na conta no cadastro: alterar a configuração depois não libera contas pendentes nem bloqueia as antigas. Contas existentes não são marcadas como verificadas automaticamente, mas continuam jogando e podem confirmar em Configurações → Confirmação do e-mail.

O login permite reenviar a confirmação e solicitar recuperação sem autenticação. A resposta da solicitação é a mesma para endereço existente, inexistente, já confirmado ou limitado. A consulta de existência e o SMTP ocorrem fora da requisição, na fila. Não existe promessa de tempo constante absoluto, mas a requisição pública executa o mesmo fluxo de gravação sem consultar o jogador.

A recuperação define uma nova senha de 8–60 caracteres, sem enviar a senha pelo e-mail. Ao concluir, incrementa tokenVersion, invalida todas as sessões e links pendentes e exige login novamente. Recuperar a senha não confirma o e-mail automaticamente; uma conta ainda pendente deve confirmar ou solicitar outro link.

A troca de e-mail continua exigindo a senha atual. O endereço novo passa a constar como não confirmado e recebe uma confirmação no idioma da requisição. O fluxo mantém a conta acessível durante essa confirmação. Links do endereço antigo deixam de valer. O login e a checagem de duplicidade do cadastro passam a ignorar maiúsculas/minúsculas; novos endereços são normalizados com trim e lowercase. A trava transacional por endereço serializa cadastro e troca de e-mail. Contas legadas com endereços duplicados após normalização precisam de saneamento manual; o envio não escolhe um destinatário entre contas ambíguas.

## Configuração de envio

O padrão é envio desligado e confirmação não obrigatória, preservando o desenvolvimento e o deploy sem credenciais. Para ativar em produção:

| Variável | Exemplo / significado |
| --- | --- |
| DRO_ACCOUNT_EMAIL_ENABLED | `true`: processar fila e habilitar formulários |
| DRO_ACCOUNT_EMAIL_VERIFICATION_REQUIRED | `true`: exigir confirmação nas novas contas |
| DRO_ACCOUNT_EMAIL_FRONTEND_URL | `https://jogo.exemplo.com`: endereço confiável do frontend, sem query/fragmento |
| DRO_ACCOUNT_EMAIL_FROM | `DRO <noreply@exemplo.com>`: remetente autorizado pelo provedor |
| DRO_SMTP_HOST | Host do provedor SMTP |
| DRO_SMTP_PORT | `587` por padrão |
| DRO_SMTP_USERNAME | Usuário SMTP |
| DRO_SMTP_PASSWORD | Senha/token SMTP; usar segredo do deploy |
| DRO_SMTP_AUTH | `true` por padrão |
| DRO_SMTP_STARTTLS | `true` por padrão: habilita e exige STARTTLS |

Usar um remetente/domínio autorizado pelo provedor, com SPF/DKIM conforme suas instruções. As credenciais não são versionadas. O aplicativo recusa exigir confirmação sem envio habilitado, envio habilitado sem host SMTP e links com origem HTTP fora de localhost/127.0.0.1. Não usa o Host da requisição para gerar links.

Para testar localmente com Mailpit:

```sh
docker run --rm -p 1025:1025 -p 8025:8025 axllent/mailpit
```

Defina envio e exigência como true, `DRO_SMTP_HOST=localhost`, `DRO_SMTP_PORT=1025`, `DRO_SMTP_AUTH=false`, `DRO_SMTP_STARTTLS=false`, `DRO_ACCOUNT_EMAIL_FRONTEND_URL=http://localhost:5500` e um remetente local. Abra http://localhost:8025 para consultar as mensagens. Se o backend estiver em container, ajuste host/rede para alcançar o Mailpit. O application-local permite desligar novamente ambos os recursos pelas mesmas variáveis.

## API e telas

| Método | Rota | Contrato |
| --- | --- | --- |
| POST | /auth/register | Resposta inclui verificationRequired; o cliente evita login automático se true |
| GET | /auth/email/config | Disponibilidade pública do envio, sem credenciais |
| POST | /auth/email/resend | `{email}` → `{accepted:true}` |
| POST | /auth/password/forgot | `{email}` → `{accepted:true}` |
| POST | /auth/email/verify | `{token}` → `{completed:true}` |
| POST | /auth/password/reset | `{token,password}` → `{completed:true}` |
| GET | /players/me/email-status | Própria conta autenticada: email, verified, deliveryEnabled |

A rota pública `#account-email` aceita mode=verify/reset/resend/forgot; status requer autenticação. O token vem no fragmento, é removido da URL ao abrir a tela e fica apenas na memória até a ação explícita do jogador. Abrir um link não consome o token automaticamente. Não há gravação do segredo em localStorage, query de API nem logs. A página usa política no-referrer. Interface e mensagens de e-mail existem em português, inglês e espanhol; o idioma da solicitação acompanha a fila.

## Persistência e entrega

V274 cria account_email_state, account_email_tokens, account_email_queue e account_email_rate. A fila não contém token. O worker gera 32 bytes aleatórios (256 bits), persiste somente SHA-256, vincula ao jogador, propósito, endereço e versão de sessão. Confirmação expira em 24 horas, recuperação em 30 minutos, contados na tentativa de envio. Novo envio do mesmo propósito substitui o token anterior. Consumo bloqueia o jogador e revalida o token, permitindo apenas um uso sob concorrência.

A cada 10 segundos são processadas até 10 solicitações, com trava e transação por mensagem. Há até cinco tentativas, com dois minutos entre falhas; nova solicitação após atingir o limite pode reativar a fila, respeitando o limite público. Logs de falha incluem apenas classe da exceção. Não há envio síncrono no cadastro nem alteração da senha antes do consumo válido.

SMTP e banco não compartilham transação distribuída: uma falha de commit depois de o SMTP aceitar a mensagem pode deixar um link inválido ou causar reenvio. O jogador solicita outro link nesses casos. Não se promete entrega exatamente uma vez. Caixa cheia, spam ou rejeição do provedor ainda exigem suporte operacional.

Limites persistidos e atômicos: até 3 solicitações por endereço e 20 por IP em janela de 15 minutos. Inclusive endereços inexistentes entram nos limites. Usa o endereço remoto resolvido pelo servidor; configurar proxies confiáveis no deploy para não agrupar todos os jogadores no IP do proxy. Não confiar em X-Forwarded-For arbitrário. Limpeza horária remove tokens expirados, fila com mais de um dia e buckets antigos. Apagar um jogador remove seus estados e tokens por FK.

## Validação e homologação

- Testes Java de geração/hash, token inválido/expirado/replay, recuperação com rotação de sessão, configuração e templates; regressão de cadastro, login, troca de e-mail/senha e interceptor.
- Testes DOM de confirmação explícita, remoção do token da URL, senha repetida, limpeza da autenticação, resposta genérica, envio desligado e cadastro sem login automático.
- Testes SQL/PGlite aplicam V274 e os comandos de validação/limitação reais em banco descartável.

Comandos: `./mvnw test` no backend; no frontend, com jsdom/acorn/@electric-sql/pglite instalados, `NODE_PATH=<node_modules> node --test scripts/i18n.test.cjs scripts/i18n-invariants.test.cjs scripts/account-email-sql.test.cjs`.

Homologar com SMTP local: novo cadastro obrigatório/opcional, conta antiga, e-mail confirmado/pendente, reenvio, token de propósito errado, expiração, uso repetido, troca de e-mail, recuperação em duas abas, JWT antigo recusado, limites, falha/reinício do SMTP e mensagens nos três idiomas. Depois validar a entrega com o provedor de produção. Este PR não configura um provedor externo nem envia mensagens reais.

## Apresentação dos e-mails

Confirmação e recuperação usam mensagem MIME UTF-8 com alternativas texto simples e HTML. O layout inclui identidade DRO, botão de ação, validade e link alternativo. HTML usa tabelas e estilos inline, sem imagens remotas ou rastreamento, mantendo a ação disponível mesmo quando imagens estão bloqueadas. As duas versões compartilham o mesmo link; textos existem nos três idiomas. Validar também no Gmail/Outlook e em celular, pois clientes de e-mail podem adaptar cores e estilos.
