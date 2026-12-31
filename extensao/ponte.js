// Entre a página e a extensão. Só passa adiante a ficha de pokémon e a equipe, com os campos certos, e só se a pessoa ligou cada permissão.
const inteiro = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
const limpa = f => {
  if (!f || !inteiro(f.id, 1, 1e12) || typeof f.especie !== 'string' || f.especie.length > 40 || !inteiro(f.nivel, 1, 99999)) return null;
  if (!Array.isArray(f.iv) || f.iv.length !== 6 || !f.iv.every(v => inteiro(v, 1, 32))) return null;
  if (!(f.qualidade > 0 && f.qualidade < 5) || !inteiro(f.potencia, 1, 5) || typeof f.shiny !== 'boolean') return null;
  return {id: f.id, especie: f.especie, nivel: f.nivel, iv: f.iv, qualidade: f.qualidade, potencia: f.potencia, shiny: f.shiny};
};
const tipo = t => typeof t === 'string' && /^[A-Z]{3,10}$/.test(t);
const limpaMembro = p => {
  const f = limpa({...p, iv: p?.iv ?? [1, 1, 1, 1, 1, 1]});
  if (!f || typeof p.mega !== 'boolean' || !Array.isArray(p.tipos) || p.tipos.length > 2 || !p.tipos.every(tipo)) return null;
  if (!p.iv) delete f.iv;
  const g = p.golpe, r = p.refino;
  return {...f, mega: p.mega, tipos: p.tipos,
    ...(g && tipo(g.tipo) ? {golpe: {tipo: g.tipo, ...(typeof g.fisico === 'boolean' && typeof g.inicial === 'boolean' ? {fisico: g.fisico, inicial: g.inicial} : {})}} : {}),
    ...(Array.isArray(r) && r.length === 5 && r.every(v => inteiro(v, 0, 999)) ? {refino: r} : {})};
};
const limpaEquipe = e => {
  if (!Array.isArray(e?.pokemon) || !e.pokemon.length || e.pokemon.length > 5) return null;
  const pokemon = e.pokemon.map(limpaMembro), t = e.tabuleiro;
  if (pokemon.includes(null)) return null;
  const certo = Array.isArray(t) && t.length > 0 && t.length <= 5 && t.every(x => Array.isArray(x) && x.length === 2 && inteiro(x[0], 1, 1e12) && inteiro(x[1], 0, 29));
  return {pokemon, ...(certo ? {tabuleiro: t.map(x => [x[0], x[1]])} : {})};
};
// Mapa da caça, para a cena nova saber onde há árvore, pedra e água. Lê só os arquivos de mapa do próprio pokeidle.io, os mesmos que o jogo já carrega, e não envia nada.
const lista = async u => { const r = await fetch(new URL(u, location.origin), {credentials: 'omit'}); if (!r.ok) throw Error('mapa'); return r.json(); };
let trava;
addEventListener('message', async e => {
  const mapa = e.data?.mapa;
  if (e.source !== window || e.origin !== location.origin || e.data?.pokeidleHud !== 'mapa' || typeof mapa !== 'string' || !/^[a-z0-9_-]{1,80}$/i.test(mapa)) return;
  const diz = (pokeidleHud, blocos) => window.postMessage({pokeidleHud, mapa, blocos}, location.origin);
  diz('mapa-ouvi');
  try {
    const [bloqueia, {tiles}] = await Promise.all([trava ??= lista('/assets/world/collision.json').then(c => new Set(c.blocking)), lista(`/assets/world/maps/${mapa}.json`)]);
    // Por bloco: x, y, andar e se bloqueia (0 livre, 1 objeto, 2 o próprio chão).
    diz('mapa-pronto', Int32Array.from(tiles.flatMap(t => [t[0], t[1], t[2], bloqueia.has(t[3]) ? 2 : t[4].some(o => bloqueia.has(o[0])) ? 1 : 0])));
  } catch { trava = undefined; diz('mapa-pronto', null); }
});

// O nome lido aqui vai só até a própria extensão, que o troca por um código. Ele nunca sai do computador.
const nome = () => (document.querySelector('#tr-nick')?.textContent || '').trim().slice(0, 60);
addEventListener('message', async e => {
  if (e.source !== window || e.origin !== location.origin || !['ficha', 'equipe'].includes(e.data?.pokeidleHud)) return;
  try {
    const {enviar, ligar} = await chrome.storage.local.get(['enviar', 'ligar']);
    if (e.data.pokeidleHud === 'equipe') {
      const equipe = ligar === true && limpaEquipe(e.data.equipe), dono = equipe && nome();
      if (dono) await chrome.runtime.sendMessage({equipe, dono});
      return;
    }
    if (enviar !== true) return;
    const ficha = limpa(e.data.ficha);
    // Pokémon de outra pessoa vai sem dono.
    if (ficha) await chrome.runtime.sendMessage({ficha, dono: ligar === true && e.data.ficha.minha === true ? nome() : ''});
  } catch {}
});

