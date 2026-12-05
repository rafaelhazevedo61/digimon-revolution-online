# Simulador administrativo de combate

## Acesso e objetivo

No painel administrativo, abra **Simulador de combate**. Ferramenta de avaliação do motor de técnicas atualmente usado pela Arena. Compara o mesmo confronto duas vezes: atacante começa e defensor começa. A iniciativa permanece fixa dentro de cada cenário.

Não cria Digimons, partidas, recibos ou logs de atividade. Não gasta energia/Bits, não concede recompensas e não altera rating, contas, técnicas ou catálogo. O serviço só lê as definições de técnicas; cada combate trabalha com estados em memória. O bônus global de vitória garantida não é aplicado no laboratório.

## Como comparar

1. Informe nome de identificação, HP máximo, ATK e DEF de cada lado. São **atributos finais informados manualmente**, sem cálculo automático de equipamento, clã, raridade, IV ou outros bônus.
2. Informe nível do Digimon e renascimentos, usados somente para o cap de técnicas pela mesma regra do jogo.
3. Selecione até quatro técnicas distintas por lado e seus níveis treinados de 1 a 10. A posição define a prioridade. Vagas vazias são ignoradas. Nenhuma técnica selecionada significa apenas ataque básico.
4. Clique em **Comparar as duas iniciativas**. A ferramenta permite combinar técnicas de quaisquer espécies para experimentar repertórios; não verifica uma conta ou linha evolutiva real.
5. Compare vencedor, rodadas, critério de decisão, HP final, dano total, cura efetivamente realizada, ações e usos de cada técnica. Expanda o log para conferir a sequência de ações.

O resultado mostra o cap de cada lado e o nível **efetivo** de cada técnica, limitado ao cap, mesmo que o nível treinado informado seja maior. Não muda o nível treinado real de nenhum parceiro.

## Interpretação

Cada cenário usa `SkillCombat.fight`, o mesmo motor da Arena, com até 40 rodadas e 80 ações. Cura, guarda, ruptura, recargas, dano mínimo, nocaute e desempate seguem [TECNICAS-E-COMBATE-AUTOMATICO.md](TECNICAS-E-COMBATE-AUTOMATICO.md). As 310 definições estão em [CATALOGO-TECNICAS.md](CATALOGO-TECNICAS.md).

Dano total soma o dano efetivo, limitado ao HP restante em cada golpe. Cura soma o HP efetivamente recuperado. Usos incluem ações de proteção e ataque básico, mesmo que a ação não cause dano. A proteção não aparece como “cura”; este protótipo não calcula dano evitado. A tabela agrupa usos por nome da técnica e nível efetivo, mantendo a primeira ordem de uso.

São **dois cenários determinísticos**, não uma taxa estatística de vitória. Como não há outras fontes de aleatoriedade nesse motor, repetir os mesmos parâmetros produz os mesmos resultados. Para avaliar equilíbrio, compare atributos iguais, diferentes prioridades e níveis, com e sem cura/proteção; observe confrontos decididos frequentemente pelo limite. O laboratório não comprova balanceamento competitivo nem simula os motores PvE atuais.

## API e limites

| Método | Rota | Função |
| --- | --- | --- |
| GET | `/admin/skill-simulator/catalog` | Catálogo com espécie, estágio, tipo, potência, crescimento, recarga e duração |
| POST | `/admin/skill-simulator` | Resolve as duas iniciativas e retorna eventos e estatísticas |

Rotas protegidas pelo `AdminAuthInterceptor` registrado para `/admin/**`, além da validação de versão de token existente. Não há equivalente público. Sem autenticação: 401; usuário comum: 403.

Exemplo de corpo:

```json
{
  "attacker": {
    "name": "Atacante", "hp": 1000, "attack": 100, "defense": 50,
    "level": 40, "rebirths": 0,
    "skills": [{"code": "AGUMON_PEPPER_BREATH", "trainedLevel": 5}]
  },
  "defender": {
    "name": "Defensor", "hp": 1000, "attack": 100, "defense": 50,
    "level": 40, "rebirths": 0, "skills": []
  }
}
```

Nome obrigatório de até 60 caracteres; HP/ATK de 1 a 1.000.000; DEF de 0 a 1.000.000; nível do Digimon de 1 a 1.000; renascimentos de 0 a 10.000; até quatro códigos distintos existentes no catálogo, com nível treinado de 1 a 10. Lados, lista e entradas não podem ser nulos. Requisições inválidas são rejeitadas; não há repetição arbitrária de combates por requisição.

## Validação

Testes do serviço comparam os dois resultados diretamente com o motor real, verificam nível efetivo/prioridade, códigos desconhecidos/duplicados, limites de entrada, estatísticas e ausência de operações de escrita JDBC. Testes existentes do motor e da autorização administrativa acompanham a validação. Testes DOM verificam payload configurado, bloqueio de envios simultâneos, mensagens de erro sem perder a configuração, escape de conteúdo, dois resultados e descarte de resposta ao sair da página.

Homologação com aplicação completa e conta administradora continua recomendada.

O log de novos resultados também mostra o consumo de proteção e redução de defesa, com lado afetado, percentual, ataques restantes e encerramento do efeito. Essas mensagens ficam na mesma ação e não contam como usos adicionais.

## Simulação da torre em equipe

O menu **Simulador da Torre** complementa esta ferramenta 1×1, com até três aliados contra um andar real, iniciativa reproduzível por semente e comparação exaustiva das ordens. Consulte [SIMULADOR-TORRE-ADMIN.md](SIMULADOR-TORRE-ADMIN.md). O modo 1×1 continua usando o motor da Arena e suas duas iniciativas; o laboratório da torre usa o motor coletivo e o limite de 60 rodadas da torre.
