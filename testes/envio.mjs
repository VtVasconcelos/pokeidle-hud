// Confere a permissão de envio, sem rede: node testes/envio.mjs
import {readFileSync as le} from 'node:fs';import assert from 'node:assert/strict';
const roda=async(guardado,banco,fichas)=>{
  const st={...guardado},pedidos=[],cota=[];let ouve,recebe;const win={};
  const chrome={runtime:{id:'x',onInstalled:{addListener(){}},onMessage:{addListener:f=>recebe=f},sendMessage:m=>new Promise(r=>{if(recebe(m,{id:'x'},r)!==true)r()})},storage:{local:{get:async()=>({...st}),set:async o=>{Object.assign(st,o)}}}};
  new Function('chrome','fetch','BANCO',le('extensao/fundo.js','utf8').replace(/^import.*$/m,''))(chrome,async(u,o)=>{if(!o.body){cota.push([u,o]);return{ok:true,json:async()=>({USDBRL:{bid:'5.68'}})}}pedidos.push(JSON.parse(o.body));return{ok:true}},banco);
  const local={};new Function('chrome','window','location','addEventListener','setInterval','localStorage',le('extensao/ponte.js','utf8'))(chrome,win,{origin:'o'},(t,f)=>ouve=f,()=>{},{setItem:(k,v)=>local[k]=v});
  for(const f of fichas){await ouve({source:win,origin:'o',data:{guiaPokeidle:'ficha',ficha:f}});await new Promise(r=>setTimeout(r,5))}return{pedidos,st,cota,local}};
const F={id:123456,especie:'slowking',nivel:10,iv:[1,2,3,4,5,6],qualidade:1.5,potencia:2,shiny:false},B={url:'https://exemplo.invalid',chave:'k'};
assert.equal((await roda({},B,[F])).pedidos.length,0,'sem marcar não envia');
assert.equal((await roda({enviar:false},B,[F])).pedidos.length,0,'desligado não envia');
assert.equal((await roda({enviar:true},{url:'',chave:''},[F])).pedidos.length,0,'sem banco não envia');
const r=await roda({enviar:true},B,[{...F,nick:'segredo'},F,{...F,nivel:11},{...F,iv:[1]}]);
assert.equal(r.pedidos.length,2,'repetida e inválida não vão');assert.deepEqual(Object.keys(r.pedidos[0]).sort(),['especie','iv','nivel','pokemon_id','potencia','qualidade','shiny'],'só os campos combinados');
const d=await roda({},B,[F]);assert.equal(d.cota.length,1,'um pedido de cotação');assert.equal(d.cota[0][1].credentials,'omit');assert.equal(d.local['pkp-dolar'],'5.68');
assert.equal((await roda({dolar:{v:5.5,t:Date.now()}},B,[F])).cota.length,0,'menos de uma hora: não pede de novo');
console.log('envio: tudo certo');
