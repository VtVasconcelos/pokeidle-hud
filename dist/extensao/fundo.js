import {BANCO} from './config.js';
// Primeira vez: abre a página que explica tudo. O envio começa desligado.
chrome.runtime.onInstalled.addListener(({reason}) => { if (reason === 'install') chrome.tabs.create({url: 'permissao.html'}); });

const envia = async ficha => {
  if (!BANCO.url || !BANCO.chave) return;
  const {enviar, enviadas = {}, total = 0} = await chrome.storage.local.get(['enviar', 'enviadas', 'total']);
  if (enviar !== true) return;
  // A mesma ficha no mesmo nível não vai de novo.
  const marca = JSON.stringify([ficha.nivel, ficha.iv, ficha.qualidade, ficha.potencia]);
  if (enviadas[ficha.id] === marca) return;
  const r = await fetch(`${BANCO.url}/rest/v1/fichas`, {
    method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
    headers: {apikey: BANCO.chave, 'Content-Type': 'application/json', Prefer: 'return=minimal'},
    body: JSON.stringify({pokemon_id: ficha.id, especie: ficha.especie, nivel: ficha.nivel, iv: ficha.iv, qualidade: ficha.qualidade, potencia: ficha.potencia, shiny: ficha.shiny}),
  });
  if (!r.ok) return;
  const guardadas = Object.entries({...enviadas, [ficha.id]: marca}).slice(-500);
  await chrome.storage.local.set({enviadas: Object.fromEntries(guardadas), total: total + 1});
};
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
let olhando = null;
const versao = async () => {
  if (chrome.runtime.getManifest().update_url) return null; // instalada pela loja: o navegador já atualiza sozinho
  let {versao: v} = await chrome.storage.local.get('versao');
  if (!v || Date.now() - v.t >= 864e5) {
    let n = v?.n ?? null;
    try {
      const r = await fetch('https://api.github.com/repos/VtVasconcelos/pokeidle-guia/releases/latest', {credentials: 'omit', referrerPolicy: 'no-referrer'});
      const t = r.ok && /^v(\d+\.\d+\.\d+)$/.exec((await r.json()).tag_name);
      if (t) n = t[1];
    } catch {}
    v = {n, t: Date.now()}; await chrome.storage.local.set({versao: v});
  }
  const nova = v.n && maior(v.n, chrome.runtime.getManifest().version) ? v.n : null;
  await chrome.action.setBadgeText({text: nova ? 'novo' : ''});
  return nova;
};
let fila = Promise.resolve();
chrome.runtime.onMessage.addListener((m, quem, responde) => {
  if (quem.id !== chrome.runtime.id) return;
  if (m?.dolar) { (pedindo ??= dolar().finally(() => { pedindo = null; })).then(responde, () => responde(null)); return true; }
  if (m?.versao) { (olhando ??= versao().finally(() => { olhando = null; })).then(responde, () => responde(null)); return true; }
  if (m?.recarrega) { chrome.storage.local.set({aba: quem.tab?.id ?? null}).finally(() => chrome.runtime.reload()); return; }
  if (m?.ficha) fila = fila.then(() => envia(m.ficha)).catch(() => {});
});
