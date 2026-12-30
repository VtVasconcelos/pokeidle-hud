// Confere a permissão de envio, sem rede: node testes/envio.mjs
import {readFileSync as le} from 'node:fs';import assert from 'node:assert/strict';import {createHash,pbkdf2Sync} from 'node:crypto';
const roda=async(guardado,banco,fichas,git='v0.0.1',loja,op={})=>{
  const st={...guardado},pedidos=[],chamadas=[],cota=[];let ouve,recebe,selo,gits=0;const win={};
  const chrome={action:{setBadgeText:async({text})=>{selo=text}},runtime:{id:'x',getManifest:()=>({version:'0.9.0',update_url:loja}),onInstalled:{addListener(){}},onMessage:{addListener:f=>recebe=f},sendMessage:m=>new Promise(r=>{if(recebe(m,{id:'x'},r)!==true)r()})},storage:{local:{get:async()=>({...st}),set:async o=>{Object.assign(st,o)},remove:async l=>{for(const k of[l].flat())delete st[k]}}}};
  new Function('chrome','fetch','BANCO',le('extensao/fundo.js','utf8').replace(/^import.*$/m,''))(chrome,async(u,o)=>{if(/api\.github/.test(u)){gits++;assert.equal(o.credentials,'omit');return{ok:true,json:async()=>({tag_name:git})}}if(!o.body){cota.push([u,o]);return{ok:true,json:async()=>({USDBRL:{bid:'5.68'}})}}assert.equal(o.credentials,'omit');const c=JSON.parse(o.body),rota=u.split('/rest/v1/')[1];if(rota==='fichas')pedidos.push(c);else chamadas.push([rota,c]);return{ok:!op.falha,json:async()=>3}},banco);
  const local={};new Function('chrome','window','location','addEventListener','setInterval','localStorage','setTimeout','document','top',le('extensao/ponte.js','utf8'))(chrome,win,{origin:'o'},(t,f)=>ouve=f,()=>{},{setItem:(k,v)=>local[k]=v},()=>{},{querySelector:s=>s==='#tr-nick'?{textContent:op.nome??'Fulano_1'}:null},win);
  // Item com .pokemon é equipe; o resto é ficha. "apaga" é o botão do ícone.
  let apagou;for(const f of fichas){if(f==='apaga')apagou=await chrome.runtime.sendMessage({apaga:1});else await ouve({source:win,origin:'o',data:f.pokemon?{pokeidleHud:'equipe',equipe:f}:{pokeidleHud:'ficha',ficha:f}});await new Promise(r=>setTimeout(r,op.espera??5))}const nova=await chrome.runtime.sendMessage({versao:1});await chrome.runtime.sendMessage({versao:1});return{pedidos,chamadas,apagou,st,cota,local,nova,selo,gits}};
