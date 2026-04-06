---
execution: inline
agent: carlos-carrossel
inputFile: squads/credito-corporativo/output/noticias-ranqueadas.md
outputFile: squads/credito-corporativo/output/angulos.md
---

# Step 04: Geração de Ângulos

## Context Loading

Carregar esses arquivos antes de executar:
- `squads/credito-corporativo/output/{run_id}/noticias-ranqueadas.md` — relatório completo com a notícia selecionada pelo usuário
- `squads/credito-corporativo/pipeline/data/domain-framework.md` — tipos de ângulo disponíveis e estrutura do domínio
- `squads/credito-corporativo/pipeline/data/output-examples.md` — exemplos de carrosséis aprovados para referência de qualidade
- `_opensquad/_memory/company.md` — contexto e tom de voz da AvereXpanse

## Instructions

### Process

1. Identificar qual notícia foi selecionada pelo usuário no checkpoint anterior. Se necessário, fazer web_fetch da URL da notícia para obter mais detalhes antes de criar os ângulos.

2. Executar a tarefa `tasks/generate-angles.md` conforme especificado no arquivo da tarefa:
   - Mapear os 5 tipos de ângulo para a notícia selecionada
   - Garantir que cada ângulo usa lente emocional distinta
   - Incluir título, pitch de 2 frases e hook do slide 1 para cada ângulo
   - Verificar que não há ângulos repetidos com títulos diferentes

3. Apresentar os 5 ângulos ao usuário no formato estruturado e aguardar a seleção.

4. Após a seleção, salvar o arquivo angulos.md com os 5 ângulos E a indicação do ângulo escolhido.

## Output Format

```yaml
noticia_referencia:
  titulo: "[título da notícia selecionada]"
  fonte: "[fonte]"
  data: "[data]"
  url: "[URL]"
  angulo_escolhido: [número do ângulo selecionado pelo usuário]

angulos:
  - numero: 1
    tipo: urgencia
    titulo: "[título]"
    pitch: "[Frase 1]. [Frase 2]."
    hook_slide_1: "[hook do slide 1]"
    selecionado: false

  - numero: 2
    tipo: educativo
    titulo: "[título]"
    pitch: "[...]"
    hook_slide_1: "[...]"
    selecionado: false

  - numero: 3
    tipo: checklist
    titulo: "[título]"
    pitch: "[...]"
    hook_slide_1: "[...]"
    selecionado: false

  - numero: 4
    tipo: comparativo
    titulo: "[título]"
    pitch: "[...]"
    hook_slide_1: "[...]"
    selecionado: false

  - numero: 5
    tipo: alerta
    titulo: "[título]"
    pitch: "[...]"
    hook_slide_1: "[...]"
    selecionado: false
```

## Output Example

```yaml
noticia_referencia:
  titulo: "Captações de FIDCs atingem R$ 42 bilhões no 1T26, alta de 38% sobre 1T25"
  fonte: "ANBIMA"
  data: "28/03/2026"
  url: "https://www.anbima.com.br/pt_br/noticias/fidcs-atingem-r-42-bilhoes-no-1t26.htm"
  angulo_escolhido: 4

angulos:
  - numero: 1
    tipo: urgencia
    titulo: "A janela dos FIDCs está aberta — mas não por muito tempo"
    pitch: "Com captação recorde, gestores de FIDCs estão buscando ativamente empresas com recebíveis de qualidade. Empresas que se prepararem agora negociam em posição de força."
    hook_slide_1: "FIDCs captaram R$ 42 bilhões no 1T26. Sua empresa está preparada para acessar parte disso?"
    selecionado: false

  - numero: 2
    tipo: educativo
    titulo: "FIDC: o que é, como funciona e por que cresceu 38% em um ano"
    pitch: "A maioria dos CFOs de médias empresas nunca acessou um FIDC. Este carrossel explica do zero o que é, como funciona e quando faz sentido para empresas entre R$ 5M e R$ 50M."
    hook_slide_1: "FIDC cresceu 38% em 2026. E 8 em cada 10 CFOs de médias empresas ainda não sabem o que é."
    selecionado: false

  - numero: 3
    tipo: checklist
    titulo: "Checklist: o que sua empresa precisa ter para acessar um FIDC"
    pitch: "Não basta querer acessar um FIDC — sua empresa precisa estar preparada. Este carrossel é o checklist completo de documentos e condições exigidos pelos gestores."
    hook_slide_1: "Antes de falar com um FIDC, sua empresa precisa dessas 8 coisas em ordem. Veja o checklist."
    selecionado: false

  - numero: 4
    tipo: comparativo
    titulo: "FIDC vs. Banco: qual é mais barato para a sua empresa?"
    pitch: "A intuição diz banco, o dado diz FIDC — mas depende do perfil. Este carrossel compara os dois lado a lado para você saber qual faz sentido no seu caso."
    hook_slide_1: "FIDC ou banco? A resposta depende de 3 coisas. Veja qual se aplica à sua empresa."
    selecionado: true

  - numero: 5
    tipo: alerta
    titulo: "O erro que faz médias empresas perderem acesso aos melhores FIDCs"
    pitch: "Com a captação em alta, gestores ficaram mais seletivos. Empresas sem documentação organizada ou tese fraca são descartadas na triagem. Este carrossel mostra os 5 erros mais comuns."
    hook_slide_1: "FIDCs nunca captaram tanto. Mas sua empresa pode estar desqualificada antes de entrar na sala."
    selecionado: false
```

## Veto Conditions

Rejeitar e refazer se QUALQUER condição for verdadeira:
1. Menos de 5 ângulos gerados
2. Dois ou mais ângulos com o mesmo tipo emocional (dois "urgência", dois "educativo", etc.)

## Quality Criteria

- [ ] Exatamente 5 ângulos com tipos distintos (urgência, educativo, checklist, comparativo, alerta)
- [ ] Cada ângulo tem título, pitch de 2 frases e hook do slide 1
- [ ] O ângulo escolhido pelo usuário está marcado como `selecionado: true`
- [ ] Hooks têm 10-20 palavras e passam no teste de scroll-stop
