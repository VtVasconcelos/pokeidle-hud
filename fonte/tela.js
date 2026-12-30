// O que a tela do jogo mostra agora: a leitura do painel mais o tipo do dia.
const J={estado(){const d=document.querySelector('#cena-dia-tipo');return JSON.stringify({...JSON.parse(__lerPainel()),conta:quem(),dia:d?.dataset.tipo||null,shield:/escudo/.test(d?.dataset.marca||'')})}};
