---
type: checkpoint
---

# Checkpoint: Publicar no LinkedIn?

## Instrução

As imagens PNG do carrossel foram geradas. Antes de publicar, confirme os detalhes e o destino.

## O que mostrar ao usuário

1. Número de imagens geradas em `squads/credito-corporativo/output/{run_id}/slides-png/`
2. Primeiras linhas da legenda em `carrossel-draft.md` (seção LEGENDA DO POST)

## Pergunta ao usuário

```
🚀 Pronto para publicar no LinkedIn.

📸 {N} slides em: squads/credito-corporativo/output/{run_id}/slides-png/
📝 Legenda: "{primeiros 150 chars da legenda}..."

Onde deseja publicar?
1. LinkedIn pessoal (Breno Andrade, CFP®)
2. Página da empresa (AvereXpanse) — requer aprovação do LinkedIn*
3. Ambos
4. Fazer dry-run (testa sem publicar)
5. Cancelar
```

*Se a opção 2 ou 3 for escolhida mas `LINKEDIN_ORGANIZATION_URN` não estiver no `.env`, informar o usuário que a aprovação ainda está pendente e sugerir a opção 1 ou 4.

## Comportamento por resposta

- **1 (Pessoal)** → avançar para step-12 com `--author person`
- **2 (Empresa)** → verificar se `LINKEDIN_ORGANIZATION_URN` está no `.env`. Se sim, avançar com `--author organization`. Se não, avisar que a aprovação está pendente.
- **3 (Ambos)** → verificar `LINKEDIN_ORGANIZATION_URN`. Se sim, avançar com `--author both`. Se não, avisar.
- **4 (Dry-run)** → perguntar onde faria o dry-run (pessoal/empresa/ambos) e avançar com `--dry-run`
- **5 (Cancelar)** → encerrar pipeline sem publicar
