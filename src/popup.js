/**
 * 插件弹出页面脚本
 * 使用Vue.js创建用户界面
 */

import { createApp } from 'vue';
import PopupApp from './components/PopupApp.vue';

// 创建Vue应用实例
const app = createApp(PopupApp);

// 挂载到DOM
app.mount('#app');

// 导出应用实例供调试使用
window.app = app;