// Dólar do dia para mostrar gemas em reais: fica no navegador, e o painel só lê.
// No Multi, o jogo guarda tudo com multi:N: na frente. A ponte roda fora da página e precisa pôr isso sozinha.
const vaga = /^\/app/.test(location.pathname) && window !== top ? new URLSearchParams(location.search).get('conta') : null;
const chave = k => /^[1-4]$/.test(vaga || '') ? `multi:${vaga}:${k}` : k;
const cotacao = async () => {
  try {
    const d = await chrome.runtime.sendMessage({dolar: 1});
    if (d?.v > 1 && d.v < 50) { localStorage.setItem(chave('pkp-dolar'), String(d.v)); localStorage.setItem(chave('pkp-dolar-t'), String(d.t)); }
  } catch {}
};
cotacao(); setInterval(cotacao, 36e5);

// Aviso de versão nova, dentro do jogo. Fechado no ×, só volta na versão seguinte.
const avisa = async () => {
  if (window !== top && document.documentElement.classList.contains('mobile')) return;
  try {
    const nova = await chrome.runtime.sendMessage({versao: 1});
    const {versaoFechada} = await chrome.storage.local.get('versaoFechada');
    if (window !== top && document.documentElement.classList.contains('mobile')) return;
    if (!nova || versaoFechada === nova || document.querySelector('#guia-versao')) return;
    const caixa = document.createElement('div'); caixa.id = 'guia-versao';
    const raiz = caixa.attachShadow({mode: 'closed'});
    raiz.innerHTML = `<style>div{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:14px;max-width:calc(100vw - 40px);box-sizing:border-box;padding:12px 14px 12px 18px;border-radius:12px;background:#161d2e;color:#eef2fb;border:1px solid #46557a;box-shadow:0 12px 34px #000a;font:14px/1.4 "Segoe UI",system-ui,sans-serif}b{display:block;font-size:15px}span{color:#b9c4dc}a,button{font:600 14px "Segoe UI",system-ui,sans-serif;border-radius:8px;padding:8px 13px;border:1px solid #46557a;background:#222c44;color:#eef2fb;cursor:pointer;text-decoration:none;white-space:nowrap}a{background:#2ea86b;border-color:#2ea86b;color:#04170c}.x{border:0;background:none;font-size:18px;padding:4px 8px}a:focus-visible,button:focus-visible{outline:2px solid #fff;outline-offset:2px}</style>
<div role="status"><p style="margin:0"><b></b><span>Baixe, extraia por cima da mesma pasta e clique em Já extraí.</span></p><a href="https://github.com/VtVasconcelos/pokeidle-hud/releases/latest/download/pokeidle-hud.zip" target="_blank" rel="noreferrer">Baixar</a><button class="ja">Já extraí</button><button class="x" aria-label="Fechar o aviso">×</button></div>`;
    raiz.querySelector('b').textContent = `Saiu a versão ${nova} do PokeIdle HUD`;
    raiz.querySelector('.ja').onclick = () => { try { chrome.runtime.sendMessage({recarrega: 1}).catch(() => {}); } catch {} };
    raiz.querySelector('.x').onclick = () => { caixa.remove(); try { chrome.storage.local.set({versaoFechada: nova}).catch(() => {}); } catch {} };
    document.body.append(caixa);
  } catch {}
};
setTimeout(avisa, 8000); setInterval(avisa, 36e5);
// No Multi: a conta encolheu, o aviso sai dela; cresceu, aparece nela.
if (window !== top) { let p = null; new MutationObserver(() => { const m = document.documentElement.classList.contains('mobile'); if (m === p) return; p = m; if (m) document.querySelector('#guia-versao')?.remove(); else setTimeout(avisa, 1500); }).observe(document.documentElement, {attributes: true, attributeFilter: ['class']}); }

