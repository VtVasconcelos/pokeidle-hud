// Confere a permissão de envio, sem rede: node testes/envio.mjs
import {readFileSync as le} from 'node:fs';import assert from 'node:assert/strict';
const roda=async(guardado,banco,fichas,git='v0.0.1',loja)=>{
  const st={...guardado},pedidos=[],cota=[];let ouve,recebe,selo,gits=0;const win={};
  const chrome={action:{setBadgeText:async({text})=>{selo=text}},runtime:{id:'x',getManifest:()=>({version:'0.9.0',update_url:loja}),onInstalled:{addListener(){}},onMessage:{addListener:f=>recebe=f},sendMessage:m=>new Promise(r=>{if(recebe(m,{id:'x'},r)!==true)r()})},storage:{local:{get:async()=>({...st}),set:async o=>{Object.assign(st,o)}}}};
  new Function('chrome','fetch','BANCO',le('extensao/fundo.js','utf8').replace(/^import.*$/m,''))(chrome,async(u,o)=>{if(/api\.github/.test(u)){gits++;assert.equal(o.credentials,'omit');return{ok:true,json:async()=>({tag_name:git})}}if(!o.body){cota.push([u,o]);return{ok:true,json:async()=>({USDBRL:{bid:'5.68'}})}}pedidos.push(JSON.parse(o.body));return{ok:true}},banco);
  const local={};new Function('chrome','window','location','addEventListener','setInterval','localStorage','setTimeout',le('extensao/ponte.js','utf8'))(chrome,win,{origin:'o'},(t,f)=>ouve=f,()=>{},{setItem:(k,v)=>local[k]=v},()=>{});
  for(const f of fichas){await ouve({source:win,origin:'o',data:{guiaPokeidle:'ficha',ficha:f}});await new Promise(r=>setTimeout(r,5))}const nova=await chrome.runtime.sendMessage({versao:1});await chrome.runtime.sendMessage({versao:1});return{pedidos,st,cota,local,nova,selo,gits}};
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
console.log('envio e versão: tudo certo');
