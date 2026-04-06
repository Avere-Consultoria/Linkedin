---
execution: inline
outputFile: squads/credito-corporativo/output/slides-png/slide-01.png
---

# Step 10: Geração de Imagens PNG

## Instrução

Após o HTML do carrossel ter sido gerado e salvo no run folder, execute o script de captura de telas para gerar as imagens PNG de cada slide.

### Process

1. Identifique o caminho do HTML gerado nesta rodada.
   - Padrão: `squads/credito-corporativo/output/{run_id}/*.html`
   - Para encontrar o arquivo: execute via Bash `ls squads/credito-corporativo/output/{run_id}/*.html`

2. Execute o script via Bash:
   ```bash
   node screenshot-slides.js "squads/credito-corporativo/output/{run_id}/{nome-do-arquivo}.html"
   ```

3. Os PNGs serão salvos automaticamente em:
   `squads/credito-corporativo/output/{run_id}/slides-png/slide-01.png` … `slide-NN.png`

4. Confirme ao usuário quantos slides foram gerados e o caminho da pasta.

## Output esperado

```
✓ slide-01.png
✓ slide-02.png
...
✓ slide-NN.png

Done! NN PNGs saved to: squads/credito-corporativo/output/{run_id}/slides-png/
```

## Veto Conditions

Rejeitar e refazer se QUALQUER condição for verdadeira:
1. Script retornar erro — verificar se o HTML existe e se o Playwright está instalado (`npx playwright install chromium`)
2. Número de PNGs gerados for diferente do número de slides no HTML

## Mensagem ao usuário após conclusão

```
🖼️ {N} imagens PNG geradas em:
squads/credito-corporativo/output/{run_id}/slides-png/
Prontas para upload no LinkedIn.
```
