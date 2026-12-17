# AI 护牙精灵 · AI Tooth Care Elf

面向智能牙刷场景的口腔护理演示平台，包含 **HTML 交互原型**和 **Flutter 应用**。平台把家庭成员切换、刷牙计时、模拟菌斑检测、牙位级 3D 展示、健康档案、趋势图、PDF 报告和口腔助手串成一条可体验、可修改的流程。

模型交互、本地计时、记录保存和文件导出会实际运行；登录、设备连接、电量、检测数值及助手回复使用 **Demo / 演示数据**，未接入真实硬件、识别模型或 AI 服务。

## 当前APK · Stage6原生迁移

### [⬇ 下载当前 APK · 0.6.0+20](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk)

约53.9 MB，Stage6开发验收交付，包含已确认网页的Mock助手、中英界面、字体、实心图标、圆角选择菜单及文案调整。使用上一版相同开发证书，版本码20；真机安装/升级与系统打印分享尚未验收。[迁移与验证报告](docs/STAGE6_NATIVE.md) · [校验摘要](docs/verification/stage6_v2.0/summary.json)。[下载最新版HTML完整包（ZIP）](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-source-and-evidence.zip) · [本版全部附件与校验](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/tag/stage6_v2.0)。解压后双击“打开护牙精灵.cmd”启动本地网页；需要已安装Node.js。仓库保持私有，下载需登录有权限的GitHub账号。

## 历史Stage7远端下载

### [⬇ 下载 HTML 原型完整包（ZIP）](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-source-and-evidence.zip)

约198 MB，包含 HTML 原型、3D 模型和必要资源，同时包含 Flutter 源码与测试证据。点击下载 ZIP，解压后按下方“本地运行 HTML 原型”的步骤启动；这不是在线演示网页。

### [⬇ 下载历史 Android APK](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-debug.apk)

约122 MB，冻结的旧版Android开发验收包，App **0.5.3+19**，不包含当前Stage6原生迁移。

[全部交付与校验文件](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/tag/stage7_v1.0) · [功能完成情况](docs/STAGE7_FUNCTIONS.md) · [测试报告](docs/STAGE7.md) · [开发交接](PROJECT_CONTEXT.md)

> 这是私有仓库，查看、克隆和下载需要登录有权限的 GitHub 账号；未登录时可能显示 404。当前为教学与开发演示，不能用于临床诊断，助手仅供参考，不替代专业牙医检查。

## 界面预览

以下为 HTML 原型在 Stage7 回归时的实际截图。运行时使用可交互的本地 3D 模型；截图用于介绍页面。

| 首页与牙刷展示 | 牙齿健康与牙位交互 | 中英文 Mock 口腔助手 |
| --- | --- | --- |
| <img src="docs/images/readme/home-html.png" alt="HTML 手机首页：牙刷3D、今日刷牙和功能入口" width="220"> | <img src="docs/images/readme/health-html.png" alt="HTML 牙齿健康页：恒牙教学模型、区域和截图操作" width="220"> | <img src="docs/images/readme/assistant-html-en.png" alt="HTML 英文助手：当前成员上下文和模拟对话" width="220"> |

另见 [Flutter 首页截图](docs/images/readme/home-flutter-web.png)（Flutter Web 开发检查截图，非 Android 真机截图）。HTML 和 Flutter 的当前能力并不完全相同，具体见下表。

## 平台能做什么

| 模块 | 主要功能 | 当前实现 |
| --- | --- | --- |
| 首页与设备 | 牙刷 GLB 展示、旋转/缩放/复位，今日刷牙、周趋势、刷牙模式、刷头提醒 | 两端已有；连接、电量和耗材天数为演示值 |
| 家庭成员 | 在固定的三位演示成员间切换，分别查看记录、模型与截图 | 两端已有；成员完整增删改、设备分配未完成 |
| 刷牙与检测 | 本地刷牙计时、暂停、结束；六步 Mock 检测、结果草稿与显式保存 | 两端已有；不采集照片、不执行真实识别 |
| 牙齿健康 | 32 颗恒牙 / 独立 20 颗乳牙教学模型，FDI 选牙、菌斑模拟、区域筛选、张口、截图、恢复记录 | 两端已有；Android 系统 WebView 与目标手机仍待实机验收 |
| 健康档案 | 按成员查看本地记录、时间范围与单次牙位详情 | 两端已有；HTML、Flutter Web、Android 的本地仓储相互独立 |
| 趋势分析 | 7 / 30 / 90 天覆盖参数趋势、演示分档和高频残留牙位 | 两端已有；缺测保留空缺，不补成 0 |
| PDF 报告 | 成员信息、历史数据、牙位分布、三视角模型图及中英报告 | HTML 用浏览器打印；Flutter 用 pdf / printing；手机系统打印与分享待验收 |
| 口腔助手 | 护理知识与演示记录问答 | 两端已有异步Mock、取消/重试、成员隔离及成人/儿童话术；未连接真实AI |
| 中英文与样式 | 语言切换、统一配色和组件规范 | 两端已有中英；Flutter正式gen-l10n、独立语言偏好及新版字体已迁移 |

