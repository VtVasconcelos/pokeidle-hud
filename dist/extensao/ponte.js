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
const cotacao = async () => {
  try {
    const d = await chrome.runtime.sendMessage({dolar: 1});
    if (d?.v > 1 && d.v < 50) { localStorage.setItem('pkp-dolar', String(d.v)); localStorage.setItem('pkp-dolar-t', String(d.t)); }
  } catch {}
};
cotacao(); setInterval(cotacao, 36e5);

// Aviso de versão nova, dentro do jogo. Fechado no ×, só volta na versão seguinte.
const avisa = async () => {
  try {
    const nova = await chrome.runtime.sendMessage({versao: 1});
    const {versaoFechada} = await chrome.storage.local.get('versaoFechada');
    if (!nova || versaoFechada === nova || document.querySelector('#guia-versao')) return;
    const caixa = document.createElement('div'); caixa.id = 'guia-versao';
    const raiz = caixa.attachShadow({mode: 'closed'});
    raiz.innerHTML = `<style>div{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:14px;max-width:calc(100vw - 40px);box-sizing:border-box;padding:12px 14px 12px 18px;border-radius:12px;background:#161d2e;color:#eef2fb;border:1px solid #46557a;box-shadow:0 12px 34px #000a;font:14px/1.4 "Segoe UI",system-ui,sans-serif}b{display:block;font-size:15px}span{color:#b9c4dc}a,button{font:600 14px "Segoe UI",system-ui,sans-serif;border-radius:8px;padding:8px 13px;border:1px solid #46557a;background:#222c44;color:#eef2fb;cursor:pointer;text-decoration:none;white-space:nowrap}a{background:#2ea86b;border-color:#2ea86b;color:#04170c}.x{border:0;background:none;font-size:18px;padding:4px 8px}a:focus-visible,button:focus-visible{outline:2px solid #fff;outline-offset:2px}</style>
<div role="status"><p style="margin:0"><b></b><span>Baixe, extraia por cima da mesma pasta e clique em Já extraí.</span></p><a href="https://github.com/VtVasconcelos/pokeidle-hud/releases/latest/download/pokeidle-hud.zip" target="_blank" rel="noreferrer">Baixar</a><button class="ja">Já extraí</button><button class="x" aria-label="Fechar o aviso">×</button></div>`;
    raiz.querySelector('b').textContent = `Saiu a versão ${nova} do PokeIdle HUD`;
    raiz.querySelector('.ja').onclick = () => { try { chrome.runtime.sendMessage({recarrega: 1}).catch(() => {}); } catch {} };
    raiz.querySelector('.x').onclick = () => { caixa.remove(); chrome.storage.local.set({versaoFechada: nova}); };
    document.body.append(caixa);
  } catch {}
};
setTimeout(avisa, 8000); setInterval(avisa, 36e5);
