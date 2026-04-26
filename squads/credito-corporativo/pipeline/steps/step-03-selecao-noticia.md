---
type: checkpoint
---

# Checkpoint: Seleção de Notícia

O Rodrigo Rastreador concluiu a pesquisa. Veja as notícias encontradas em:
`squads/credito-corporativo/output/{run_id}/noticias-ranqueadas.md`

---

Com base no relatório acima, **qual notícia você quer desenvolver em carrossel hoje?**

Escolha pelo número (ex: "1" ou "2") ou descreva qual prefere.

Se nenhuma das notícias servir, você também pode:
- Pedir para pesquisar mais notícias com um tema diferente
- Fornecer uma notícia específica que encontrou em outro lugar

## Post-Selection

Após o usuário confirmar a notícia, extrair apenas os dados dessa notícia do `noticias-ranqueadas.md` e salvar em `squads/credito-corporativo/output/{run_id}/selected-noticia.md`:

```
# Notícia Selecionada

Título: [título completo]
Fonte: [nome da fonte]
Data: [data de publicação]
URL: [link]
Resumo: [2-3 frases]
Relevância: [por que importa para CFO de R$5M-R$50M]
Confiança: [ALTA/MÉDIA/BAIXA — justificativa]
Ângulo potencial: [como virar carrossel]
```
