# AI 护牙精灵 · AI Tooth Care Elf

智能牙刷场景的口腔护理演示应用。以 **Flutter + HTML + 本地 3D 模型**串联刷牙计时、模拟检测、家庭档案、趋势图、PDF 报告与中英文口腔助手。

### [▶ 直接打开在线原型](https://akeeeh.github.io/ai-tooth-protection-elf/)

无需下载或安装。支持电脑与手机浏览器；[电脑 / 手机并排预览](https://akeeeh.github.io/ai-tooth-protection-elf/design_preview/index.html)。首次加载 3D 资源可能需要稍等，交互与记录保存在当前浏览器中。

**[下载 Android APK](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk)** · **[下载 HTML 完整包](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-source-and-evidence.zip)** · [版本与校验](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/tag/stage6_v2.0)

> 当前为 Demo：登录、设备状态、检测数值和助手回复均为模拟数据，未接入真实牙刷、识别模型或 AI 服务。

## 界面预览

| 首页与牙刷展示 | 牙齿健康与牙位交互 | 中英文口腔助手 |
| --- | --- | --- |
| <img src="docs/images/readme/home-html.png" alt="HTML 原型首页与牙刷 3D 展示" width="220"> | <img src="docs/images/readme/health-html.png" alt="HTML 原型牙齿健康页与牙位交互" width="220"> | <img src="docs/images/readme/assistant-html-en.png" alt="HTML 原型英文模拟助手" width="220"> |

以上为历史 Stage7 HTML 原型截图；[Flutter Web 首页截图](docs/images/readme/home-flutter-web.png)另附。截图不代表 Android 真机验收结果。

## 体验与运行

| 入口 | 说明 |
| --- | --- |
| [在线原型](https://akeeeh.github.io/ai-tooth-protection-elf/) | 直接体验 HTML 原型；与 Flutter / APK 为不同运行环境 |
| Android APK | App **0.6.0+20 / stage6_v2.0**，约 53.9 MB，开发证书签名；安装、升级和系统打印分享待真机验收 |
| HTML 完整包 | 约 120.7 MB，包含原型、源码、模型和证据；安装 Node.js 后，解压并双击“打开护牙精灵.cmd” |
| Git 源码 | 当前仓库已公开，可直接克隆；SDK、依赖缓存和签名私钥不随源码分发 |

也可从源码启动网页：

```bash
git clone https://github.com/Akeeeh/ai-tooth-protection-elf.git
cd ai-tooth-protection-elf
node design_preview/serve.cjs
```

启动成功后，在本机浏览器打开：

```text
http://127.0.0.1:4173/design_preview/index.html#home
```

这是本地预览地址。无需本地启动时，可直接使用上方在线原型。

Flutter 最近验证环境：**Flutter 3.24.5 / Dart 3.5.4 / JDK 17 / Android SDK 34**。

```bash
flutter pub get
flutter run -d chrome
```

连接 Android 手机并开启 USB 调试后，可运行 `flutter run` 选择设备。详细配置见[运行说明](docs/STAGE7_RUN.md)。

## 功能与当前进度

| 模块 | 当前能力 |
| --- | --- |
| 刷牙与检测 | 本地计时、暂停与结束、六步模拟检测、结果草稿与显式保存 |
| 家庭成员 | 三位固定演示成员，各自隔离记录、草稿与模型截图 |
| 牙齿 3D | 32 恒牙 / 20 乳牙教学模型、选牙、区域筛选、张口、截图与复位 |
| 档案与报告 | 本地记录、7 / 30 / 90 天趋势、中英 PDF 报告 |
| 口腔助手 | 离线模拟问答、成员上下文、取消与重试 |
| 中英文界面 | HTML 与 Flutter 双语、独立语言偏好 |

本分支的 HTML **stage6_v1.9** 已通过首页视觉验收。首页集中展示牙刷模型、今日刷牙、当前模式、刷头状态和重点护理区域。查看[五卡索引](docs/DEVELOPMENT.md)了解交互与演示数据。

Flutter **stage6_v2.0** 和已发布的 APK、ZIP 仍保留原首页。Flutter 负责页面、导航和业务状态，仅 3D 区域使用 WebView；HTML、Flutter Web 与 Android 的本地记录相互独立。

推荐体验：**演示登录 → 选择成员 → 刷牙计时 → 模拟检测 → 保存 → 档案 / 趋势 / PDF**。

真实账号、BLE 连接、摄像头采集、真实识别、LLM 和云同步尚未实现。真机安装、升级、性能、键盘、WebView 及打印分享仍待验收；本项目不能用于临床诊断。

## 项目导航

```text
lib/                Flutter 页面、数据、状态与共享组件
design_preview/     HTML / CSS / JavaScript 原型
assets/             模型、字体、图标及资源许可
test/               Flutter 测试
docs/               设计、运行、验收与交接文档
tools/              构建、导出及专项检查脚本
```

- [开发指南](docs/DEVELOPMENT.md)：模块入口、数据约定和验证命令
- [当前迁移与验证报告](docs/STAGE6_NATIVE.md) · [校验摘要](docs/verification/stage6_v2.0/summary.json)
- [项目交接](PROJECT_CONTEXT.md) · [变更记录](CHANGELOG.md) · [开发约定](AGENTS.md)
- [历史 Stage7 交付](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/tag/stage7_v1.0)：冻结旧版，APK 为 0.5.3+19

## 相关项目

| 项目 | 范围 |
| --- | --- |
| [U-Net 多牙荧光分割](https://github.com/Akeeeh/tooth-fluorescence-unet) | PNG 掩膜标注、语义分割与逐人评估 |
| [YOLO 多牙荧光分割](https://github.com/Akeeeh/tooth-fluorescence-yolo) | 多边形标注、实例分割与掩膜合并 |

两个训练项目独立运行，**尚未接入本应用**；其合成数据验证不代表真实照片识别效果。

## 资源许可

第三方声明保留在 [assets/licenses/](assets/licenses/) 与 [third_party_licenses/](third_party_licenses/)。**牙刷 3D 模型的公开分发授权待确认**；DentalVista 的 MIT 许可不覆盖牙刷资源。项目尚未设置统一的代码许可证，仓库公开不代表所有内容均已获得再分发授权。

---

网页版以 [Pages 最近成功部署的提交](https://github.com/Akeeeh/ai-tooth-protection-elf/actions/workflows/pages.yml)为准。分支预览请在本地启动对应版本。
