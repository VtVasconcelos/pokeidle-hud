// Ficha aberta no jogo -> extensão. Aqui só se LÊ a ficha que a pessoa abriu e se avisa a extensão, na própria página.
// Quem decide se algo sai do computador é extensao/ponte.js, e só com a permissão ligada. Sem a extensão, nada acontece.
AMB.__fichasFim=(()=>{
  const q=(s,e=document)=>e?.querySelector(s),T=e=>(e?.textContent||'').trim(),ESP=[...new Set(Object.values(__pkpFichas?.n||{}).map(e=>e[2]).filter(Boolean))].sort((a,b)=>b.length-a.length),cod=t=>'_'+t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_')+'_';
  const nums=(c,s)=>[...c.querySelectorAll(s)].slice(0,6).map(e=>+T(e).replace(/\D/g,''));
  const le=()=>{
    const c=q('#ficha-corpo');if(!c?.getClientRects().length)return null;
    // Se o pokémon tem apelido, a espécie fica escrita ao lado. O nome só vale se estiver na lista de espécies: texto escrito por alguém nunca passa.
    const cand=[T(q('.fi-apelido',c)),T(q('.fi-nome',c))],especie=cand.map(t=>ESP.find(n=>cod(t).includes('_'+n+'_'))).find(Boolean);
    const id=+([...c.querySelectorAll('.txt-num')].map(T).find(t=>/^#\d{3,}$/.test(t))||'').slice(1),iv=nums(c,'.fi-stat .fi-iv'),nivel=+T(q('.fi-nivel-chip',c)).replace(/\D/g,'');
    const qualidade=+((/\d,\d+/.exec(T(q('.pk-selo-q',c)))||[''])[0].replace(',','.')),potencia=+(/P\s*([1-5])/.exec(T(q('.pk-selo-pot',c)))?.[1]||0);
    if(!especie||!id||!nivel||iv.length!==6||iv.some(v=>!(v>=1&&v<=32))||!qualidade||!potencia)return null;
    return{id,especie,nivel,iv,qualidade,potencia,shiny:!!q('.hf-shiny',c)}};
  let ultima='';
  const rel=setInterval(()=>{if(document.hidden)return;let f=null;try{f=le()}catch{}const k=f?JSON.stringify(f):'';if(k===ultima)return;ultima=k;if(f)window.postMessage({guiaPokeidle:'ficha',ficha:f},location.origin)},1500);
  return()=>clearInterval(rel)})();
