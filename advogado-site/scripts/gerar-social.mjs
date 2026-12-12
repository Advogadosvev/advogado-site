// Gera capa (1200x630) e carrossel Instagram (1080x1080, 5 lâminas) + legenda a partir do último artigo publicado.
// Usa o Chromium do Playwright. Saída: public/capas/<slug>.png e social/<data>-<slug>/.
import fs from 'node:fs';
import { chromium } from 'playwright';
import { site } from '../site.config.mjs';

const ultimo = JSON.parse(fs.readFileSync('conteudo/ultimo.json', 'utf8'));
if (!ultimo.aprovado) { console.log('último artigo não aprovado; nada a gerar'); process.exit(0); }
const md = fs.readFileSync(`src/content/blog/${ultimo.slug}.md`, 'utf8');
const fm = Object.fromEntries([...md.match(/^---\n([\s\S]*?)\n---/)[1].matchAll(/^(\w+):\s*(.*)$/gm)].map(m => [m[1], m[2].replace(/^["']|["']$/g, '')]));
const corpo = md.replace(/^---[\s\S]*?---\n/, '');
const h2 = [...corpo.matchAll(/^## (.+)$/gm)].map(m => m[1]).slice(0, 4);
const faq = [...md.matchAll(/- q:\s*["']?(.+?)["']?\n\s+a:\s*["']?(.+?)["']?$/gm)].map(m => ({ q: m[1], a: m[2] })).slice(0, 3);
const data = new Date().toISOString().slice(0, 10);
const dir = `social/${data}-${ultimo.slug}`;
fs.mkdirSync(dir, { recursive: true }); fs.mkdirSync('public/capas', { recursive: true });

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const css = `body{margin:0;font-family:Georgia,serif;background:#12324f;color:#fff}.l{width:1080px;height:1080px;padding:90px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(160deg,#12324f,#1d4e7a)}
.k{font-family:system-ui,sans-serif;font-size:26px;letter-spacing:.12em;text-transform:uppercase;color:#b08d3c}.t{font-size:72px;line-height:1.15;font-weight:700}.p{font-size:40px;line-height:1.35;opacity:.95}
.n{font-size:120px;color:#b08d3c;font-weight:700;line-height:1}.r{font-family:system-ui,sans-serif;font-size:26px;opacity:.85;display:flex;justify-content:space-between}
.capa{width:1200px;height:630px;padding:70px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(160deg,#12324f,#1d4e7a)}.capa .t{font-size:60px}`;
const rodape = `<div class="r"><span>${esc(site.nome)} · ${esc(site.oab)}</span><span>Conteúdo informativo</span></div>`;
const lamina = (inner, i) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="l">${inner}${rodape}</div></body></html>`;
const laminas = [
  `<div class="k">${esc(site.areas.find(a => a.slug === fm.area)?.nome ?? '')}</div><div class="t">${esc(fm.title)}</div><div class="p">Arraste para entender →</div>`,
  ...h2.map((t, i) => `<div class="n">${i + 1}</div><div class="t" style="font-size:56px">${esc(t)}</div><div class="p">${esc(faq[i]?.a ?? fm.description)}</div>`).slice(0, 3),
  `<div class="k">Para lembrar</div><div class="t" style="font-size:56px">Cada situação tem particularidades que só a análise do caso concreto revela.</div><div class="p">Artigo completo no link da bio.</div>`,
];
const capa = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="capa"><div class="k">${esc(site.nome)} · ${esc(site.oab)}</div><div class="t">${esc(fm.title)}</div><div class="r"><span>${esc(fm.description.slice(0, 90))}…</span></div></div></body></html>`;

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 1 });
for (let i = 0; i < laminas.length; i++) { await page.setContent(lamina(laminas[i], i)); await page.screenshot({ path: `${dir}/lamina-${i + 1}.png` }); }
await page.setViewportSize({ width: 1200, height: 630 }); await page.setContent(capa);
await page.screenshot({ path: `public/capas/${ultimo.slug}.png` });
await browser.close();

const hashtags = (fm.tags || '').replace(/[\[\]"']/g, '').split(',').map(s => '#' + s.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/gi, '')).filter(s => s.length > 1).join(' ');
const legenda = `${fm.title}\n\n${fm.description}\n\n${h2.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\nO artigo completo está no site (link na bio): ${site.url}/blog/${ultimo.slug}\n\nConteúdo informativo. Não substitui a consulta a um advogado para o caso concreto.\n${esc(site.nome)} · ${site.oab}\n\n${hashtags} #advocacia #direito`;
fs.writeFileSync(`${dir}/legenda.txt`, legenda);
fs.writeFileSync(`${dir}/stories.txt`, `Story 1: "${fm.title}" + sticker de link para o artigo.\nStory 2: pergunta da FAQ: "${faq[0]?.q ?? ''}" com enquete Sim/Não.\nStory 3: resposta curta e CTA sóbrio: "Artigo completo no link".`);
console.log(`social gerado em ${dir} (${laminas.length} lâminas) e capa em public/capas/${ultimo.slug}.png`);