const F={id:123456,especie:'slowking',nivel:10,iv:[1,2,3,4,5,6],qualidade:1.5,potencia:2,shiny:false},B={url:'https://exemplo.invalid',chave:'k'};
assert.equal((await roda({},B,[F])).pedidos.length,0,'sem marcar não envia');
assert.equal((await roda({enviar:false},B,[F])).pedidos.length,0,'desligado não envia');
assert.equal((await roda({enviar:true},{url:'',chave:''},[F])).pedidos.length,0,'sem banco não envia');
const r=await roda({enviar:true},B,[{...F,nick:'segredo'},F,{...F,nivel:11},{...F,iv:[1]}]);
assert.equal(r.pedidos.length,2,'repetida e inválida não vão');assert.deepEqual(Object.keys(r.pedidos[0]).sort(),['especie','iv','nivel','pokemon_id','potencia','qualidade','shiny'],'só os campos combinados');
const d=await roda({},B,[F]);assert.equal(d.cota.length,1,'um pedido de cotação');assert.equal(d.cota[0][1].credentials,'omit');assert.equal(d.local['pkp-dolar'],'5.68');
assert.equal((await roda({dolar:{v:5.5,t:Date.now()}},B,[F])).cota.length,0,'menos de uma hora: não pede de novo');
const v=await roda({},B,[],'v0.10.0');assert.equal(v.nova,'0.10.0','avisa versão nova');assert.equal(v.selo,'novo');assert.equal(v.gits,1,'pergunta uma vez por dia');
assert.equal((await roda({},B,[],'v0.9.0')).nova,null,'mesma versão: sem aviso');assert.equal((await roda({},B,[],'<b>x')).nova,null,'resposta estranha: sem aviso');
const l=await roda({},B,[],'v0.10.0','https://loja');assert.equal(l.nova,null,'pela loja: sem aviso');assert.equal(l.gits,0,'pela loja: não pergunta ao GitHub');
// Dono e equipe: opção separada. A conta do código é lenta, por isso a espera maior.
const L={espera:900},P=n=>({id:n,especie:'slowking',mega:false,tipos:['WATER','PSYCHIC'],nivel:10,qualidade:1.5,potencia:2,shiny:false,golpe:null}),EQ={pokemon:[P(1),{...P(2),golpe:{tipo:'WATER'}}]},MEU={...F,minha:true},V=(g,f,o=L)=>roda(g,B,f,undefined,undefined,o);
const nada=await V({},[MEU,EQ]);assert.equal(nada.pedidos.length+nada.chamadas.length,0,'sem marcar: nem ficha nem equipe');assert.ok(!nada.st.segredo&&!nada.st.codigos,'sem marcar: nem segredo nem código');
const velho=await V({enviar:true},[MEU,EQ]);assert.equal(velho.chamadas.length,0,'aviso antigo: sem equipe');assert.deepEqual(Object.keys(velho.pedidos[0]).sort(),['especie','iv','nivel','pokemon_id','potencia','qualidade','shiny'],'aviso antigo: sem código nem chave');
const so1=await V({enviar:true,aviso:2},[MEU,EQ]);assert.equal(so1.chamadas.length,0,'só a opção 1: sem equipe');assert.ok(so1.pedidos[0].chave&&!('treinador'in so1.pedidos[0]),'só a opção 1: dá para apagar, sem dono');
const so2=await V({ligar:true,aviso:2},[MEU,EQ]);assert.equal(so2.pedidos.length,0,'só a opção 2: sem fichas');assert.equal(so2.chamadas.length,1);
const DOIS={enviar:true,ligar:true,aviso:2},t=await V(DOIS,[MEU,{...F,id:9,minha:false},{...F,id:10},EQ]);
const cod=pbkdf2Sync('fulano_1','pokeidle-hud/1',600000,16,'sha256').toString('hex');
assert.equal(t.pedidos[0].treinador,cod,'o código é recalculável pelo nome');assert.ok(!('treinador'in t.pedidos[1])&&!('treinador'in t.pedidos[2]),'pokémon de outra pessoa ou na dúvida: sem dono');
assert.ok(!/fulano/i.test(JSON.stringify([t.pedidos,t.chamadas])),'o nome nunca vai');assert.ok(!JSON.stringify([t.pedidos,t.chamadas]).includes(t.st.segredo),'o segredo guardado nunca vai');
assert.notEqual(t.pedidos[0].chave,t.pedidos[1].chave,'chave do dono e das fichas sem dono são diferentes');
assert.equal(t.chamadas[0][0],'rpc/guarda_equipe');assert.equal(createHash('sha256').update(t.chamadas[0][1].p_segredo).digest('hex'),t.pedidos[0].chave,'ficha e equipe apagam com o mesmo segredo');
assert.equal((await V(DOIS,[EQ],{...L,nome:''})).chamadas.length,0,'sem nome na tela: sem equipe');
assert.equal((await V(DOIS,[{pokemon:[{...P(1),nivel:'x'}]},{pokemon:[1,2,3,4,5,6].map(P)}])).chamadas.length,0,'equipe inválida não vai');
// Substitui: mesma chave, versão nova; o que só a ficha mostra continua valendo.
const st=t.st,k=Object.keys(st.equipes)[0],RICO={pokemon:[{...P(1),iv:[1,2,3,4,5,6],refino:[0,0,1,0,0],apelido:'segredo'},{...P(2),golpe:{tipo:'WATER',fisico:true,inicial:false}}],tabuleiro:[[1,4],[2,20]]},passa=m=>({...st,equipes:{[k]:{...st.equipes[k],t:Date.now()-m}}});
assert.equal((await V(passa(0),[RICO])).chamadas.length,0,'menos de um minuto: espera');
const s1=await V(passa(7e4),[RICO]);assert.equal(s1.chamadas.length,1,'mudou: substitui');assert.equal(s1.chamadas[0][1].p_segredo,t.chamadas[0][1].p_segredo,'com o mesmo segredo');assert.ok(!/apelido/.test(JSON.stringify(s1.chamadas)),'só os campos combinados');
const e1=s1.st.equipes[k].equipe,depois=(m,e)=>V({...s1.st,equipes:{[k]:{t:Date.now()-m,equipe:e1}}},[e]),SOBE={pokemon:[{...P(1),nivel:11},{...P(2),golpe:{tipo:'WATER'}}]};
assert.equal((await depois(7e4,SOBE)).chamadas.length,0,'só o nível mudou: espera 30 minutos');
const s2=(await depois(19e5,SOBE)).chamadas[0][1].p_equipe;assert.deepEqual([s2.pokemon[0].nivel,s2.pokemon[0].iv,s2.pokemon[0].refino,s2.pokemon[1].golpe.fisico,s2.tabuleiro],[11,[1,2,3,4,5,6],[0,0,1,0,0],true,[[1,4],[2,20]]]);
assert.equal((await depois(19e5,EQ)).chamadas.length,0,'igual: não manda de novo');
// Apagar: desliga, apaga por todas as chaves e esquece o segredo. Se falhar, guarda o segredo para tentar de novo.
const ap=await V(st,['apaga',{...MEU,nivel:99},EQ]);assert.deepEqual(ap.chamadas.map(c=>c[0]),['rpc/apaga_dados','rpc/apaga_dados']);assert.equal(ap.apagou.n,6);assert.ok(ap.chamadas.some(c=>c[1].p_segredo===t.chamadas[0][1].p_segredo));assert.equal(ap.pedidos.length,0,'depois de apagar não envia');assert.ok(!ap.st.segredo&&!ap.st.equipes&&!ap.st.codigos&&ap.st.enviar===false&&ap.st.ligar===false);
const fa=await V(st,['apaga'],{...L,falha:true});assert.equal(fa.apagou,null);assert.equal(fa.st.segredo,st.segredo);assert.equal(fa.st.ligar,false);
console.log('envio e versão: tudo certo');
