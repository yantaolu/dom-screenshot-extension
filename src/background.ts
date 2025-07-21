/**
 * Chrome插件后台脚本
 * 负责创建右键菜单和处理消息传递
 */

// 定义消息类型接口
interface ScreenshotMessage {
  action: "screenshot";
  type?: "base64" | "png";
}

// 插件安装时创建右键菜单
chrome.runtime.onInstalled.addListener((): void => {
  // 创建右键菜单项
  chrome.contextMenus.create({
    id: "dom-screenshot",
    title: "DOM 节点截图",
    contexts: ["all"],
  });
  // png 菜单
  chrome.contextMenus.create({
    parentId: "dom-screenshot",
    id: "dom-screenshot-png",
    title: "截取节点图片",
    contexts: ["all"],
  });
  // base64 菜单
  chrome.contextMenus.create({
    parentId: "dom-screenshot",
    id: "dom-screenshot-base64",
    title: "复制截图链接",
    contexts: ["all"],
  });
});

// 处理右键菜单点击事件
chrome.contextMenus.onClicked.addListener((info: chrome.contextMenus.OnClickData, tab?: chrome.tabs.Tab): void => {
  if (
    info.menuItemId === "dom-screenshot-png" ||
    info.menuItemId === "dom-screenshot-base64"
    // info.menuItemId === "dom-screenshot"
  ) {
    // 向content script发送截图消息
    if (tab?.id) {
      const message: ScreenshotMessage = {
        action: "screenshot",
        type: info.menuItemId.slice(15) as "base64" | "png",
      };
      chrome.tabs.sendMessage(tab.id, message).then(console.log, console.error);
    }
  }
});
