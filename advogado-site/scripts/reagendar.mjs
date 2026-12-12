// Redistribui as datas de publicação dos artigos ainda não publicados (pubDate > hoje).
// Uso: node scripts/reagendar.mjs --inicio 2026-12-16 --intervalo 1   (intervalo em dias; 2 = dia sim, dia não)
//      node scripts/reagendar.mjs --listar                              (só mostra a agenda atual)
import fs from 'node:fs';
import path from 'node:path';
const args = Object.fromEntries(process.argv.slice(2).map((a, i, arr) => a.startsWith('--') ? [a.slice(2), arr[i + 1]?.startsWith('--') || arr[i + 1] === undefined ? true : arr[i + 1]] : []).filter(x => x.length));
const dir = 'src/content/blog';
const hoje = new Date(); hoje.setUTCHours(0, 0, 0, 0);
const posts = fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(f => {
  const txt = fs.readFileSync(path.join(dir, f), 'utf8');
  const m = txt.match(/^pubDate:\s*(\d{4}-\d{2}-\d{2})/m);
  return { f, txt, data: new Date(m[1] + 'T00:00:00Z') };
}).sort((a, b) => a.data - b.data || a.f.localeCompare(b.f));
if (args.listar || !args.inicio) {
  for (const p of posts) console.log(`${p.data.toISOString().slice(0, 10)}  ${p.data <= hoje ? 'publicado ' : 'agendado  '} ${p.f}`);
  if (!args.inicio) process.exit(0);
}
const intervalo = Number(args.intervalo ?? 1);
let d = new Date(args.inicio + 'T00:00:00Z');
let n = 0;
for (const p of posts.filter(p => p.data > hoje)) {
  const nova = d.toISOString().slice(0, 10);
  fs.writeFileSync(path.join(dir, p.f), p.txt.replace(/^pubDate:.*$/m, `pubDate: ${nova}`));
  console.log(`${nova}  ${p.f}`); n++;
  d = new Date(d.getTime() + intervalo * 86400000);
}
console.log(`${n} artigos reagendados a partir de ${args.inicio}, a cada ${intervalo} dia(s).`);
