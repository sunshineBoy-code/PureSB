# PureSB

> 面向 [linux.sb](https://linux.sb/)（烧饼社区）的多风格高颜值主题美化引擎 — 同时提供 **Chrome / Edge 浏览器扩展（Manifest V3）** 与 **油猴 / 脚本猫单文件脚本**。

![Version](https://img.shields.io/badge/version-2.1.1-0071e3?style=flat-square)
![Manifest](https://img.shields.io/badge/manifest-V3-34c759?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-6e6e73?style=flat-square)

---

## 核心特性

### 1. 内置 6 套高颜值主题皮肤（一键无刷新实时切换）
| 主题皮肤 | 风格特点 | 深浅色适配 |
| --- | --- | --- |
| **Apple 极简（默认）** | 清透毛玻璃吸顶顶栏、柔和圆角卡片与细腻环境投影 | 浅色 / 深色自适应 |
| **纸墨护眼风** | 米白宣纸画布 + 宋体/衬线标题 + 朱砂暖红点缀 + 宽松阅读行距 | 宣纸 / 暗褐夜读纸 |
| **Neo-Brutalism 新粗野** | 烧饼暖黄顶栏 + 粗黑描边硬阴影 + 柠檬黄/薄荷青撞色 | 亮黄 / 赛博暗黑黄 |
| **Material You 莫兰迪** | 鼠尾草灰绿画布 + 24px 超大圆润胶囊卡片 + 柔和松林绿 | 浅苔 / 深苔莫兰迪 |
| **Linear 极客暗黑** | 深邃碳黑 + 顶部靛紫极光 + 1px 锋利描边 + 等宽数字 | 纯正暗黑 |
| **VS Code 终端** | Catppuccin Mocha 莫兰迪暗紫 + 冰蓝链接 + 薄荷绿统计 | 纯正暗黑 |

### 2. 实用体验增强
- **100% 全屏宽屏阅读视图**：自适应铺满任意分辨率屏幕，顶栏居中大号 Spotlight 搜索框，左右边线严格对齐。
- **macOS 系统设置分组个人菜单**：将右侧个人信息下方 19 个入口自动划分为「内容与互动」「资产与荣誉」「偏好与管理」，自动排除他人主页菜单，关闭插件自动无损还原。
- **饼友备注标签（按 UID 绑定）**：首页与列表零多余图标干扰，仅在对方个人主页与帖子楼层悬停时提供设置入口，支持 6 色胶囊、悬停小记及 **JSON 一键导出 / 导入备份**。
- **个人主页活跃热力图**：访问 `/user/<UID>` 时自动渲染近 26 周绿色活跃热力图，展示近半年互动统计与连续活跃天数，支持「↻ 同步近期」一键汇总。
- **细节精修**：macOS 悬浮胶囊分页栏、一体化无裂缝回复编辑器、柔和缩进楼中楼卡片、全圆头像，且默认**保留社区广告位**（可在弹窗按需开关）。

---

## 安装方式

### 方式一：浏览器扩展（Chrome / Edge / Arc / Brave 通用）
1. 前往 [Releases](https://github.com/sunshineBoy-code/PureSB/releases) 下载最新 `PureSB-v2.1.1.zip` 并解压到本地文件夹。
2. 打开浏览器扩展管理页：`chrome://extensions/`（Edge 为 `edge://extensions/`）。
3. 开启右上角 **「开发者模式」**，点击 **「加载已解压的扩展程序」**，选择解压后的文件夹即可。
4. 刷新 [https://linux.sb/](https://linux.sb/)，点击工具栏 **PureSB** 图标即可自由切换主题。

### 方式二：油猴 / 脚本猫单文件脚本
- 如果已安装 **Tampermonkey（油猴）** 或 **ScriptCat（脚本猫）**，直接点击以下任一链接即可一键安装（页面右下角会出现极简 `⚙` 悬浮按钮，也可在脚本菜单打开设置）：
  - **Raw 直链安装**：[`PureSB.user.js`（GitHub Raw）](https://raw.githubusercontent.com/sunshineBoy-code/PureSB/main/PureSB.user.js)
  - **Release 安装**：[`PureSB.user.js`（Latest Release）](https://github.com/sunshineBoy-code/PureSB/releases/latest/download/PureSB.user.js)

---

## 文件校验（SHA-256）

| 文件名 | 大小 | SHA-256 |
| --- | --- | --- |
| `PureSB-v2.1.1.zip` | 42.8 KB | `50e6a749e304317a527a1046eb9c7ec3fd4684ad7af1efc4cd946f90043684c8` |
| `PureSB.user.js` (v2.1.1) | 187.8 KB | `a10211b40b79f12f727306e5ab4e7c136a0901c175fe33d1041ff292436255c6` |
| `PureSB-v2.1.0.zip` | 42.7 KB | `493638eb58ed6091012e134bde642a642fa75f4cc68f6982ad0c886d3ffc4dad` |
| `PureSB.user.js` (v2.1.0) | 187.4 KB | `e692303a5973d85b0145b0d1a82aa12735b630b822d0e29d352fae023e1720e3` |
| `PureSB-v2.0.0.zip` | 39.3 KB | `3266bc47fa85ce75ba7bd3b3bbdadbc6875ef4aa396474385ccf3c9550f64af1` |
| `PureSB.user.js` (v2.0.0) | 162.3 KB | `32eff61f9ae4c7e8c30dca8153c6a31cdbe14635e43a814a6afdb5c818787b1b` |
| `PureSB-v1.1.0.zip` | 36.2 KB | `b9da7775cac875119f439b40453ebc49467d424ab13e845cbaff5ee0fd9b91a4` |
| `PureSB-v1.0.4.zip` | 25.9 KB | `4f29574e58cb220e0cc82e74403d047021a1f2ab64f8d026301615f5b85af53e` |
| `PureSB-v1.0.3.zip` | 25.1 KB | `36b2df7992c4fb2854f0739ff673c28eada472fb37a625eaff7c8aa67ac532c5` |
| `PureSB-v1.0.2.zip` | 25.1 KB | `49662b749c9b4c17dd7e9c40670d4145b1e463910e709e073e10403e7b3760a9` |
| `PureSB-v1.0.0.zip` | 24.7 KB | `d7649aafa3aa7e247ab8921cea08f38d360877b9d1b945e141e0caf32e557ea0` |

校验命令：
- **Windows PowerShell**：`Get-FileHash .\PureSB-v2.1.1.zip -Algorithm SHA256`
- **macOS / Linux**：`shasum -a 256 PureSB-v2.1.1.zip`

---

## 隐私与安全声明
- 纯前端 CSS + 轻量本地脚本，**零外部网络请求、不采集任何 Cookie 或个人数据**。
- 仅申请 `storage` 权限用于保存个人外观偏好与本地饼友备注，作用域严格限定在 `https://linux.sb/*`。

## 开源协议
本项目基于 [MIT License](./LICENSE) 开源。
