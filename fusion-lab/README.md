# Fusion Lab · 实验性融合风格

本项目是 TSL8 Wody 主版本之外的**实验性融合 UI 风格**，来源于 2026-12-19 的展示候选。真实设备及手机蓝牙兼容性尚未实机验证，请不要将其视为主版本或者正式站完整实现。此目录只提供可独立运行的网页模拟，原项目和正式站未被修改。

## 1. 界面实拍与功能介绍

下图均来自本包在真实 Chrome 中的 390×844 本地模拟测试，不是参考网站截图、实车截图或概念图：

### 模拟状态与入口

| 演示首页 | 状态 / 滚轮布局 / 设备与连接 |
| :---: | :---: |
| <img src="docs/images/mobile-home.png" alt="融合风格本地演示入口" width="245"> | <img src="docs/images/mobile-status.png" alt="模拟状态、滚轮、设备和连接信息" width="245"> |

### 三类仪表显示

| 进阶仪表 | 经典仪表 | HUD 镜像显示 |
| :---: | :---: | :---: |
| <img src="docs/images/mobile-gauge.png" alt="进阶模拟仪表" width="245"> | <img src="docs/images/mobile-gauge-classic.png" alt="经典模拟仪表" width="245"> | <img src="docs/images/mobile-gauge-hud.png" alt="HUD 模拟镜像仪表" width="245"> |

HUD 图片为页面实际镜像效果，全部仪表仅显示模拟轨迹，而不是实时车辆信息。

### 设置与氛围灯网页预览

| 浅色显示设置 | 深色主题、胎压单位及模拟提示音设置 | 六分区颜色与亮度预览 |
| :---: | :---: | :---: |
| <img src="docs/images/mobile-settings.png" alt="显示设置" width="245"> | <img src="docs/images/mobile-settings-dark.png" alt="深色显示、胎压单位和模拟提示音" width="245"> | <img src="docs/images/mobile-ambient.png" alt="氛围灯颜色和亮度的网页模拟" width="245"> |

### 关于与帮助

| 我的 / 版本信息 | 使用说明弹层 |
| :---: | :---: |
| <img src="docs/images/mobile-me.png" alt="我的页面和版本信息" width="245"> | <img src="docs/images/mobile-help.png" alt="本地演示使用说明" width="245"> |

技术栈：HTML5、CSS3、原生 JavaScript、Canvas、Web Audio（可选模拟提示音）、Python 标准库本地预览、Node.js 静态构建和单元测试、Cloudflare Worker 静态发布模板。没有实际设备通信组件。历史 v5 的 CSS 和仪表渲染逻辑继续作为视觉基础，演示业务改为独立本地控制。

### 参考版本与兼容性

本目录的样式来自历史 v5 展示候选，保留安全显示逻辑并使用独立模拟数据。开发演示的浏览器行为经过测试，真实设备连接或兼容性尚未实测；正式站与本目录各自独立维护。

### 功能

- 状态页面、滚轮布局示意、设备信息与连接状态只采用明确标注的模拟值。
- 保留历史候选的原始移动端 CSS 和进阶、经典、HUD 仪表渲染，配合历史模拟数据轨迹（不读取真实车辆）。
- 主题、仪表样式、胎压显示单位、模拟提示音启停，以及本地 Canvas 六区灯光颜色/亮度预览。
- 切换到其他页面或退出演示时停止模拟计时及声音；模拟提示音首次默认关闭。
- 独立的本地 HTTP 服务，默认只监听 127.0.0.1；静态 Worker 代码采用显式允许列表、仅 GET/HEAD、HTTPS 与公开主机匹配，默认不开放公网。

## 2. 目录

