// Testa as travas: o exemplo deve passar; textos com termo vedado e com artigo inexistente devem ser barrados.
import fs from 'node:fs';
import { validar, citacoesDeLei } from './validar-artigo.mjs';
let falhas = 0;
const check = (nome, cond, extra = '') => { console.log(`${cond ? 'OK ' : 'FALHOU'} ${nome}${extra ? ' :: ' + extra : ''}`); if (!cond) falhas++; };

const bom = fs.readFileSync('scripts/exemplo-artigo.md', 'utf8');
const r1 = validar(bom);
check('exemplo aprovado', r1.ok, r1.erros.join('; '));
check('exemplo reconhece citações de lei', r1.citacoes >= 4, `${r1.citacoes} citações`);

const r2 = validar(bom.replace('O advogado não é uma formalidade.', 'Garantimos o resultado. Consulta gratuita!'));
check('termo vedado barra', !r2.ok && r2.erros.some(e => e.includes('termo vedado')), r2.erros.join('; '));

const r3 = validar(bom.replace('no art. 733 do CPC. O divórcio', 'no art. 9.999 do CPC. O divórcio'));
check('artigo inexistente barra', !r3.ok && r3.erros.some(e => e.includes('não existe')), r3.erros.join('; '));

const r4 = validar(bom.replace('Vale lembrar que', 'O STJ decidiu no REsp 1.234.567 que'));
check('jurisprudência barra', !r4.ok, r4.erros.join('; '));

const r5 = validar(bom.replace(/## O que acontece[\s\S]*$/, ''));
check('artigo curto barra', !r5.ok && r5.erros.some(e => e.includes('curto')), r5.erros.join('; '));

const r6 = validar(bom.replace('art. 1.580 do Código Civil', 'art. 12 da Lei 99.999/2099'));
check('lei desconhecida barra', !r6.ok && r6.erros.some(e => e.includes('não reconhecida')), r6.erros.join('; '));

const c = citacoesDeLei('Conforme o art. 1.571 do Código Civil e os arts. 731 e 733 do CPC, bem como o art. 5º, LXXVIII, da Constituição Federal.');
check('parser pega 4 artigos', c.length === 4 && c.map(x => x.artigo).join(',') === '1571,731,733,5', JSON.stringify(c.map(x => [x.sigla, x.artigo])));

console.log(falhas ? `\n${falhas} teste(s) falharam` : '\ntodas as travas funcionam');
process.exit(falhas ? 1 : 0);
