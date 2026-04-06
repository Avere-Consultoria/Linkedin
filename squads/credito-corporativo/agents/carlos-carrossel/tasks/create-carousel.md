---
task: "Criar Carrossel"
order: 2
input: |
  - angulo_selecionado: O ângulo escolhido pelo usuário no checkpoint anterior
  - tom_selecionado: O tom de voz escolhido pelo usuário (de tone-of-voice.md)
  - noticia_original: Dados da notícia (título, fonte, URL, data)
  - output_examples: Exemplos de carrosséis aprovados para referência de qualidade
output: |
  - carrossel_draft: Carrossel completo de 10-15 slides com hook, corpo educativo, credencial AvereXpanse e CTA
---

# Criar Carrossel

Escrever o carrossel completo de LinkedIn a partir do ângulo e tom selecionados. Cada slide deve entregar uma única ideia com clareza máxima em no máximo 30 palavras. O carrossel inteiro deve funcionar como uma aula rápida que o CFO consegue absorver em 90 segundos de leitura.

## Process

1. **Apresentar os tons disponíveis** lendo o arquivo `squads/credito-corporativo/pipeline/data/tone-of-voice.md`. Apresentar os 6 tons ao usuário com exemplos curtos e aguardar a seleção. Se o usuário não tiver certeza, recomendar o tom que melhor se encaixa com o ângulo escolhido.

2. **Planejar a estrutura** antes de escrever qualquer slide:
   - Slide 1: hook (baseado no hook_slide_1 do ângulo, refinado)
   - Slides 2-3: contexto (o que aconteceu e por que importa)
   - Slides 4-9: núcleo educativo (1 ideia por slide, progressão lógica)
   - Slides 10-12: aplicação prática (o que o CFO faz agora)
   - Slide 13: credencial AvereXpanse (resultado real, uma vez, no lugar certo)
   - Slides 14-15: CTA (ação específica + razão para fazer agora)

3. **Escrever slide a slide**, verificando após cada um:
   - Contagem de palavras: máximo 30 palavras por slide
   - Clareza: um leitor sem contexto entenderia este slide sozinho?
   - Progressão: este slide entrega valor e prepara para o próximo?

4. **Testar o slide 1** contra o critério de scroll-stop antes de continuar: "Se estivesse rolando o LinkedIn, esse primeiro slide me faria parar?" Se a resposta não for um sim imediato, reescrever.

5. **Verificar os dados** citados no carrossel: cada número, taxa ou percentual deve ter a fonte identificada (pode ser "Fonte: ANBIMA" no slide ou nota de rodapé).

6. **Verificar o CTA**: o último slide tem exatamente uma ação (marcar reunião OU se inscrever, não ambas), uma razão concreta para fazer agora, e instrução clara (link na bio, comentar palavra-chave, ou DM).

7. **Entregar o carrossel completo** no formato estruturado e apresentar ao usuário para aprovação antes de passar para revisão.

## Output Format

```
=== CARROSSEL: [TÍTULO DO ÂNGULO] ===
Tom: [tom selecionado]
Notícia base: [título] — [fonte] — [data]
Slides: [número total]

---

SLIDE 1 — CAPA (hook)
[texto do slide — máximo 30 palavras]

SLIDE 2 — CONTEXTO
[texto do slide — máximo 30 palavras]

SLIDE 3 — CONTEXTO 2 (se necessário)
[texto do slide — máximo 30 palavras]

SLIDE 4 — [TÍTULO DO CONTEÚDO]
[texto do slide — máximo 30 palavras]

[... slides 5-12 seguindo a estrutura planejada ...]

SLIDE 13 — CREDENCIAL AVEEXPANSE
[texto do slide — máximo 30 palavras — incluir dado real: R$ 200M+]

SLIDE 14 — CTA
[texto do slide — ação específica, razão de urgência, instrução clara]

---

LEGENDA DO POST (para acompanhar o upload do documento):
[texto da legenda do post LinkedIn — hook de 2 linhas + convite para ver os slides + hashtags]

HASHTAGS:
#Crédito #FIDCs #GestãoFinanceira #CréditoCorporativo #CFO

FONTE DOS DADOS CITADOS:
[lista de todos os dados com fonte]
```

## Output Example

