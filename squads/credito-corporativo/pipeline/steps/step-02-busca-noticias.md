---
execution: subagent
agent: rodrigo-rastreador
inputFile: squads/credito-corporativo/output/research-focus.md
outputFile: squads/credito-corporativo/output/noticias-ranqueadas.md
model_tier: powerful
---

# Step 02: Busca e Ranqueamento de Notícias

## Context Loading

Carregar esses arquivos antes de executar:
- `squads/credito-corporativo/output/{run_id}/research-focus.md` — tema e período definidos pelo usuário
- `squads/credito-corporativo/pipeline/data/research-brief.md` — fontes prioritárias, critérios de relevância, vocabulário do domínio e formato de saída
- `_opensquad/_memory/company.md` — contexto da AvereXpanse para calibrar o que é relevante para o público

## Instructions

### Process

1. Ler o `research-focus.md` para identificar o tema específico e o período de busca definidos pelo usuário.

2. Para cada fonte prioritária, executar busca direcionada:
   - **Valor Econômico** (`valor.com.br`): buscar via web_search `site:valor.com.br [tema] crédito FIDC empresa`
   - **Infomoney** (`infomoney.com.br`): buscar `site:infomoney.com.br [tema] crédito empresa médio`
   - **ANBIMA** (`anbima.com.br`): buscar `site:anbima.com.br [tema]` e verificar seção de notícias
   - **Banco Central** (`bcb.gov.br`): buscar `site:bcb.gov.br comunicado nota [tema]`
   - **CVM** (`cvm.gov.br`): buscar `site:cvm.gov.br instrução normativa [tema]`
   - **Busca geral**: `[tema] crédito FIDC fundo corporativo Brasil [período em português]`

3. Para cada candidato encontrado:
   - Verificar a data de publicação (descartar se fora do período)
   - Fazer web_fetch da URL para confirmar o conteúdo e extrair dados precisos
   - Avaliar relevância para CFO/dono de empresa de R$5M-R$50M
   - Atribuir nível de confiança (ALTA/MÉDIA/BAIXA) baseado em corroboração de fontes

4. Selecionar as 3 a 5 notícias mais relevantes e ranqueá-las por:
   - Urgência (impacto imediato para o CFO)
   - Relevância para o público-alvo
   - Potencial educativo
   - Qualidade da fonte (primária > secundária)

5. Para cada notícia selecionada, formular um "ângulo potencial" — uma frase descrevendo como transformar esse fato em carrossel educativo.

6. Redigir o relatório completo no formato padrão e salvar no outputFile.

## Output Format

```
RELATÓRIO DE NOTÍCIAS — MERCADO DE CRÉDITO CORPORATIVO
Período: [data de início] a [data de fim]
Tema solicitado: [tema do research-focus.md]
Pesquisado em: [data de hoje]
Fontes consultadas: [lista]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTÍCIA 1 (Mais relevante)
Título: [título completo]
Fonte: [nome]
Data: [data de publicação]
URL: [link completo]
Resumo: [2-3 frases]
Relevância: [por que importa para CFO de R$5M-R$50M]
Confiança: [ALTA/MÉDIA/BAIXA — justificativa]
Ângulo potencial: [como virar carrossel — uma frase]

NOTÍCIA 2
[mesmo formato]

NOTÍCIA 3
[mesmo formato]

[NOTÍCIA 4 — se disponível]
[NOTÍCIA 5 — se disponível]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RECOMENDAÇÃO: Notícia [N] tem maior potencial porque [razão].
```

## Output Example

```
RELATÓRIO DE NOTÍCIAS — MERCADO DE CRÉDITO CORPORATIVO
Período: 25/03/2026 a 01/04/2026
Tema solicitado: FIDCs e acesso a crédito para médias empresas
Pesquisado em: 01/04/2026
Fontes consultadas: ANBIMA, Banco Central, Valor Econômico, Infomoney, CVM

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTÍCIA 1 (Mais relevante)
Título: Captações de FIDCs atingem R$ 42 bilhões no 1T26, alta de 38% sobre 1T25
Fonte: ANBIMA
Data: 28/03/2026
URL: https://www.anbima.com.br/pt_br/noticias/fidcs-atingem-r-42-bilhoes-no-1t26.htm
Resumo: FIDCs captaram R$ 42 bilhões no 1T26, crescimento de 38% frente ao mesmo período de 2025. O movimento reflete aumento do spread bancário e maior busca por alternativas ao crédito bancário tradicional.
Relevância: CFOs de médias empresas têm mais opções de crédito via FIDC agora. Empresas com recebíveis de qualidade podem negociar condições melhores que as bancárias em um momento de alta oferta.
Confiança: ALTA — dado direto da ANBIMA, entidade reguladora.
Ângulo potencial: "FIDCs bateram recorde — e a maioria das médias empresas ainda não sabe como acessar"

NOTÍCIA 2
Título: Copom mantém Selic em 14,75% e sinaliza possível alta em maio
Fonte: Banco Central do Brasil
Data: 29/03/2026
URL: https://www.bcb.gov.br/detalhenoticia/17842/nota
Resumo: O Copom votou por unanimidade para manter a Selic em 14,75% a.a., com comunicado sinalizando espaço para mais um ajuste de 0,25pp dependendo da inflação de março.
Relevância: Selic estável mas com viés de alta mantém custo de crédito bancário pressionado. CFOs devem reavaliar o custo efetivo total das linhas atuais e buscar alternativas.
Confiança: ALTA — comunicado oficial do Banco Central.
Ângulo potencial: "Selic travada em 14,75%: o que o CFO deve fazer com o crédito da empresa agora"

NOTÍCIA 3
Título: CVM atualiza exigências de disclosure de covenants para crédito privado
Fonte: CVM
Data: 27/03/2026
URL: https://www.cvm.gov.br/noticias/arquivos/2026/20260327-1.html
Resumo: Nova instrução normativa exige maior transparência sobre cláusulas restritivas (covenants) em operações de crédito privado registradas. Empresas que captam via debêntures ou CRIs terão obrigações adicionais de disclosure.
Relevância: Empresas que planejam acessar o mercado de capitais precisam entender covenants antes de negociar — quem não sabe o que está assinando sai em desvantagem.
Confiança: ALTA — instrução normativa publicada diretamente pela CVM.
Ângulo potencial: "O que são covenants e como negociá-los a seu favor antes de assinar"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RECOMENDAÇÃO: Notícia 1 (FIDC ANBIMA) tem maior potencial porque combina dado de mercado concreto com oportunidade prática e urgente para o público-alvo.
```

## Veto Conditions

Rejeitar e refazer se QUALQUER condição for verdadeira:
1. Menos de 3 notícias no relatório final — ampliar período de busca para 14 dias ou expandir o escopo do tema
2. Qualquer notícia sem URL válida e verificável — remover o item ou encontrar a URL correta

## Quality Criteria

- [ ] Entre 3 e 5 notícias ranqueadas por relevância
- [ ] Cada notícia tem todos os 7 campos preenchidos
- [ ] Todas as URLs são links reais (não URLs de busca do Google)
- [ ] Pelo menos 1 notícia de fonte primária (ANBIMA, BCB ou CVM)
- [ ] Relatório termina com RECOMENDAÇÃO explícita e justificada
