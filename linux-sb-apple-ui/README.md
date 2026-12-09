# PureSB 浏览器插件

参考 Apple Human Interface Guidelines（macOS / iOS 液态玻璃设计语言）为 [linux.sb](https://linux.sb/)（烧饼社区）打造的极简纯净界面美化扩展（Manifest V3）。

## 特性
- **毛玻璃吸顶导航栏**：`backdrop-filter: saturate(180%) blur(20px)` + Spotlight 风格胶囊搜索框
- **Apple 色彩与材质体系**：`#F5F5F7` 画布、柔和多层环境阴影、`14px~18px` 统一圆角
- **完整深浅色适配**：自动跟随网站深浅色状态，也可在插件弹窗强制切换浅色/深色
- **iOS 分段控制器与 Finder 侧边栏**：工具栏 Tab、左侧分类导航、胶囊徽章与统计数字优化
- **macOS 风格控制面板**：支持实时无刷新切换强调色（5 种 Apple 系统色）、毛玻璃开关、宽屏阅读、隐藏右侧推广（默认关闭，不影响点广告领积分）与专注模式

## 安装方式（Chrome / Edge / Arc / Brave）
1. 打开浏览器扩展管理页：`chrome://extensions/`（Edge 为 `edge://extensions/`）
2. 打开右上角 **开发者模式**
3. 点击 **加载已解压的扩展程序**
4. 选择本文件夹 `linux-sb-apple-ui` 即可生效
