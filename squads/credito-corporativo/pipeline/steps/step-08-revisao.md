---
execution: inline
agent: vera-veredito
inputFile: squads/credito-corporativo/output/carrossel-draft.md
outputFile: squads/credito-corporativo/output/revisao.md
on_reject: step-06-cria-carrossel
---

# Step 08: Revisão de Qualidade

## Context Loading

Carregar esses arquivos antes de executar:
- `squads/credito-corporativo/output/{run_id}/carrossel-draft.md` — o carrossel completo aprovado pelo usuário
- `squads/credito-corporativo/pipeline/data/quality-criteria.md` — critérios e thresholds de aprovação
- `squads/credito-corporativo/pipeline/data/anti-patterns.md` — lista de anti-padrões a verificar
- `_opensquad/_memory/company.md` — tom, identidade e CTA padrão da AvereXpanse

## Instructions

### Process

1. Ler quality-criteria.md e anti-patterns.md antes de ler o carrossel. Entender os critérios antes de avaliar.

2. Ler o carrossel completo duas vezes:
   - Primeira leitura: impressão geral, fluxo, sensação de "valeu o swipe?"
   - Segunda leitura: slide a slide, avaliando cada critério, contando palavras quando suspeitar de excesso

3. Executar a tarefa `tasks/review.md` conforme especificado:
   - Pontuar os 7 critérios com score e justificativa
   - Calcular a média e determinar o veredito
   - Verificar anti-padrões da lista
   - Redigir o relatório completo com feedback específico

4. Apresentar o veredito ao usuário com o relatório completo.

5. **Se REJEITAR**: o pipeline retorna ao step-06 (Carlos Carrossel recria o carrossel com o feedback da Vera). Máximo 2 ciclos de rejeição antes de escalar ao usuário.

6. **Se APROVAR ou APROVAR CONDICIONALMENTE**: salvar revisao.md e avançar para o checkpoint final.

## Output Format

```
==============================
 VEREDITO: [APROVAR / APROVAR CONDICIONALMENTE / REJEITAR]
==============================

Carrossel: "[título do ângulo]"
Tom usado: [tom]
Revisão: [N] de 3
Revisado por: Vera Veredito 🔎

------------------------------
 PONTUAÇÃO POR CRITÉRIO
------------------------------
| Critério                    | Score  | Resumo                               |
|-----------------------------|--------|--------------------------------------|
| Relevância para público     | X/10   | [justificativa]                      |
| Precisão das informações    | X/10   | [justificativa]                      |
| Tom de voz AvereXpanse      | X/10   | [justificativa]                      |
| Qualidade do hook (slide 1) | X/10   | [justificativa]                      |
| Estrutura e progressão      | X/10   | [justificativa]                      |
| Efetividade do CTA          | X/10   | [justificativa]                      |
| Densidade de informação     | X/10   | [justificativa]                      |
------------------------------
 MÉDIA: X.X/10
------------------------------

FEEDBACK DETALHADO:
[pontos positivos e negativos com referências a slides específicos]

[Se REJEITAR ou APROVAR CONDICIONALMENTE:]
MUDANÇAS OBRIGATÓRIAS:
1. Slide [N]: [problema] — Reescrita sugerida: "[versão corrigida]"

Sugestão (não bloqueia): [melhoria opcional com referência ao slide]

CAMINHO PARA APROVAÇÃO: [se REJEITAR]
```

## Output Example

Veja `squads/credito-corporativo/pipeline/data/output-examples.md` — seção de exemplos de revisão — ou `squads/credito-corporativo/agents/vera-veredito/tasks/review.md` para um exemplo completo de APROVAR CONDICIONALMENTE.

## Veto Conditions

Rejeitar e refazer a revisão se QUALQUER condição for verdadeira:
1. Algum critério sem justificativa (score sem "porque")
2. Mudanças obrigatórias listadas sem referência ao slide específico

## Quality Criteria

- [ ] 7 critérios avaliados com score e justificativa
- [ ] Veredito consistente com os scores (média calculada corretamente)
- [ ] Ao menos um ponto positivo identificado
- [ ] Se REJEITAR: lista numerada de mudanças com slide de referência e reescrita sugerida
- [ ] Anti-padrões da lista verificados
