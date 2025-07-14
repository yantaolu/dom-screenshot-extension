/**
 * Chrome插件后台脚本
 * 负责创建右键菜单和处理消息传递
 */

// 定义消息类型接口
interface ScreenshotMessage {
  action: "screenshot";
  type?: "snapdom" | "html2canvas";
}

// 插件安装时创建右键菜单
chrome.runtime.onInstalled.addListener((): void => {
  // 创建右键菜单项
  chrome.contextMenus.create({
    id: "dom-screenshot",
    title: "截图此元素",
    contexts: ["all"],
  });
  // // snapdom 菜单
  // chrome.contextMenus.create({
  //   parentId: "dom-screenshot",
  //   id: "dom-screenshot-snapdom",
  //   title: "使用 snapdom",
  //   contexts: ["all"],
  // });
  // // html2canvas 菜单
  // chrome.contextMenus.create({
  //   parentId: "dom-screenshot",
  //   id: "dom-screenshot-html2canvas",
  //   title: "使用 html2canvas",
  //   contexts: ["all"],
  // });
});

// 处理右键菜单点击事件
chrome.contextMenus.onClicked.addListener((info: chrome.contextMenus.OnClickData, tab?: chrome.tabs.Tab): void => {
  if (
    // info.menuItemId === "dom-screenshot-snapdom" ||
    // info.menuItemId === "dom-screenshot-html2canvas"
    info.menuItemId === "dom-screenshot"
  ) {
    // 向content script发送截图消息
    if (tab?.id) {
      const message: ScreenshotMessage = {
        action: "screenshot",
        // type: info.menuItemId.slice(15) as "snapdom" | "html2canvas",
      };
      chrome.tabs.sendMessage(tab.id, message).then(console.log, console.error);
    }
  }
});
