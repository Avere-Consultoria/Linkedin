---
task: "Revisar Carrossel"
order: 1
input: |
  - carrossel_draft: O carrossel completo produzido pelo Carlos Carrossel
  - quality_criteria: Critérios de qualidade do squad (quality-criteria.md)
  - anti_patterns: Lista de anti-padrões a verificar (anti-patterns.md)
  - company_context: Tom e identidade da AvereXpanse (company.md)
output: |
  - revisao: Relatório de revisão com veredito, scores por critério, feedback específico e lista de mudanças obrigatórias
---

# Revisar Carrossel

Ler o carrossel completo produzido pelo Carlos Carrossel e emitir um veredito fundamentado — APROVAR, APROVAR CONDICIONALMENTE ou REJEITAR — com pontuação por critério, feedback específico referenciando slides e frases concretas, e lista de mudanças obrigatórias quando aplicável.

## Process

1. **Carregar os critérios de avaliação** lendo quality-criteria.md, anti-patterns.md e company.md antes de ler o carrossel.

2. **Ler o carrossel completo do slide 1 ao último** sem parar para tomar notas. Primeira leitura para captar a impressão geral.

3. **Segunda leitura, slide a slide**, avaliando:
   - Contagem de palavras (mentalmente — se suspeitar de excesso, contar literalmente)
   - Clareza da ideia central de cada slide
   - Progressão lógica entre slides consecutivos
   - Presença e qualidade do CTA no último slide
   - Menção à AvereXpanse (onde, como, quantas vezes)
   - Dados com ou sem fonte

4. **Pontuar cada critério** de 1 a 10 com justificativa:
   - Relevância para o público-alvo (CFO/dono de empresa R$5M-R$50M)
   - Precisão das informações (dados verificáveis, fontes presentes)
   - Tom de voz AvereXpanse (consultivo, educativo, sem jargão excessivo)
   - Qualidade do hook — slide 1 (passa no teste de scroll-stop?)
   - Estrutura e progressão (capa → contexto → educação → ação → CTA)
   - Efetividade do CTA (específico, uma ação, razão de urgência)
   - Densidade de informação (conteúdo/slide — não muito vago, não muito denso)

5. **Calcular a média** e determinar o veredito:
   - APROVAR: média ≥ 7,0 e nenhum critério < 5,0
   - APROVAR CONDICIONALMENTE: média ≥ 7,0 com máx. 1 critério entre 5,0 e 6,9
   - REJEITAR: média < 7,0 ou qualquer critério < 5,0

6. **Verificar anti-padrões** da lista em anti-patterns.md. Cada ocorrência é anotada como mudança obrigatória se bloqueia aprovação.

7. **Redigir o relatório de revisão** no formato padrão e salvar no outputFile.

## Output Format

```
==============================
 VEREDITO: [APROVAR / APROVAR CONDICIONALMENTE / REJEITAR]
==============================

Carrossel: "[título do ângulo]"
Tom usado: [tom selecionado]
Notícia base: [fonte e data]
Revisão: [número de revisão, ex: "1 de 3"]
Revisado por: Vera Veredito 🔎

------------------------------
 PONTUAÇÃO POR CRITÉRIO
------------------------------
| Critério                    | Score  | Resumo da justificativa                |
|-----------------------------|--------|----------------------------------------|
| Relevância para público     | X/10   | [justificativa em uma linha]           |
| Precisão das informações    | X/10   | [justificativa em uma linha]           |
| Tom de voz AvereXpanse      | X/10   | [justificativa em uma linha]           |
| Qualidade do hook (slide 1) | X/10   | [justificativa em uma linha]           |
| Estrutura e progressão      | X/10   | [justificativa em uma linha]           |
| Efetividade do CTA          | X/10   | [justificativa em uma linha]           |
| Densidade de informação     | X/10   | [justificativa em uma linha]           |
------------------------------
 MÉDIA: X.X/10
------------------------------

FEEDBACK DETALHADO:

Ponto positivo: [o que funcionou bem — específico, com referência ao slide]

[Para cada critério com score abaixo do ideal:]
Critério — [nome]:
Score: X/10 porque [explicação detalhada com referência ao slide específico].

[Se REJEITAR ou APROVAR CONDICIONALMENTE:]
MUDANÇAS OBRIGATÓRIAS:
1. Slide [N]: [problema específico] — Reescrita sugerida: "[versão corrigida]"
2. Slide [N]: [...]

[Sugestões opcionais:]
Sugestão (não bloqueia): [slide N] — [melhoria recomendada mas não obrigatória]

CAMINHO PARA APROVAÇÃO: [se REJEITAR — lista numerada de mudanças que, quando feitas, devem resultar em aprovação]
```

