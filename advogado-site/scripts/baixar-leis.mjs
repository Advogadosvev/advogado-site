// Baixa os textos legais do Planalto para conteudo/leis/<SIGLA>.txt e extrai o conjunto de artigos existentes.
import fs from 'node:fs';
import path from 'node:path';
const cfg = JSON.parse(fs.readFileSync('conteudo/leis.json', 'utf8'));
fs.mkdirSync('conteudo/leis', { recursive: true });
const limpa = html => html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '')
  .replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ')
  .replace(/&ordm;/g, 'º').replace(/&sect;/g, '§').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#\d+;/g, '');
for (const lei of cfg.leis) {
  const dest = path.join('conteudo/leis', lei.sigla + '.txt');
  try {
    const r = await fetch(lei.url, { headers: { 'user-agent': 'Mozilla/5.0' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = Buffer.from(await r.arrayBuffer());
    let txt;
    try { txt = new TextDecoder('windows-1252').decode(buf); } catch { txt = buf.toString('latin1'); }
    if (/charset=["']?utf-?8/i.test(txt.slice(0, 2000))) txt = buf.toString('utf8');
    txt = limpa(txt);
    // Artigos: "Art. 1.571." / "Art. 5º" / "Art. 10-A."
    const arts = new Set();
    for (const m of txt.matchAll(/\bArt\.\s*(\d[\d\.]*(?:-[A-Z])?)\s*[ºo°]?/g)) arts.add(m[1].replace(/\./g, ''));
    fs.writeFileSync(dest, txt);
    fs.writeFileSync(dest.replace('.txt', '.artigos.json'), JSON.stringify([...arts].sort((a, b) => a.localeCompare(b, 'pt', { numeric: true }))));
    console.log(`${lei.sigla}: ${arts.size} artigos`);
  } catch (e) {
    // Sem rede: usa cópia local em conteudo/leis-locais/<SIGLA>.txt (ex.: texto do Vade Mecum), se houver.
    const local = path.join('conteudo/leis-locais', lei.sigla + '.txt');
    if (fs.existsSync(local)) {
      const txt = fs.readFileSync(local, 'utf8');
      const arts = new Set();
      for (const m of txt.matchAll(/\bArt\.\s*(\d[\d\.]*(?:-[A-Z])?)\s*[ºo°]?/g)) arts.add(m[1].replace(/\./g, ''));
      fs.writeFileSync(dest.replace('.txt', '.artigos.json'), JSON.stringify([...arts].sort((a, b) => a.localeCompare(b, 'pt', { numeric: true }))));
      console.log(`${lei.sigla}: download falhou (${e.message}); usando cópia local, ${arts.size} artigos`);
      continue;
    }
    console.error(`${lei.sigla}: falha (${e.message}); mantendo arquivo anterior se existir`);
    if (!fs.existsSync(dest.replace('.txt', '.artigos.json'))) process.exitCode = 1;
  }
}
