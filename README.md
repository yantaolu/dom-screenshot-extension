# DOM截图工具 - Chrome浏览器插件

基于Vue技术栈和@zumer/snapdom包开发的Chrome浏览器插件，支持右键截图DOM节点并自动复制到剪贴板。

## 功能特性

- ✅ **右键菜单集成**：在任意DOM元素上右键即可截图
- ✅ **高清截图**：支持2倍分辨率，确保图片清晰度
- ✅ **自动复制**：截图完成后自动复制到系统剪贴板
- ✅ **实时反馈**：提供加载提示和操作结果反馈
- ✅ **Vue.js界面**：现代化的弹出页面界面
- ✅ **跨域支持**：支持截图包含跨域资源的元素

## 技术栈

- **前端框架**：Vue 3
- **截图库**：@zumer/snapdom
- **构建工具**：Webpack 5
- **样式处理**：CSS3 + 响应式设计
- **浏览器API**：Chrome Extension Manifest V3

## 项目结构

```
node-screenshot/
├── manifest.json          # Chrome插件配置文件
├── package.json           # 项目依赖配置
├── webpack.config.js      # Webpack构建配置
├── .babelrc              # Babel转译配置
├── src/                  # 源代码目录
│   ├── background.js     # 后台脚本
│   ├── content.js        # 内容脚本
│   ├── content.css       # 内容脚本样式
│   ├── popup.js          # 弹出页面脚本
│   ├── popup.html        # 弹出页面HTML
│   └── components/       # Vue组件
│       └── PopupApp.vue  # 主弹出页面组件
├── icons/                # 插件图标
│   ├── icon16.svg
│   ├── icon48.svg
│   └── icon128.svg
└── dist/                 # 构建输出目录
```

## 安装和使用

### 1. 安装依赖

```bash
npm install
```

### 2. 构建插件

```bash
# 开发模式（监听文件变化）
npm run dev

# 生产模式构建
npm run build
```

### 3. 加载到Chrome浏览器

1. 打开Chrome浏览器
2. 访问 `chrome://extensions/`
3. 开启"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择项目的 `dist` 目录

### 4. 使用插件

1. 在任意网页上右键点击要截图的DOM元素
2. 在右键菜单中选择"截图此元素"
3. 等待截图处理完成
4. 图片将自动复制到剪贴板，可直接粘贴使用

## 开发说明

### 核心文件说明

- **background.js**：处理右键菜单创建和剪贴板操作
- **content.js**：负责DOM节点截图和用户交互
- **PopupApp.vue**：插件弹出页面的Vue组件

### 截图流程

1. 用户右键点击DOM元素
2. content.js记录目标元素
3. background.js接收菜单点击事件
4. 调用@zumer/snapdom进行截图
5. 将截图数据传递给background.js
6. background.js将图片复制到剪贴板
7. 显示操作结果反馈

### 自定义配置

可以在 `content.js` 中修改截图配置：

```javascript
const canvas = await snapdom(currentTargetElement, {
  backgroundColor: '#ffffff',  // 背景色
  scale: 2,                   // 分辨率倍数
  useCORS: true,             // 跨域支持
  allowTaint: true,          // 允许污染画布
  logging: false,            // 调试日志
  width: currentTargetElement.offsetWidth,
  height: currentTargetElement.offsetHeight
});
```

## 权限说明

插件需要以下权限：

- `contextMenus`：创建右键菜单
- `activeTab`：访问当前活动标签页
- `clipboardWrite`：写入剪贴板

## 浏览器兼容性

- Chrome 88+
- 基于Chromium的浏览器（Edge、Opera等）

## 故障排除

### 常见问题

1. **截图失败**：检查目标元素是否包含跨域资源
2. **复制失败**：确保浏览器允许剪贴板访问权限
3. **插件无法加载**：检查manifest.json配置和文件路径

### 调试方法

1. 打开Chrome开发者工具
2. 在Console中查看错误信息
3. 检查插件的background页面和content script

## 许可证

MIT License

## 贡献

欢迎提交Issue和Pull Request来改进这个项目。