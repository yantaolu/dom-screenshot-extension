/**
 * 插件弹出页面脚本
 * 使用Vue.js创建用户界面
 */

import { createApp, App } from 'vue';
import PopupApp from './components/PopupApp.vue';

// 创建Vue应用实例
const app: App = createApp(PopupApp);

// 挂载到DOM
app.mount('#app');

// 扩展 Window 接口以支持 app 属性
declare global {
  interface Window {
    app: App;
  }
}

// 导出应用实例供调试使用
window.app = app;
