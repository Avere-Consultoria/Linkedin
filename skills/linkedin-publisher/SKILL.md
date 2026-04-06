---
name: linkedin-publisher
description: >
  Publica posts com múltiplas imagens (carrossel) diretamente no LinkedIn
  usando a API oficial. Faz upload de PNGs locais, cria o post e retorna
  a URL pública. Sem serviços intermediários — só a API do LinkedIn.
type: script
version: "1.0.0"
script:
  path: scripts/publish.js
  runtime: node
  invoke: "node --env-file=.env {skill_path}/scripts/publish.js --images \"{images}\" --caption \"{caption}\""
env:
  - LINKEDIN_ACCESS_TOKEN
  - LINKEDIN_PERSON_URN
categories: [social-media, publishing, linkedin]
---

# LinkedIn Publisher

## When to use

Use this skill to publish a carousel (multi-image post) directly to a LinkedIn personal or company page using the official LinkedIn API. No third-party services needed — only the LinkedIn Developer token.

## Instructions

### Workflow

1. List PNG files in `squads/{squad}/output/{run_id}/slides-png/` sorted by name.
2. If no files found: stop and ask the user to generate images first (run step-10).
3. Extract the caption from `squads/{squad}/output/{run_id}/carrossel-draft.md`:
   - Use the full content under `LEGENDA DO POST:` + a blank line + `HASHTAGS:` content.
   - Max 3000 characters (LinkedIn limit).
4. Confirm with the user before publishing: show image count, first 150 chars of caption, and ask to proceed.
5. Run the publish script:
   ```bash
   node --env-file=.env skills/linkedin-publisher/scripts/publish.js \
     --images "<comma-separated absolute paths in order>" \
     --caption "<legenda + hashtags>"
   ```
   Add `--dry-run` to test without publishing.
6. Parse the `---RESULT---` line from stdout to get `postUrn` and `url`.
7. Save the result to the step output file.
8. On failure: show the full error and ask the user how to proceed.

### Constraints

- Images: PNG or JPEG, 2–20 per post
- Caption: max 3000 characters
- Requires a LinkedIn Developer App with scopes: `r_liteprofile`, `w_member_social`, `r_emailaddress`
- Token expires in 60 days — must be renewed manually

### Setup (first-time)

Add to `.env`:

```
LINKEDIN_ACCESS_TOKEN=
LINKEDIN_PERSON_URN=
```

#### Como obter LINKEDIN_ACCESS_TOKEN

1. Acesse **developers.linkedin.com** e clique em **Create App**
2. Preencha nome do app e vincule a uma LinkedIn Page (pode criar uma página pessoal de teste)
3. Em **Products**, solicite acesso a **"Share on LinkedIn"** e **"Sign In with LinkedIn using OpenID Connect"** — ambos são aprovados automaticamente
4. Em **Auth**, copie o **Client ID** e o **Client Secret**
5. Adicione como Redirect URL: `https://oauth.pstmn.io/v1/callback`
6. Gere o token pelo fluxo OAuth 2.0:

   **Passo A — Authorization URL** (abra no navegador):
   ```
   https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id={CLIENT_ID}&redirect_uri=https://oauth.pstmn.io/v1/callback&scope=openid%20profile%20w_member_social
   ```
   Autorize o app — você será redirecionado para uma URL com `?code=XXXXXX`. Copie o `code`.

   **Passo B — Trocar code por token** (POST via terminal):
   ```bash
   curl -X POST https://www.linkedin.com/oauth/v2/accessToken \
     -H "Content-Type: application/x-www-form-urlencoded" \
     -d "grant_type=authorization_code" \
     -d "code=SEU_CODE_AQUI" \
     -d "client_id=SEU_CLIENT_ID" \
     -d "client_secret=SEU_CLIENT_SECRET" \
     -d "redirect_uri=https://oauth.pstmn.io/v1/callback"
   ```
   Copie o `access_token` da resposta e cole em `.env`.

   > O token dura 60 dias. Repita o processo para renovar.

#### Como obter LINKEDIN_PERSON_URN

Com o token em mãos, execute:
```bash
curl -H "Authorization: Bearer SEU_TOKEN" \
     -H "LinkedIn-Version: 202504" \
     https://api.linkedin.com/v2/userinfo
```
O campo `sub` da resposta é o ID. Monte a URN assim:
```
LINKEDIN_PERSON_URN=urn:li:person:VALOR_DO_SUB
```

## Available operations

- **Publish Carousel** — Upload PNGs e publica post com múltiplas imagens no LinkedIn
- **Dry Run** — Testa o fluxo completo criando um rascunho (use `--dry-run`)
