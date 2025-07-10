/**
 * Chrome插件内容脚本
 * 负责DOM节点截图和与页面交互
 */

import { snapdom } from "@zumer/snapdom";
import html2canvas from "html2canvas";

// 定义消息类型接口
interface ScreenshotMessage {
  action: 'screenshot' | 'test';
  x?: number;
  y?: number;
  type?: 'snapdom' | 'html2canvas';
}

interface ScreenshotResult {
  success: boolean;
  error?: string;
}

// 当前右键点击的元素
let currentTargetElement: Element | null = null;

/**
 * 监听右键点击事件，记录目标元素
 */
document.addEventListener(
  "contextmenu",
  (event: MouseEvent): void => {
    currentTargetElement = event.target as Element;
  },
  true
);

/**
 * 监听来自background script的消息
 */
chrome.runtime.onMessage.addListener((request: ScreenshotMessage, sender: chrome.runtime.MessageSender, sendResponse: (response: ScreenshotResult) => void): boolean => {
  if (request.action === "screenshot" && request.type) {
    handleScreenshot(request.type)
      .then((result) => {
        sendResponse(result);
      })
      .catch((error) => {
        console.error("截图处理失败:", error);
        sendResponse({ success: false, error: error.message });
      });
    return true; // 保持消息通道开放
  }
  return false; // 不处理其他消息
});

/**
 * 获取 dataurl
 * @param {"snapdom" | "html2canvas"} type - 截图类型
 * @returns {Promise<string>} 返回图片的 data URL
 */
async function getImageData(type: 'snapdom' | 'html2canvas'): Promise<string> {
  if (!currentTargetElement) {
    throw new Error("未找到目标元素");
  }

  if (type === "snapdom") {
    const result = await snapdom(currentTargetElement as HTMLElement, {
      scale: 2,
      format: "png",
    });
    return result.toCanvas().then((canvas: HTMLCanvasElement): string => {
      return canvas.toDataURL("image/png");
    });
  }
  const { width, height } = currentTargetElement.getBoundingClientRect();
  const canvas = await html2canvas(currentTargetElement as HTMLElement, {
    width,
    height,
    scale: 1,
    useCORS: true,
    allowTaint: true,
    logging: true,
  });
  return canvas.toDataURL("image/png");
}

/**
 * 处理DOM节点截图
 * @param {"snapdom" | "html2canvas"} type - 截图类型
 * @returns {Promise<ScreenshotResult>} 截图结果
 */
async function handleScreenshot(type: 'snapdom' | 'html2canvas'): Promise<ScreenshotResult> {
  try {
    if (!currentTargetElement) {
      throw new Error("未找到目标元素");
    }

    // 显示加载提示
    showLoadingIndicator();

    const imageData = await getImageData(type);

    try {
      // 将base64转换为blob
      const response = await fetch(imageData);
      const blob = await response.blob();

      try {
        if (document.hasFocus()) {
          // 创建ClipboardItem并写入剪贴板
          const clipboardItem = new ClipboardItem({ [blob.type]: blob });

          await navigator.clipboard.write([clipboardItem]);

          showSuccessMessage("图片已成功复制到剪贴板");
        } else {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = decodeURIComponent("dom-screenshot.png");
          link.click();
          URL.revokeObjectURL(url);
          showSuccessMessage("图片已保存");
        }
      } catch (e) {
        console.error(e);
        window.open(imageData);
      }
    } catch (error) {
      console.error("复制图片到剪贴板时出错:", error);
      throw error;
    }

    return { success: true };
  } catch (error) {
    showErrorMessage("截图失败: " + (error as Error).message);
    hideLoadingIndicator();
    throw error;
  } finally {
    hideLoadingIndicator();
  }
}

/**
 * 显示加载指示器
 */
function showLoadingIndicator(): void {
  const indicator = document.createElement("div");
  indicator.id = "screenshot-loading";
  indicator.innerHTML = `
    <div class="loading-content">
      <div class="spinner"></div>
      <span>正在截图...</span>
    </div>
  `;
  indicator.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 20px;
    border-radius: 8px;
    z-index: 10000;
    font-family: Arial, sans-serif;
    font-size: 14px;
  `;

  document.body.appendChild(indicator);
}

/**
 * 隐藏加载指示器
 */
function hideLoadingIndicator(): void {
  const indicator = document.getElementById("screenshot-loading");
  if (indicator) {
    indicator.remove();
  }
}

/**
 * 显示成功消息
 * @param {string} message - 成功消息
 */
function showSuccessMessage(message: string): void {
  showMessage(message, "success");
}

/**
 * 显示错误消息
 * @param {string} message - 错误消息
 */
function showErrorMessage(message: string): void {
  showMessage(message, "error");
}

/**
 * 显示消息提示
 * @param {string} message - 消息内容
 * @param {string} type - 消息类型 (success|error)
 */
function showMessage(message: string, type: 'success' | 'error'): void {
  const messageEl = document.createElement("div");
  messageEl.innerHTML = message;
  messageEl.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 6px;
    color: white;
    font-family: Arial, sans-serif;
    font-size: 14px;
    z-index: 10001;
    max-width: 300px;
    word-wrap: break-word;
    background: ${type === "success" ? "#4CAF50" : "#f44336"};
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  `;

  document.body.appendChild(messageEl);

  // 3秒后自动移除
  setTimeout(() => {
    if (messageEl.parentNode) {
      messageEl.remove();
    }
  }, 3000);
}
