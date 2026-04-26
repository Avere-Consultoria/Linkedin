#!/usr/bin/env node
/**
 * LinkedIn Carousel Publisher
 * Usage: node --env-file=.env publish.js --images "s1.png,s2.png" --caption "..." [--author <URN>] [--dry-run]
 *
 * Env vars required:
 *   LINKEDIN_ACCESS_TOKEN   — OAuth 2.0 token
 *   LINKEDIN_PERSON_URN     — e.g. urn:li:person:XXXXXXXX
 *   LINKEDIN_ORGANIZATION_URN (optional) — e.g. urn:li:organization:XXXXXXXX
 *
 * --author accepts:
 *   person       → uses LINKEDIN_PERSON_URN (default)
 *   organization → uses LINKEDIN_ORGANIZATION_URN
 *   <any URN>    → uses the URN directly
 */

import { readFileSync } from 'node:fs';
import { resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const LI_BASE = 'https://api.linkedin.com/rest';
const LI_V = '202601';

// ── Helpers ───────────────────────────────────────────────────

function liHeaders(token, extra = {}) {
  return {
    Authorization: `Bearer ${token}`,
    'LinkedIn-Version': LI_V,
    'X-Restli-Protocol-Version': '2.0.0',
    'Content-Type': 'application/json',
    ...extra,
  };
}

function mimeType(filePath) {
  const ext = extname(filePath).toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.png') return 'image/png';
  throw new Error(`Unsupported image type: ${ext}. Use PNG or JPEG.`);
}

// ── Argument parsing ──────────────────────────────────────────

function parseArgs(argv) {
  const args = { images: [], caption: '', author: 'person', dryRun: false };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--images' && i + 1 < argv.length) {
      args.images = argv[++i].split(',').map(s => s.trim());
    } else if (argv[i] === '--caption' && i + 1 < argv.length) {
      args.caption = argv[++i];
    } else if (argv[i] === '--author' && i + 1 < argv.length) {
      args.author = argv[++i];
    } else if (argv[i] === '--dry-run') {
      args.dryRun = true;
    }
  }
  return args;
}

function resolveAuthorUrn(author) {
  if (author === 'person') {
    const urn = process.env.LINKEDIN_PERSON_URN;
    if (!urn) throw new Error('LINKEDIN_PERSON_URN is not set in .env');
    return urn;
  }
  if (author === 'organization') {
    const urn = process.env.LINKEDIN_ORGANIZATION_URN;
    if (!urn) throw new Error('LINKEDIN_ORGANIZATION_URN is not set in .env. Aguarde a aprovação do LinkedIn Marketing Developer Platform.');
    return urn;
  }
  // Raw URN passed directly
  return author;
}

// ── Step 1: Initialize upload ─────────────────────────────────

async function initializeUpload(token, ownerUrn, filePath) {
  const body = { initializeUploadRequest: { owner: ownerUrn } };
  const res = await fetch(`${LI_BASE}/images?action=initializeUpload`, {
    method: 'POST',
    headers: liHeaders(token),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`initializeUpload failed [${res.status}]: ${await res.text()}`);
  const json = await res.json();
  return { uploadUrl: json.value.uploadUrl, imageUrn: json.value.image };
}

// ── Step 2: Upload binary ─────────────────────────────────────

async function uploadBinary(uploadUrl, filePath) {
  const fileBuffer = readFileSync(resolve(filePath));
  const res = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': mimeType(filePath) },
    body: fileBuffer,
  });
  if (!res.ok) throw new Error(`Binary upload failed [${res.status}]: ${await res.text()}`);
}

// ── Full image upload ─────────────────────────────────────────

async function uploadImage(token, ownerUrn, filePath, index) {
  console.log(`   [${index}] Inicializando upload: ${filePath}`);
  const { uploadUrl, imageUrn } = await initializeUpload(token, ownerUrn, filePath);
  console.log(`   [${index}] Enviando imagem...`);
  await uploadBinary(uploadUrl, filePath);
  console.log(`   [${index}] Concluído → ${imageUrn}`);
  return imageUrn;
}

