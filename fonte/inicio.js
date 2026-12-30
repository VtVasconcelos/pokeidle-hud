// Começo do painel. Cada arquivo de fonte/ vira parte da mesma função: na página só sobra window.PainelPoke.
try{window.PainelPoke?.desligar?.()}catch{}
let __lerPainel=null,__lucro=null,__pkp=null,__pkpErro=null,__avulso=null,__pkpFichas=null,__mostrar=null,__achar=null,__acharA=null,__acharFim=null,__fichasFim=null,__pkpCena=null,E=null;
const AMB={};for(const[k,l,g]of[["__lerPainel",()=>__lerPainel,v=>__lerPainel=v],["__lucro",()=>__lucro,v=>__lucro=v],["__pkp",()=>__pkp,v=>__pkp=v],["__pkpErro",()=>__pkpErro,v=>__pkpErro=v],["__avulso",()=>__avulso,v=>__avulso=v],["__pkpFichas",()=>__pkpFichas,v=>__pkpFichas=v],["__mostrar",()=>__mostrar,v=>__mostrar=v],["__achar",()=>__achar,v=>__achar=v],["__acharA",()=>__acharA,v=>__acharA=v],["__acharFim",()=>__acharFim,v=>__acharFim=v],["__fichasFim",()=>__fichasFim,v=>__fichasFim=v],["__pkpCena",()=>__pkpCena,v=>__pkpCena=v]])Object.defineProperty(AMB,k,{get:l,set:g});
// Conta aberta: o apelido escrito no alto da tela. Só serve para guardar as metas de cada conta neste navegador; nunca sai daqui.
const quem=()=>(document.querySelector('#tr-nick')?.textContent||'').trim();
