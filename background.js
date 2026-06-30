chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'openUpdate') {
    const url = chrome.runtime.getURL(`update.html?os=${message.os}`);
    chrome.tabs.create({ url: url });
  }
});