// Primeira vez no jogo: pergunta sobre o envio de dados, uma vez só. Começa tudo desmarcado e nada sai sem a pessoa marcar e confirmar.
// Fica numa raiz fechada e só aceita clique de verdade: a página do jogo não consegue responder pela pessoa.
const perguntou = d => d.perguntou === true || typeof d.enviar === 'boolean' || typeof d.ligar === 'boolean';
let caixaP = null;
const tiraP = () => { caixaP?.remove(); caixaP = null; };
const pergunta = async () => {
  try {
    const pequena = document.documentElement.classList.contains('mobile') && window !== top;
    if (pequena) return tiraP();
    if (caixaP || document.hidden || !nome() || document.querySelector('.rcp-v')) return;
    if (perguntou(await chrome.storage.local.get(['perguntou', 'enviar', 'ligar']))) return clearInterval(relP);
    if (caixaP) return;
    caixaP = document.createElement('div'); caixaP.id = 'guia-permissao';
    const raiz = caixaP.attachShadow({mode: 'closed'});
    raiz.innerHTML = `<style>.v{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;background:#060a14b8;font:15px/1.45 "Segoe UI",system-ui,sans-serif;color:#eef2fb}.c{box-sizing:border-box;width:min(520px,100%);max-height:100%;overflow:auto;padding:20px 22px;border-radius:14px;background:#161d2e;border:1px solid #46557a;box-shadow:0 18px 60px #000b}h2{margin:0 0 4px;font-size:20px}p{margin:0 0 14px;color:#c6d0e6}label{display:flex;gap:12px;align-items:flex-start;margin-bottom:10px;padding:12px 14px;border:1px solid #46557a;border-radius:10px;background:#1d2539;cursor:pointer}label b{display:block;color:#fff}small{color:#c0cae0;font-size:13.5px}input{flex:none;width:20px;height:20px;margin:1px 0 0;accent-color:#5fd39a}.r{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}button{font:600 15px "Segoe UI",system-ui,sans-serif;min-height:42px;border-radius:9px;border:1px solid #5a6b94;background:#26314c;color:#fff;cursor:pointer}.sim:not(:disabled){background:#2ea86b;border-color:#2ea86b;color:#04170c}button:disabled{opacity:.55;cursor:default}a{color:#8fd0ff}:focus-visible{outline:2px solid #fff;outline-offset:2px}</style>
<div class="v"><div class="c" role="dialog" aria-modal="true" aria-labelledby="t"><h2 id="t" tabindex="-1">Quer ajudar enviando dados?</h2><p>É opcional. O painel funciona igual se você não enviar nada.</p>
<label><input type="checkbox" class="e"><span><b>Enviar as fichas de pokémon que eu abrir</b><small>Vai: identidade (#), espécie, nível, IVs, qualidade, potência, se é shiny e um código sorteado, que serve para você poder apagar depois.</small></span></label>
<label><input type="checkbox" class="l"><span><b>Enviar minha equipe e marcar quais pokémon são meus</b><small>Vai: os pokémon da sua equipe (os mesmos dados das fichas, tipos, mega, golpe especial e refino), o lugar de cada um no tabuleiro e um código feito com o seu nome no jogo. Não enviamos o nome, mas quem já sabe o nome consegue conferir o código.</small></span></label>
<small>Serve para melhorar ferramentas sobre o jogo. Vale para todas as contas abertas neste navegador. Para mudar ou apagar depois, clique no ícone da extensão. <a href="https://github.com/VtVasconcelos/pokeidle-hud/blob/main/PRIVACIDADE.md" target="_blank" rel="noreferrer">Saber mais</a></small>
<div class="r"><button class="nao">Não enviar nada</button><button class="sim" disabled>Enviar o que marquei</button></div></div></div>`;
    const a = s => raiz.querySelector(s), e = a('.e'), l = a('.l');
    e.onchange = l.onchange = () => { a('.sim').disabled = !e.checked && !l.checked; };
    const guarda = async (ev, x, y) => { if (!ev.isTrusted) return; try { await chrome.storage.local.set({perguntou: true, enviar: x, ligar: y, ...(x || y ? {aviso: 2} : {})}); } catch {} tiraP(); };
    a('.nao').onclick = ev => guarda(ev, false, false);
    a('.sim').onclick = ev => guarda(ev, e.checked, l.checked);
    for (const t of ['keydown', 'keyup', 'keypress']) caixaP.addEventListener(t, ev => ev.stopPropagation());
    document.body.append(caixaP); a('h2').focus({preventScroll: true});
  } catch {}
};
const relP = setInterval(pergunta, 3000);
// Respondeu em outra aba ou no ícone da extensão: some daqui também.
try { chrome.storage.onChanged.addListener(m => { if (m.perguntou || m.enviar || m.ligar) { tiraP(); clearInterval(relP); } }); } catch {}
