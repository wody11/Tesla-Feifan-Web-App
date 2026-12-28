# 特斯拉非凡模块网页小程序

面向特斯拉非凡模块的移动端网页管理界面项目，包含主版本 **TSL8 Wody** 与实验风格 **Fusion Lab**。

| 版本 | 定位 | 说明 |
| --- | --- | --- |
| **TSL8 Wody**（主版本） | 经典薄荷绿色界面 | 原版兼容性已经由项目维护者进行实际验证；本仓库提供界面展示与独立模拟开发示例。 |
| **Fusion Lab**（实验版本） | 蓝白融合风格 | 新布局与仪表交互实验，**真实设备兼容性尚未验证**。 |

本仓库展示网页界面、交互与模拟数据。公开开发代码不含实际设备通信、真实车辆控制、升级载荷、生产授权或私密数据；原版界面截图用于说明布局，不代表公开样例可实际连接设备。

## TSL8 Wody · 主版本

主版本原网页包含四个基础页面：**状态、蓝牙、设置、我的**，以及仪表、模块信息、外观和固件管理等相关入口。

以下截图直接由原版发布页面在隔离浏览器中渲染产生。已核对公开页面与本地原始发布目录的首页、CSS、主程序及四个页面模块共 8 个文件，哈希全部一致。界面保留原版布局、图标、文字及导航；未连接真实设备，仅对私密信息及不宜公开的车辆操作项做局部遮盖。

### 状态与蓝牙

| 状态页（完整滚动） | 蓝牙页（未连接） |
| :---: | :---: |
| <img src="tsl8-wody/docs/images/09-actual-status.png" width="320" alt="原版状态页，显示实际功能布局"> | <img src="tsl8-wody/docs/images/10-actual-bluetooth.png" width="320" alt="原版蓝牙页"> |

### 设置与我的

| 设置页（完整滚动） | 我的（原版设备信息、固件、模块管理入口） |
| :---: | :---: |
| <img src="tsl8-wody/docs/images/11-actual-settings.png" width="320" alt="原版设置页及功能分类"> | <img src="tsl8-wody/docs/images/12-actual-my.png" width="320" alt="原版我的页面"> |

### 固件选择与升级

<img src="tsl8-wody/docs/images/13-actual-firmware.png" width="350" alt="原版固件选择和升级页面">

保留实际固件页面视觉布局与可公开的信息，仅做离线只读截图；本仓库不包含真实固件 BIN 文件、授权信息或执行升级的代码。

### 开发与使用

[TSL8 Wody 完整使用说明与独立本地演示](tsl8-wody/README.md)。该公开示例用于网页界面开发，独立于真实设备功能；主版本的兼容性记录来自维护者实际验证。


## Fusion Lab · 实验性融合风格

此版本用于尝试新的移动端 UI 和仪表布局。下列界面均由公开项目在本地真实浏览器中运行产生；未使用真实设备验证兼容性。

| 演示入口 | 状态与设备概览 | 进阶仪表 |
| :---: | :---: | :---: |
| <img src="fusion-lab/docs/images/mobile-home.png" width="225" alt="融合实验首页"> | <img src="fusion-lab/docs/images/mobile-status.png" width="225" alt="模拟状态与设备信息"> | <img src="fusion-lab/docs/images/mobile-gauge.png" width="225" alt="进阶模拟仪表"> |

| 经典仪表 | HUD 镜像仪表 | 显示设置 |
| :---: | :---: | :---: |
| <img src="fusion-lab/docs/images/mobile-gauge-classic.png" width="225" alt="经典仪表"> | <img src="fusion-lab/docs/images/mobile-gauge-hud.png" width="225" alt="HUD镜像仪表"> | <img src="fusion-lab/docs/images/mobile-settings.png" width="225" alt="浅色显示设置"> |

| 深色显示与提示音偏好 | 六区氛围灯预览 | 我的 |
| :---: | :---: | :---: |
| <img src="fusion-lab/docs/images/mobile-settings-dark.png" width="225" alt="深色与提示音偏好"> | <img src="fusion-lab/docs/images/mobile-ambient.png" width="225" alt="模拟六区灯光颜色和亮度"> | <img src="fusion-lab/docs/images/mobile-me.png" width="225" alt="我的页面"> |

| 帮助与使用说明 |
| :---: |
| <img src="fusion-lab/docs/images/mobile-help.png" width="225" alt="帮助"> |

- 三类模拟仪表、主题切换、胎压显示单位和模拟提示音偏好。
- 六区灯光颜色与亮度的本地 Canvas 预览，不控制真实灯光。
- 状态、设备信息和滚轮布局仅作模拟展示。
- [Fusion Lab 完整开发与使用说明](fusion-lab/README.md)。

## 快速开始

推荐 Node.js 22+；Fusion 另需 Python 3.9+。两套程序彼此独立，选择其一运行。

### TSL8 Wody

```shell
cd tsl8-wody
npm test
npm start
```

打开 <http://127.0.0.1:8766/>。

### Fusion Lab

```shell
cd fusion-lab
npm run build
npm test
python serve-local.py --port 8789
```

打开 <http://127.0.0.1:8789/>，点击「体验演示模式」。Windows 可双击 `Start-Fusion-Preview.cmd`。

默认只监听回环地址。Ctrl+C 结束运行。各子项目包含完整目录说明、独立部署模板、测试和校验清单。

## 技术栈与目录

HTML5 / CSS3 / 原生 JavaScript；TSL8 使用 Node.js 静态服务；Fusion 使用 Python 静态服务、Node.js 构建测试与 Canvas。独立 Cloudflare 静态部署模板默认不开放公网与预览。

```text
Tesla-Feifan-Web-App/
├── README.md
├── tsl8-wody/       # 主版本：薄荷绿，模拟界面、原版只读图集
│   ├── public/
│   ├── docs/images/
│   └── README.md
└── fusion-lab/      # 实验版本：融合风格、模拟仪表
    ├── site/
    ├── docs/images/
    └── README.md
```

## 验证与贡献

- TSL8：原版页面隔离只读截图；公开演示 2 组 Node.js 单测、390px 和 1280px 浏览器测试。
- Fusion：3 组 Node.js 单测、390px、768px、1280px 的模拟 UI 浏览器测试。
- 公开程序仅验证网页 UI 与模拟交互，不证明真实蓝牙、车辆控制或固件升级能力。

欢迎按版本提交界面问题和改进建议，请注明浏览器、屏幕尺寸、复现步骤及预期效果。不得提交个人设备数据、密钥、原始固件或真实车辆操作功能。

## 许可

仓库暂未指定开源许可证，授权条款待项目权利人确认。公开可见不代表已经授予复制、修改及分发授权。第三方未确认许可素材未纳入。
