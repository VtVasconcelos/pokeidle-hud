// Junta fonte/ e gera dist/ (extensão pronta e arquivo para colar no console).  node montar.mjs
import {readFileSync as le,writeFileSync,mkdirSync,cpSync} from 'node:fs';
const versao=JSON.parse(le('extensao/manifest.json','utf8')).version,f=n=>le(`fonte/${n}`,'utf8').trimEnd();
const PARTES=['inicio','especies','leitura','contas','tela','calculo','painel','cena','guia','fichas','multi','fim'];
let t=PARTES.map(n=>`// ===== ${n} =====\n${f(n+'.js')}`).join('\n').replace('__DADOS__',()=>f('dados-cacas.json')).replace('__VERSAO__',versao);
t=`/* PokeIdle HUD ${versao}. Gerado por montar.mjs: edite os arquivos em fonte/. */\n(()=>{\n${t}\n})();\n`;
// Trava de segurança: esta ferramenta só lê a tela. Se alguém puser algo que age no jogo ou usa a rede, a montagem para.
for(const r of[/\.click\(\)/,/\.send\(/,/\bfetch\(/,/new WebSocket|WebSocket\.prototype/,/XMLHttpRequest|sendBeacon/,/\.cookie\b/,/MouseEvent\(/]){const m=r.exec(t);if(m){console.error('Proibido:',m[0],'em',t.slice(Math.max(0,m.index-60),m.index+40));process.exit(1)}}
mkdirSync('dist/extensao',{recursive:true});cpSync('extensao','dist/extensao',{recursive:true});
writeFileSync('dist/extensao/painel.js',t);writeFileSync('dist/painel-console.js',t);console.log('Pronto:',Math.round(t.length/1024),'KB, versão',versao);
