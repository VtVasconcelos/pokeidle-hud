// Liga a página à extensão: mapa da caça, dólar do dia, quantos estão com o HUD e aviso de versão nova. Não envia nada sobre a pessoa nem sobre a conta.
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

// Quantos estão com o HUD aberto: a ponte pede o número e deixa no navegador, e o painel só mostra. Quem desliga não manda nem vê.
const online = async () => {
  try { const o = await chrome.runtime.sendMessage({online: 1}); if (o) localStorage.setItem(chave('pkp-online'), JSON.stringify(o)); } catch {}
};
online(); setInterval(online, 3e5);
addEventListener('message', e => {
  if (e.source !== window || e.origin !== location.origin || e.data?.pokeidleHud !== 'online' || typeof e.data.liga !== 'boolean') return;
  try { chrome.storage.local.set({semContagem: !e.data.liga}).catch(() => {}); } catch {}
});
// Mudou em uma conta, muda em todas as abertas.
chrome.storage.onChanged.addListener((m, onde) => { if (onde === 'local' && m.semContagem) online(); });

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
