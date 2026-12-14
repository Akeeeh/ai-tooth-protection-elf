# Stage 3D v1.1 · 牙刷加载修复与年龄自动牙列

日期：2026-12-06（Asia/Shanghai）。Flutter **0.4.1+14**，网页 **stage3D_v1.1**。只完成本轮反馈处理与交付，不进入Stage4。

## 本轮结果

1. 修复APK牙刷初始化的可复现冲突：旧兼容检查在模型canvas上调用`getContext('webgl2')`，牙刷在异步读取GLB后再请求`webgl`，同一canvas无法切换上下文类型。浏览器使用真实GLB、延迟请求及上一版实际表达式，观察到旧探针返回true而模型进入error。新探针只检查JavaScript/WebGL类型可用性，不创建任何canvas上下文；真实renderer与ready/error Bridge负责判断GPU初始化结果。牙刷资源、57绘制批次渲染器、外观、旋转/缩放及复位均保留。
2. 按用户最新要求：**年龄小于12自动显示乳牙；12岁及以上自动显示恒牙。健康页不提供自主牙列选择。** Flutter用`FamilyMember.modelDentition`，HTML用`displayDentition()`；旧展示偏好不再读取。旧偏好类/存储保留为历史兼容源码，不参与当前界面。
3. 自动选择只决定教学模型，不把历史记录按年龄改写，不将恒牙11的数据改号为乳牙51。记录及截图仍按成员/牙列/记录隔离。不匹配牙列无观测数据，不补成0%。乳牙仍为约3岁完整20牙列，不代表全部12岁以下儿童真实牙列；混合牙列暂不支持。

## 网页HTML和Android交付

| 文件 | 用法 |
| --- | --- |
| `deliveries/AI-Tooth-Elf-stage3D_v1.1-offline.html` | 电脑浏览器直接打开，无需本地服务或联网；默认电脑/手机并排，顶部切换视图和页面。加`#offline-app`打开独立App布局 |
| `deliveries/AI-Tooth-Elf-stage3D_v1.1.zip` | 完整网页交接包，解压运行“启动本地预览.cmd”；需已安装Node，不需npm install/Flutter；包含两种牙齿、真实牙刷、完整许可和逐文件MANIFEST |
| `deliveries/stage3D_v1.1/AI-Tooth-Elf-stage3D_v1.1-release.apk` | Android安装包，versionName0.4.1/code14，包名com.example.ai_tooth_protection_elf，本地测试签名与上一版一致，非商店发布 |

当前本机预览：`http://127.0.0.1:4211/design_preview/index.html?rev=stage3D_v1.1`。127.0.0.1仅指本机，不能把该网址发给另一台手机直接访问。手机使用APK；网页接收方使用离线HTML或完整ZIP。

文件大小/SHA-256及签名检查：`output/stage3D_v1.1/summary.json`、交付旁`.sha256`、`apk-integrity.json`和`zip-integrity.json`。历史所有版本/候选都保留，交付只使用以上v1.1文件。

## 实际验收

| 检查 | 本轮真实结果 |
| --- | --- |
| Flutter analyze | 无问题，`flutter-analyze.log` |
| Flutter测试 | **27项通过**，含11/12岁边界、历史牙列保持和无健康页模型选择器 |
| Web构建 / Android Release | 均成功，`flutter-build-web.log` / `android-build-release.log` |
| 旧问题复现 | **2/2**，`brush-before.json`、`brush-before.png`：真实牙刷GLB、旧探针先占WebGL2、WebGL1失败 |
| 新实际Native探针 | **7/7**，`brush-after.json`、`brush-after.png`：先延迟GLB再运行Dart导出的实际探针，画布无上下文请求，渲染器随后创建WebGL1并绘制真实非空GPU像素，57批次、Pointer旋转保留 |
| HTML/离线单文件 | **24/24**，`html-auto.json`：11/12岁边界、忽略旧偏好、无模型选择、六种尺寸、离线牙刷/双牙列/完整许可、并排iframe真实尺寸 |
| Flutter Web联调 | **14/14**，`flutter-auto.json`：首页牙刷、自动成人/儿童、旧偏好不影响、成员数据与重载、六种尺寸 |
| 独立分享包 | **5/5**，`package-browser.json`：从交付目录独立服务加载牙刷/成人/儿童/许可，无开发服务器依赖 |
| ZIP完整性 | **29/29**，解压内容逐项与MANIFEST SHA相符 |
| APK | 版本/签名及**8项包内资源SHA**通过：牙刷HTML/JS/GLB、成人/乳牙、Bridge、两份完整许可；证书与v1.0一致 |

