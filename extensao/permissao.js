import {BANCO} from './config.js';
const caixa = document.querySelector('#enviar'), ligar = document.querySelector('#ligar'), apagar = document.querySelector('#apagar'), estado = document.querySelector('#estado');
// Começam desmarcadas, e uma não liga a outra. Marcar ou desmarcar vale na hora.
const mostra = async () => {
  const {enviar, ligar: l, total = 0} = await chrome.storage.local.get(['enviar', 'ligar', 'total']);
  caixa.checked = enviar === true; ligar.checked = l === true;
  estado.textContent = enviar !== true && l !== true ? '' : BANCO.url && BANCO.chave ? `Obrigado! Fichas enviadas: ${total}` : 'Obrigado! Nesta versão o envio ainda não começou.';
};
// aviso: 2 = a pessoa ligou lendo este texto. Quem ligou na versão antiga não tem essa marca.
for (const [c, nome] of [[caixa, 'enviar'], [ligar, 'ligar']]) c.onchange = async () => { await chrome.storage.local.set({[nome]: c.checked, ...(c.checked ? {aviso: 2} : {})}); mostra(); };
mostra();
// Pede um segundo clique, porque não dá para desfazer.
let certeza = false;
apagar.onclick = async () => {
  if (!certeza) { certeza = true; apagar.textContent = 'Apagar tudo? Clique de novo'; return; }
  certeza = false; apagar.disabled = true; apagar.textContent = 'Apagando...';
  const r = await chrome.runtime.sendMessage({apaga: 1}).catch(() => null);
  await mostra();
  apagar.disabled = false; apagar.textContent = 'Apagar meus dados';
  estado.textContent = r ? `Pronto. Registros apagados: ${r.n}. O envio está desligado.` : 'O envio está desligado, mas não deu para apagar agora. Tente de novo daqui a pouco.';
};

document.querySelector('#versao').textContent = chrome.runtime.getManifest().version;
document.querySelector('#ja').onclick = () => chrome.runtime.reload();
chrome.runtime.sendMessage({versao: 1}).then(nova => {
  if (!nova) return;
  document.querySelector('#nova b').textContent = `Saiu a versão ${nova}`;
  document.querySelector('#nova').hidden = false;
}).catch(() => {});