当前版本：HTML **stage6_v1.4**（已获用户确认）；Flutter **stage6_v2.0 / App0.6.0+20**，本机APK已交付。最新版源码/Release为 **stage6_v2.0**，历史 **stage7_v1.0** 保留；当前能力与验收边界见[原生迁移报告](docs/STAGE6_NATIVE.md)，[Stage7清单](docs/STAGE7_FUNCTIONS.md)仅描述当时冻结快照。

建议按下面的顺序体验：

```text
演示登录 → 选择家庭成员 → 开始刷牙 → 六步模拟检测
                                      ↓
牙位/3D结果草稿 → 点击保存 → 健康档案 → 趋势图 / PDF报告
```

结果草稿只有点击保存后才进入档案；切换成员或重新开始检测会清除未保存草稿。可分别体验有历史记录的成员和无记录成员，观察未知牙位、空态与数据隔离。

## 快速查看与运行

### 1. 只体验应用（历史远端附件）

点击下面的链接可直接下载附件，也可在 [Stage7 Release](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/tag/stage7_v1.0) 查看全部文件：

- [**下载 Android APK**](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-debug.apk)：Android 开发验收包，App 0.5.3+19。
- [**下载 HTML 原型完整包（ZIP）**](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-source-and-evidence.zip)：包含完整源码、HTML、资源和该次测试证据。
- 同名 `.sha256` 和 `PACKAGE_VERIFICATION.json`：下载校验信息。

该 Release 标记为 Demo 预发布，附件是 Stage7 的冻结快照（其中 HTML 为 stage6_v1.1，不包含工作区 stage6_v1.4 的 UI 调整）；后续说明和修改以仓库 `main` 为准。源码分支不存放 APK、交付 ZIP、历史存档或 SDK 缓存；旧文档中的 `deliveries/`、`output/` 路径通常指作者本机工作区，远程下载请使用 Release。

### 2. 克隆源码

先获得此私有仓库的访问权限，再运行：

```bash
git clone https://github.com/Akeeeh/ai-tooth-protection-elf.git
cd ai-tooth-protection-elf
```

下面的命令均在克隆后的仓库根目录执行。

### 3. 本地运行 HTML 原型

先点击上面的“下载 HTML 原型完整包”，解压后进入 `ai_tooth_protection_elf/`，确认里面有 `design_preview/` 和 `assets/`。如果已经通过 Git 克隆，则直接在克隆后的仓库根目录操作。

安装 Node.js 后，在该目录执行：

```bash
node design_preview/serve.cjs
```

**只有启动命令成功运行后，下面地址才可用。** 将地址复制到本机浏览器地址栏；它们是本地预览地址，不是下载链接或 GitHub 在线演示链接：

- 电脑 / 手机 / 并排预览工作台：`http://127.0.0.1:4173/design_preview/index.html`
- 独立自适应页面：`http://127.0.0.1:4173/design_preview/index.html?app=1#home`

原型仅使用 HTML、CSS、原生 JavaScript；预览服务使用 Node 内置模块，不需要 `npm install` 或配置 API Key。工作台提供 1440 × 900 电脑视口和 390 × 844 手机视口，并支持其他手机宽度。

请通过静态服务访问整套原型，不要只双击或单独发送 `index.html`。`127.0.0.1` 仅供本机访问，仓库当前没有部署公开在线演示站点。端口被占用时，可通过 `PREVIEW_PORT` 环境变量更换端口，示例见[运行说明](docs/STAGE7_RUN.md)。

### 4. 运行 Flutter

最近验证环境为 **Flutter 3.24.5 / Dart 3.5.4、JDK 17、Android SDK 34、Gradle / AGP 8.2.1**。SDK 与依赖缓存没有随仓库分发，新机器需自行安装，并在首次获取依赖时联网。

```bash
flutter doctor -v
flutter pub get
flutter devices
flutter run -d chrome
```

连接 Android 手机并开启 USB 调试后，可使用 `flutter run` 选择设备。构建开发 APK：

```bash
flutter build apk --debug
```

