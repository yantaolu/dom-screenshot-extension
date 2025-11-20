<template>
  <div class="popup-container">
    <!-- 头部 -->
    <div class="header">
      <div class="icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          t="1752132420443"
          class="icon"
          viewBox="0 0 1024 1024"
          version="1.1"
          p-id="6526"
          width="32"
          height="32"
        >
          <path
            d="M412.245333 757.333333a42.666667 42.666667 0 0 1-56.490666-64l356.48-314.794666a42.666667 42.666667 0 0 1 56.746666 0.256l112.896 101.461333a42.666667 42.666667 0 1 1-57.088 63.488L740.266667 467.626667l-328.021334 289.706666zM810.666667 213.333333h-128a42.666667 42.666667 0 0 1 0-85.333333h170.666666a42.666667 42.666667 0 0 1 42.666667 42.666667v170.666666a42.666667 42.666667 0 0 1-85.333333 0V213.333333zM213.333333 213.333333v128a42.666667 42.666667 0 1 1-85.333333 0V170.666667a42.666667 42.666667 0 0 1 42.666667-42.666667h170.666666a42.666667 42.666667 0 1 1 0 85.333333H213.333333z m597.333334 597.333334v-128a42.666667 42.666667 0 0 1 85.333333 0v170.666666a42.666667 42.666667 0 0 1-42.666667 42.666667h-170.666666a42.666667 42.666667 0 0 1 0-85.333333h128zM213.333333 810.666667h128a42.666667 42.666667 0 0 1 0 85.333333H170.666667a42.666667 42.666667 0 0 1-42.666667-42.666667v-170.666666a42.666667 42.666667 0 0 1 85.333333 0v128z m170.666667-298.666667a128 128 0 1 1 0-256 128 128 0 0 1 0 256z m0-85.333333a42.666667 42.666667 0 1 0 0-85.333334 42.666667 42.666667 0 0 0 0 85.333334z"
            p-id="6527"
            fill="#1296db"
          />
        </svg>
      </div>
      <h1 class="title">DOM截图工具</h1>
    </div>

    <!-- 使用说明 -->
    <div class="content">
      <div class="instruction">
        <h3>使用方法：</h3>
        <ol>
          <li>在网页上右键点击要截图的元素</li>
          <li>选择"截图此元素"菜单项</li>
          <li>等待截图完成</li>
          <li>图片将自动复制到剪贴板</li>
        </ol>
      </div>

      <!-- 功能特性 -->
      <div class="features">
        <h3>功能特性：</h3>
        <ul>
          <li>✅ 高清截图（2倍分辨率）</li>
          <li>✅ 自动复制到剪贴板</li>
          <li>✅ 支持所有DOM元素</li>
          <li>✅ 实时加载提示</li>
        </ul>
      </div>

      <!-- 状态信息 -->
      <div class="status">
        <div class="status-item">
          <span class="label">插件状态：</span>
          <span class="value active">{{ extensionStatus }}</span>
        </div>
        <div class="status-item">
          <span class="label">版本：</span>
          <span class="value">v1.0.0</span>
        </div>
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="footer">
      <button @click="testScreenshot" class="btn btn-primary" :disabled="isLoading">
        <span v-if="isLoading">测试中...</span>
        <span v-else>测试功能</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

// 定义消息接口
interface TestMessage {
  action: 'test';
}

// 响应式数据
const extensionStatus = ref<string>('正常运行');
const isLoading = ref<boolean>(false);

/**
 * 测试截图功能
 */
const testScreenshot = async (): Promise<void> => {
  isLoading.value = true;
  try {
    // 获取当前活动标签页
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (tab.id) {
      // 向content script发送测试消息
      const message: TestMessage = { action: 'test' };
      await chrome.tabs.sendMessage(tab.id, message);
    }

    // 显示成功消息
    showMessage('功能测试完成！请在网页上右键使用。', 'success');
  } catch (error) {
    console.error('测试失败:', error);
    showMessage('测试失败，请确保在网页上使用此插件。', 'error');
  } finally {
    isLoading.value = false;
  }
};

/**
 * 打开帮助页面
 */
const openHelp = (): void => {
  chrome.tabs.create({
    url: 'https://github.com/zumer/snapdom',
  });
};

/**
 * 显示消息提示
 * @param {string} message - 消息内容
 * @param {string} type - 消息类型
 */
const showMessage = (message: string, type: 'success' | 'error'): void => {
  // 这里可以添加消息提示逻辑
  console.log(`${type}: ${message}`);
};

// 组件挂载后的初始化逻辑
onMounted(() => {
  console.log('DOM截图工具已加载');
});
</script>

<style scoped>
.popup-container {
  width: 300px;
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
}

.header {
  background: linear-gradient(135deg, #007bff, #0056b3);
  color: white;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.icon {
  flex-shrink: 0;
}

.title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.content {
  padding: 16px;
}

.instruction,
.features {
  margin-bottom: 20px;
}

.instruction h3,
.features h3 {
  margin: 0 0 8px 0;
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.instruction ol {
  margin: 0;
  padding-left: 20px;
  font-size: 13px;
  color: #666;
  line-height: 1.5;
}

.instruction li {
  margin-bottom: 4px;
}

.features ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.features li {
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
  padding-left: 4px;
}

.status {
  border-top: 1px solid #eee;
  padding-top: 16px;
  margin-top: 16px;
}

.status-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 13px;
}

.label {
  color: #666;
}

.value {
  color: #333;
  font-weight: 500;
}

.value.active {
  color: #28a745;
}

.footer {
  padding: 16px;
  border-top: 1px solid #eee;
  display: flex;
  gap: 8px;
}

.btn {
  flex: 1;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #0056b3;
}

.btn-secondary {
  background: #f8f9fa;
  color: #6c757d;
  border: 1px solid #dee2e6;
}

.btn-secondary:hover {
  background: #e9ecef;
}
</style>
