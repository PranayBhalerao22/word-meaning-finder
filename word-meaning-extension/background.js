chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "findMeaning",
    title: "Find meaning of '%s'",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === "findMeaning") {
    chrome.storage.local.set({ selectedWord: info.selectionText });
  }
});
