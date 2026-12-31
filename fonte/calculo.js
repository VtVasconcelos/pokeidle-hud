AMB.__avulso=(()=>{
  const DD=__DADOS__,VERSAO='30/12/2026';
  const js=s=>{try{return JSON.parse(s)}catch{return null}},dorme=ms=>new Promise(r=>setTimeout(r,ms)),ler=(k,d)=>js(localStorage.getItem('pkp-'+k+':'+quem()))??d,grava=(k,v)=>{const c=quem();if(c)try{localStorage.setItem('pkp-'+k+':'+c,JSON.stringify(v))}catch{}};
  const REG='kanto johto hoenn sinnoh unova kalos alola galar paldea outland'.split(' '),TP=Object.keys(DD.t),BIKE=[['1','Sem bicicleta',null],['1.4','Comum','comum'],['1.48','Incomum','incomum'],['1.64','Rara','rara'],['1.8','Mítica','mitica'],['2','Lendária','lendaria']];
  const OUT=[[150,1],[500,1.1],[750,1.15],[1000,1.25],[1250,1.3],[1500,1.5],[1800,1.65],[2000,1.85],[2250,2],[2500,2.15],[3000,2.3],[3250,2.45],[3500,2.6],[4000,2.75],[5000,3],[6000,3.25],[7000,3.5],[8000,3.75],[10000,4],[11000,4.25],[12000,4.5],[14000,5],[15000,5.25],[17000,6],[19000,6.5],[21000,7],[24000,7.5],[28000,8],[32000,8.5],[36000,9],[38000,9.5],[40000,10],[41000,10.5],[43000,11],[45000,12],[48000,13],[52000,14],[58000,16],[60000,17],[65000,20]];
  const cfg=()=>({bike:'',...ler('cfg',{})}),num=t=>Number(String(t).replace(/\./g,'').replace(',','.'))||0;
  let vivo=true,rc=0;
  const esp={};for(const s of Object.values(DD.s))esp[s[0]]??=[s[1],s[2]];const mov=n=>DD.m[n]?.[0]?.split(',').map(a=>{const m=/^(\d+)([SF])(\d+)$/.exec(a);return[TP[+m[1]],m[2],+m[3]]});
  const ficha=()=>{const z=document.querySelector('#ativo-card .ativo-info'),T=s=>z?.querySelector(s)?.textContent||'',p=js(__lerPainel())||{},nome=p.pk||'',tps=[...(z?.querySelectorAll('.ativo-sub .tipo')||[])].map(e=>e.textContent.trim().toUpperCase()).filter(t=>TP.includes(t)),igual=n=>DD.m[n]?.[2]?.length===tps.length&&DD.m[n][2].every(t=>tps.includes(t)),ch=DD.m[nome+' 2']&&!igual(nome)&&igual(nome+' 2')?nome+' 2':nome,e=esp[ch]||DD.m[ch]?.slice(1),g=mov(ch);if(!z||!nome)return null;
    return{p,nome,ok:!!(e&&g),pk:e&&g&&{m:(p.sh?3:1)*(DD.l.includes(ch)?4:1),b:e[0],t:e[1],g,iv:Math.min(32,num(T('.pk-selo-iv').replace(/^\D+/,''))/6)||16,q:num(T('.pk-selo-q').replace(/^\D+/,''))||1,p:num((/P(\d)/.exec(T('.cm-pot'))||[])[1])||1}}};
  const prazos=()=>{const ag=Date.now(),q=s=>document.querySelector(s),H=s=>{const m=/(?:(\d+)\s*d)?\s*(?:(\d+)\s*h)?\s*(?:(\d+)\s*m)?\s*$/.exec(String(s||'').trim());return m&&(m[1]||m[2]||m[3])?ag+((+m[1]||0)*24+(+m[2]||0)+(+m[3]||0)/60)*36e5:null},
      data=s=>{const m=/(\d\d)\/(\d\d)(?:\/(\d{4}))?,? (\d\d):(\d\d)/.exec(s||'');if(!m)return null;let a=+m[3]||new Date().getFullYear(),t=+new Date(a,m[2]-1,m[1],m[4],m[5]);return!m[3]&&t<ag-864e5?+new Date(a+1,m[2]-1,m[1],m[4],m[5]):t},T=c=>q('.tr-ativo.'+c)?.title,
      F={vip:()=>data(T('vip')),guildBoost:()=>data(T('guild-boost')),sacrificio:()=>data(T('sac-ativo')),guild:()=>{const m=/em ([^)]*)\)/.exec(T('guild-boss')||'');return m?H(m[1]):null},boostXp:()=>H((q('.tr-ativo.boost-xp')?.textContent||'').replace(/^\D+/,'')),twitch:()=>+q('.tr-ativo.twitch')?.dataset.twFim||null,kick:()=>+q('.tr-ativo.kick')?.dataset.kkFim||null,evento:()=>{const m=/(\d+):(\d\d):(\d\d)/.exec(q('#evento-faixa')?.textContent||'');return m?ag+(+m[1]*3600+ +m[2]*60+ +m[3])*1e3:null}};
    return[...document.querySelectorAll('.bxp .bxp-f.on')].filter(e=>e.dataset.f!=='boostPokexp').map(e=>{const m=/^(.*?):.*?\+([\d.,]+)%/.exec(e.title);return m&&[F[e.dataset.f]?.()??null,1+num(m[2])/100,`${m[1]} +${m[2]}%`]}).filter(Boolean)};
  let chave='',FE={},CA=null,CV=null,erroC='',conta1=0;const op=(a,p)=>({bike:+cfg().bike||1,dia:a.dia,shield:a.shield,nv:p.pn||p.tn});
  const achaCaca=a=>{const n=(a.caca||'').split(' · ')[0],nv=num((/([\d.]+)$/.exec(a.caca||'')||[])[1]||'');return DD.h.find(h=>h[1]!=='outland'&&h[0]===n&&(!nv||h[2]===nv))},xpHora=p=>js(E?.estado()||'null')?.porHora10min?.xpTreinador||(p.c?.ms>3e5?p.c.xpTreinador*36e5/p.c.ms:0);
  const usa=f=>Calc.usar(DD,f.pk);
  const calcula=async()=>{const f=ficha();if(!f||!f.p.tn)return;const a=js(J.estado()),p=f.p,xh=xpHora(p),dg=Math.max(5,p.tn*.04),ch=[quem(),p.tn/dg|0,((p.pn||0)/Math.max(3,Math.min(dg,(p.pn||0)*.1))|0),f.nome,f.pk?.m,f.pk?.t,f.pk?.iv,f.pk?.q,f.pk?.p,a.dia,a.shield,p.total,cfg().bike,!!xh,a.caca,Date.now()/18e5|0,AMB.__pkp?.foco?.()==='ouro'].join();if(ch===chave)return;chave=ch;const eu=++conta1;
    if(!f.ok){CA=null;CV=null;erroC=f.nome+' não está nos dados: sem estimativa de caça';AMB.__pkp?.cacas(null);alimenta();return}erroC='';
    const X=Calc.xpTotal,nivelDe=x=>{let a=1,b=2e5;while(a<b){const m=a+b+1>>1;X(m)<=x?a=m:b=m-1}return a},xt0=X(p.tn)+(p.tx||0),pk0=X(p.pn||p.tn)+(p.px||0),pkN=xt=>nivelDe(pk0+Math.max(0,xt-xt0));
    const o=op(a,p),aq=achaCaca(a);let kx=1;if(xh&&aq){usa(f);const v=Calc.calcular(aq,p.tn,o);if(v)kx=Math.min(1.4,Math.max(.6,xh/(v.xp*(p.total||1)*.95)))}
    const M=(p.total||1)*.95*kx,L=[];let t=performance.now();const respira=async()=>{if(performance.now()-t>14){await dorme(document.hidden?0:25);t=performance.now()}return vivo&&eu===conta1};
    const q4=v=>+v.toPrecision(4),linha=(h,r)=>[h[0],REG.indexOf(h[1]),h[2],r?q4(r.xp*M/1e4):0,r?q4(r.ouro*.95*kx/1e3):0,DD.s[h[4][0][0]][2].map(x=>TP.indexOf(x)),+(Math.max(...f.pk.t.map(x=>Calc.efet(x,DD.s[h[4][0][0]][2])))>1),h[4][0][0],+!!(r&&r.perde>=.6)];
    const kf=[f.nome,f.pk.m,f.pk.t,f.pk.iv,f.pk.q,f.pk.p,(p.pn||0)/Math.max(3,Math.min(dg,(p.pn||0)*.1))|0,p.tn/dg|0,o.bike].join();if(FE.k!==kf)FE={k:kf,m:new Map()};
    for(const h of DD.h){usa(f);let r;if(h[2]<=p.tn)r=Calc.calcular(h,p.tn,o);else{r=FE.m.get(h);if(r===undefined)FE.m.set(h,r=Calc.calcular(h,h[2],{bike:o.bike,nv:pkN(X(h[2]))}))}L.push(linha(h,r));if(!await respira())return}
    L.sort((x,y)=>x[2]-y[2]||x[0].localeCompare(y[0]));
    if(L.some(h=>h[2]<=p.tn&&h[1]!==9&&h[3]&&!h[8]))for(const h of L)if(h[8])h[3]=h[4]=0;
    const CO=DD.h.filter(h=>h[1]!=='outland'),marcos=[...new Set(CO.map(h=>h[2]))].sort((x,y)=>x-y),rota=[],PZ=prazos(),sabe=PZ.every(b=>b[0]&&b[0]>Date.now())&&Math.abs(PZ.reduce((v,b)=>v*b[1],1)/(p.total||1)-1)<.02,mu=t=>sabe?PZ.reduce((v,b)=>t>=b[0]?v/b[1]:v,M):M;let antes=null,l=p.tn,xt=xt0,q=Date.now(),at=null,n=0;
    const vi=(d=>{const v=new Date(d);v.setUTCHours(21,0,0,0);return+v>d?+v:+v+864e5})(q),gz=(h,l,k)=>{const A=Calc.calcular(h,l,{...o,nv:k}),B=Calc.calcular(h,l,{bike:o.bike,nv:k});return A?.xp>0&&B?.xp>0?A.xp/B.xp:1},anda=(t,xp,r,z)=>{if(t>=vi)return t+xp/r*36e5;const f=t+xp/(r*z)*36e5;return f<=vi?f:vi+(xp-r*z*(vi-t)/36e5)/r*36e5};
    const ini=q,PT=[[l,q]];
    const atrasado=k=>k<l*.7&&l-k>=10;
    while((rota.filter(r=>!r.k).length<=10||atrasado(pkN(xt)))&&q<Date.now()+3.15e10&&n++<150){usa(f);const k=pkN(xt),b={bike:o.bike,nv:k},bb=at?b:{...o,nv:k};
      let m=null,h=null,seg=false;const ve=(z,v)=>{if(!(v?.xp>0))return;const s=v.perde<.6;if(!m||s>seg||s===seg&&v.xp>m.xp){m=v;h=z;seg=s}};
      if(antes)ve(antes,Calc.calcular(antes,l,bb));
      for(const[t,z]of Calc.fila(l,bb)){if(seg&&t<=m.xp)break;if(z!==antes){ve(z,Calc.calcular(z,l,bb));if(!await respira())return;usa(f)}}
      antes=h;
      if(at){const v=Calc.calcular(at.h,l,b);if(v&&v.xp>0&&v.perde<.6&&m&&m.xp<v.xp*1.08){m=v;h=at.h}}
      if(!m)break;
      const md=at?m:Calc.calcular(h,l,b)||m;
      if(!at||h!==at.h){at={h,de:l,k:atrasado(k)?k:0,t0:q,xp:m.xp*M,re:sabe||!rota.length?m.xp*mu(q):null,foi:sabe?PZ.filter(b=>q>=b[0]).sort((a,b)=>a[0]-b[0]).map(b=>b[2]):[],ou:m.ouro*.95*kx};rota.push(at)}const s=l<700?10:l<1500?25:l<3000?50:200;let N=((l*1.03/s|0)+1)*s;const pr=marcos.find(x=>x>l);if(pr)N=Math.min(N,pr);let x1=X(N);if(atrasado(k))x1=Math.min(x1,xt0+X(Math.max(k+3,Math.ceil(k*1.3)))-pk0);{usa(f);const z=rota.length===1||q<vi?gz(at.h,l,k):1;q=anda(q,x1-xt,xh&&rota.length===1&&(n===1||!at.k)?xh*mu(q)/M/z:(at.h===h&&rota.length===1&&n===1?md:m).xp*mu(q),z)}xt=x1;const nl=nivelDe(x1);if(nl>l)PT.push([nl,q]);l=nl;at.ate=l;at.t1=q;if(!await respira())return}
    const k=OUT.filter(x=>x[0]<=p.tn).length,i=Math.max(0,k-3);
    const velha=CA?.conta===quem()&&CA.pk===f.nome?CA:null;CA={...(velha?.rotaOuro?{rotaOuro:velha.rotaOuro,curvaOuro:velha.curvaOuro}:{}),conta:quem(),nv:p.tn,pk:f.nome,dia:a.dia,em:Date.now(),reg:REG,tp:TP,L,rota:rota.slice(0,10).map(r=>[r.h[0],REG.indexOf(r.h[1]),r.h[2],r.de,r.ate,q4(r.xp/1e4),q4(r.ou/1e3),Math.round(r.t0),Math.round(r.t1),DD.s[r.h[4][0][0]][2].map(x=>TP.indexOf(x)),r.re==null?null:q4(r.re/1e4),r.foi,r.k]),out:OUT.map((x,j)=>[j+1,...x]).slice(i,i+10)};
    CV={conta:quem(),L:PT.map(z=>[z[0],...[.93,1,1.15].map(k=>Math.round(ini+(z[1]-ini)*k))])};
    AMB.__pkp?.cacas(CA);alimenta();
    if(AMB.__pkp?.foco?.()!=='ouro')return;
    {const Ro=[],Po=[[p.tn,ini]];let l=p.tn,xt=xt0,q=ini,at=null,n=0;const atr=k=>k<l*.7&&l-k>=10;
      while((Ro.filter(r=>!r.k).length<=10||atr(pkN(xt)))&&q<Date.now()+3.15e10&&n++<150){usa(f);const k=pkN(xt),b={bike:o.bike,nv:k},bb=at?b:{...o,nv:k},h0=at?at.h:aq;
        let m=null,h=null,seg=false;const ve=(z,v)=>{if(!(v?.ouro>0))return;const s=v.perde<.6;if(!m||s>seg||s===seg&&v.ouro>m.ouro){m=v;h=z;seg=s}};
        const v0=h0&&Calc.calcular(h0,l,bb);if(h0)ve(h0,v0);
        for(const[t,z]of Calc.fila(l,bb,{por:'ouro'})){if(seg&&t<=m.ouro)break;if(z!==h0){ve(z,Calc.calcular(z,l,bb));if(!await respira())return;usa(f)}}
        if(v0&&v0.ouro>0&&v0.perde<.6&&m.ouro<v0.ouro*1.08){m=v0;h=h0}
        if(!m)break;
        if(!at||h!==at.h){at={h,de:l,k:atr(k)?k:0,t0:q,xp:m.xp*M,re:sabe||!Ro.length?m.xp*mu(q):null,foi:sabe?PZ.filter(z=>q>=z[0]).sort((a,c)=>a[0]-c[0]).map(z=>z[2]):[],ou:m.ouro*.95*kx};Ro.push(at)}const s=l<700?10:l<1500?25:l<3000?50:200;let N=((l*1.03/s|0)+1)*s;const pr=marcos.find(z=>z>l);if(pr)N=Math.min(N,pr);let x1=X(N);if(atr(k))x1=Math.min(x1,xt0+X(Math.max(k+3,Math.ceil(k*1.3)))-pk0);{usa(f);const z=n===1||q<vi?gz(h,l,k):1;q=anda(q,x1-xt,xh&&n===1&&h===aq?xh*mu(q)/M/z:m.xp*mu(q)/(n===1?z:1),z)}xt=x1;const nl=nivelDe(x1);if(nl>l)Po.push([nl,q]);l=nl;at.ate=l;at.t1=q;if(!await respira())return}
      CA={...CA,rotaOuro:Ro.slice(0,10).map(r=>[r.h[0],REG.indexOf(r.h[1]),r.h[2],r.de,r.ate,q4(r.xp/1e4),q4(r.ou/1e3),Math.round(r.t0),Math.round(r.t1),DD.s[r.h[4][0][0]][2].map(x=>TP.indexOf(x)),r.re==null?null:q4(r.re/1e4),r.foi,r.k]),curvaOuro:Po.map(z=>[z[0],...[.93,1,1.15].map(j=>Math.round(ini+(z[1]-ini)*j))])};
      AMB.__pkp?.cacas(CA);alimenta()}};
  const alimenta=()=>{const p=js(__lerPainel()),c=quem();if(!p?.tn||!c||!AMB.__pkp)return;const X=Calc.xpTotal,xh=xpHora(p),minha=CA&&CA.conta===c?CA:null,ag=Date.now();let cv=CV&&CV.conta===c?CV.L:null;
    if(!cv&&xh){const x0=X(p.tn)+(p.tx||0);cv=[[p.tn,ag,ag,ag]];for(let n=p.tn;cv.length<200;){n+=Math.max(1,Math.round(n*.03));const f=(X(n)-x0)/xh*36e5;if(f>3.15e10)break;cv.push([n,...[.9,1,1.2].map(k=>Math.round(ag+f*k))])}}
    const o=OUT.findIndex(z=>z[0]>p.tn),abertas=minha?minha.L.filter(h=>h[2]<=p.tn&&h[3]&&h[1]!==9).sort((a,b)=>b[3]-a[3]).slice(0,4):[],tipos={};
    for(const n of[p.pk,...abertas.map(h=>h[0]),...(minha?.rota||[]).map(h=>h[0])])if(esp[n])tipos[n]=esp[n][1];
    AMB.__pkp.dados({conta:c,em:ag,meta:o<0?null:{titulo:'Abrir a Outland '+(o+1),alvo:OUT[o][0]},med:!!xh,espera:cv?'':!minha&&!erroC&&!AMB.__pkpErro&&ficha()?'conta':'caca',curva:cv||[],cacas:abertas.map(h=>[`${h[0]} (Nv ${h[2]})`,h[3]*1e4]),tipos,passos:[],vendas:[]})};
  let sel=null,cantoX=false,semEco=0;const visto=s=>!!document.querySelector(s)?.getClientRects().length;const canto=()=>{const eco=visto('#eco-cofre')||visto('#carregando');semEco=eco?0:semEco+1; /* só avisa com o jogo já aberto, e na segunda conferência */if(eco||semEco<2||cantoX||!quem()||document.documentElement.classList.contains('mobile')){sel?.remove();sel=null;return}if(sel?.isConnected)return;sel=document.createElement('div');sel.id='pkp-canto';sel.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:12px;z-index:99;display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:9px;background:#17213a;color:#eef3ff;font:600 13px Barlow,"Segoe UI",sans-serif;box-shadow:0 0 0 1px #2c3c60,0 8px 22px #000a';sel.innerHTML='<span>Para ver o painel, ligue o Modo Economia. </span><button type="button" style="all:unset;cursor:pointer;padding:3px 9px;border-radius:6px;background:#2c3c60" aria-label="Fechar este aviso">×</button>';sel.lastChild.onclick=()=>{cantoX=true;sel?.remove();sel=null};document.body.append(sel)};
  // bicicleta equipada: lida dos cartões da Mochila enquanto ela está aberta
  let rb=null;const olhaBici=()=>{if(document.hidden)return;const L=[...document.querySelectorAll('.bolsa-card[data-chave^="bike"]')].filter(e=>e.getClientRects().length);if(!L.length)return;const e=L.find(e=>e.classList.contains('bolsa-card-bicicleta-eq')),b=e?BIKE.find(b=>b[2]&&e.classList.contains('rar-'+b[2])):BIKE[0];if(b&&cfg().bike!==b[0])A.campo('bike',b[0])};
  const A={versao:VERSAO,cfg,bikes:BIKE.map(b=>b.slice(0,2)),campo(k,x){if(k==='bike'&&BIKE.some(b=>b[0]===x)){grava('cfg',{...cfg(),bike:x});setTimeout(()=>calcula().catch(()=>{}),50)}},
    avisos:()=>[erroC].filter(Boolean),erroCaca:()=>erroC,
    comeca(){rb=setInterval(olhaBici,1e3);rc=setInterval(()=>{canto();if(!document.hidden)calcula().catch(e=>{AMB.__pkpErro=String(e?.stack||e)})},5e3);canto();alimenta();calcula().catch(()=>{})},
    para(){vivo=false;clearInterval(rc);clearInterval(rb);sel?.remove()}};return A})();
