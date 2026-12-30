// Acha nome usado sem existir no código (erro que só aparece quando aquela parte roda): npm install && node testes/nomes.mjs
import {readFileSync as le} from 'node:fs';import {ESLint} from 'eslint';import globals from 'globals';
const arquivos=process.argv.slice(2);if(!arquivos.length)arquivos.push('dist/extensao/painel.js','extensao/fundo.js','extensao/ponte.js');
let erros=0;
for(const a of arquivos){const t=le(a,'utf8'),l=new ESLint({overrideConfigFile:true,overrideConfig:[{languageOptions:{sourceType:/^import\s/m.test(t)?'module':'script',ecmaVersion:2025,globals:{...globals.browser,...globals.webextensions}},linterOptions:{reportUnusedDisableDirectives:'off'},rules:{'no-undef':'error'}}]});
 for(const m of(await l.lintText(t))[0].messages){erros++;console.error(`${a}:${m.line}:${m.column} ${m.message}`)}}
if(erros)process.exit(1);console.log('ok: nenhum nome sem definição em',arquivos.join(', '));
