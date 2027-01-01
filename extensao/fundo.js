// Esta extensão não envia nada sobre a pessoa, a conta ou os pokémon. Dólar e versão só buscam informação pública; a contagem de quem está com o HUD aberto manda um número sorteado.
// Cotação pública do dólar, no máximo uma vez por hora. O pedido não leva nada da pessoa nem da conta.
let pedindo = null;
const dolar = async () => {
  const {dolar: d} = await chrome.storage.local.get('dolar');
  if (d && Date.now() - d.t < 36e5) return d;
  try {
    const r = await fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL', {credentials: 'omit', referrerPolicy: 'no-referrer'});
    const v = Number((await r.json()).USDBRL.bid);
    if (r.ok && v > 1 && v < 50) { const novo = {v, t: Date.now()}; await chrome.storage.local.set({dolar: novo}); return novo; }
  } catch {}
  return d ?? null;
};
// Versão nova: pergunta ao GitHub no máximo uma vez por dia. Só avisa: não baixa nem troca nada sozinha.
const maior = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
// Depois do "Já extraí", a extensão reinicia e recarrega só a aba onde a pessoa clicou.
chrome.storage.local.get('aba').then(async ({aba}) => { if (aba == null) return; await chrome.storage.local.remove('aba'); await chrome.tabs.reload(aba); }).catch(() => {});
// Quantos estão com o HUD aberto. A cada 5 minutos, com o jogo aberto, manda só um número sorteado, que vale até fechar o navegador. Desliga em Configurações > Tema.
const CONTA = 'https://sleymiaozxcueotdcigc.supabase.co/rest/v1/rpc/conta_online', CHAVE = 'sb_publishable_kjGJoDe0LRtPoUdQue7eQA_cg8MAPt0'; // chave pública: só chama a contagem
let contando = null;
const online = async () => {
  if ((await chrome.storage.local.get('semContagem')).semContagem) return {off: true};
  const {online: o = {}} = await chrome.storage.session.get('online');
  const diz = () => o.n > 0 && Date.now() - o.t < 15 * 6e4 ? {n: o.n, t: o.t} : {};
  if (o.tentou && Date.now() - o.tentou < 285e3) return diz();
  o.id ??= crypto.randomUUID(); o.tentou = Date.now(); await chrome.storage.session.set({online: o});
  try {
    const r = await fetch(CONTA, {method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: {apikey: CHAVE, 'content-type': 'application/json'}, body: JSON.stringify({p_id: o.id})});
    const n = r.ok && await r.json();
    if (Number.isInteger(n) && n > 0 && n < 1e6) { o.n = n; o.t = Date.now(); await chrome.storage.session.set({online: o}); }
  } catch {}
  return diz();
};
let olhando = null;
const versao = async () => {
  if (chrome.runtime.getManifest().update_url) return null; // instalada pela loja: o navegador já atualiza sozinho
  let {versao: v} = await chrome.storage.local.get('versao');
  if (!v || Date.now() - v.t >= 864e5) {
    let n = v?.n ?? null;
    try {
      const r = await fetch('https://api.github.com/repos/VtVasconcelos/pokeidle-hud/releases/latest', {credentials: 'omit', referrerPolicy: 'no-referrer'});
      const t = r.ok && /^v(\d+\.\d+\.\d+)$/.exec((await r.json()).tag_name);
      if (t) n = t[1];
    } catch {}
    v = {n, t: Date.now()}; await chrome.storage.local.set({versao: v});
  }
  const nova = v.n && maior(v.n, chrome.runtime.getManifest().version) ? v.n : null;
  await chrome.action.setBadgeText({text: nova ? 'novo' : ''});
  return nova;
};
chrome.runtime.onMessage.addListener((m, quem, responde) => {
  if (quem.id !== chrome.runtime.id) return;
  if (m?.dolar) { (pedindo ??= dolar().finally(() => { pedindo = null; })).then(responde, () => responde(null)); return true; }
  if (m?.versao) { (olhando ??= versao().finally(() => { olhando = null; })).then(responde, () => responde(null)); return true; }
  if (m?.online) { (contando ??= online().finally(() => { contando = null; })).then(responde, () => responde(null)); return true; }
  if (m?.recarrega) { chrome.storage.local.set({aba: quem.tab?.id ?? null}).finally(() => chrome.runtime.reload()); return; }
});
