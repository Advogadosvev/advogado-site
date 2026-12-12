// Renderiza lâminas avulsas (posts de feed que não vêm de artigo) a partir de um JSON.
// Uso: node scripts/gerar-lamina.mjs conteudo/lancamento.json   → social/lancamento/<n>-<slug>/lamina-*.png + legenda.txt
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { site } from '../site.config.mjs';

const arq = process.argv[2] || 'conteudo/lancamento.json';
const spec = JSON.parse(fs.readFileSync(arq, 'utf8'));
const saida = spec.saida || 'social/lancamento';
const story = spec.formato === 'story';
const W = 1080, H = story ? 1920 : 1080;
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const css = `body{margin:0;font-family:Georgia,serif;background:#12324f;color:#fff}.l{width:${W}px;height:${H}px;padding:${story ? '140px 90px' : '90px'};box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(160deg,#12324f,#1d4e7a)}
.l.claro{background:#f7f8fa;color:#12324f}.l.claro .k{color:#b08d3c}.l.claro .r{color:#4a5568}
.k{font-family:system-ui,sans-serif;font-size:26px;letter-spacing:.12em;text-transform:uppercase;color:#b08d3c}.t{font-size:68px;line-height:1.15;font-weight:700}.p{font-size:38px;line-height:1.35;opacity:.95}
.n{font-size:120px;color:#b08d3c;font-weight:700;line-height:1}.r{font-family:system-ui,sans-serif;font-size:26px;opacity:.85;display:flex;justify-content:space-between}
ul{font-size:36px;line-height:1.5;padding-left:1em;margin:0}`;
const rodape = `<div class="r"><span>${esc(site.nome.split(' ').slice(0, 2).join(' '))} · ${esc(site.oab)}</span><span>Conteúdo informativo</span></div>`;
const html = (l) => {
  const corpo = l.lista ? `<div class="k">${esc(l.k)}</div><div class="t" style="font-size:52px">${esc(l.t)}</div><ul>${l.lista.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`
    : l.n ? `<div class="n">${esc(l.n)}</div><div class="t" style="font-size:56px">${esc(l.t)}</div><div class="p">${esc(l.p)}</div>`
    : `<div class="k">${esc(l.k)}</div><div class="t">${esc(l.t)}</div><div class="p">${esc(l.p)}</div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="l ${l.claro ? 'claro' : ''}">${corpo}${rodape}</div></body></html>`;
};

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
let n = 0;
for (const post of spec.posts) {
  n++;
  const dir = path.join(saida, `${String(n).padStart(2, '0')}-${post.slug}`);
  fs.mkdirSync(dir, { recursive: true });
  for (let i = 0; i < post.laminas.length; i++) { await page.setContent(html(post.laminas[i])); await page.screenshot({ path: `${dir}/lamina-${i + 1}.png` }); }
  const legenda = `${post.legenda.trim()}\n\nConteúdo informativo. Não substitui a consulta a um advogado para o caso concreto.\n${site.nome} · ${site.oab}\n\n${(post.hashtags || []).map(h => '#' + h).join(' ')} #advocacia #direito`;
  fs.writeFileSync(`${dir}/legenda.txt`, legenda);
  console.log(`${dir}: ${post.laminas.length} lâminas`);
}
await browser.close();