六种视口为1440×900、390×844、360×740、430×932、390×560短屏、844×390横屏。截图`auto-html-*.png`、`auto-flutter-*.png`、`flutter-brush.png`、`dual-preview.png`、`offline-child.png`。浏览器证据不等于手机GPU/触控验收。

独立查看器favicon404不涉及模型请求；既有Three.js弃用、Flutter Web字体、隔离浏览器service worker警告保留，不虚构零警告。正常回归无未捕获异常。复现脚本的旧模型error属于主动复现，不能计作新代码正常运行错误。

## 关键源码、复现命令与原资源

- `lib/features/models/model_bridge.dart`：`modelCompatibilityScript()`；Native在`model_surface_native.dart`调用，且牙刷也使用加载channel校验。禁止在真实canvas上做兼容性`getContext`探测。
- `lib/data/models.dart`：模型展示年龄规则；`lib/features/health/health_page.dart`移除选择器。
- `design_preview/app.js`同步规则；`dental-viewer.js`支持两个离线模型；`tools/package-preview.cjs`和`tools/export-stage3c-single.cjs`分别打包/内联双牙列及两份完整许可。
- `test/stage3d_age_test.dart`、`test/app_smoke_test.dart`验证年龄边界并导出实际Native脚本。真实浏览器验证脚本为`tools/verify-brush-context-regression.js`、`verify-brush-fix.js`、`verify-stage3d-auto-html.js`、`verify-stage3d-auto-flutter.js`、`verify-stage3d-package.js`。
- 模型原目录仍为`F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集`；App内`assets/web/dental/牙齿乳牙_精简交互预览.html`和成人文件原样保留。牙刷运行`assets/models/toothbrush/assembled-runtime.glb`未改，不用图片/视频替代。
- 来源/许可全文和具体SHA继续见`docs/3d_asset_inventory.md`。原始目录只读。本轮不改DentalVista源码/共享src，不重建模型；原有来源/版权/非临床限制和离线许可入口保留。

在项目根目录执行（SDK沿用项目已安装版本）：

```powershell
$taskSdk='F:/GPTworkplace/smart_toothbrash/output/flutter-tools/flutter'
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" analyze --no-pub
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" test --no-pub
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" build web --web-renderer html --no-pub
```

Android在`android/`执行既有离线Gradle命令，JDK17与缓存路径见`PROJECT_CONTEXT.md`历史构建段；本轮命令和原始结果均在日志。交付文件已冻结，不可重跑导出/打包/冻结脚本覆盖同名交付，下一轮先递增版本。

## 存档与待完成

修改前完整快照`archive/stage3D_v1.0/`：**230文件**，含Android生成配置、源码、关联资源、许可、正式交接及父目录导航，建立`ARCHIVE_MANIFEST.md`/`SHA256SUMS.txt`并逐项读取验证；历史不覆盖、不删改。新版本stage3D_v1.1，Flutter0.4.1+14，CHANGELOG/根导航/独立交接/资产清单已同步。

没有连接的adb设备，AVD列表为空，**未在原Mate70上安装/运行新版**，未完成Android原生WebView/双指触控/截图/离线冷启动、覆盖安装、长期资源释放或性能验收；iOS也未执行。旧画布冲突的真实模型浏览器复现不代表已经复现所有手机环境问题。用户需安装本轮新APK复验首页；若仍不加载，需要记录具体错误提示和系统WebView版本继续定位。

全部检测、登录、连接和AI仍是Demo；不进行真实检测或医学诊断。当前停在Stage3D_v1.1交接，下一阶段为Stage4，未经新授权不自动进入。

补充最终验收：默认双击离线HTML的电脑/手机并排视图5/5通过，含两端牙刷加载、两端恒牙、手机侧自动乳牙及成员隔离；见offline-workbench.json、offline-dual.png。
