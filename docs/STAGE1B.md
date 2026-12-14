# 当前更新 · stage1B_v1.4 · 2026-12-05

按用户要求先存档，再将牙刷模型默认姿态调整为正面直立：yaw=0、tilt=0，移除额外Z轴倾斜；Home键及原reset处理复位到yaw=0。HTML与Flutter局部模型同步。光环、柔影、实时倒影、拖动和方向键交互保留，GLB原文件哈希未变。

修改前快照archive/stage1B_v1.3/（223文件核验）；应用0.2.4+6，HTMLstage1A-2_v1.8。分析通过，Flutter Web HTML renderer构建成功；HTML全页双形态320/320，两端模型专项64/64（五尺寸居中/留白、光环、倒影、拖动、方向键与Home精确还原默认画面）通过。两份APK构建成功，aapt确认0.2.4+6，包内模型HTML/JS/GLB哈希与当前源码一致。本轮未重跑Widget或设备安装测试，未把历史测试当成本轮结果。 详细交付与限制见PROJECT_CONTEXT.md顶部。

---

# 当前更新 · stage1B_v1.3 · 2026-12-05

统一展示卡片/模型背景#f1f8f2，移除展示边界；模型居中留白，新增扁平绿色光环、柔影和随旋转更新的淡倒影。Flutter0.2.3+5，HTMLstage1A-2_v1.7。先存档archive/stage1B_v1.2/（218文件SHA-256核验）。分析通过、测试10/10、HTML320/320、模型专项62/62；两份APK构建及包内资源校验通过。真机未重测，仍停Stage1B。

主体仍为实际GLB局部组件，淡倒影为实时渲染结果的辅助2D镜像；未改牙齿、业务数据或真实服务。源码/验收范围详见PROJECT_CONTEXT.md顶部。

---

# 当前更新 · stage1B_v1.2 · 2026-12-05

应用0.2.2+4；HTMLstage1A-2_v1.6。先存档archive/stage1B_v1.1/（358文件核验），同步移除两端牙刷提示句，保留模型/旋转。分析通过、HTML320/320、两端四宽度与旋转专项19/19、两份APK构建/元数据/HTML载荷检查通过。最终Web使用HTML renderer以利用系统中文字体。本轮未重跑Widget或设备验收；原平台边界继续适用。详见PROJECT_CONTEXT.md顶部。

---

# 当前更新 · stage1B_v1.1 · 2026-12-04

修正头像成员入口、空心电池与底部/侧栏原型线性图标。先完整存档archive/stage1B_v1.0/（349文件），新增两个共享组件并使用原型SVG路径，未改模型/数据或新增依赖。分析通过、测试10/10、Chrome四宽度/导航/成员专项23/23；应用/两份APK元数据均0.2.1+3。当前交付deliveries/stage1B_v1.1/，证据output/stage1B_v1.1/。下方v1.0实现说明与平台限制继续适用，本轮没有重跑Android模型安装/GPU验收。

---

# Stage 1B · stage1B_v1.0

2026-12-04：用户在本轮明确确认当前 HTML 原型与 Design System，并授权 Stage 1B。视觉基线为 stage1A-2_v1.5；修改前快照为 `archive/project_v1.1/`（317 文件，SHA-256 校验）。本阶段不进入 Stage 2。

## 页面与职责

Flutter 原生实现 17 个路由：`/welcome`、`/login`、`/home`、`/health`、`/archive`、`/record/:id`、`/trends`、`/devices`、`/device`、`/profile`、`/family`、`/language`、`/brushing`、`/scan`、`/result`、`/assistant`、`/report`。页面、导航、表单、统计、图表、弹窗和状态均为 Dart Widget；没有把 HTML App 打包进 WebView。

Riverpod 管理成员、Mock Repository、连接/模式、筛选、语言选择和本地聊天；GoRouter 管理路由。主题从已确认 CSS 映射到 CareTokens/ThemeExtension，复用品牌矢量、绿白渐变、磨砂卡片、胶囊按钮及线性图标。按可用宽度切换侧栏/底导航，页面自身滚动，支持短横屏和安全区。

| 类型 | 已实现 | 明确未实现 |
| --- | --- | --- |
| 启动/登录/语言 | 语言选中状态、昵称与演示确认校验、进入/退出演示 | 真实账户、全站英文翻译、跨会话语言设置 |
| 首页/家庭/设备 | 成员切换、共享摘要、模拟连接/电量、模式选择、刷头/成员表单反馈 | 蓝牙、真实设备控制、真实成员增删 |
| 牙齿健康/档案 | 按成员与记录查看、可空牙位、详情、7/30/90 天筛选、趋势 | 真实采集、识别、临床评分 |
| 刷牙/检测 | 本地 120 秒计时、暂停/结束/重置；分步检测打开已有样例 | 新增真实刷牙/检测记录、摄像头、姿态与效果评估 |
| 助手 | 本地纯文本、固定关键词回复、成员隔离 | 真实 AI、诊断、多轮推理 |
| 报告 | 成员/时间/中英文排版预览 | PDF 文件生成、打印、分享 |

## 数据与本地保存

