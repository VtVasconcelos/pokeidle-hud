// Junta fonte/ e gera dist/ (extensão pronta e arquivo para colar no console).  node montar.mjs
import {readFileSync as le,writeFileSync,mkdirSync,cpSync,rmSync} from 'node:fs';
const versao=JSON.parse(le('extensao/manifest.json','utf8')).version,f=n=>le(`fonte/${n}`,'utf8').trimEnd();
const PARTES=['inicio','especies','passivas','leitura','contas','tela','calculo','painel','cena','guia','multi','fim'];
let t=PARTES.map(n=>`// ===== ${n} =====\n${f(n+'.js')}`).join('\n').replace('__DADOS__',()=>f('dados-cacas.json')).replace('__VERSAO__',versao);
t=`/* PokeIdle HUD ${versao}. Gerado por montar.mjs: edite os arquivos em fonte/. */\n(()=>{\n${t}\n})();\n`;
// Trava de segurança: esta ferramenta só lê a tela. Se alguém puser algo que age no jogo ou usa a rede, a montagem para.
for(const r of[/\.click\(\)/,/\.send\(/,/\bfetch\(/,/new WebSocket|WebSocket\.prototype/,/XMLHttpRequest|sendBeacon/,/\.cookie\b/,/MouseEvent\(/,/supabase/i]){const m=r.exec(t);if(m){console.error('Proibido:',m[0],'em',t.slice(Math.max(0,m.index-60),m.index+40));process.exit(1)}}
// A extensão só busca informação pública. A única coisa que sai é o número sorteado da contagem de quem está com o HUD: um pedido só, em fundo.js, com este corpo.
const fundo=le('extensao/fundo.js','utf8');if((fundo.match(/method\s*:/g)||[]).length!==1||(fundo.match(/supabase/g)||[]).length!==1||(fundo.match(/\bbody\s*:/g)||[]).length!==1||!fundo.includes('body: JSON.stringify({p_id: o.id})')||!fundo.includes('o.id ??= crypto.randomUUID()')){console.error('Proibido: fundo.js manda algo além do número sorteado');process.exit(1)}
for(const a of['fundo.js','ponte.js','menu.js','moldura.js','manifest.json']){const m=(a==='fundo.js'?/sendBeacon|XMLHttpRequest|WebSocket/i:/method\s*:|sendBeacon|XMLHttpRequest|WebSocket|supabase|"host_permissions"/i).exec(le(`extensao/${a}`,'utf8'));if(m){console.error('Proibido:',m[0],'em extensao/'+a);process.exit(1)}}
rmSync('dist/extensao',{recursive:true,force:true});mkdirSync('dist/extensao',{recursive:true});cpSync('extensao','dist/extensao',{recursive:true});
writeFileSync('dist/extensao/painel.js',t);writeFileSync('dist/painel-console.js',t);console.log('Pronto:',Math.round(t.length/1024),'KB, versão',versao);