// ── Step 3: Create post ───────────────────────────────────────

async function createPost(token, authorUrn, caption, imageUrns, dryRun) {
  const body = {
    author: authorUrn,
    commentary: caption,
    visibility: 'PUBLIC',
    distribution: {
      feedDistribution: 'MAIN_FEED',
      targetEntities: [],
      thirdPartyDistributionChannels: [],
    },
    content: {
      multiImage: {
        images: imageUrns.map(urn => ({ id: urn, altText: '' })),
      },
    },
    lifecycleState: dryRun ? 'DRAFT' : 'PUBLISHED',
    isReshareDisabledByAuthor: false,
  };

  const res = await fetch(`${LI_BASE}/posts`, {
    method: 'POST',
    headers: liHeaders(token),
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`createPost failed [${res.status}]: ${await res.text()}`);
  return res.headers.get('x-restli-id') ?? res.headers.get('x-linkedin-id') ?? null;
}

function postUrl(postUrn) {
  if (!postUrn) return null;
  return `https://www.linkedin.com/feed/update/${postUrn}/`;
}

// ── Publish to one author ─────────────────────────────────────

async function publishTo(token, authorUrn, images, caption, dryRun) {
  console.log(`\n📸 Enviando ${images.length} imagem(ns) para LinkedIn (author: ${authorUrn})...\n`);
  const imageUrns = [];
  for (let i = 0; i < images.length; i++) {
    imageUrns.push(await uploadImage(token, authorUrn, images[i], i + 1));
  }

  console.log(`\n🚀 ${dryRun ? 'Criando rascunho' : 'Publicando post'} (${authorUrn})...`);
  const postUrn = await createPost(token, authorUrn, caption, imageUrns, dryRun);
  const url = postUrl(postUrn);

  console.log(`\n✅ ${dryRun ? 'Rascunho criado' : 'Publicado'} com sucesso!`);
  if (postUrn) console.log(`   Post URN: ${postUrn}`);
  if (url) console.log(`   URL: ${url}`);
  if (dryRun) console.log('\n   ℹ️  Rascunho salvo. Acesse linkedin.com para revisar e publicar manualmente.');

  return { postUrn, url };
}

// ── Main ──────────────────────────────────────────────────────

async function main() {
  const { images, caption, author, dryRun } = parseArgs(process.argv);

  if (!images.length) throw new Error('--images é obrigatório');
  if (!caption) throw new Error('--caption é obrigatório');
  if (images.length < 2 || images.length > 20) {
    throw new Error(`LinkedIn suporta 2–20 imagens por post (recebido: ${images.length})`);
  }
  if (caption.length > 3000) {
    throw new Error(`Legenda ultrapassa 3000 caracteres (recebido: ${caption.length})`);
  }

  const token = process.env.LINKEDIN_ACCESS_TOKEN;
  if (!token) throw new Error('LINKEDIN_ACCESS_TOKEN não está definido no .env');

  if (dryRun) console.log('🧪 Modo DRY RUN — post será salvo como rascunho.\n');

  const results = [];

  // "both" = publicar em pessoa E organização
  if (author === 'both') {
    const personUrn = resolveAuthorUrn('person');
    const orgUrn = resolveAuthorUrn('organization');

    console.log('📣 Publicando em AMBOS: perfil pessoal e página da empresa.\n');

    const personResult = await publishTo(token, personUrn, images, caption, dryRun);
    results.push({ target: 'person', urn: personUrn, ...personResult });

    const orgResult = await publishTo(token, orgUrn, images, caption, dryRun);
    results.push({ target: 'organization', urn: orgUrn, ...orgResult });
  } else {
    const authorUrn = resolveAuthorUrn(author);
    const result = await publishTo(token, authorUrn, images, caption, dryRun);
    results.push({ target: author, urn: authorUrn, ...result });
  }

  console.log('\n---RESULT---');
  console.log(JSON.stringify({ results, dryRun, imageCount: images.length }));
}

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch(err => {
    console.error(`\n❌ ${err.message}`);
    process.exit(1);
  });
}