`lib/data/models.dart` 定义 FamilyMember / Dentition / DetectionRecord。覆盖率在业务侧始终为 **0–100**；`null`/缺失表示未检测，`0` 表示已检测零值。均值仅按非空牙位计算，趋势缺失点不连线、不补零。成人与儿童读取同一记录结构，成员之间不混用数据。

MockCareRepository 首次生成与已确认 HTML 相同的固定样例（日期 2026-12-03）：林沐 32 牙、悠悠 20 乳牙二维、陈宇无记录。样例按成员 ID、FDI 和时间保存到应用私有目录 `stage1b_demo_records.json`；Flutter Web 使用独立键 `stage1b_demo_records`。重新加载读取原样例，检测演示不伪造新记录。该 JSON 存储只用于当前 Mock，不是正式健康数据库；损坏数据保留错误态并提供重试，不悄悄改成零值。

## 局部 3D 组件

指定单文件已从用户给定目录复制到 `assets/web/dental/牙齿牙龈_精简交互预览.html`，源与副本 SHA-256 都为 `d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1`。未改动原目录或压缩模型产物。MIT 许可位于 `assets/licenses/DentalVista-LICENSE.txt`，应用许可页也登记来源。

DentalModelWebView 仅承载模型画布，宿主动态隐藏模型原生控制面板，由 Flutter 提供区域/张口、缩放/复位/适应尺寸/截图、牙位详情。等待 `window.__lite.ready === true` 后，先 clearAll，再按当前记录写入全部已测牙位；百分数在边界除以 100。切换记录、组件重建或重新加载均重新下发；未知牙位保持 null，不从模型初始外观推断 0%。模型选中事件和同步 PNG capture 回传 Flutter 弹窗。原始单文件保持不变，样式与桥接均在宿主运行时注入。

Android 使用固定版本 `webview_flutter 4.8.0` / `webview_flutter_android 3.16.4`；Flutter Web 以独立本地 iframe 承载同一单文件，使用带实例 channel 和同源检查的消息回传。官方插件支持范围和接口依据：[webview_flutter 4.8.0](https://pub.dev/packages/webview_flutter/versions/4.8.0)。Android 有 JavaScript/WebGL2 能力检查；不满足时显示明确的兼容性提示，牙位数据列表仍可查看。

模型只有成人 32 恒牙和上下牙龈；乳牙页面继续使用 20 位二维模板，不把成人模型描述为儿童真实牙列。紫红 #a32178 的 Shader 是教学模拟，参数不等于真实牙面面积，不用于诊断。首页牙刷复用项目已有真实 GLB 与独立 Canvas 查看器，局部宿主不承载 App 页面。77 MB 模型仍有移动端性能风险，牙刷授权范围沿用待确认状态。

首页牙刷在 Android 中使用仅绑定 127.0.0.1、随机端口的只读资源宿主，白名单只包含三个打包文件，离开组件即关闭。这样避开 file:// fetch 限制；不是后端服务，不接收业务数据。网络安全配置只允许本机回环明文，其他明文地址不开放。牙齿单文件仍由 rootBundle 从 Flutter asset 读取，再以 loadHtmlString 加载完整内联内容，不需要该资源宿主。APK 会编码中文文件名，这种方式避免插件直接按原文件名查找时不匹配。

## 构建与验证入口

标准开发命令：

```text
flutter pub get
flutter analyze
flutter test
flutter build apk --debug
flutter build web --web-renderer html --no-web-resources-cdn --pwa-strategy none
node tools/serve-flutter.cjs
```

本机 Flutter 3.24.5 / Dart 3.5.4，JDK 17，AGP 8.2.1，SDK 34。Android 库模块统一使用应用的 AGP 与 compileSdk 34，固定兼容的 WebView 与存储实现。无 Kotlin 原生扩展，manifest 使用 Flutter SDK 的 FlutterActivity；原骨架未编译的 Kotlin 占位文件不作为运行入口。

本机 Gradle 的 Google Maven TLS 访问失败，最终采用现有 C 盘 Gradle 缓存、JDK 17 和官方 Maven 下载的原版本 WebKit 1.11.0，使用 `output/stage1B_v1.0/local-maven.gradle` 作为**本机验证用** init script 后离线构建。未修改插件缓存源码、未禁用 TLS、未更新全局 Flutter 配置。标准源码仍使用官方仓库。详细执行日志保存在 `output/stage1B_v1.0/`。

软件渲染模拟器可额外使用 `--dart-define=ELF_GLASS_BLUR=false`：关闭昂贵背景模糊，使用 Design System 的白色 0.92 高不透明度兜底；标准版默认保留白色 0.64 / blur 14。模拟器启动需 `--enable-software-rendering`。此选项不改变布局、数据、路由或模型实现。

## 验收边界

实际测试结果、APK 路径和未完成事项以 PROJECT_CONTEXT.md 顶部当前交接为准。Widget/Chrome 验证不能代替 Android WebView 真机联调或用户最终 Flutter 视觉验收；旧 Android 9 模拟器的 WebView 66 / GLES2 无法执行当前指定模型，不能宣称 Android 模型 ready/桥接/GPU 验收通过。
