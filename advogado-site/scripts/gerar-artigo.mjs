// Gera um artigo da fila com a API da Anthropic, passa pelas travas e grava em src/content/blog.
// Uso: node scripts/gerar-artigo.mjs [--dry-run] [--tema "título livre" --area slug]
import fs from 'node:fs';
import { validar } from './validar-artigo.mjs';
import { site } from '../site.config.mjs';

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const arg = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const MODELO = process.env.MODELO || 'claude-sonnet-5-5';
const KEY = process.env.ANTHROPIC_API_KEY;
const hoje = new Date().toISOString().slice(0, 10);

const fila = JSON.parse(fs.readFileSync('conteudo/fila.json', 'utf8'));
let item = arg('--tema') ? { titulo: arg('--tema'), area: arg('--area') || site.areas[0].slug, palavra_chave: arg('--tema'), angulo: '' }
  : fila.itens.find(i => (i.status ?? 'pendente') === 'pendente');
if (!item) { console.log('fila vazia: nada a gerar'); process.exit(0); }
if (!site.areas.some(a => a.slug === item.area)) { console.error(`área "${item.area}" não existe em site.config.mjs`); process.exit(1); }

const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 80);
const leis = JSON.parse(fs.readFileSync('conteudo/leis.json', 'utf8')).leis.map(l => `${l.sigla}: ${l.nomes[0]}`).join('; ');
const existentes = fs.readdirSync('src/content/blog').filter(f => f.endsWith('.md')).map(f => '/blog/' + f.replace(/\.md$/, ''));

const SYSTEM = `Você escreve artigos informativos para o blog de um advogado brasileiro (${site.nome}, ${site.oab}), em português do Brasil, para leitores leigos.
REGRAS OBRIGATÓRIAS (Provimento 205/2021 e Código de Ética da OAB):
- Caráter exclusivamente informativo e educativo. Nunca prometa resultado, nunca use "garantia", "certeza", "causa ganha", "você vai ganhar".
- Nunca mencione valores de honorários, preços, descontos, parcelamento, consulta gratuita, ofertas, brindes, sorteios.
- Nunca use "o melhor", "número 1", "único", nem compare com outros advogados ou escritórios. "Atuação em" e "atuação especializada em" são admitidos.
- Nenhum apelo agressivo de captação ("clique já", "não perca o prazo, me chame", "últimas vagas"). Encerramento permitido e desejado: 2 frases em tom direto convidando a conversar sobre o caso, com link para /contato (ex.: "Se quiser entender como isso se aplica ao seu caso, fale comigo pelo WhatsApp na página de contato.").
- NUNCA cite jurisprudência, acórdão, súmula, tema repetitivo, decisão de tribunal, nem diga "o STJ decidiu". Só cite LEI, por artigo, e apenas destas leis: ${leis}. Formato exato: "art. 1.571 do Código Civil", "art. 733 do CPC", "art. 5º da Constituição Federal". Cite apenas artigos de cuja existência e conteúdo você tem certeza; em dúvida, descreva a regra sem numerar o artigo.
- Não invente estatísticas, datas, nomes, casos. Não cite fontes externas além do Planalto.
- Linguagem clara, frases curtas, sem adjetivos enfáticos, sem emoji, sem "absolutamente/evidentemente".
FORMATO: devolva SOMENTE o arquivo markdown completo, começando por "---" (frontmatter YAML) com os campos:
title (até 65 caracteres, contém a palavra-chave), description (110 a 155 caracteres), pubDate (${hoje}), area (${item.area}), tags (lista de 3 a 5), faq (lista de 4 objetos {q, a}, respostas de 1 a 2 frases), leis (lista das siglas citadas), gerado: true.
Corpo: introdução de 2 parágrafos respondendo diretamente à dúvida; 5 a 7 seções "## " com títulos em forma de pergunta ou afirmação direta; listas quando ajudarem; 1.200 a 1.800 palavras; pelo menos um link interno para uma destas páginas: /areas/${item.area}, /contato${existentes.length ? ', ' + existentes.slice(-5).join(', ') : ''}. Último parágrafo: 2 frases, convite direto a conversar sobre o caso, com link para /contato.`;

const USER = `Tema: ${item.titulo}\nPalavra-chave principal: ${item.palavra_chave}\nÂngulo: ${item.angulo || 'dúvida mais comum de quem pesquisa esse tema no Google'}\nÁrea do site: ${site.areas.find(a => a.slug === item.area).nome}`;

async function chamar(system, user, max_tokens = 6000) { return chamarCom(MODELO, system, user, max_tokens); }
async function chamarCom(model, system, user, max_tokens = 6000) {
  if (DRY) return fs.readFileSync('scripts/exemplo-artigo.md', 'utf8');
  if (!KEY) { console.error('ANTHROPIC_API_KEY ausente'); process.exit(1); }
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens, temperature: 0.4, system, messages: [{ role: 'user', content: user }] }),
  });
  if (!r.ok) throw new Error(`API ${r.status}: ${await r.text()}`);
  const j = await r.json();
  return j.content.map(c => c.text ?? '').join('').trim().replace(/^```(?:markdown|md)?\n/, '').replace(/\n```$/, '');
}

