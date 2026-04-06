---
task: "Buscar e Ranquear Notícias"
order: 1
input: |
  - research_focus: Arquivo research-focus.md com tema específico e período definidos pelo usuário
  - research_brief: Orientações de fontes, critérios de relevância e vocabulário do domínio
output: |
  - noticias_ranqueadas: Relatório formatado com 3-5 notícias ranqueadas por relevância para CFOs
---

# Buscar e Ranquear Notícias

Varrer as fontes prioritárias do mercado financeiro brasileiro em busca das notícias mais relevantes sobre crédito corporativo no período definido. Filtrar, cruzar e ranquear os achados, entregando um relatório estruturado e acionável para o restante do pipeline.

## Process

1. **Ler o research-focus.md** para confirmar o tema específico e o período de busca antes de iniciar qualquer pesquisa.

2. **Buscar em cada fonte prioritária** usando web_search com queries específicas:
   - Valor Econômico: buscar `site:valor.com.br [tema] crédito corporativo FIDC`
   - Infomoney: buscar `site:infomoney.com.br [tema] crédito empresa`
   - ANBIMA: buscar `site:anbima.com.br [tema]`
   - Banco Central: buscar `site:bcb.gov.br comunicado [tema]`
   - CVM: buscar `site:cvm.gov.br instrução [tema]`
   - Busca geral: `[tema] crédito FIDC fundo empresa Brasil [período]`

3. **Filtrar candidatos por critérios de qualidade:**
   - Data: publicado dentro do período definido (máximo 14 dias)
   - Relevância: conecta diretamente a crédito corporativo para médias empresas
   - Fonte: prioritizar fontes primárias (ANBIMA, BCB, CVM) sobre secundárias
   - Verifica URL: acessa o link para confirmar que a notícia existe e tem o conteúdo descrito

4. **Cruzar e validar os achados:**
   - Para cada notícia candidata, verificar se pelo menos mais uma fonte cobriu o mesmo evento
   - Atribuir nível de confiança: ALTA (2+ fontes primárias), MÉDIA (1 primária + 1 secundária), BAIXA (apenas secundária)
   - Descartar notícias com confiança baixa sem justificativa de excepcional relevância

5. **Ranquear as 3-5 melhores notícias** pelo potencial combinado de:
   - Urgência (impacto imediato para o CFO)
   - Relevância para o público-alvo (CFO de empresa R$5M-R$50M)
   - Potencial educativo (permite ensinar algo prático e acionável)
   - Originalidade (notícia nova, não apenas repetição de algo já sabido)

6. **Redigir o relatório** no formato padrão, incluindo ângulo potencial para cada notícia e recomendação final.

## Output Format

```
RELATÓRIO DE NOTÍCIAS — MERCADO DE CRÉDITO CORPORATIVO
Período: [data de início] a [data de fim]
Tema solicitado: [tema do research-focus.md]
Pesquisado em: [data de hoje]
Fontes consultadas: [lista das fontes verificadas]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTÍCIA 1 (Mais relevante)
Título: [título completo da notícia]
Fonte: [nome da fonte]
Data: [data de publicação]
URL: [link completo e verificável]
Resumo: [2-3 frases explicando o que aconteceu, sem jargão desnecessário]
Relevância: [por que isso importa especificamente para um CFO de empresa R$5M-R$50M]
Confiança: [ALTA / MÉDIA / BAIXA — com justificativa de uma linha]
Ângulo potencial: [como transformar isso em carrossel educativo — uma frase]

NOTÍCIA 2
[mesmo formato]

NOTÍCIA 3
[mesmo formato]

[NOTÍCIA 4 — se encontrada]
[NOTÍCIA 5 — se encontrada]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RECOMENDAÇÃO: Notícia [N] tem maior potencial porque [razão em uma frase].
```

## Output Example

