;(()=>{AMB.__acharFim?.();
const q=s=>document.querySelector(s),vis=e=>!!e&&e.getClientRects().length>0,lim=t=>String(t??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(),dig=t=>String(t??'').replace(/\D/g,''),pt=n=>Number(n).toLocaleString('pt-BR');
let A=null,rel=0,ate=0,vazio=0,ult='',rolou='',ver='';
const css=`#pkp-achar{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:14px;max-width:calc(100vw - 24px);box-sizing:border-box;padding:10px 12px 10px 16px;border-radius:12px;background:#1d1524;color:#f3ecf7;border:1px solid #b79ad6;box-shadow:0 10px 30px #000a;font:500 14px/1.3 Barlow,"Segoe UI",sans-serif}#pkp-achar b{font-weight:700}#pkp-achar .q{white-space:nowrap}#pkp-achar .q small{display:block;font-size:12.5px;color:#cdbfd9}#pkp-achar .p{font-size:16px;font-weight:700;padding-left:14px;border-left:1px solid #ffffff2e}#pkp-achar button{font:600 13px Barlow,"Segoe UI",sans-serif;color:#f3ecf7;background:#5b4470;border:1px solid #b79ad6;border-radius:8px;padding:7px 11px;cursor:pointer;white-space:nowrap}#pkp-achar button:hover{background:#6d5386}#pkp-achar button:focus-visible{outline:2px solid #fff;outline-offset:2px}#pkp-achar [hidden]{display:none}#pkp-achar .v{background:#2f7d57;border-color:#5fd39a}#pkp-achar .v:hover{background:#38946a}#pkp-achar .p{text-wrap:balance}#pkp-achar .x{background:none;border-color:transparent;padding:7px 9px;font-size:16px}#pkp-achar.ok{border-color:#5fd39a}#pkp-achar.ok .p{color:#7fe0b0}#pkp-achar.cima{bottom:auto;top:26px}#pkp-anel{position:fixed;box-sizing:border-box;z-index:2147482998;pointer-events:none;border:3px solid #d9b8ff;border-radius:10px;box-shadow:0 0 14px #d9b8ff,0 0 0 200vmax #05070cc7;animation:pkp-luz .3s ease-out;transition:height .2s,top .2s}#pkp-anel.ok{border-color:#5fd39a;box-shadow:0 0 14px #5fd39a,0 0 0 200vmax #05070cc7}#pkp-anel::after{content:"";position:absolute;inset:-3px;border:2px solid currentColor;color:#d9b8ff;border-radius:inherit;animation:pkp-onda 1.3s ease-out infinite}#pkp-anel.ok::after{color:#5fd39a}#pkp-seta{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147482999;pointer-events:none;color:#d9b8ff;filter:drop-shadow(0 2px 3px #000a)}#pkp-seta.ok{color:#5fd39a}#pkp-seta.pronta *{animation:none!important}#pkp-seta path{fill:none;stroke:currentColor;stroke-width:5;stroke-linecap:round;stroke-dasharray:1;animation:pkp-risca .45s ease-out}#pkp-seta polygon{fill:currentColor;animation:pkp-ponta .5s ease-out}@keyframes pkp-luz{from{opacity:0}}@keyframes pkp-onda{from{inset:-3px;opacity:.9}to{inset:-14px;opacity:0}}#pkp-aviso{position:fixed;z-index:2147483000;pointer-events:none;box-sizing:border-box;max-width:calc(100vw - 12px);padding:8px 13px;border-radius:9px;background:#ffd23f;color:#241a00;font:700 14px/1.25 Barlow,"Segoe UI",sans-serif;box-shadow:0 4px 16px #000a}@keyframes pkp-risca{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes pkp-ponta{0%,70%{opacity:0}}@media(prefers-reduced-motion:reduce){#pkp-anel,#pkp-anel::after,#pkp-seta *{animation:none}}`;
const copia=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{const i=document.createElement('textarea');i.value=t;i.style.cssText='position:fixed;opacity:0';document.body.append(i);i.select();let r=false;try{r=document.execCommand('copy')}catch{}i.remove();return r}};
const cartoes=()=>[...document.querySelectorAll('#cm-lista .cm-card.poke')].filter(vis),nome=c=>lim(c.querySelector('.cm-nome-txt')?.textContent);
/* Filtro ligado que esconde este anúncio. Devolve [nome, onde desligar] de cada um. */
const LIG=[['cm-favoritos','Meus favoritos'],['cm-mutes','Meus mutes'],['cm-shiny','Só shiny',a=>a.shiny],['cm-p5','Apenas P5',a=>+a.p===5],['cm-mega','Só Mega',a=>/^mega /i.test(a.nome)],['cm-lendario','Só lendários'],['cm-tm-elemental','Possui Z-Move'],['cm-tm-aoe','Possui AoE'],['cm-sem-outland','Sem Outland']];
const FX={pot:['Potência',a=>a.p],qual:['Qualidade',a=>a.q],nota:['Nota',a=>a.nota],bst:['Base total'],preco:['Preço',a=>a.preco],ivhp:['IV de HP',a=>a.iv?.[0]],ivatk:['IV de Ataque',a=>a.iv?.[1]],ivdef:['IV de Defesa',a=>a.iv?.[2]],ivspatk:['IV de Ataque Especial',a=>a.iv?.[3]],ivspdef:['IV de Defesa Especial',a=>a.iv?.[4]],ivspd:['IV de Velocidade',a=>a.iv?.[5]]};
const num=(t,int)=>{t=String(t||'').trim();return!t?null:int?+dig(t):parseFloat(t.replace(',','.'))};
const presos=()=>{const R=[];for(const[id,n,ok]of LIG){const e=q('#'+id);if(e?.classList.contains('on')&&!ok?.(A))R.push([n,e])}
  for(const k in FX){const a=q(`#cm-${k}-min`),b=q(`#cm-${k}-max`),i=k!=='qual'&&k!=='nota',lo=num(a?.value,i),hi=num(b?.value,i);if(lo==null&&hi==null||k==='nota'&&hi==null&&lo<=3.5)continue;const v=FX[k][1]?.(A);if(v==null||lo!=null&&+v<lo||hi!=null&&+v>hi)R.push([FX[k][0],a?.value?a:b])}
  const T=[...document.querySelectorAll('.cm-drop-elem .cm-elem')];if(T.slice(1).some(e=>e.classList.contains('on')))R.push(['Tipo',T[0]]);return R};
const visivel=e=>{const d=e?.closest('details:not([open])');return d&&!e.closest('summary')?d.querySelector('summary'):e};
const rola=e=>{for(let p=e.parentElement;p;p=p.parentElement)if(/auto|scroll/.test(getComputedStyle(p).overflowY)&&p.scrollHeight>p.clientHeight+1)return p;return document.documentElement};
const aVista=e=>{const r=e.getBoundingClientRect(),p=rola(e),h=p===document.documentElement?{top:0,bottom:innerHeight}:p.getBoundingClientRect();return r.top>=Math.max(0,h.top)-2&&r.bottom<=Math.min(innerHeight,h.bottom)+2};
const vaiAte=(e,s)=>e?.scrollIntoView({block:'center',behavior:s?'smooth':'auto'});
/* devolve [texto do passo, elemento a destacar, achou] */
function passo(){
  const L=q('#cm-lista');if(!vis(L)){const b=q('button[data-modal="community"]'),m=q('#modal');return vis(m)&&b&&!m.contains(b)?['Feche esta janela',q('#modal-fechar')]:['Clique em RMT',b]}
  const n=lim(A.nome),C=cartoes(),an=C.filter(c=>!c.classList.contains('cm-card-especie')),m=an.filter(c=>nome(c).includes(n)&&dig(c.querySelector('.cm-sub')?.textContent)===String(A.nivel)&&lim(c.querySelector('.cm-vend b')?.textContent)===lim(A.vendedor));
  if(m.length)return['Achei! É este',m.find(c=>dig(c.querySelector('.cm-rodape')?.textContent.replace(c.querySelector('.cm-vend')?.textContent||'','')).includes(String(A.preco)))||m[0],true];
  const tp=q('[data-tipo="pokemon"]');if(vis(tp)&&!tp.classList.contains('on'))return['Clique em Pokémon',tp];
  const mo=q(`[data-moeda-filtro="${A.moeda==='ouro'?'gold':'orb'}"]`),on=q('[data-moeda-filtro].on');if(vis(mo)&&on&&on!==mo&&/^(gold|orb)$/.test(on.dataset.moedaFiltro))return[A.moeda==='ouro'?'Escolha Ouro':'Escolha Gemas',mo];
  const F=presos();if(F.length>1){const l=q('#cm-limpar'),n=F.map(f=>f[0]);return[`Filtros escondendo ele: ${n.slice(0,3).join(', ')}${n.length>3?` e mais ${n.length-3}`:''}. ${vis(l)?'Clique em Limpar filtros':'Desligue'}`,vis(l)?l:visivel(F[0][1])]}
  if(F.length)return[F[0][0]==='Tipo'?'O filtro de Tipo esconde ele: volte para todos os tipos':`O filtro "${F[0][0]}" esconde ele: ${F[0][1].matches('button')?'desligue':'apague os valores'}`,visivel(F[0][1])];
  const b=q('#cm-busca'),dentro=an.length>0&&an.every(c=>nome(c).includes(n));if(vis(b)&&lim(b.value)!==n&&!dentro)return[`Cole na busca: ${A.nome}`,b];
  const es=C.find(c=>c.classList.contains('cm-card-especie')&&nome(c)===n);if(es)return['Abra as ofertas dele',es];
  const f=q('#cm-nivel-min'),g=q('#cm-nivel-max');if(f&&!(dig(f.value)===String(A.nivel)&&dig(g?.value)===String(A.nivel)))return vis(f)&&f.closest('details')?.open!==false?[`Nível: ${A.nivel} nas duas caixas`,dig(f.value)===String(A.nivel)?g:f]:['Abra o grupo Faixas',f.closest('details')?.querySelector('summary')];
  const pg=[...document.querySelectorAll('#cm-paginas .cm-pag')].filter(vis).pop();if(pg&&!pg.disabled&&C.length)return['Não está nesta página: vá para a próxima',pg];
  return[null,null]}
/* Guias dos passos do painel: cada um devolve [o que fazer agora, onde destacar, é o último clique, já foi feito]. */
const todos=s=>[...document.querySelectorAll(s)],primeiro=s=>todos(s).find(vis)||q(s),estoque=n=>{const c=todos('.auto-chip').find(b=>lim((b.title||'').split(' — ')[0])===lim(n));if(c)return+dig(c.querySelector('.q')?.textContent);try{return JSON.parse(AMB.__acoes.estoque()).find(x=>lim(x.n)===lim(n))?.q||0}catch{return 0}};
const semCura=()=>todos('[data-am-abrir][data-luz="pausa"]').some(e=>/sem (poc|revive|itens de cura)/.test(lim(e.title)));
const abre=(t,e)=>{const m=q('#modal');return vis(m)&&e&&!m.contains(e)?['Feche esta janela',q('#modal-fechar')]:[t,e]};
const menu=(m,t)=>abre(t,primeiro(`.menu-topo [data-modal="${m}"]`));
const abreAuto=()=>{const b=['#btn-auto-abrir','#btn-auto-toggle'].map(q).find(vis);if(b)return abre('Abra as Automações',b);const c=q('#pkp-cfau');return vis(c)?['Agora clique em Automações',c]:vis(q('#cfg-corpo'))?['Procure Automações nesta janela',null]:abre('Abra as Configurações, no menu da esquerda',primeiro('#btn-config'))};
const sacAte=()=>q('.tr-ativo.sac-ativo')?.title||'';
const GUIAS={
  pokedex:['Ver seus números',()=>vis(q('#grade-dex'))||vis(q('#bst-lista'))?['Pronto: o painel anotou',null,true,true]:menu('pokedex','Clique em Pokedex')],
  // Destaca só o que abre a ficha: o botão i nos parados, a foto no que está em campo (lá o jogo não tem botão). Some quando a ficha abre.
  ficha:['Abrir a ficha',o=>{const id=dig(o.id),c=q('#ficha-corpo');if(vis(c)&&[...c.querySelectorAll('.txt-num')].some(e=>e.textContent.trim()==='#'+id))return[`Pronto: ficha de ${o.nome} aberta`,null,true,true];
    const e=q(`#time .eq-linha[data-id="${id}"]`),b=e?.querySelector('.pl-ficha');
    // Fora da caça: no PvP do jogo, clicar no pokémon da equipe abre a ficha.
    if(!e){const s=q(`.pvp-slot.cheio[data-pk="${id}"]`);if(vis(s))return[`Clique em ${o.nome}`,s];const h=q('#modal .pvph-modo[data-modo="ranqueado"]');if(vis(h)&&h.getAttribute('aria-selected')!=='true')return['Clique em Ranqueado',h];const m=q('#modal .pvp-slots');return vis(m)?[`${o.nome} saiu da equipe: a ficha dele abre na Coleção`,null]:menu('pvp','Clique em PvP')}
    if(!vis(e))return['Abra a Equipe, na coluna da esquerda',q('#btn-equipe-toggle')];
    return b?abre(`Clique no botão i de ${o.nome}`,b):abre(`Clique na foto de ${o.nome}`,e.querySelector('.ativo-lado')||e.querySelector('canvas')||e)}],
  loja:['Comprar na loja',(I,M)=>{for(const c of todos('#mk-corpo .mk-pal').filter(vis)){const n=lim(c.querySelector('.mk-nome')?.textContent),v=+c.querySelector('.mk-tem')?.dataset.tem;if(v>=0)M[n]=v}
    const it=I.find(i=>i.nome?Math.max(estoque(i.nome),M[lim(i.nome)]||0)<i.alvo*.9:semCura());if(!it)return['Pronto: estoque reposto',null,true,true];
    const cats=todos('#mk-corpo .mk-cat');if(!cats.some(vis)){const aba=q('#modal [data-aba="compra"]');return vis(aba)?['Abra a aba de compra',aba]:menu('market','Clique em Market')}
    const i=['bolas','pocoes','revives'].indexOf(it.grupo),tela=q('#mk-corpo')?.dataset.tela;if(tela!=='compra:'+['bolas','potions','revives'][i])return[`Abra ${['as Bolas','as Poções','os Revives'][i]}`,cats[i]];
    if(!it.nome)return[`Compre ${['bolas','poções','revives'][i]}: escolha e clique em Comprar`,todos('#mk-corpo .mk-pal-comprar').find(b=>vis(b)&&!b.disabled)||null,true];
    const c=todos('#mk-corpo .mk-pal').find(c=>lim(c.querySelector('.mk-nome')?.textContent)===lim(it.nome));if(!c)return[`${it.nome} não aparece nesta lista`,null];
    const campo=c.querySelector('.mk-qtd input'),bt=c.querySelector('.mk-pal-comprar');if(campo&&+campo.value!==it.qtd)return[`${it.nome}: digite ${pt(it.qtd)} na quantidade`,campo];
    if(bt?.disabled)return[`Falta ouro para ${pt(it.qtd)} ${it.nome}: diminua a quantidade`,campo||bt];
    return[`Clique em Comprar: ${pt(it.qtd)} ${it.nome}`,bt||c,true]}],
  auto:['Ligar no jogo',C=>{const am=a=>q(`[data-am-abrir="${a[0]}"]`),f=C.find(a=>am(a)?am(a).dataset.luz==='off':!q('#'+a[0])?.checked);if(!f)return['Pronto: ligado',null,true,true];
    const b=am(f);if(b){const aba=q(`[data-am-id="${f[0]}"]`),ch=q('#am [data-am-chave]');if(vis(aba))return aba.getAttribute('aria-selected')==='true'&&vis(ch)?['Ligue a chave',ch,true]:[`Abra "${f[1]}"`,aba];
      if(vis(b))return abre(`Abra "${f[1]}" em Automações`,b);return abreAuto()}
    const e=q('#'+f[0]),l=e?.closest('label')||e;return vis(l)?[`Marque "${f[1]}"`,l,true]:abreAuto()}],
  voto:['Votar',()=>{const b=q('#btn-votar');return vis(b)?['Clique na urna. O jogo mostra o resto',b,true]:['Procurando a urna',null]}],
  passe:['Prêmio do Passe',()=>{const b=q('#ps-resgatar');if(vis(b))return['Clique em Resgatar',b,true];
    if(!q('#btn-passe.tem-premio'))return['Pronto: nada a resgatar',null,true,true];const w=todos('#modal .ps-resgatar').find(vis);if(w)return['Aguarde o jogo confirmar',w];return abre('Abra o Passe',primeiro('#btn-passe'))}],
  sac:['Sacrifício',(o,M)=>{const ate=sacAte();M.s0??=ate;if(ate&&ate!==M.s0)return['Pronto: bônus renovado',null,true,true];
    if(vis(q('#sac'))){const sim=q('#confirmar-sim');if(vis(sim))return['O jogo pede confirmação: leia antes de confirmar',sim,true];
      const b=q('#sac-resgatar');if(vis(b)&&!b.disabled)return['Clique em Resgatar',b,true];return[`Ainda não dá para resgatar. ${b?.title?b.title+'. ':''}Sacrificar não tem volta: a escolha é sua`,null]}
    const x=todos('#modal .mochila-bolso[data-aba="sacrificio"], #mochila-abas [data-aba="sacrificio"]').find(vis);return x?['Abra o Sacrifício',x]:abre('Abra a Mochila',q('#btn-bolsa'))}],
  mapa:[()=>[q('#hud-hunt'),q('#eco-onde')].find(vis)?.textContent.trim()?'Trocar de caça':'Começar a caçar',o=>{const n=lim(o.nome),h=lim(q('#hud-hunt')?.textContent);const on=/outland (\d+)/.exec(['#hud-hunt','#eco-onde'].map(s=>lim(q(s)?.textContent)).join(' '));if(h.startsWith(n)&&!/^[a-z]/.test(h.slice(n.length))&&!(o.out&&on&&+on[1]!==o.out))return[`Pronto: caçando ${o.nome}`,null,true,true];
    const sim=q('#confirmar-sim');if(vis(sim))return['O jogo pede confirmação para sair. Confirme só se quiser trocar',sim,true];
    const l=todos('#ml-corpo .ml-linha').find(b=>lim(b.querySelector('.ml-nome')?.textContent)===n),lista=q('.mapa-modo-bt[data-modo="lista"]'),emLista=q('#mapa-principal')?.classList.contains('modo-lista');
    // Na Outland, o mesmo pokémon existe em todos os níveis: confere a região e o nível antes de mandar clicar nele.
    if(o.out){const ro=todos('#modal [data-regiao="outland"]').find(vis),so=q('#f-outland');if(ro&&!/(^| )(on|ativo|ativa)( |$)/.test(ro.className)&&ro.getAttribute('aria-selected')!=='true')return['Escolha a região Outland',ro];if(vis(so)&&nOut(so)!==o.out)return[`Troque para a Outland ${o.out}`,so]}
    if(vis(l))return[`Clique em ${o.nome}`,l,true,false,['#eco-desistir','#desistir-combate'].some(s=>vis(q(s)))?'Em combate? Espere 3 segundos sem luta e clique':''];
    if(vis(lista)&&!emLista)return['Mude o mapa para Lista',lista];
    const r=todos('#modal [data-regiao]').find(b=>lim(b.dataset.regiao)===lim(o.regiao)),busca=q('#f-mapa');
    if(vis(r)&&!/(^| )(on|ativo|ativa)( |$)/.test(r.className)&&r.getAttribute('aria-selected')!=='true')return[`Escolha a região ${o.regiao[0].toUpperCase()+o.regiao.slice(1)}`,r];
    if(vis(busca))return lim(busca.value)===n?[`${o.nome} não apareceu: limpe os filtros do mapa`,primeiro('#ml-limpar')||busca]:[`Digite ${o.nome} na busca`,busca];return menu('mapa','Clique em Mapa')}]};
// O valor do filtro é o código da zona (Outland 4 = 104): o número vem do nome da opção.
function nOut(s){const m=/outland\s*(\d+)/i.exec(s.selectedOptions[0]?.textContent||'');return m?+m[1]:s.value%100}
// Só a parte que aparece: o menu de cima fica recolhido por recorte até o mouse passar.
const caixa=e=>{const r=e.getBoundingClientRect(),m=/^inset\(([^)]*?)(?: round .*)?\)$/.exec(getComputedStyle(e).clipPath);if(!m)return r;const v=m[1].trim().split(/\s+/).map(parseFloat);if(v.some(n=>!(n>=0))||/%/.test(m[1]))return r;const[c,d=c,b=c,l=d]=v;return new DOMRect(r.left+l,r.top+c,Math.max(1,r.width-l-d),Math.max(1,r.height-c-b))};
function pinta(){
  if(!A)return;if(Date.now()>ate)return fim();
  let[t,e,ok,feito,av]=(A.guia||passo)();if(feito&&A.andou)return fim();if(feito&&!A.acabou){A.acabou=1;ate=Date.now()+2500}if(!feito)A.andou=1;if(t)vazio=0;else{vazio=vazio||Date.now();t=Date.now()-vazio<2500?'Procurando…':'Não apareceu: já foi vendido ou há outro filtro ligado'}
  let c=q('#pkp-achar');if(!c){c=document.createElement('div');c.id='pkp-achar';c.setAttribute('role','status');c.innerHTML='<span class="q"><b></b><small></small></span><span class="p"></span><button type="button" class="v">Ir até ele</button><button type="button" class="n">Copiar nome</button><button type="button" class="x" aria-label="Fechar o guia">×</button>';document.body.append(c);c.querySelector('.n').onclick=async ev=>{const b=ev.currentTarget;b.textContent=await copia(A.nome)?'Copiado':'Não copiou';setTimeout(()=>{b.textContent='Copiar nome'},1500)};c.querySelector('.x').onclick=fim;c.querySelector('.v').onclick=()=>{const e=A?.e;if(vis(e))vaiAte(e,1)}}
  A.e=vis(e)?e:null;const bv=c.querySelector('.v'),lv=!!A.e&&(ok&&!A.guia||!aVista(e));if(bv.hidden===lv)bv.hidden=!lv;const tv=ok&&!A.guia?'Ir até ele':'Mostrar onde';if(bv.textContent!==tv)bv.textContent=tv;
  const k=A.id+t;if(k!==ult){ult=k;c.querySelector('.q b').textContent=A.nome;c.querySelector('small').textContent=A.guia?A.sub:`Nv ${pt(A.nivel)} · ${pt(A.preco)} ${A.moeda==='ouro'?'de ouro':'gemas'} · de ${A.vendedor}`;c.querySelector('.n').hidden=!!A.guia;c.querySelector('.p').textContent=t;c.classList.toggle('ok',!!ok)}
  if(vis(e)&&rolou!==k){rolou=k;if(!aVista(e))vaiAte(e)}
  let a=q('#pkp-anel');if(!vis(e)||!aVista(e)&&e.getBoundingClientRect().height<innerHeight*.6){a?.remove();q('#pkp-seta')?.remove();q('#pkp-aviso')?.remove();c.classList.remove('cima');return}if(!a){a=document.createElement('div');a.id='pkp-anel';document.body.append(a)}
  const r=caixa(e);a.className=ok?'ok':'';const f=r.width<40?3:6;a.style.cssText=`left:${r.left-f}px;top:${r.top-f}px;width:${r.width+2*f}px;height:${r.height+2*f}px${f<6?";border-width:2px":""}`;seta(c,r,f,ok);avisa(c,r,f,av)}
// Aviso amarelo colado no alvo: do lado oposto ao balão; sem espaço ali, do outro lado, desviando da seta.
function avisa(c,r,f,av){
  let a=q('#pkp-aviso');if(!av){a?.remove();return}if(!a){a=document.createElement('div');a.id='pkp-aviso';a.setAttribute('role','status');document.body.append(a)}if(a.textContent!==av)a.textContent=av;
  const X=(r.left+r.right)/2,dir=innerWidth-X>X,cabe=(dir?innerWidth-X:X)-28;let b=c.getBoundingClientRect(),w,h,sobe,acima,abaixo;const v=f+12,mede=()=>{w=a.offsetWidth;h=a.offsetHeight;acima=r.top-v-h,abaixo=r.bottom+v;const cabeA=acima>=6&&(b.top>=r.top||acima>b.bottom+6),cabeB=abaixo+h<=innerHeight-6&&(b.top<r.top||abaixo+h<b.top-6);sobe=b.top>=r.top?cabeA||!cabeB:!cabeB&&cabeA};
  a.style.maxWidth='';a.style.left='0';mede();let x=X-w/2;if(sobe===(b.top<r.top)){a.style.maxWidth=Math.max(150,cabe)+'px';mede();x=dir?X+22:X-22-w}
  a.style.left=Math.max(6,Math.min(innerWidth-w-6,x))+'px';a.style.top=Math.max(6,Math.min(innerHeight-h-6,sobe?acima:abaixo))+'px'}
// Seta do balão até o alvo. O balão vai para cima quando taparia o alvo. Só redesenha se algo mudou de lugar.
function seta(c,r,f,ok){
  const m=c.offsetHeight+40,baixo=r.bottom>innerHeight-m-10,meio=r.right>innerWidth/2-c.offsetWidth/2-20&&r.left<innerWidth/2+c.offsetWidth/2+20;c.classList.toggle('cima',baixo&&meio);
  const b=c.getBoundingClientRect(),X=(r.left+r.right)/2,Y=(r.top+r.bottom)/2,lado=Y>b.top-24&&Y<b.bottom+24,prende=(v,a,z)=>Math.max(a,Math.min(z,v));
  const x0=lado?(X<b.left?b.left-4:b.right+4):prende(X,b.left+60,b.right-60),y0=lado?(b.top+b.bottom)/2:Y<b.top?b.top-4:b.bottom+4,dx=X-x0,dy=Y-y0,d=Math.hypot(dx,dy)||1,cv=Math.abs(dx)<30?0:Math.min(70,d*.2)*(dx<0?1:-1)*(dy<0?1:-1);
  const cx=(x0+X)/2-dy/d*cv,cy=(y0+Y)/2+dx/d*cv,ux=X-cx,uy=Y-cy,h=Math.hypot(ux,uy)||1,vx=ux/h,vy=uy/h,sai=Math.min((r.width/2+f)/Math.max(.001,Math.abs(vx)),(r.height/2+f)/Math.max(.001,Math.abs(vy)))+7;
  const px=X-vx*sai,py=Y-vy*sai,bx=px-vx*18,by=py-vy*18,n=v=>Math.round(v*10)/10,k=[x0,y0,px,py,innerWidth,innerHeight].map(Math.round)+(ok?'k':'');
  let s=q('#pkp-seta');if(s?.dataset.k===k)return;const mesmo=s?.dataset.p===ult;s?.remove();if(d<sai+30)return;
  s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.id='pkp-seta';s.dataset.k=k;s.dataset.p=ult;s.setAttribute('aria-hidden','true');s.setAttribute('class',(ok?'ok':'')+(mesmo?' pronta':''));
  s.innerHTML=`<path pathLength="1" d="M${n(x0)} ${n(y0)}Q${n(cx)} ${n(cy)} ${n(bx)} ${n(by)}"/><polygon points="${n(px)},${n(py)} ${n(bx-vy*11)},${n(by+vx*11)} ${n(bx+vy*11)},${n(by-vx*11)}"/>`;document.body.append(s)}
function fim(){A=null;AMB.__acharA=null;clearInterval(rel);rel=0;for(const s of['#pkp-achar','#pkp-anel','#pkp-seta','#pkp-aviso','#pkp-achar-css'])q(s)?.remove()}
AMB.__acharFim=()=>{const a=AMB.__acharA;fim();AMB.__acharA=a};
AMB.__mostrar=(tipo,o)=>{const G1=GUIAS[tipo];if(!G1)return;fim();const M={};ver=tipo==='ficha'?`#time .eq-linha[data-id="${dig(o.id)}"] :is(.pl-acoes,.pl-ficha){opacity:1!important;visibility:visible!important}`:'';A={id:tipo,nome:typeof G1[0]==='function'?G1[0]():G1[0],sub:'O painel só mostra onde clicar',guia:()=>G1[1](o,M)};ate=Date.now()+6e5;ult=rolou='';vazio=0;estilo();pinta();rel=setInterval(pinta,100)};
const estilo=()=>{const s=document.createElement('style');s.id='pkp-achar-css';s.textContent=css+ver;document.head.append(s)};
AMB.__achar=a=>{if(!a?.nome)return;fim();ver='';A={id:+a.anuncio,nome:a.nome,nivel:a.nivel,preco:a.preco,moeda:a.moeda,vendedor:a.vendedor,p:a.p,q:a.q,iv:a.iv,nota:a.nota,shiny:a.shiny};AMB.__acharA=A;ate=Date.now()+6e5;ult=rolou='';vazio=0;estilo();copia(A.nome);pinta();rel=setInterval(pinta,300)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&A)fim()});
if(AMB.__acharA)AMB.__achar(AMB.__acharA)})();
