---
execution: inline
agent: carlos-carrossel
format: linkedin-post
inputFile: squads/credito-corporativo/output/angulos.md
outputFile: squads/credito-corporativo/output/carrossel-draft.md
---

# Step 06: Criação do Carrossel

## Context Loading

Carregar esses arquivos antes de executar:
- `squads/credito-corporativo/output/{run_id}/selected-context.md` — notícia e ângulo selecionados pelo usuário nos checkpoints anteriores
- `squads/credito-corporativo/pipeline/data/tone-of-voice.md` — os 6 tons disponíveis (apresentar ao usuário antes de escrever)
- `squads/credito-corporativo/pipeline/data/domain-framework.md` — estrutura do carrossel e do domínio
- `squads/credito-corporativo/pipeline/data/output-examples.md` — exemplos de carrosséis aprovados
- `squads/credito-corporativo/pipeline/data/quality-criteria.md` — critérios de qualidade
- `squads/credito-corporativo/pipeline/data/anti-patterns.md` — anti-padrões a evitar
- `_opensquad/_memory/company.md` — contexto e CTA padrão da AvereXpanse

## Instructions

### Process

1. **Apresentar os 6 tons** lendo tone-of-voice.md. Apresentar com exemplos de hook para cada tom e aguardar a seleção do usuário. Se o usuário não tiver certeza, recomendar o tom que melhor se encaixa com o ângulo selecionado.

2. **Planejar a estrutura** antes de escrever:
   - Mapear os slides: quantos de contexto, quantos de educação, quantos de ação prática
   - Identificar quais dados da notícia original serão usados e suas fontes
   - Planejar onde a AvereXpanse aparece (1x, slide de credencial, antepenúltimo)

3. **Executar a tarefa** `tasks/create-carousel.md` conforme especificado:
   - Escrever slide a slide, verificando palavras após cada um
   - Testar o slide 1 antes de continuar
   - Verificar progressão lógica ao final
   - Incluir legenda do post e lista de fontes dos dados citados

4. **Entregar o carrossel completo** ao usuário antes de salvar o arquivo, permitindo ajustes pontuais.

5. Após aprovação do usuário (ou instruções de ajuste), salvar o carrossel final no outputFile.

## Output Format

```
=== CARROSSEL: [TÍTULO DO ÂNGULO] ===
Tom: [tom selecionado]
Notícia base: [título] — [fonte] — [data]
URL da notícia: [link]
Total de slides: [número]

---

SLIDE 1 — CAPA (hook)
[texto — máximo 30 palavras]

SLIDE 2 — [TEMA]
[texto — máximo 30 palavras]

[... slides seguintes ...]

SLIDE [N] — CREDENCIAL AVEEXPANSE
[texto com dado real: R$ 200M+ em 12 meses — máximo 30 palavras]

SLIDE [N+1] — CTA
[ação específica + razão de urgência + instrução clara — máximo 30 palavras]

---

LEGENDA DO POST:
[hook de 2 linhas] + [convite para ver os slides] + hashtags

HASHTAGS:
#Crédito #FIDCs #GestãoFinanceira #CréditoCorporativo #CFO

FONTES DOS DADOS CITADOS:
- [dado]: [fonte], [data]
- [dado]: [fonte], [data]
```

## Output Example

Veja `squads/credito-corporativo/pipeline/data/output-examples.md` para dois exemplos completos de carrosséis aprovados.

## Veto Conditions

Rejeitar e refazer se QUALQUER condição for verdadeira:
1. Menos de 10 slides no carrossel
2. CTA ausente ou genérico ("saiba mais", "entre em contato") no último slide

## Quality Criteria

- [ ] Tom apresentado e selecionado antes do carrossel
- [ ] Entre 10 e 15 slides
- [ ] Slide 1 passa no critério de scroll-stop
- [ ] Nenhum slide com mais de 30 palavras
- [ ] AvereXpanse aparece uma vez (slide de credencial) com dado real
- [ ] Todos os dados têm fonte identificada
- [ ] CTA específico com uma única ação e razão de urgência
- [ ] Legenda do post e hashtags incluídos
