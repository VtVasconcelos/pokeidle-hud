document.querySelector('#versao').textContent = chrome.runtime.getManifest().version;
document.querySelector('#ja').onclick = () => chrome.runtime.reload();
chrome.runtime.sendMessage({versao: 1}).then(nova => {
  if (!nova) return;
  document.querySelector('#nova b').textContent = `Saiu a versão ${nova}`;
  document.querySelector('#nova').hidden = false;
}).catch(() => {});