源码目前包含 Android 与 Web 工程；未完成 iOS 工程/真机验收。本机曾因 Flutter 选到 Android Studio 内置 JDK 25 而构建失败，使用 JDK 17 后成功。遇到 JDK/Gradle 问题时，先核对 `flutter doctor -v` 中实际使用的 Java 版本，再参考[运行说明](docs/STAGE7_RUN.md)与[构建记录](docs/STAGE7.md)；不要直接照搬作者机器的绝对路径或离线 Maven 缓存路径。

## 项目结构与技术栈

```text
.
├── design_preview/       HTML / CSS / 原生JS原型、Design System、模型适配
├── lib/
│   ├── app/              Flutter主题、路由、应用配置
│   ├── data/             数据模型、Mock仓储、本地存储、检测会话与统计
│   ├── features/         首页、健康、档案、流程、助手、设置、模型组件
│   ├── l10n/             当前Flutter语言资源
│   └── ui/               共享组件、页面壳、动效和模型按钮
├── assets/               本地模型、模型网页、图标、报告字体与许可
├── android/              Android工程
├── web/                  Flutter Web入口
├── test/                 单元 / Widget测试与报告图片fixtures
├── docs/                 功能状态、设计、模型、测试与协作说明
├── tools/                资源构建、版本归档和历次专项检查脚本
├── pubspec.yaml          App版本、Flutter依赖与资源登记
├── pubspec.lock          已解析依赖版本
├── PROJECT_CONTEXT.md    当前状态与后续开发边界
└── CHANGELOG.md          版本变更记录
```

Flutter 使用 Riverpod 管理状态、GoRouter 管理路由、fl_chart 绘制趋势，使用 pdf / printing 生成报告。Android 通过 webview_flutter 承载局部模型；Flutter Web 使用局部 iframe。**页面布局、导航、记录与业务状态由 Flutter 实现，只有 3D 区域使用网页模型。**

HTML 使用独立的本地演示仓储。两套界面沿用相同的数据语义，但没有自动互导或云同步。具体依赖以 `pubspec.lock` 为准。

## 想修改某个功能，从哪里开始

| 修改目标 | 优先查看的文件 / 目录 |
| --- | --- |
| HTML页面、导航和演示入口 | [app.js](design_preview/app.js)、[index.html](design_preview/index.html) |
| HTML颜色、间距、字体和交互 | [Design System](design_preview/DESIGN_SYSTEM.md)、[styles.css](design_preview/styles.css)、[typography.css](design_preview/typography.css)、[interaction-motion.js](design_preview/interaction-motion.js) |
| HTML检测数据 | [stage4-data.js](design_preview/stage4-data.js) |
| HTML档案趋势 / 助手 | [stage5-data.js](design_preview/stage5-data.js)、[stage5-view.js](design_preview/stage5-view.js) / [assistant-service.js](design_preview/assistant-service.js)、[assistant-view.js](design_preview/assistant-view.js) |
| Flutter主题、路由、共享组件 | [app_theme.dart](lib/app/app_theme.dart)、[app_router.dart](lib/app/app_router.dart)、[ui/](lib/ui/) |
| Flutter成员、牙位、记录字段 | [models.dart](lib/data/models.dart)、[mock_repository.dart](lib/data/mock_repository.dart) |
| 本地保存、检测流程与统计 | [data/ 平台存储](lib/data/)、[scan_session.dart](lib/data/scan_session.dart)、[record_analysis.dart](lib/data/record_analysis.dart) |
| Flutter首页 / 健康 / 刷牙检测 | [home/](lib/features/home/)、[health/](lib/features/health/)、[flows/](lib/features/flows/) |
| Flutter档案、趋势与PDF | [archive/](lib/features/archive/)、[report_pdf.dart](lib/features/archive/report_pdf.dart) |
| Flutter助手 / 家庭设备设置 | [assistant/](lib/features/assistant/)、[settings/](lib/features/settings/) |
| 模型组件、ready与JS Bridge | [models/](lib/features/models/)、[care-bridge.js](assets/web/dental/care-bridge.js)、[dental-viewer.js](design_preview/dental-viewer.js) |
| 牙刷网格与查看器 | [网格资源](assets/models/toothbrush/)、[Flutter查看器](assets/web/toothbrush/)、[HTML查看器](design_preview/model-viewer.js) |

修改前请先阅读 [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md)、[开发约定](AGENTS.md)和 [Design System](design_preview/DESIGN_SYSTEM.md)。界面或业务变化按“HTML 原型 → 设计确认 → Flutter 迁移”推进；不要把网页已实现的功能直接当作原生已完成。

