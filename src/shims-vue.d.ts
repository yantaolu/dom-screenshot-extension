/**
 * Vue 组件类型声明文件
 * 用于 TypeScript 识别 .vue 文件
 */

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// 扩展全局类型
declare global {
  interface Window {
    chrome: typeof chrome;
  }
}

export {};
