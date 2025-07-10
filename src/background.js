/**
 * Chrome插件后台脚本
 * 负责创建右键菜单和处理消息传递
 */

// 插件安装时创建右键菜单
chrome.runtime.onInstalled.addListener(() => {
  // 创建右键菜单项
  chrome.contextMenus.create({
    id: "dom-screenshot",
    title: "截图此元素",
    contexts: ["all"],
  });
  // snapdom 菜单
  chrome.contextMenus.create({
    parentId: "dom-screenshot",
    id: "dom-screenshot-snapdom",
    title: "使用 snapdom",
    contexts: ["all"],
  });
  // html2canvas 菜单
  chrome.contextMenus.create({
    parentId: "dom-screenshot",
    id: "dom-screenshot-html2canvas",
    title: "使用 html2canvas",
    contexts: ["all"],
  });
});

// 处理右键菜单点击事件
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (
    info.menuItemId === "dom-screenshot-snapdom" ||
    info.menuItemId === "dom-screenshot-html2canvas"
  ) {
    // 向content script发送截图消息
    chrome.tabs.sendMessage(tab.id, {
      action: "screenshot",
      x: info.pageX,
      y: info.pageY,
      type: info.menuItemId.slice(15),
    });
  }
});
