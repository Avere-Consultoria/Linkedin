---
task: "Publicar Carrossel no LinkedIn"
order: 1
input: |
  - slides_path: Caminho para a pasta slides-png do run atual
  - draft_path: Caminho para carrossel-draft.md com legenda e hashtags aprovados
  - author: Destino da publicação (person | organization | both)
  - dry_run: Se true, cria rascunho sem publicar
output: |
  - publicacao_linkedin: Arquivo publicacao-linkedin.md com URL e status do post
---

# Publicar Carrossel no LinkedIn

Publicar o carrossel aprovado no LinkedIn usando o script `linkedin-publisher`, confirmando com o usuário antes de agir e registrando o resultado.

## Process

1. **Verificar variáveis de ambiente**

   Checar se `.env` contém `LINKEDIN_ACCESS_TOKEN` e `LINKEDIN_PERSON_URN`.
   Se alguma estiver ausente, parar imediatamente e instruir o usuário a preencher o `.env` seguindo `skills/linkedin-publisher/SKILL.md`.

2. **Listar imagens na ordem correta**

   ```bash
   ls squads/credito-corporativo/output/{run_id}/slides-png/ | sort
   ```

   Montar a lista de caminhos absolutos separados por vírgula, na ordem numérica (`slide-01.png`, `slide-02.png`, ...). Nunca reordenar.

3. **Extrair legenda**

   Ler `squads/credito-corporativo/output/{run_id}/carrossel-draft.md`.
   Usar o conteúdo da seção `LEGENDA DO POST:` seguido de linha em branco e o conteúdo de `HASHTAGS:`.
   Limite: 3000 caracteres (LinkedIn). Se ultrapassar, truncar nas hashtags.

4. **Confirmar com o usuário antes de publicar**

   Apresentar resumo:
   ```
   Pronto para publicar:
   - Slides: {N} imagens
   - Destino: {person | página AvereXpanse | ambos}
   - Legenda: "{primeiros 150 chars}..."

   Confirma? (sim / cancelar)
   ```
   Aguardar "sim" explícito. Se cancelar, encerrar sem publicar.

5. **Executar o script**

   **Para publicar:**
   ```bash
   node --env-file=.env skills/linkedin-publisher/scripts/publish.js \
     --images "<caminhos absolutos separados por vírgula>" \
     --caption "<legenda + hashtags>" \
     --author <person|organization|both>
   ```

   **Para dry-run:**
   ```bash
   node --env-file=.env skills/linkedin-publisher/scripts/publish.js \
     --images "<caminhos absolutos separados por vírgula>" \
     --caption "<legenda + hashtags>" \
     --author <person|organization|both> \
     --dry-run
   ```

6. **Parsear resultado**

   Após a linha `---RESULT---` no stdout, há um JSON com `{ postUrn, url, dryRun, imageCount }`.
   Usar esses valores para a mensagem ao usuário e para o arquivo de output.

7. **Salvar resultado**

   Criar `squads/credito-corporativo/output/{run_id}/publicacao-linkedin.md`:

   ```markdown
   # Publicação LinkedIn

   - **Status**: published | draft
   - **Post URL**: {url}
   - **Post URN**: {postUrn}
   - **Slides**: {imageCount} imagens
   - **Data/hora**: {datetime atual}
   ```

## Output Format

Após publicação bem-sucedida:
```
Carrossel publicado no LinkedIn!

Link: {url}
Slides publicados: {imageCount}
```

Após dry-run:
```
Dry-run concluído — rascunho salvo no LinkedIn.

{imageCount} imagens enviadas com sucesso.
Acesse linkedin.com para revisar e publicar o rascunho manualmente.
```

## Veto Conditions

Parar e reportar ao usuário se QUALQUER condição for verdadeira:
1. `.env` sem `LINKEDIN_ACCESS_TOKEN` ou `LINKEDIN_PERSON_URN`
2. Nenhuma imagem PNG encontrada em `slides-png/`
3. Script retornar exit code diferente de 0

## Quality Criteria

- [ ] Confirmação do usuário obtida antes de qualquer chamada ao script
- [ ] Slides publicados na ordem numérica correta
- [ ] Legenda usada exatamente como aprovada em carrossel-draft.md
- [ ] publicacao-linkedin.md salvo com URL e status
- [ ] Em caso de falha: erro completo reportado e execução encerrada
