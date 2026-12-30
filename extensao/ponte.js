// Entre a página e a extensão. Só passa adiante a ficha de pokémon, com os campos certos, e só se a pessoa ligou a permissão.
const inteiro = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
const limpa = f => {
  if (!f || !inteiro(f.id, 1, 1e12) || typeof f.especie !== 'string' || f.especie.length > 40 || !inteiro(f.nivel, 1, 99999)) return null;
  if (!Array.isArray(f.iv) || f.iv.length !== 6 || !f.iv.every(v => inteiro(v, 1, 32))) return null;
  if (!(f.qualidade > 0 && f.qualidade < 5) || !inteiro(f.potencia, 1, 5) || typeof f.shiny !== 'boolean') return null;
  return {id: f.id, especie: f.especie, nivel: f.nivel, iv: f.iv, qualidade: f.qualidade, potencia: f.potencia, shiny: f.shiny};
};
addEventListener('message', async e => {
  if (e.source !== window || e.origin !== location.origin || e.data?.guiaPokeidle !== 'ficha') return;
  try {
    const {enviar} = await chrome.storage.local.get('enviar');
    if (enviar !== true) return;
    const ficha = limpa(e.data.ficha);
    if (ficha) await chrome.runtime.sendMessage({ficha});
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