```
=== CARROSSEL: FIDC vs. Banco: qual é mais barato para a sua empresa? ===
Tom: Comparativo Revelador
Notícia base: Captações de FIDCs atingem R$ 42 bilhões no 1T26 — ANBIMA — 28/03/2026
Slides: 13

---

SLIDE 1 — CAPA (hook)
FIDC ou banco?
A maioria escolhe o banco por hábito.
Veja quanto essa escolha pode estar custando por ano.

SLIDE 2 — CONTEXTO
Os FIDCs captaram R$ 42 bilhões no primeiro trimestre de 2026.
Alta de 38% frente ao mesmo período do ano passado.
Mais recursos disponíveis para empresas que sabem acessar.

SLIDE 3 — O QUE É UM FIDC (para quem ainda não sabe)
FIDC = Fundo de Investimento em Direitos Creditórios.
Em vez de emprestar dinheiro, ele compra seus recebíveis antecipados.
Você recebe agora o que seus clientes pagariam em 90 dias.

SLIDE 4 — O CUSTO DO BANCO
Crédito bancário para capital de giro: CDI + 8% a 15% ao ano.
Para uma empresa com R$ 2M de necessidade de capital:
R$ 160K a R$ 300K de juros por ano.

SLIDE 5 — O CUSTO DO FIDC
FIDC para recebíveis de qualidade: CDI + 3% a 6% ao ano.
Para a mesma empresa com R$ 2M:
R$ 60K a R$ 120K de juros por ano.

SLIDE 6 — A DIFERENÇA
Economia potencial: R$ 100K a R$ 180K por ano.
Para uma empresa que fatura R$ 10M, isso é 1% a 1,8% da receita.
Em 3 anos: R$ 300K a R$ 540K que ficam no caixa.

SLIDE 7 — POR QUE O BANCO É MAIS CARO
O banco analisa você: seu score, seu balanço, suas garantias.
O FIDC analisa seus clientes: quem te deve e como pagam.
Empresa com grandes clientes pagadores tem vantagem no FIDC.

SLIDE 8 — QUANDO O BANCO AINDA FAZ SENTIDO
Empresa sem carteira de recebíveis organizada.
Clientes com histórico de atraso ou inadimplência.
Operação que não é baseada em vendas a prazo.
Nesses casos, o banco pode ser a única opção viável.

SLIDE 9 — QUANDO O FIDC FAZ MAIS SENTIDO
Empresa com recebíveis de grandes clientes (varejo, indústria, governo).
Faturamento acima de R$ 5M/ano com DRE organizado.
Histórico de inadimplência abaixo de 3% na carteira.
Necessidade de capital de giro recorrente.

SLIDE 10 — O QUE VOCÊ PRECISA PARA ACESSAR UM FIDC
Relação de clientes pagadores dos últimos 12 meses.
DRE e balanço dos últimos 2 anos (auditado ou revisado).
Base de notas fiscais emitidas com aging de recebíveis.
Certidões negativas atualizadas.

SLIDE 11 — QUANTO TEMPO LEVA
Semana 1-2: apresentação e envio de documentação inicial.
Semana 3-4: due diligence do FIDC nos seus recebíveis.
Semana 5-6: negociação de taxa e estrutura.
Semana 7-8: primeiro desembolso.
Média: 45 a 60 dias do início ao crédito.

SLIDE 12 — O QUE FAZER ESTA SEMANA
Calcule sua taxa de crédito atual (custo efetivo total).
Levante o aging dos seus recebíveis.
Identifique os 3 maiores clientes e o histórico de pagamento.
Esses 3 dados já permitem uma pré-análise de viabilidade.

SLIDE 13 — CREDENCIAL AVEEXPANSE
Nos últimos 12 meses, estruturamos mais de R$ 200 milhões em crédito.
Para empresas que faturam entre R$ 5M e R$ 50M.
Taxa média negociada: CDI + 3,5% a 5,5%.

SLIDE 14 — CTA
Quer saber se a sua empresa se qualifica para um FIDC?
É uma análise de 30 minutos — sem custo, sem compromisso.
Escreva "FIDC" nos comentários ou acesse o link na bio.

---

LEGENDA DO POST:
FIDC ou banco?
A maioria escolhe o banco por hábito. Mas a diferença no custo pode chegar a R$ 180K por ano.
Veja o comparativo slide a slide — e descubra qual faz sentido para a sua empresa. 👇

#Crédito #FIDCs #GestãoFinanceira #CréditoCorporativo #CFO

FONTE DOS DADOS CITADOS:
- Captação de R$ 42 bilhões em FIDCs no 1T26: ANBIMA, 28/03/2026
- Taxas de crédito bancário (CDI + 8-15%): média de mercado BCB, Q1 2026
- Taxas FIDC (CDI + 3-6%): base histórica de operações da AvereXpanse (2025-2026)
- R$ 200M+ estruturados: AvereXpanse, resultado dos últimos 12 meses
```

## Quality Criteria

- [ ] Tom de voz apresentado e selecionado antes do carrossel ser escrito
- [ ] Entre 10 e 15 slides no carrossel
- [ ] Slide 1 passa no teste de scroll-stop (hook forte, específico, que para o scroll)
- [ ] Nenhum slide com mais de 30 palavras (tolerância máxima: 40)
- [ ] Progressão lógica verificável: capa → contexto → educação → ação → CTA
- [ ] AvereXpanse mencionada uma vez, organicamente, com dado real (R$ 200M+)
- [ ] Todos os dados citados têm fonte identificada na seção "FONTE DOS DADOS"
- [ ] CTA tem exatamente uma ação (não duas), razão de urgência e instrução clara
- [ ] Legenda do post incluída com hook e hashtags (3-5 hashtags relevantes)

## Veto Conditions

Rejeitar e refazer se QUALQUER condição for verdadeira:
1. Menos de 10 slides — o carrossel precisa de profundidade para justificar o swipe
2. CTA ausente ou genérico ("saiba mais", "entre em contato") no último slide
