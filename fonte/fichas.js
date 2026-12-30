// Ficha aberta no jogo -> extensão. Aqui só se LÊ a ficha que a pessoa abriu e se avisa a extensão, na própria página.
// Da equipe montada também se lê a lista de pokémon e o lugar de cada um no tabuleiro, quando essa tela está aberta.
// Quem decide se algo sai do computador é extensao/ponte.js, e só com a permissão ligada. Sem a extensão, nada acontece.
AMB.__fichasFim=(()=>{
  // A lista usa o nome da figura, às vezes com a região no fim ("ditto_sinnoh"); no jogo aparece só "Ditto".
  const q=(s,e=document)=>e?.querySelector(s),T=e=>(e?.textContent||'').trim(),NOMES={nidoranfe:'nidoran_female',nidoranma:'nidoran_male',farfetch_d:'farfetchd'},ESP=[...new Set(Object.values(__pkpFichas?.n||{}).map(e=>e[2]).filter(Boolean).map(n=>NOMES[n]||n.replace(/_(alola|unova|hoenn|sinnoh|kalos)$/,'')))].sort((a,b)=>b.length-a.length),cod=t=>'_'+t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_')+'_';
  const nums=(c,s)=>[...c.querySelectorAll(s)].slice(0,6).map(e=>+T(e).replace(/\D/g,''));
  const le=()=>{
    const c=q('#ficha-corpo');if(!c?.getClientRects().length)return null;
    // Se o pokémon tem apelido, a espécie fica escrita ao lado. O nome só vale se estiver na lista de espécies: texto escrito por alguém nunca passa.
    const nome=cod(T(q('.fi-apelido',c)||q('.fi-nome',c))),especie=ESP.find(n=>nome.includes('_'+n+'_'));
    const id=+([...c.querySelectorAll('.txt-num')].map(T).find(t=>/^#\d{3,}$/.test(t))||'').slice(1),iv=nums(c,'.fi-stat .fi-iv'),nivel=+T(q('.fi-nivel-chip',c)).replace(/\D/g,'');
    const qualidade=+((/\d,\d+/.exec(T(q('.pk-selo-q',c)))||[''])[0].replace(',','.')),potencia=+(/P\s*([1-5])/.exec(T(q('.pk-selo-pot',c)))?.[1]||0);
    if(!especie||!id||!nivel||iv.length!==6||iv.some(v=>!(v>=1&&v<=32))||!qualidade||!potencia)return null;
    return{id,especie,nivel,iv,qualidade,potencia,shiny:!!q('.hf-shiny',c)}};
  // É da pessoa? Só quando o próprio jogo diz: ele mostra o botão de compartilhar apenas nos pokémon de quem está jogando. Na dúvida, fica sem dono.
  const minha=()=>{const b=q('#ficha-compartilhar');return !!b&&!b.classList.contains('hidden')};
  // Golpe especial e refino só aparecem inteiros na ficha: ficam guardados aqui para completar a equipe.
  const vistos={},TP=/^[A-Z]{3,10}$/,INI=/\/tm\//;
  const detalhes=f=>{
    const c=q('#ficha-corpo'),z=q('#fi-zmove,.fi-selos-linha .tm-selo-cat',c),tipo=(/\b[A-Z]{3,10}\b/.exec(T(z))||[])[0],r=[...c.querySelectorAll('.fi-stats-refino .fi-refino-mais')].slice(0,5).map(e=>+T(e).replace(/\D/g,''));
    return{iv:f.iv,...(z&&tipo?{golpe:{tipo,fisico:z.classList.contains('fisico'),inicial:INI.test(q('img',z)?.getAttribute('src')||'')}}:{}),...(r.length===5?{refino:r}:{})}};
  const membro=e=>{
    const id=+e.dataset.id,dica=(e.title||e.dataset.pkpT||'').split('\n'),i=dica.findIndex(l=>l.includes(' · ')),n=q('.pl-nome,.ativo-nome',e),campo=e.classList.contains('ativo-card');
    // Com apelido, o jogo escreve a espécie na primeira linha da dica. O apelido nunca é usado.
    const nome=i>0?dica[0]:campo&&q('[title]:not(.pl-colecao-marca)',n)?.title||T(n),especie=ESP.find(s=>cod(nome).includes('_'+s+'_')),tipos=(campo?[...e.querySelectorAll('.ativo-sub .tipo')].map(T):(dica[i]||'').split(' · ').pop().split('/')).filter(t=>TP.test(t)).slice(0,2);
    const nivel=+T(q('.pl-lv',n)).replace(/\D/g,''),qualidade=+((/\d[.,]\d+/.exec(T(q('.pk-selo-q',e)))||[''])[0].replace(',','.')),potencia=+(/P\s*([1-5])/.exec(T(q('.cm-pot',e)))?.[1]||0);
    if(!id||!especie||!nivel||!qualidade||!potencia)return null;
    const z=T(q('.tm-selo:not(.aoe)',campo?e:n)),v=vistos[id]||{};
    return{id,especie,mega:/(^|_)mega_/.test(cod(nome)),tipos,nivel,qualidade,potencia,shiny:e.classList.contains('pl-caido')?/^\W*✨/.test(T(n)):e.classList.contains('brilho-shiny'),...v,golpe:TP.test(z)?(v.golpe?.tipo===z?v.golpe:{tipo:z}):null}};
  const leEquipe=()=>{
    const l=[...document.querySelectorAll('#time .eq-linha[data-id]')].map(membro);
    if(!l.length||l.length>5||l.includes(null))return null;
    // O tabuleiro da própria pessoa; os das outras telas (ginásio, treino, equipes salvas) têm outro lugar e não entram.
    const casas=[...document.querySelectorAll('[id^=pv][id$=p-tab-mini] .tbu-mini-casa')].map(c=>+q('.tbu-mini-pk',c)?.dataset.pk||0),ordem=[...document.querySelectorAll('[id^=pv] [data-slot][data-pk].cheio')].map(e=>+e.dataset.pk);
    const tab=casas.length===30?ordem.map(id=>[id,casas.indexOf(id)]).filter(x=>x[0]&&x[1]>=0):[];
    return{pokemon:l,...(tab.length&&tab.length===casas.filter(Boolean).length?{tabuleiro:tab}:{})}};
  let ultima='',equipe='',quando=0;
  const rel=setInterval(()=>{if(document.hidden)return;let f=null;try{f=le()}catch{}if(f){f.minha=minha();if(f.minha)vistos[f.id]=detalhes(f)}const k=f?JSON.stringify(f):'';if(k!==ultima){ultima=k;if(f)window.postMessage({pokeidleHud:'ficha',ficha:f},location.origin)}
    // Repete de minuto em minuto: a extensão espaça os envios e precisa da versão mais nova.
    let t=null;try{t=leEquipe()}catch{}const m=t?JSON.stringify(t):'';if(t&&(m!==equipe||Date.now()-quando>6e4)){equipe=m;quando=Date.now();window.postMessage({pokeidleHud:'equipe',equipe:t},location.origin)}},1500);
  return()=>clearInterval(rel)})();
