// Liga o painel.
__avulso.comeca();
AMB.__multi.comeca();
window.PainelPoke={versao:__avulso.versao,erro:()=>__pkpErro,desligar(){for(const f of[()=>AMB.__multi.desligar(),()=>__avulso.para(),()=>AMB.__acharFim?.(),()=>__pkp?.desligar(),()=>AMB.__fichasFim?.(),()=>AMB.__pkpCena?.desligar()])try{f()}catch{}delete window.PainelPoke;return'Painel desligado'}};
console.log('%cPainel pronto.%c Para tirar: PainelPoke.desligar()','font-weight:bold','');
