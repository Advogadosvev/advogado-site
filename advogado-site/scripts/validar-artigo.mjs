// Travas de publicação. Uso: node scripts/validar-artigo.mjs <arquivo.md>  (ou importar validar()).
import fs from 'node:fs';
import path from 'node:path';

const termos = JSON.parse(fs.readFileSync('conteudo/termos-vedados.json', 'utf8'));
const leisCfg = JSON.parse(fs.readFileSync('conteudo/leis.json', 'utf8'));

function frontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return { fm: null, body: md };
  const fm = {};
  for (const linha of m[1].split('\n')) {
    const k = linha.match(/^(\w+):\s*(.*)$/);
    if (k) fm[k[1]] = k[2].replace(/^["']|["']$/g, '');
  }
  return { fm, body: m[2] };
}

function artigosDisponiveis(sigla) {
  const p = path.join('conteudo/leis', sigla + '.artigos.json');
  return fs.existsSync(p) ? new Set(JSON.parse(fs.readFileSync(p, 'utf8'))) : null;
}

// Localiza "art. 1.571 do Código Civil", "arts. 731 e 733 do CPC", "art. 5º, LXXVIII, da CF" etc.
export function citacoesDeLei(texto) {
  const out = [];
  const re = /\bart(?:igo)?s?\.?\s+((?:\d[\d\.]*(?:-[A-Z])?\s*[ºo°]?(?:\s*,\s*(?:§\s*\d+[ºo°]?|inciso\s+[IVXLC]+|[IVXLC]+|par[áa]grafo [úu]nico|caput))*\s*(?:,|e|a|ao|até)?\s*)+)\s*(?:,?\s*(?:todos\s+)?(?:d[oa]|da|do)\s+)((?:[^.;,()\n]|\.(?=\d)){2,60}?)(?=[;,()\n]|\.(?!\d)|\s+(?:que|e|ou|para|com|em|no|na)\b)/gi;
  for (const m of texto.matchAll(re)) {
    const nums = [...m[1].matchAll(/\d[\d\.]*(?:-[A-Z])?/g)].map(x => x[0].replace(/\./g, ''));
    const nome = m[2].trim().toLowerCase().replace(/\s+/g, ' ');
    const lei = leisCfg.leis.find(l => l.nomes.some(n => nome === n || nome.startsWith(n) || nome.includes(n)));
    for (const n of nums) out.push({ artigo: n, nome, sigla: lei?.sigla ?? null, trecho: m[0].trim() });
  }
  return out;
}

export function validar(md, opts = {}) {
  const erros = [], avisos = [];
  const { fm, body } = frontmatter(md);
  if (!fm) erros.push('frontmatter ausente');
  else {
    for (const k of ['title', 'description', 'pubDate', 'area']) if (!fm[k]) erros.push(`frontmatter sem "${k}"`);
    if (fm.title && fm.title.length > 70) erros.push(`title com ${fm.title.length} caracteres (máx. 70)`);
    if (fm.description && (fm.description.length > 160 || fm.description.length < 70)) erros.push(`description com ${fm.description.length} caracteres (70 a 160)`);
    if (opts.areasValidas && fm.area && !opts.areasValidas.includes(fm.area)) erros.push(`area "${fm.area}" não está em site.config`);
  }
  const palavras = body.split(/\s+/).filter(Boolean).length;
  if (palavras < 700) erros.push(`artigo curto: ${palavras} palavras (mín. 700)`);
  if (palavras > 2500) avisos.push(`artigo longo: ${palavras} palavras`);
  const h2 = (body.match(/^## /gm) || []).length;
  if (h2 < 3) erros.push(`apenas ${h2} seções H2 (mín. 3)`);
  if (!/\]\(\/(blog|areas|contato)/.test(body)) erros.push('sem link interno (/blog, /areas ou /contato)');
  if (/\]\(https?:\/\/(?!www\.planalto\.gov\.br|www\.gov\.br|www\.cnj\.jus\.br|www\.oab\.org\.br)/.test(body)) avisos.push('link externo fora das fontes oficiais previstas');
  // Termos vedados
  const texto = md.toLowerCase();
  for (const t of termos.bloqueio) {
    const re = new RegExp(t, 'i');
    const m = texto.match(re);
    if (m) erros.push(`termo vedado/arriscado: "${m[0]}" (regra: ${t})`);
  }
  for (const t of termos.atencao) {
    const n = (texto.match(new RegExp(`\\b${t}\\b`, 'gi')) || []).length;
    if (n >= 3) avisos.push(`"${t}" aparece ${n} vezes`);
  }
  // Citações de lei conferidas contra o texto do Planalto
  const cits = citacoesDeLei(body);
  for (const c of cits) {
    if (!c.sigla) { erros.push(`lei não reconhecida na citação "${c.trecho}" (cadastre em conteudo/leis.json ou remova)`); continue; }
    const set = artigosDisponiveis(c.sigla);
    if (!set) { avisos.push(`texto da lei ${c.sigla} não baixado; rode npm run leis`); continue; }
    if (!set.has(c.artigo)) erros.push(`art. ${c.artigo} não existe em ${c.sigla} ("${c.trecho}")`);
  }
  if (cits.length === 0) avisos.push('nenhuma base legal citada');
  return { ok: erros.length === 0, erros, avisos, palavras, citacoes: cits.length };
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  const arq = process.argv[2];
  if (!arq) { console.error('uso: node scripts/validar-artigo.mjs <arquivo.md>'); process.exit(2); }
  const r = validar(fs.readFileSync(arq, 'utf8'));
  console.log(JSON.stringify(r, null, 2));
  process.exit(r.ok ? 0 : 1);
}
