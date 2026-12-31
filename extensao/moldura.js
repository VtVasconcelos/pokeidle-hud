// Página de fora do Multi: copia as cores do tema do painel (de qualquer conta aberta) para a moldura e soma o que elas conseguiram. Só lê; não clica nem envia nada.
const COR={f:'fundo',c:'card',t:'txt',d:'dim',a:'xp'};let ant='';
const pinta=()=>{for(const q of document.querySelectorAll('.mt-quadro iframe')){let e;try{e=q.contentDocument?.querySelector('#pkp,#pjm')}catch{}if(!e)continue;
  const s=q.contentWindow.getComputedStyle(e),v=k=>s.getPropertyValue('--p-'+k).trim();if(!v('card')||!v('txt'))continue;
  const o=Object.entries(COR).map(([k,n])=>[k,v(n)]),j=o.join();if(j===ant)return;ant=j;
  for(const[k,c]of o)if(c)document.body.style.setProperty('--m-'+k,c);
  document.body.style.setProperty('--m-l',`color-mix(in srgb,${v('dim')} 32%,${v('card')})`);document.body.style.setProperty('--m-at',v('card'));
  try{localStorage.setItem('pj-multi-cor',JSON.stringify({...Object.fromEntries(o.filter(a=>a[1])),l:`color-mix(in srgb,${v('dim')} 32%,${v('card')})`,at:v('card')}))}catch{}return}};
