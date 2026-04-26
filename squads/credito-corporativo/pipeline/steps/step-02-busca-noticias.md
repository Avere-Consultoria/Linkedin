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

### Categorias de Fontes

As fontes autorizadas estão organizadas em três categorias. O campo `Fontes` no `research-focus.md` determina quais categorias usar nesta execução:

| Categoria | Fontes | Quando usar |
|---|---|---|
| 📰 NOTÍCIAS & VELOCIDADE | InfoMoney, Money Times, InvestNews, Exame | Radar rápido, volume, tendências do dia |
| 🧠 ANÁLISE & INSIGHT | Valor Econômico, NeoFeed, Brazil Journal, Bloomberg Línea, Forbes Brasil | Conteúdo profundo, crédito estruturado, análise |
| 🏛 DADOS & REGULAÇÃO | Banco Central do Brasil | Fonte primária, dados oficiais, regulação |
| 🎯 Lista completa | Todas as acima | Cobertura máxima (padrão semanal) |

### Process

1. Ler o `research-focus.md` para identificar o **tema**, o **período de busca** e o **tipo de fonte** selecionados pelo usuário.

2. **Mapear as fontes desta execução** com base no campo `Fontes` do research-focus.md:
   - Se `NOTÍCIAS & VELOCIDADE`: buscar apenas InfoMoney, Money Times, InvestNews, Exame
   - Se `ANÁLISE & INSIGHT`: buscar apenas Valor Econômico, NeoFeed, Brazil Journal, Bloomberg Línea, Forbes Brasil
   - Se `DADOS & REGULAÇÃO`: buscar apenas Banco Central do Brasil
   - Se `Lista completa` (ou campo ausente): buscar todas as fontes abaixo

3. Para cada fonte **selecionada**, executar busca direcionada via web_search:
   - **InfoMoney** (`infomoney.com.br`): `site:infomoney.com.br [tema] crédito empresa`
   - **Money Times** (`moneytimes.com.br`): `site:moneytimes.com.br [tema] crédito`
   - **InvestNews** (`investnews.com.br`): `site:investnews.com.br [tema] crédito`
   - **Exame** (`exame.com`): `site:exame.com [tema] crédito empresa`
   - **Valor Econômico** (`valor.com.br`): `site:valor.com.br [tema] crédito corporativo FIDC`
   - **NeoFeed** (`neofeed.com.br`): `site:neofeed.com.br [tema] crédito empresa`
   - **Brazil Journal** (`braziljournal.com`): `site:braziljournal.com [tema] crédito`
   - **Bloomberg Línea** (`bloomberglinea.com.br`): `site:bloomberglinea.com.br [tema] crédito empresa Brasil`
   - **Forbes Brasil** (`forbes.com.br`): `site:forbes.com.br [tema] crédito empresa`
   - **Banco Central** (`bcb.gov.br`): `site:bcb.gov.br comunicado nota [tema]`
   - Não fazer busca geral sem `site:` — seguir apenas as fontes autorizadas acima

3. Para cada candidato encontrado:
   - Verificar a data de publicação (descartar se fora do período)
   - Avaliar relevância pelo título e snippet para CFO/dono de empresa de R$5M-R$50M
   - Selecionar os **3 candidatos mais promissores por fonte** antes de fazer qualquer web_fetch
   - Fazer web_fetch apenas nesses 3 candidatos selecionados para confirmar conteúdo e extrair dados precisos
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
Fontes consultadas: InfoMoney, Valor Econômico, NeoFeed, Brazil Journal, Bloomberg Línea, Exame, InvestNews, Money Times, Forbes Brasil, Banco Central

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
Título: Empresas médias pagam spread 40% maior que grandes corporações no crédito bancário
Fonte: NeoFeed
Data: 28/03/2026
URL: https://neofeed.com.br/negocios/empresas-medias-pagam-spread-40-maior-que-grandes-corporacoes/
Resumo: Levantamento do NeoFeed aponta que empresas com faturamento entre R$ 10M e R$ 50M pagam spread médio de CDI + 4,2% a.a., contra CDI + 3,0% cobrado de grandes corporações. A diferença reflete menor poder de barganha e menor histórico de crédito estruturado.
Relevância: CFOs de médias empresas precisam saber que estão pagando mais caro — e que existem alternativas via FIDCs e fundos que cobram spread próximo ao das grandes.
Confiança: MÉDIA — levantamento jornalístico sem metodologia publicada, mas corroborado por dados do BCB sobre spreads por porte.
Ângulo potencial: "Por que sua empresa paga mais caro no crédito que uma grande — e o que fazer para mudar isso"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RECOMENDAÇÃO: Notícia 1 (FIDCs InfoMoney/ANBIMA) tem maior potencial porque combina dado concreto de crescimento de mercado com oportunidade prática e urgente para o público-alvo.
```

## Veto Conditions

Rejeitar e refazer se QUALQUER condição for verdadeira:
1. Menos de 3 notícias no relatório final — ampliar período de busca para 14 dias ou expandir o escopo do tema
2. Qualquer notícia sem URL válida e verificável — remover o item ou encontrar a URL correta

## Quality Criteria

- [ ] Entre 3 e 5 notícias ranqueadas por relevância
- [ ] Cada notícia tem todos os 7 campos preenchidos
- [ ] Todas as URLs são links reais (não URLs de busca do Google)
- [ ] Pelo menos 1 notícia do Banco Central (fonte primária)
- [ ] Relatório termina com RECOMENDAÇÃO explícita e justificada