协作时从当前代码建立独立分支，修改前按项目规则将受影响的完整源文件及关联配置存入 `archive/<修改前版本>/`，确认可回读，再修改工作副本。提交说明中写清改动、验证和剩余限制，并更新 `CHANGELOG.md` 与 `PROJECT_CONTEXT.md`。缓存、密钥、签名文件和历史交付不入 Git；原模型、旧存档和已冻结 Release 不覆盖。

### 修改数据或模型时必须保留的约定

- **未知与0不同**：`null` / 未观测不能改成 `0%`；只有有效观测参与均值，0是有效值。
- **单位只转换一次**：业务覆盖参数为0–100；传入模型的0–1参数在边界除以100，不能从模型颜色反推检测值。
- **记录属于成员**：记录、草稿、截图和回调必须按成员及牙列隔离，保存后才能进入正式演示档案。
- **年龄是教学展示规则**：年龄小于12用独立20乳牙模型，12及以上用32恒牙；不代表实际牙列，不重写历史记录，不支持混合牙列。
- **页面加载不等于模型就绪**：等待 `window.__lite.ready === true` 再调用模型API，重载后从仓储重放状态。
- **保留原始资源**：当前牙齿单文件是构建产物。若需改动模型本身，先查[资产清单](docs/3d_asset_inventory.md)，取得对应维护源码，在项目副本修改、构建和验证；不直接修改外部原资源目录。

## 验证修改

常规 Flutter 检查：

```bash
flutter analyze
flutter test --dart-define=TEST_ARTIFACT_DIR=output/local-check
```

需要生成测试用 Dart PDF 时，在测试命令后增加 `--dart-define=STAGE5_EXPORT_PDF=true`。使用独立输出目录，避免覆盖已冻结的历史证据。

HTML界面至少检查 1440 × 900、390 × 844，并补查360–430px、短屏及横屏。修改模型或数据时，重点回归成人/儿童/无记录成员、未观测/0%、FDI映射、重载恢复、取消与显式保存。`tools/` 中部分历史脚本依赖作者本机的 `output/` 目录，执行前阅读脚本，不要批量运行旧的 apply / prepare / finalize 脚本。

最近一次完整回归为 Stage7（2026-12-14）：Flutter测试46项、HTML浏览器检查560项、Flutter Web模型检查14项，五份Dart PDF共75页验证通过。它们是对应基线的开发侧结果；本次README更新没有重跑产品测试，也不代表Android/Mate70实机、系统打印分享或医学有效性验收。详见[测试报告](docs/STAGE7.md)及[验证JSON](docs/verification/stage7_v1.0/summary.json)。

## 常见问题

**仓库或附件显示404？** 登录有仓库权限的账号；私有仓库不会向未授权访问者展示内容。需要协作权限时联系仓库所有者。

**趋势图为什么没有记录？** 初始演示记录日期固定为2026-12-03。范围内没有记录时保留空态；可以调整到包含记录的时间范围，或完成一次新的Mock检测并保存，不要把未知数据补零。

**修改网页后，APK为什么没有变化？** `design_preview/` 与 `lib/` 是两套实现。HTML改动不会自动进入Flutter；需完成对应迁移并重新构建APK。

**能连接真实牙刷或执行AI检测吗？** 当前不能。真实账号、BLE硬件、摄像头采集/筛帧、菌斑识别、真实LLM、云同步和完整家庭/设备CRUD尚未实现。后续接入应替换服务/仓储边界，并保持Demo与真实数据的标识。

## 文档与资源许可

- [功能状态与19项回归矩阵](docs/STAGE7_FUNCTIONS.md) · [运行说明](docs/STAGE7_RUN.md)
- [目标手机验收清单](docs/STAGE7_DEVICE_ACCEPTANCE.md) · [已知Android性能问题](docs/ANDROID_PERFORMANCE_ISSUES.md)
- [字体规范](docs/TYPOGRAPHY.md) · [3D资产清单](docs/3d_asset_inventory.md)
- [GitHub备份与下载说明](docs/GITHUB.md) · [修改前README历史原文](docs/history/README_before_project_v1.12.md)

DentalVista牙齿资源、Three.js与报告字体的声明分别保留在 [assets/licenses/](assets/licenses/) 和 [third_party_licenses/](third_party_licenses/)。牙刷是独立的用户提供资源，公开分发许可仍待确认；DentalVista的MIT许可不覆盖牙刷，也不能据此把整套项目统一声明为MIT开源。仓库访问权限不等于获得素材再分发授权。

---

README更新：2026-12-14 · 文档版本 **project_v1.13**。平台业务版本与现有Stage7 Release保持不变。
