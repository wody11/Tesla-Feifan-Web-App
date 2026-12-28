# 特斯拉非凡模块网页小程序

面向特斯拉非凡模块的移动端网页管理界面项目，包含主版本 **TSL8 Wody** 与实验风格 **Fusion Lab**。

| 版本 | 定位 | 说明 |
| --- | --- | --- |
| **TSL8 Wody**（主版本） | 经典薄荷绿色界面 | 原版兼容性已经由项目维护者进行实际验证；本仓库提供界面展示与独立模拟开发示例。 |
| **Fusion Lab**（实验版本） | 蓝白融合风格 | 新布局与仪表交互实验，**真实设备兼容性尚未验证**。 |

本仓库展示网页界面、交互与模拟数据。公开开发代码不含实际设备通信、真实车辆控制、升级载荷、生产授权或私密数据；原版界面截图用于说明布局，不代表公开样例可实际连接设备。

## TSL8 Wody · 主版本

### 原版界面展示

从本地原版网页进行隔离、只读、脱敏的浏览器截图。蓝牙、设备操作和升级均未执行。

| 蓝牙连接 | 我的与模块管理 | 固件选择及升级界面 |
| :---: | :---: | :---: |
| <img src="tsl8-wody/docs/images/09-original-connection.png" width="235" alt="原版蓝牙连接界面"> | <img src="tsl8-wody/docs/images/10-original-overview.png" width="235" alt="原版我的和模块管理界面"> | <img src="tsl8-wody/docs/images/11-original-firmware.png" width="235" alt="原版固件升级界面只读展示"> |

固件页面仅展示原界面布局、示例目录及升级状态；此仓库不提供固件 BIN 文件、真实升级或刷写操作。

### 功能图集

下面是独立公开演示项目在手机视口运行的实际界面。数据均为模拟。

**状态与连接**

| 未连接状态 | 连接入口 | 模拟连接成功 |
| :---: | :---: | :---: |
| <img src="tsl8-wody/docs/images/01-mobile-status.png" width="235" alt="状态首页"> | <img src="tsl8-wody/docs/images/02-mobile-connect-idle.png" width="235" alt="连接入口"> | <img src="tsl8-wody/docs/images/03-mobile-connect-success.png" width="235" alt="模拟连接完成"> |

**运行状态、仪表与显示**

| 模块在线状态 | 仪表预览 | 显示设置 |
| :---: | :---: | :---: |
| <img src="tsl8-wody/docs/images/04-mobile-status-connected.png" width="235" alt="模拟模块在线"> | <img src="tsl8-wody/docs/images/05-mobile-gauge.png" width="235" alt="模拟仪表"> | <img src="tsl8-wody/docs/images/06-mobile-settings.png" width="235" alt="显示设置和升级展示"> |

| 深色外观 | 我的 / 项目说明 |
| :---: | :---: |
| <img src="tsl8-wody/docs/images/07-mobile-dark.png" width="235" alt="深色外观"> | <img src="tsl8-wody/docs/images/08-mobile-about.png" width="235" alt="关于项目"> |

- 模块状态与连接流程：显示连接、断开、型号、版本等模拟信息。
- 仪表：车速、电量、温度等模拟读数。
- 显示设置：浅色、深色、跟随系统与本地偏好保存。
- 原版模块管理与固件升级：只读展示界面，不包含实际固件或升级逻辑。
- [TSL8 Wody 完整开发与使用说明](tsl8-wody/README.md)。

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

- TSL8：2 组 Node.js 单测、390px 和 1280px 的模拟 UI 浏览器测试；另有原版界面隔离只读截图。
- Fusion：3 组 Node.js 单测、390px、768px、1280px 的模拟 UI 浏览器测试。
- 公开程序仅验证网页 UI 与模拟交互，不证明真实蓝牙、车辆控制或固件升级能力。

欢迎按版本提交界面问题和改进建议，请注明浏览器、屏幕尺寸、复现步骤及预期效果。不得提交个人设备数据、密钥、原始固件或真实车辆操作功能。

## 许可

仓库暂未指定开源许可证，授权条款待项目权利人确认。公开可见不代表已经授予复制、修改及分发授权。第三方未确认许可素材未纳入。
