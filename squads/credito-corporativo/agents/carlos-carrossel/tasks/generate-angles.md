---
task: "Gerar Ângulos"
order: 1
input: |
  - noticia_selecionada: A notícia escolhida pelo usuário no checkpoint anterior (título, resumo, URL)
  - domain_framework: Tipos de ângulo disponíveis e estrutura do domínio
output: |
  - angulos: Arquivo com 5 ângulos distintos para a notícia selecionada, cada um com título, pitch de 2 frases e gancho do slide 1
---

# Gerar Ângulos

A partir da notícia selecionada pelo usuário, gerar 5 ângulos de carrossel genuinamente distintos. Cada ângulo usa uma lente emocional diferente sobre o mesmo fato, resultando em carrosséis completamente diferentes que atendem a momentos e perfis diferentes do público-alvo (CFO e dono de empresa de R$5M a R$50M).

## Process

1. **Ler a notícia selecionada** em profundidade: título, resumo, relevância e URL. Se necessário, fazer web_fetch da URL para coletar mais detalhes do conteúdo original.

2. **Mapear os 5 tipos de ângulo** disponíveis para essa notícia:
   - **Urgência**: o que mudou e por que o CFO precisa agir agora
   - **Educativo**: o que é e como funciona (ideal para conceitos novos ou mal compreendidos)
   - **Checklist**: o que o CFO deve ter/fazer para se preparar
   - **Comparativo**: X vs. Y — qual é melhor para a empresa e por quê
   - **Alerta**: o erro mais comum que a notícia expõe ou confirma

3. **Para cada ângulo, definir:**
   - Título do ângulo (como o carrossel seria chamado internamente)
   - Pitch de 2 frases: o que o leitor vai aprender e por que isso importa agora
   - Sugestão de gancho para o slide 1 (hook de 10-15 palavras)

4. **Verificar que os 5 ângulos são genuinamente distintos**: ângulos que têm o mesmo ponto de entrada emocional não contam como distintos. Reescrever até que cada um aborde a notícia por uma lente diferente.

5. **Apresentar os 5 ângulos ao usuário** no formato estruturado e aguardar a seleção antes de qualquer escrita de carrossel.

## Output Format

```yaml
noticia_referencia:
  titulo: "[título da notícia selecionada]"
  fonte: "[nome da fonte]"
  data: "[data de publicação]"

angulos:
  - numero: 1
    tipo: urgencia
    titulo: "[título do ângulo]"
    pitch: "[Frase 1 — o que o leitor vai aprender]. [Frase 2 — por que isso importa agora]."
    hook_slide_1: "[sugestão de gancho para o primeiro slide do carrossel]"

  - numero: 2
    tipo: educativo
    titulo: "[título do ângulo]"
    pitch: "[...]"
    hook_slide_1: "[...]"

  - numero: 3
    tipo: checklist
    titulo: "[título do ângulo]"
    pitch: "[...]"
    hook_slide_1: "[...]"

  - numero: 4
    tipo: comparativo
    titulo: "[título do ângulo]"
    pitch: "[...]"
    hook_slide_1: "[...]"

  - numero: 5
    tipo: alerta
    titulo: "[título do ângulo]"
    pitch: "[...]"
    hook_slide_1: "[...]"
```

## Output Example

```yaml
noticia_referencia:
  titulo: "Captações de FIDCs atingem R$ 42 bilhões no 1T26, alta de 38% sobre 1T25"
  fonte: "ANBIMA"
  data: "28/03/2026"

angulos:
  - numero: 1
    tipo: urgencia
    titulo: "A janela dos FIDCs está aberta — mas não por muito tempo"
    pitch: "Com captação recorde em FIDCs, os gestores estão ativamente buscando empresas com recebíveis de qualidade. O CFO que se preparar agora consegue negociar em posição de força."
    hook_slide_1: "FIDCs captaram R$ 42 bilhões no trimestre. Sua empresa está preparada para acessar parte disso?"

  - numero: 2
    tipo: educativo
    titulo: "FIDC: o que é, como funciona e por que cresceu 38% em um ano"
    pitch: "A maioria dos CFOs de médias empresas nunca acessou um FIDC. Este carrossel explica do zero o que é essa estrutura, como funciona e quando ela faz sentido para empresas entre R$ 5M e R$ 50M."
    hook_slide_1: "FIDC cresceu 38% em 2026. E 8 em cada 10 CFOs de médias empresas ainda não sabem o que é."

  - numero: 3
    tipo: checklist
    titulo: "Checklist: o que sua empresa precisa ter para acessar um FIDC"
    pitch: "Não basta querer acessar um FIDC — sua empresa precisa estar preparada. Este carrossel é o checklist completo de documentos e condições exigidos pelos gestores."
    hook_slide_1: "Antes de falar com um FIDC, sua empresa precisa dessas 8 coisas em ordem. Veja o checklist."

  - numero: 4
    tipo: comparativo
    titulo: "FIDC vs. Banco: qual é mais barato para a sua empresa?"
    pitch: "A intuição diz banco, o dado diz FIDC — mas depende do perfil da empresa. Este carrossel compara os dois lado a lado para você saber qual faz sentido no seu caso."
    hook_slide_1: "FIDC ou banco? A resposta depende de 3 coisas. Veja qual se aplica à sua empresa."

  - numero: 5
    tipo: alerta
    titulo: "O erro que faz médias empresas perderem acesso aos melhores FIDCs"
    pitch: "Com a captação de FIDCs em alta, gestores ficaram mais seletivos. Empresas que chegam sem documentação organizada ou tese de crédito fraca são descartadas na triagem. Este carrossel mostra os 5 erros mais comuns."
    hook_slide_1: "FIDCs nunca captaram tanto. Mas sua empresa pode estar desqualificada antes de entrar na sala."
```

## Quality Criteria

- [ ] Exatamente 5 ângulos gerados — nem mais, nem menos
- [ ] Cada ângulo tem tipo, título, pitch (2 frases) e hook do slide 1
- [ ] Os 5 tipos distintos cobertos: urgência, educativo, checklist, comparativo, alerta
- [ ] Nenhum ângulo é repetição com título diferente (verificar se o ponto de entrada emocional é realmente distinto)
- [ ] Hook do slide 1 de cada ângulo tem 10-20 palavras e passa no teste de scroll-stop

## Veto Conditions

Rejeitar e refazer se QUALQUER condição for verdadeira:
1. Menos de 5 ângulos gerados
2. Dois ou mais ângulos usam o mesmo tipo emocional (ex: dois "urgência" com títulos diferentes)