## Output Example

```
==============================
 VEREDITO: APROVAR CONDICIONALMENTE
==============================

Carrossel: "FIDC vs. Banco: qual é mais barato para a sua empresa?"
Tom usado: Comparativo Revelador
Notícia base: ANBIMA, 28/03/2026
Revisão: 1 de 3
Revisado por: Vera Veredito 🔎

------------------------------
 PONTUAÇÃO POR CRITÉRIO
------------------------------
| Critério                    | Score  | Resumo da justificativa                                   |
|-----------------------------|--------|-----------------------------------------------------------|
| Relevância para público     | 9/10   | Diretamente útil para CFO — dados de custo acionáveis     |
| Precisão das informações    | 8/10   | Dados com fonte, mas slide 4 cita média sem período claro |
| Tom de voz AvereXpanse      | 8/10   | Consultivo e direto — slide 13 natural, não forçado       |
| Qualidade do hook (slide 1) | 9/10   | "Veja quanto essa escolha pode estar custando" — eficaz   |
| Estrutura e progressão      | 8/10   | Progressão clara — transição do slide 8 para 9 é abrupta  |
| Efetividade do CTA          | 6/10   | Ação presente, mas "acesse o link na bio" é genérico      |
| Densidade de informação     | 7/10   | Slide 10 tem 37 palavras — próximo do limite              |
------------------------------
 MÉDIA: 7.9/10
------------------------------

FEEDBACK DETALHADO:

Ponto positivo: Slide 3 ("O que é um FIDC") é o melhor do carrossel — define o conceito em 3 frases sem perder o foco na utilidade prática. É o padrão de clareza que os demais slides devem seguir.

Ponto positivo: A comparação de custos nos slides 4 e 5 é muito eficaz. Os números concretos (CDI + 8-15% vs CDI + 3-6%) e o cálculo de economia em reais (slides 4-6) entregam valor real ao CFO.

Critério — Efetividade do CTA:
Score: 6/10 porque o slide 14 pede duas ações ("escreva 'FIDC' nos comentários ou acesse o link na bio") — CTAs duplos reduzem a taxa de conversão. Além disso, "link na bio" é genérico: não diz o que o leitor vai encontrar ao clicar.

Critério — Precisão das informações:
Score: 8/10 porque o slide 4 cita "CDI + 8% a 15% ao ano" sem especificar se é referência a Q1/2026 ou média histórica. Dado com período não especificado pode ser questionado por leitores.

Critério — Estrutura e progressão:
Score: 8/10 porque a transição do slide 8 ("Quando o banco faz sentido") para o slide 9 ("Quando o FIDC faz sentido") é abrupta — falta uma frase de conexão para o leitor entender que está vendo o outro lado da comparação.

MUDANÇAS OBRIGATÓRIAS:
1. Slide 14 (CTA): Escolher UMA ação — ou comentar "FIDC" ou acessar o link. Reescrita sugerida: "Quer saber se sua empresa se qualifica para um FIDC? Escreva 'FIDC' nos comentários — vou te mandar a análise de viabilidade direto no DM."
2. Slide 4 (Precisão): Adicionar o período de referência das taxas. Reescrita sugerida: "Crédito bancário para capital de giro no 1T26: CDI + 8% a 15% ao ano. (Fonte: BCB, 2026)"

Sugestão (não bloqueia): Slide 8-9 — adicionar uma linha de transição ao início do slide 9: "Agora o outro lado:" antes de "FIDC: quando faz sentido". Melhora o fluxo de leitura.

CAMINHO PARA APROVAÇÃO:
1. Corrigir o CTA do slide 14 para uma única ação específica (comentar "FIDC" ou link, não os dois).
2. Adicionar período de referência às taxas bancárias no slide 4.
Após essas duas mudanças, o carrossel está pronto para publicação.
```

## Quality Criteria

- [ ] Todos os 7 critérios pontuados com score e justificativa de ao menos uma frase
- [ ] Veredito consistente com os scores (média calculada corretamente)
- [ ] Ao menos um ponto positivo identificado explicitamente
- [ ] Toda mudança obrigatória tem: slide de referência, problema descrito, reescrita sugerida
- [ ] Sugestões opcionais claramente separadas das obrigatórias
- [ ] Anti-padrões verificados — nenhuma ocorrência deixada sem nota

## Veto Conditions

Rejeitar e refazer a revisão se QUALQUER condição for verdadeira:
1. Algum critério sem justificativa (score sem "porque")
2. Mudanças obrigatórias listadas sem referência ao slide específico
