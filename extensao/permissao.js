import {BANCO} from './config.js';
const caixa = document.querySelector('#enviar'), estado = document.querySelector('#estado');
// Começa desmarcada. Marcar ou desmarcar vale na hora.
const mostra = async () => {
  const {enviar, total = 0} = await chrome.storage.local.get(['enviar', 'total']);
  caixa.checked = enviar === true;
  estado.textContent = enviar !== true ? '' : BANCO.url && BANCO.chave ? `Obrigado! Fichas enviadas: ${total}` : 'Obrigado! Nesta versão o envio ainda não começou.';
};
caixa.onchange = async () => { await chrome.storage.local.set({enviar: caixa.checked}); mostra(); };
mostra();

document.querySelector('#versao').textContent = chrome.runtime.getManifest().version;
document.querySelector('#ja').onclick = () => chrome.runtime.reload();
chrome.runtime.sendMessage({versao: 1}).then(nova => {
  if (!nova) return;
  document.querySelector('#nova b').textContent = `Saiu a versão ${nova}`;
  document.querySelector('#nova').hidden = false;
}).catch(() => {});