```
RELATÓRIO DE NOTÍCIAS — MERCADO DE CRÉDITO CORPORATIVO
Período: 25/03/2026 a 01/04/2026
Tema solicitado: FIDCs e acesso a crédito para médias empresas
Pesquisado em: 01/04/2026
Fontes consultadas: Valor Econômico, Infomoney, ANBIMA, Banco Central, CVM

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTÍCIA 1 (Mais relevante)
Título: Captações de FIDCs atingem R$ 42 bilhões no 1T26, alta de 38% sobre 1T25
Fonte: ANBIMA
Data: 28/03/2026
URL: https://www.anbima.com.br/pt_br/noticias/fidcs-atingem-r-42-bilhoes-no-1t26.htm
Resumo: A ANBIMA divulgou que os Fundos de Investimento em Direitos Creditórios (FIDCs) captaram R$ 42 bilhões no primeiro trimestre de 2026, crescimento de 38% frente ao mesmo período de 2025. O movimento reflete o aumento do spread bancário e maior busca por alternativas de crédito fora do sistema bancário tradicional.
Relevância: Mais captação em FIDCs significa mais recursos disponíveis para empresas que apresentam recebíveis de qualidade. Empresas de médio porte com carteiras de recebíveis organizadas têm janela de oportunidade para acessar condições melhores que as bancárias.
Confiança: ALTA — dado divulgado diretamente pela ANBIMA, entidade reguladora do setor.
Ângulo potencial: "FIDC bateu recorde em 2026 — e a maioria das médias empresas ainda não sabe como acessar"

NOTÍCIA 2
Título: Copom mantém Selic em 14,75% e sinaliza alta adicional em maio
Fonte: Banco Central do Brasil
Data: 29/03/2026
URL: https://www.bcb.gov.br/detalhenoticia/17842/nota
Resumo: O Comitê de Política Monetária (Copom) votou por unanimidade para manter a taxa Selic em 14,75% a.a. O comunicado sugere que o comitê avaliará a necessidade de mais um ajuste de 0,25pp na reunião de maio, condicionado à evolução dos dados de inflação.
Relevância: Com a Selic estável e possível nova alta, o custo do crédito bancário segue pressionado. CFOs precisam reavaliar se estão pagando o custo justo pelo crédito atual e considerar alternativas como FIDCs e fundos de crédito.
Confiança: ALTA — comunicado oficial do BCB.
Ângulo potencial: "Selic travada em 14,75% — o que o CFO deve fazer com o crédito da empresa agora"

NOTÍCIA 3
Título: CVM atualiza regras sobre disclosure de covenants em crédito privado
Fonte: CVM
Data: 27/03/2026
URL: https://www.cvm.gov.br/noticias/arquivos/2026/20260327-1.html
Resumo: A Comissão de Valores Mobiliários publicou instrução normativa exigindo maior detalhamento sobre cláusulas restritivas (covenants) em operações de crédito privado registradas. Empresas que acessam crédito via debêntures ou CRIs terão que divulgar critérios específicos de inadimplência e gatilhos de vencimento antecipado.
Relevância: Empresas de médio porte que planejam acessar o mercado de capitais precisarão preparar documentação mais detalhada sobre suas operações. Quem ainda não entende o que são covenants e como negociá-los sai em desvantagem.
Confiança: ALTA — instrução normativa publicada diretamente pela CVM.
Ângulo potencial: "Covenants: o que são, como funcionam e como negociar a seu favor antes de assinar"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RECOMENDAÇÃO: Notícia 1 (FIDCs ANBIMA) tem maior potencial porque combina dado concreto de crescimento de mercado com oportunidade prática e acionável para o público-alvo.
```

## Quality Criteria

- [ ] Entre 3 e 5 notícias no relatório, ranqueadas por relevância
- [ ] Cada notícia tem todos os campos preenchidos (título, fonte, data, URL, resumo, relevância, confiança, ângulo)
- [ ] Todas as URLs apontam para páginas reais e acessíveis da notícia
- [ ] Nenhuma notícia com mais de 14 dias de publicação
- [ ] Ao menos 1 notícia de fonte primária (ANBIMA, BCB ou CVM)
- [ ] Nível de confiança presente e justificado em cada notícia
- [ ] Relatório encerra com recomendação explícita e fundamentada

## Veto Conditions

Rejeitar e refazer se QUALQUER condição for verdadeira:
1. Menos de 3 notícias no relatório — buscar mais ou ampliar o período para 14 dias
2. Qualquer notícia sem URL válida e verificável — remover ou encontrar a URL correta