// ---------- Total das contas abertas na barra de cima: shiny e raros de Outland. Cada conta escreve o seu; aqui só soma. ----------
const IT=[['Token','Boss Token','boss-token'],['Chave','Fragmento de Chave','fragmento-chave'],['Shiny Stone','Fragmento de Shiny Stone','fragmento-shiny-stone'],['Bicicleta','Fragmento de Bicicleta','fragmento-bicicleta'],['Osso','Osso do Sacrifício','rare-bone']];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},nu=v=>Number.isFinite(+v)?+v:0,pt=v=>nu(v).toLocaleString('pt-BR',{maximumFractionDigits:0}),dt=t=>t?new Date(t).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}):'';
let caixa=null,antF='';
// Zerar: guarda quanto cada conta tinha na hora do clique e mostra só o que veio depois. O histórico das contas não muda. Por 10 s dá para desfazer.
const CZ='pj-multi-zero',leZ=()=>{try{const z=JSON.parse(localStorage.getItem(CZ)||'null');return z&&z.t&&z.v&&typeof z.v==='object'?z:null}catch{return null}},poeZ=z=>{try{z?localStorage.setItem(CZ,JSON.stringify(z)):localStorage.removeItem(CZ)}catch{}};let desf=null,bruto=[];
const base=a=>({sv:nu(a.sv),sp:nu(a.sp),i:IT.map((_,k)=>nu(a.i[k]))}),desde=t=>new Date(t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
const zera=()=>{const z=leZ();desf={z,ate:Date.now()+1e4};poeZ({t:Date.now(),v:{...(z?.v||{}),...Object.fromEntries(bruto.map(a=>[a.c,base(a)]))}});farm();cabe();setTimeout(()=>{farm();cabe()},10100)},desfaz=()=>{if(desf)poeZ(desf.z);desf=null;farm();cabe()};
const desconta=L=>{const z=leZ();if(!z)return L;let mudou=false;const R=L.map(a=>{const n=base(a);let b=z.v[a.c];
    if(!b||!Array.isArray(b.i)){b=z.v[a.c]=n;mudou=true}
    const m={sv:Math.min(nu(b.sv),n.sv),sp:Math.min(nu(b.sp),n.sp),i:n.i.map((v,k)=>Math.min(nu(b.i[k]),v))};if(JSON.stringify(m)!==JSON.stringify(b)){z.v[a.c]=m;mudou=true}
    const i=n.i.map((v,k)=>v-m.i[k]);return{...a,sv:n.sv-m.sv,sp:n.sp-m.sp,i,g:Array.isArray(a.pg)?i.reduce((s,v,k)=>s+v*nu(a.pg[k]),0):0,sde:z.t,ode:z.t,z:z.t}});if(mudou)poeZ(z);return R};
const farm=()=>{let L=[];for(const q of document.querySelectorAll('.mt-quadro iframe'))try{const o=JSON.parse(q.contentDocument.documentElement.dataset.pjmFarm||'null');if(o&&typeof o.c==='string'&&Array.isArray(o.i)&&!L.some(a=>a.c===o.c))L.push(o)}catch{}
  bruto=L;L=desconta(L);if(desf&&Date.now()>=desf.ate)desf=null;
  const j=JSON.stringify(L)+!!desf,pai=document.querySelector('.mt-barra'),eco=pai?.querySelector('.mt-economia');if(!pai||!eco||j===antF&&caixa?.isConnected)return;antF=j;caixa?.remove();caixa=null;if(!L.length)return;
  const so=f=>L.reduce((s,a)=>s+nu(f(a)),0),n=L.length,ct=n===1?'1 conta aberta':`${n} contas abertas`,min=k=>Math.min(...L.map(a=>nu(a[k])).filter(Boolean)),de=k=>Number.isFinite(min(k))?`, desde ${L[0].z?desde(L[0].z):dt(min(k))}`:'';
  caixa=el('div');caixa.id='pjf';
  const gr=(nome,dica,itens)=>{const g=el('div','gr');g.title=dica;g.append(el('b','no',nome));for(const[ic,v,t,rot]of itens){const s=el('span','it'+(ic?' im':'')+(v?'':' ze'));if(ic){const i=el('img');i.src=`/img/itens/${ic}.png`;i.alt='';i.onerror=()=>{i.remove();s.classList.remove('im')};s.append(i)}s.append(el('b','',pt(v)),el('i','',t));g.append(s)}caixa.append(g)};
  gr('Shiny',`Shiny nas ${ct}${de('sde')}\n`+L.map(a=>`${a.c}: ${pt(a.sv)} vistos, ${pt(a.sp)} pegos`).join('\n'),[[null,so(a=>a.sv),so(a=>a.sv)===1?'visto':'vistos'],[null,so(a=>a.sp),so(a=>a.sp)===1?'pego':'pegos']]);
  gr('Outland',`Raros de Outland nas ${ct}${de('ode')}\n`+L.map(a=>{const t=IT.map((k,i)=>a.i[i]?`${pt(a.i[i])} ${k[1]}`:'').filter(Boolean).join(', ');return`${a.c}: ${t||'nenhum ainda'}`}).join('\n')+`\nVendendo tudo, você recebe perto de ${pt(so(a=>a.g))} gemas`,IT.map((k,i)=>[k[2],so(a=>a.i[i]),k[0],k[1]]));
  const g=el('span','ge');g.append('≈ ',el('b','',pt(so(a=>a.g))),' gemas');caixa.lastChild.append(g);
  const bz=el('button','zr');bz.type='button';if(desf){bz.textContent='Desfazer';bz.title='Voltar a contagem que estava antes'}else{bz.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3a5 5 0 1 1-4.6 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8.6.4v5.2L4.9 3z" fill="currentColor"/></svg>';bz.title='Zerar a contagem de shiny e Outland\nPassa a contar a partir de agora, nas contas abertas. O histórico do painel não muda.';bz.setAttribute('aria-label','Zerar a contagem de shiny e Outland')}
  bz.onclick=()=>desf?desfaz():zera();caixa.append(bz);pai.insertBefore(caixa,eco)};
// Nome dos itens só quando cabe; sem espaço, fica o ícone (o nome aparece ao passar o mouse).
const cabe=()=>{if(!caixa)return;caixa.classList.remove('ic');if(caixa.scrollWidth>caixa.clientWidth+1)caixa.classList.add('ic')};addEventListener('resize',cabe);
// ---------- Alfinete: fixa ou solta a barra de cima. Só muda a aparência desta página; a escolha fica neste navegador. ----------
const CB='pj-multi-barra',lb=()=>{try{return localStorage.getItem(CB)==='solta'}catch{return false}};let bp=null,zb=null,tb=0;
const ve=(v,ms=0)=>{clearTimeout(tb);tb=setTimeout(()=>document.querySelector('.mt-barra')?.classList.toggle('pj-ve',v),ms)};
const poeB=()=>{const so=lb();document.body.classList.toggle('pj-solta',so);if(bp){bp.setAttribute('aria-pressed',String(!so));bp.title=so?'Fixar a barra: ela fica sempre na tela':'Soltar a barra: ela some quando o mouse sai';bp.setAttribute('aria-label',bp.title)}};
const alfinete=()=>{const b=document.querySelector('.mt-barra');if(!b||bp?.isConnected)return;
  bp=el('button','mt-bt');bp.id='pjb';bp.type='button';bp.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 1h6v2h-1v4l2 2v2H9v4H7v-4H4V9l2-2V3H5z"/></svg>';
  bp.onclick=()=>{try{localStorage.setItem(CB,lb()?'fixa':'solta')}catch{}bp.blur();poeB();ve(true)};b.append(bp);
  if(!zb){zb=el('div');zb.id='pjz';zb.title='Mostrar a barra do Multi';zb.onmouseenter=zb.onclick=()=>ve(true);document.body.append(zb)}
  b.addEventListener('mouseenter',()=>ve(true));b.addEventListener('mouseleave',()=>ve(false,400));poeB()};
const roda=()=>{if(!document.hidden){alfinete();pinta();farm();cabe()}};setInterval(roda,1500);roda();
