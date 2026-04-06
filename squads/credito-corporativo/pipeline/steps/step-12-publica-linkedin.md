---
execution: inline
outputFile: squads/credito-corporativo/output/{run_id}/publicacao-linkedin.md
---

# Step 12: Publicação no LinkedIn

## Instrução

Publicar o carrossel aprovado no LinkedIn usando o script `linkedin-publisher`.

## Process

### 1. Verificar variáveis de ambiente

Checar se `.env` contém `LINKEDIN_ACCESS_TOKEN` e `LINKEDIN_PERSON_URN`.
Se alguma estiver ausente, parar e instruir o usuário a preencher o `.env` seguindo as instruções em `skills/linkedin-publisher/SKILL.md`.

### 2. Listar imagens na ordem correta

```bash
ls squads/credito-corporativo/output/{run_id}/slides-png/ | sort
```

Montar a lista de caminhos absolutos separados por vírgula, na ordem numérica (`slide-01.png`, `slide-02.png`, ...).

### 3. Extrair legenda

Ler `squads/credito-corporativo/output/{run_id}/carrossel-draft.md`.
Usar o conteúdo da seção `LEGENDA DO POST:` + linha em branco + conteúdo de `HASHTAGS:`.
Limite: 3000 caracteres (LinkedIn). Se ultrapassar, truncar nas hashtags.

### 4. Executar o script

O argumento `--author` é definido pelo checkpoint anterior:
- `person` → publica no perfil pessoal
- `organization` → publica na página da AvereXpanse
- `both` → publica nos dois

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

### 5. Parsear resultado

Após a linha `---RESULT---` no stdout, há um JSON com `{ postUrn, url, dryRun, imageCount }`.
Usar esses valores para a mensagem ao usuário e para o arquivo de output.

### 6. Salvar resultado

Criar `squads/credito-corporativo/output/{run_id}/publicacao-linkedin.md`:

```markdown
# Publicação LinkedIn

- **Status**: published | draft
- **Post URL**: {url}
- **Post URN**: {postUrn}
- **Slides**: {imageCount} imagens
- **Data/hora**: {datetime atual}
```

## Veto Conditions

Parar e reportar ao usuário se QUALQUER condição for verdadeira:
1. `.env` sem `LINKEDIN_ACCESS_TOKEN` ou `LINKEDIN_PERSON_URN`
2. Nenhuma imagem PNG encontrada em `slides-png/`
3. Script retornar exit code diferente de 0

## Mensagem ao usuário após publicação bem-sucedida

```
✅ Carrossel publicado no LinkedIn!

🔗 {url}
📸 {imageCount} slides publicados
```

## Mensagem após dry-run

```
🧪 Dry-run concluído — rascunho salvo no LinkedIn.

📸 {imageCount} imagens enviadas com sucesso.
Acesse linkedin.com para revisar e publicar o rascunho manualmente.
```