| 路径 | 用途 |
|---|---|
| site/index.html、site/demo/index.html | 主页面与旧演示路径入口 |
| site/shell/appearance.css | 真实历史候选的样式 |
| site/shell/gauge-view.js | 原仪表显示摘录，剔除实机帧适配入口 |
| site/shell/demo-gauge-trace.js | 原本就独立的模拟数据轨迹 |
| site/shell/demo-tone.js | 原本就独立的本地合成提示音 |
| site/shell/handoff.js、handoff.css | 新的安全模拟页面控制和局部样式 |
| serve-local.py、Start-Fusion-Preview.cmd | 本机预览；可选端口 |
| build.mjs、worker.mjs、wrangler.jsonc | 允许列表资源打包、Worker 和关闭状态配置模板 |
| unit-public.test.mjs | 静态资源完整性、路径、关闭策略、方法限制与安全首部测试 |
| public-asset-hashes.json | 构建资源哈希清单 |
| assets.generated.mjs | 生成的资源表，修改 UI 后重新生成 |
| docs/images/ | Chrome 真实本地截图（仅模拟画面，共 10 张） |
| qa-browser.py、requirements-test.txt | 可选真实浏览器自测脚本与固定测试依赖 |
| browser-qa.json、VALIDATION.md | 本次实际验证结果 |
| SOURCE-BASELINE.json | 参考来源和相关文件 SHA-256（仅元数据） |

## 3. 开发环境准备

Windows、Linux 或 macOS，Python 3.9+（仅标准库），Node.js 20+（仅标准库），现代 Chrome/Edge/Firefox/Safari。无需安装数据库、蓝牙驱动、证书或第三方 Python 包。本地演示无需账号。

进入解压目录，在终端执行 `python serve-local.py --port 8789`，或 Windows 双击 Start-Fusion-Preview.cmd。访问 `http://127.0.0.1:8789/`；关闭命令行即停止。发生端口冲突换端口，不要绑定 0.0.0.0。勿直接 file:// 双击 HTML，因为资源采用根路径。

## 4. 操作方法

1. 首页点「体验演示模式」，状态页出现模拟设备与连接信息。
2. 底栏「仪表」显示模拟速度、功率和压力。进入设置选择进阶、经典、HUD 后返回仪表，选择显示单位、更换主题。
3. 设置「氛围灯网页预览」调整颜色、亮度；预览只绘制页面上的示意图。
4. 「我的」可查看说明，右上角「退出演示」可恢复首页并停止计时。提示音是本地合成信号，需用户主动开启，关闭可停止。

## 5. 二次开发及测试

修改 site 下 HTML/CSS/展示逻辑；使用真实浏览器验证 390px 手机、768px 平板、1280px 桌面。更新打包允许列表时同步修改 build.mjs 与 serve-local.py，确保没有意外发布文件。运行：
```shell
npm run build
npm test
```
构建只读允许列表中的 8 个资源，记录 SHA-256；单元测试核对正文哈希、关闭状态、异域/HTTP 拒绝、GET/HEAD、异常路径及权限策略。本包浏览器入口也经过独立模拟测试，见 VALIDATION.md。扩展浏览器测试（可选）：`python -m pip install -r requirements-test.txt`，没有已安装的 Windows Chrome 时执行 `python -m playwright install chromium`，然后 `python qa-browser.py`。脚本创建临时回环 HTTP 服务和独立 headless context，验证三个尺寸并将模拟截图与 browser-qa.json 保存到本包，自动关闭服务和浏览器。网络请求仅允许本地测试服务（不关闭 CSP）。不要把正式业务代码、实际设备操作或升级资源并入演示。

## 6. 部署模板（默认不发布）

本包只提供模板。进入自有且专用的测试 Worker 项目后自行安装相容 Wrangler，检查 Cloudflare 官方文档与账户权限。先 npm run build 和 npm test，再做本地预览、dry-run，审核产物。wrangler.jsonc 使用新示例名称、workers_dev=false、preview_urls=false、PUBLISH_READY=0，并未指定原账户或绑定资源。专用演示发布前应确认域名、受众和访问控制，使用测试域，而非原正式站名称；不要让预览访问正式数据。按需使用自己的 Cloudflare 账户登录，禁止把密钥写入此包。不含实际线上复开动作。参考：https://developers.cloudflare.com/workers/wrangler/

## 7. 明确排除与限制

不分发真实设备通信（BLE、CAN、车辆控制、鉴权及真实数据采集）、驾驶安全功能修改、OTA/固件、专有原始数据、真实 VIN/设备 ID、升级码、接口密钥、API token、DPAPI 文件、数据库、用户日志、原生产绑定与证书。浏览器连接请求由 CSP 禁止，Worker 禁止蓝牙权限，无外部 API。历史真实实车/手机蓝牙没有复验，本包仅交付独立的网页演示和展示开发起点。
