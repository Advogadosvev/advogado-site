// Lê os relatórios dos últimos 7 dias e monta um resumo curto (markdown) para a issue semanal.
import fs from 'node:fs';
const dir = 'conteudo/relatorios';
const limite = Date.now() - 7 * 24 * 3600 * 1000;
const arquivos = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.json')).filter(f => new Date(f.slice(0, 10)).getTime() >= limite).sort() : [];
if (!arquivos.length) { console.log('Nenhum artigo gerado nos últimos 7 dias.'); process.exit(0); }
const linhas = ['## Artigos da semana (leitura de 2 minutos)', ''];
for (const f of arquivos) {
  const r = JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'));
  const it = r.revisao?.itens || {};
  const notas = Object.entries(it).map(([k, v]) => `${k} ${v}`).join(', ');
  linhas.push(`### ${r.aprovado ? '✅' : '⛔'} ${r.tema}`);
  linhas.push(`- Arquivo: \`src/content/blog/${r.slug}.md\` ${r.aprovado ? '(publicado)' : '(rejeitado, em conteudo/rejeitados)'}`);
  linhas.push(`- Nota final ${r.revisao?.nota ?? '-'}; itens: ${notas || '-'}`);
  if (r.revisao?.resumo) linhas.push(`- Resumo do revisor: ${r.revisao.resumo}`);
  if (r.revisao?.problemas?.length) linhas.push(`- Pontos a conferir: ${r.revisao.problemas.slice(0, 4).join(' | ')}`);
  if (r.travas?.avisos?.length) linhas.push(`- Avisos das travas: ${r.travas.avisos.slice(0, 4).join(' | ')}`);
  linhas.push('');
}
linhas.push('Para despublicar um artigo: apague o arquivo em src/content/blog e faça commit. Para pausar o robô: Actions → "Gerar artigo (automático)" → Disable workflow.');
fs.writeFileSync('conteudo/resumo-semanal.md', linhas.join('\n'));
console.log(linhas.join('\n'));
