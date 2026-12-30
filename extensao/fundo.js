import {BANCO} from './config.js';
// Primeira vez: abre a página que explica tudo. O envio começa desligado.
chrome.runtime.onInstalled.addListener(({reason}) => { if (reason === 'install') chrome.tabs.create({url: 'permissao.html'}); });

const manda = (caminho, corpo) => fetch(`${BANCO.url}/rest/v1/${caminho}`, {
  method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
  headers: {apikey: BANCO.chave, 'Content-Type': 'application/json', Prefer: 'return=minimal'},
  body: JSON.stringify(corpo),
});
const hex = b => [...new Uint8Array(b)].map(v => v.toString(16).padStart(2, '0')).join('');
const texto = t => new TextEncoder().encode(t);
const resumo = async t => hex(await crypto.subtle.digest('SHA-256', texto(t)));
// Código do treinador: o nome não vai, só esta conta feita com ele. Ela é lenta de propósito, para atrapalhar quem quiser testar muitos nomes.
// Não é anonimato: quem já sabe o nome refaz a conta e confere. Está escrito assim em PRIVACIDADE.md.
const codigoDe = async nome => {
  const n = nome.normalize('NFC').toLowerCase(), {codigos = {}} = await chrome.storage.local.get('codigos');
  if (codigos[n]) return codigos[n];
  const base = await crypto.subtle.importKey('raw', texto(n), 'PBKDF2', false, ['deriveBits']);
  const c = hex(await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: texto('pokeidle-hud/1'), iterations: 600000}, base, 128));
  await chrome.storage.local.set({codigos: {...codigos, [n]: c}});
  return c;
};
// Segredo sorteado neste navegador: só com ele dá para trocar ou apagar o que foi enviado daqui.
// Cada conta do jogo usa um derivado diferente, para o banco não ligar uma conta à outra. codigo vazio = fichas sem dono.
const segredoDe = async codigo => {
  let {segredo, contas = []} = await chrome.storage.local.get(['segredo', 'contas']);
  if (!segredo) segredo = hex(crypto.getRandomValues(new Uint8Array(32)));
  if (!contas.includes(codigo)) contas = [...contas, codigo];
  await chrome.storage.local.set({segredo, contas});
  return resumo(`${segredo}:${codigo}`);
};

const envia = async (ficha, dono) => {
  if (!BANCO.url || !BANCO.chave) return;
  const {enviar, ligar, aviso, enviadas = {}, total = 0} = await chrome.storage.local.get(['enviar', 'ligar', 'aviso', 'enviadas', 'total']);
  if (enviar !== true) return;
  // Quem ligou com o aviso antigo continua mandando só o que aquele aviso dizia.
  const treinador = ligar === true && dono ? await codigoDe(dono) : '';
  // A mesma ficha no mesmo nível não vai de novo.
  const marca = JSON.stringify([ficha.nivel, ficha.iv, ficha.qualidade, ficha.potencia, ...(treinador ? [treinador] : [])]);
  if (enviadas[ficha.id] === marca) return;
  const r = await manda('fichas', {
    pokemon_id: ficha.id, especie: ficha.especie, nivel: ficha.nivel, iv: ficha.iv, qualidade: ficha.qualidade, potencia: ficha.potencia, shiny: ficha.shiny,
    ...(aviso === 2 ? {chave: await resumo(await segredoDe(treinador))} : {}), ...(treinador ? {treinador} : {}),
  });
  if (!r.ok) return;
  const guardadas = Object.entries({...enviadas, [ficha.id]: marca}).slice(-500);
  await chrome.storage.local.set({enviadas: Object.fromEntries(guardadas), total: total + 1});
};
// A equipe: só a última versão fica guardada. Mudou a formação: no máximo um envio por minuto. Mudou só o nível: um a cada 30 minutos.
const enviaEquipe = async (equipe, dono) => {
  if (!BANCO.url || !BANCO.chave || !dono) return;
  const {ligar, equipes = {}} = await chrome.storage.local.get(['ligar', 'equipes']);
  if (ligar !== true) return;
  const treinador = await codigoDe(dono), antes = equipes[treinador];
  // O que só aparece com a ficha ou o tabuleiro abertos continua valendo da última vez.
  const pokemon = equipe.pokemon.map(p => {
    const v = antes?.equipe.pokemon.find(x => x.id === p.id);
    return {...(v?.iv ? {iv: v.iv} : {}), ...(v?.refino ? {refino: v.refino} : {}), ...p, ...(p.golpe && v?.golpe?.tipo === p.golpe.tipo ? {golpe: {...v.golpe, ...p.golpe}} : {})};
  });
  const tabuleiro = equipe.tabuleiro ?? antes?.equipe.tabuleiro, nova = {pokemon, ...(tabuleiro ? {tabuleiro} : {})};
  const semNivel = e => JSON.stringify([e.tabuleiro, e.pokemon.map(p => [p.id, p.especie, p.mega, p.iv, p.qualidade, p.potencia, p.shiny, p.golpe, p.refino])]);
  const niveis = e => e.pokemon.map(p => p.nivel).join();
  if (antes) {
    const passou = Date.now() - antes.t;
    if (passou < 6e4 || (semNivel(nova) === semNivel(antes.equipe) && (passou < 18e5 || niveis(nova) === niveis(antes.equipe)))) return;
  }
  const r = await manda('rpc/guarda_equipe', {p_segredo: await segredoDe(treinador), p_treinador: treinador, p_equipe: nova});
  if (r.ok) await chrome.storage.local.set({equipes: {...equipes, [treinador]: {t: Date.now(), equipe: nova}}});
};
// Apagar meus dados: desliga o envio e apaga no banco tudo o que saiu deste navegador. Se falhar, o segredo fica para tentar de novo.
const apaga = async () => {
  await chrome.storage.local.set({enviar: false, ligar: false});
  const {segredo, contas = []} = await chrome.storage.local.get(['segredo', 'contas']);
  let n = 0;
  if (segredo) for (const c of contas) {
    const r = await manda('rpc/apaga_dados', {p_segredo: await segredoDe(c)});
    if (!r.ok) throw new Error('não apagou');
    n += Number(await r.json()) || 0;
  }
  await chrome.storage.local.remove(['segredo', 'contas', 'codigos', 'equipes', 'enviadas', 'total']);
  return n;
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
let fila = Promise.resolve();
chrome.runtime.onMessage.addListener((m, quem, responde) => {
  if (quem.id !== chrome.runtime.id) return;
  if (m?.dolar) { (pedindo ??= dolar().finally(() => { pedindo = null; })).then(responde, () => responde(null)); return true; }
  if (m?.versao) { (olhando ??= versao().finally(() => { olhando = null; })).then(responde, () => responde(null)); return true; }
  if (m?.recarrega) { chrome.storage.local.set({aba: quem.tab?.id ?? null}).finally(() => chrome.runtime.reload()); return; }
  if (m?.ficha) fila = fila.then(() => envia(m.ficha, m.dono)).catch(() => {});
  if (m?.equipe) fila = fila.then(() => enviaEquipe(m.equipe, m.dono)).catch(() => {});
  if (m?.apaga) { fila = fila.then(apaga).then(n => responde({n}), () => responde(null)); return true; }
});
