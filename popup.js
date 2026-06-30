function launch(os) {
  chrome.runtime.sendMessage({ action: 'openUpdate', os });
  window.close();
}

document.getElementById('btn-windows')?.addEventListener('click', () => launch('windows'));
document.getElementById('btn-linux')?.addEventListener('click', () => launch('linux'));
document.getElementById('btn-mac')?.addEventListener('click', () => launch('mac'));
