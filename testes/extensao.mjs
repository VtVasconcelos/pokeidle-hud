// Confere o dólar, o aviso de versão e que nada é enviado, sem rede: node testes/extensao.mjs
import {readFileSync as le} from 'node:fs';import assert from 'node:assert/strict';
const roda=async(guardado={},git='v0.0.1',loja)=>{
  const st={...guardado},rede=[],ouvintes=[];let recebe,selo;const win={postMessage(){}},local={};
  const chrome={action:{setBadgeText:async({text})=>{selo=text}},runtime:{id:'x',getManifest:()=>({version:'0.9.0',update_url:loja}),onMessage:{addListener:f=>recebe=f},sendMessage:m=>new Promise(r=>{if(recebe(m,{id:'x'},r)!==true)r()})},storage:{local:{get:async()=>({...st}),set:async o=>{Object.assign(st,o)},remove:async l=>{for(const k of[l].flat())delete st[k]}}}};
  new Function('chrome','fetch',le('extensao/fundo.js','utf8'))(chrome,async(u,o={})=>{rede.push(u);assert.ok(!o.body&&!o.method,'nenhum pedido leva dados');assert.equal(o.credentials,'omit');return{ok:true,json:async()=>/api\.github/.test(u)?{tag_name:git}:{USDBRL:{bid:'5.68'}}}});
  new Function('chrome','window','location','addEventListener','setInterval','localStorage','setTimeout','document','top',le('extensao/ponte.js','utf8'))(chrome,win,{origin:'o',pathname:'/'},(t,f)=>ouvintes.push(f),()=>{},{setItem:(k,v)=>local[k]=v},()=>{},{querySelector:()=>({textContent:'Fulano_1'})},win);
  const antes=rede.length;for(const f of ouvintes)for(const pokeidleHud of['ficha','equipe'])await f({source:win,origin:'o',data:{pokeidleHud,ficha:{id:1},equipe:{pokemon:[{id:1}]}}});
  await new Promise(r=>setTimeout(r,5));const nova=await chrome.runtime.sendMessage({versao:1});await chrome.runtime.sendMessage({versao:1});
  assert.ok(rede.every(u=>u==='https://economia.awesomeapi.com.br/json/last/USD-BRL'||u==='https://api.github.com/repos/VtVasconcelos/pokeidle-hud/releases/latest'),'só os dois endereços públicos');
  return{st,local,nova,selo,dolar:rede.filter(u=>/awesome/.test(u)).length,gits:rede.filter(u=>/github/.test(u)).length}};
// Quem tinha ligado o envio numa versão antiga também não envia mais nada.
for(const g of[{},{enviar:true,ligar:true,aviso:2,perguntou:true}]){const d=await roda(g);assert.equal(d.dolar,1);assert.equal(d.local['pkp-dolar'],'5.68')}
assert.equal((await roda({dolar:{v:5.5,t:Date.now()}})).dolar,0,'menos de uma hora: não pede de novo');
const v=await roda({},'v0.10.0');assert.equal(v.nova,'0.10.0');assert.equal(v.selo,'novo');assert.equal(v.gits,1,'pergunta uma vez por dia');
assert.equal((await roda({},'v0.9.0')).nova,null);assert.equal((await roda({},'<b>x')).nova,null);
const l=await roda({},'v0.10.0','https://loja');assert.equal(l.nova,null);assert.equal(l.gits,0,'pela loja: não pergunta ao GitHub');
const m=JSON.parse(le('extensao/manifest.json','utf8'));assert.deepEqual(m.permissions,['storage']);assert.ok(!m.host_permissions);
console.log('extensão: tudo certo, nada é enviado');