// Segundo passe: revisor forte (modelo distinto), checklist por item. Reprova se qualquer item jurídico ficar abaixo de 8 ou a média abaixo de 8.
const MODELO_REVISOR = process.env.MODELO_REVISOR || 'claude-opus-5-5';
const ITENS_JURIDICOS = ['lei_correta', 'prazos_corretos', 'sem_jurisprudencia', 'sem_dados_inventados', 'sem_promessa_preco_caso'];
async function revisar(md) {
  if (DRY) return { nota: 9, itens: {}, problemas: [] };
  const sys = `Você é advogado revisor sênior, rigoroso, do blog de ${site.nome} (${site.oab}). Leia o artigo e avalie cada item de 0 a 10, com a severidade de quem responde pessoalmente perante a OAB pelo texto publicado:
1. lei_correta: cada artigo de lei citado existe e diz o que o texto afirma; nenhuma regra jurídica está errada ou desatualizada (vigência em ${hoje}).
2. prazos_corretos: todo prazo, percentual, idade ou condição legal mencionado está certo.
3. sem_jurisprudencia: nenhuma menção a decisão de tribunal, súmula, tema, acórdão, "o STJ entende".
4. sem_dados_inventados: nenhuma estatística, caso, nome, valor ou fonte inventados.
5. sem_promessa_preco_caso: nenhuma promessa de resultado, menção a honorários, gratuidade, caso concreto do escritório, comparação com colegas (Prov. 205/2021). "Atuação especializada" e convite a conversar são permitidos.
6. clareza: leigo entende; frases curtas; sem jargão sem explicação.
7. seo: título com a palavra-chave, subtítulos em pergunta, FAQ útil, resposta direta nos 2 primeiros parágrafos.
8. cta_permitido: encerramento convida a conversar sem urgência artificial.
Responda SOMENTE JSON: {"itens": {"lei_correta": n, "prazos_corretos": n, "sem_jurisprudencia": n, "sem_dados_inventados": n, "sem_promessa_preco_caso": n, "clareza": n, "seo": n, "cta_permitido": n}, "problemas": ["descrição objetiva de cada problema encontrado, com o trecho"], "resumo": "5 linhas para o advogado ler: tema, o que o artigo afirma, pontos a conferir"}`;
  const modeloOriginal = MODELO;
  const txt = await chamarCom(MODELO_REVISOR, sys, md, 1500).catch(() => chamarCom(modeloOriginal, sys, md, 1500));
  try {
    const j = JSON.parse(txt.match(/\{[\s\S]*\}/)[0]);
    const vals = Object.values(j.itens || {}).map(Number);
    const media = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
    const minJur = Math.min(...ITENS_JURIDICOS.map(k => Number(j.itens?.[k] ?? 0)));
    return { nota: Math.min(media, minJur), itens: j.itens, problemas: j.problemas || [], resumo: j.resumo || '' };
  } catch { return { nota: 0, itens: {}, problemas: ['revisor não devolveu JSON'] }; }
}

let md = await chamar(SYSTEM, USER);
let res = validar(md, { areasValidas: site.areas.map(a => a.slug) });
if (!res.ok) {
  // Uma tentativa de correção guiada pelos erros das travas
  console.log('travas reprovaram, tentando correção:', res.erros);
  md = await chamar(SYSTEM, `${USER}\n\nO rascunho abaixo foi reprovado pelo validador automático. Corrija EXATAMENTE estes problemas e devolva o markdown completo:\n${res.erros.map(e => '- ' + e).join('\n')}\n\n---RASCUNHO---\n${md}`);
  res = validar(md, { areasValidas: site.areas.map(a => a.slug) });
}
const rev = res.ok ? await revisar(md) : { nota: 0, problemas: [] };
const aprovado = res.ok && rev.nota >= 8;

const titulo = (md.match(/^title:\s*["']?(.+?)["']?\s*$/m) || [])[1] || item.titulo;
const nome = slug(titulo);
const relatorio = { data: hoje, tema: item.titulo, slug: nome, aprovado, travas: res, revisao: rev, modelo: MODELO, dry: DRY };
fs.mkdirSync('conteudo/relatorios', { recursive: true });
fs.writeFileSync(`conteudo/relatorios/${hoje}-${nome}.json`, JSON.stringify(relatorio, null, 2));

if (aprovado) {
  fs.writeFileSync(`src/content/blog/${nome}.md`, md);
  console.log(`PUBLICADO: src/content/blog/${nome}.md (${res.palavras} palavras, nota ${rev.nota})`);
} else {
  fs.mkdirSync('conteudo/rejeitados', { recursive: true });
  fs.writeFileSync(`conteudo/rejeitados/${hoje}-${nome}.md`, md);
  console.log(`REJEITADO: conteudo/rejeitados/${hoje}-${nome}.md`);
  console.log(JSON.stringify({ erros: res.erros, revisao: rev }, null, 2));
}
if (!arg('--tema') && !DRY) {
  item.status = aprovado ? 'publicado' : 'rejeitado';
  item.data = hoje; item.slug = nome;
  fs.writeFileSync('conteudo/fila.json', JSON.stringify(fila, null, 2));
}
fs.writeFileSync('conteudo/ultimo.json', JSON.stringify({ slug: nome, aprovado, titulo }, null, 2));
process.exit(aprovado ? 0 : 3);
