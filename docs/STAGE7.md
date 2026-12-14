# Stage7 回归与最终交付 · stage7_v1.0

更新时间：2026-12-14 13:26:30 +08:00。本轮完成现有成果的工程回归、状态审计与本地交付；完整原生功能验收尚未通过。网页仍stage6_v1.1，Flutter业务仍stage5_v2.3 / App0.5.3+19。Stage6新助手/全站中英/字体未迁移，最新HTML及Design System待确认，本轮不推定确认、不重写模块。

## 版本与修改

修改前完整冻结archive/project_v1.10/，450份文件复制/回读SHA256一致；最终再次核验450份无变化。清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。原始F/E资源只读，5组资源与工程副本哈希一致。

仅修订3份测试文件的证据输出目录，新增tools/stage7回归/审计/打包工具及Stage7文档，更新README、AGENTS、CHANGELOG、两份PROJECT_CONTEXT及资产清单。lib/、assets/、design_preview/、pubspec/lock共138份与存档逐字节一致，没有迁移Stage6或重写业务、模型、依赖。android/local.properties为构建生成的机器配置，不入源码ZIP。

## 本轮实际结果

| 检查 | 结果 | 原始证据（工程根相对路径） |
| --- | --- | --- |
| Flutter pub get --offline | 通过，未升级锁定依赖 | output/stage7_v1.0/flutter-pub-get.log |
| Flutter analyze --no-pub | No issues found | output/stage7_v1.0/flutter-analyze-elevated.log |
| Flutter test --no-pub | 46项通过；六种视口/17路由、数据/流程/报告/按钮/过渡等 | output/stage7_v1.0/flutter-tests.log |
| Flutter build apk --debug | 首次因包装工具选到JDK25失败；JDK17离线Gradle assembleDebug成功 | flutter-build-apk-debug.log / gradle-debug-jdk17.log |
| Flutter Web构建 | 本轮成功；用于开发浏览器验证 | flutter-build-web-verbose.log |
| 当前Flutter真实模型/布局 | 14/14：牙刷、32恒牙/20乳牙、成员隔离、六尺寸、重载与空态 | flutter-models-verified.json |
| HTML字体/工作台/打印 | 292/292，17页×中英×4视口=136样本 | html-typography.json |
| HTML助手/中英/弹窗 | 197/197 | html-assistant.json |
| HTML刷牙/检测闭环 | 27/27 | html-flows.json |
| HTML模型五操作/截图 | 17/17 | html-controls.json |
| HTML启动/设备/FDI/重载/趋势/断网单文件 | 27/27 | html-integration-verified.json |
| Node行为检查 | Bridge6、记录8、Mock助手12，合计26通过 | bridge-lifecycle.json / data-tests.json / service-verification.json |
| Dart PDF生成/检验 | 五份共75页，文字/字体嵌入/三图/空态/50记录分页/每页渲染及安全边界通过 | pdf-verification.json / pdf-verified.log |
| APK | 签名验证通过、与旧Release同证书、16项包内资产SHA匹配 | apk-integrity.json / apk-signature.txt / apk-badging.txt |
| 历史保护 | 存档450份完好；旧Release SHA仍4186b1a…ad5334；产品138份未改 | archive-final-integrity.json / source-audit.json |

HTML共560项浏览器检查；Flutter浏览器14项与单元/Widget 46项属于不同层面的证据，不与PDF页数合并成一个“全部测试”数字。机器可读汇总[summary.json](../output/stage7_v1.0/summary.json)。

## 设计回归

对照design_preview/DESIGN_SYSTEM.md、typography.css与Flutter CareTokens/AppTheme。HTML测试1440×900、390×844、360×740、430×932；流程/模型另含390×560短屏与844×390横屏；工作台内部1440×900/390×844实测。Flutter Widget与实际Web页面也覆盖六种尺寸。

人工查看本轮中文手机首页、英文电脑助手及Flutter手机首页/儿童健康页截图：保留鼠尾草绿、浅绿/白背景、大圆角、留白与真实3D。最新HTML主标题24/48px、36px数字及1.5px线性图标规范已执行；Flutter仍是旧28px主标题等历史排版，未同步最新字体。两端设计一致性仅部分满足，不能以布局测试替代最新用户视觉验收，也未宣称人工逐页复核全部17页。

## PDF证据范围

本轮实际调用Dart报告服务生成中文6页、英文6页、儿童5页、50记录56页、空记录2页，合计75页；使用test/fixtures/stage5已有六张PNG，未假称它们是本轮重新采集的原生系统截图。PDF检测包含文字提取、三张嵌图、字体、所有页渲染/非空和10pt安全边界。另由当前HTML活模型生成中英浏览器PDF各5页。均未打开Android/iOS系统打印/分享对话框，也未实际物理打印。

## 环境故障与保留记录

沙盒Chrome crash server/管道失败后使用获准的隔离Chrome；本机预览换到4231端口，Flutter Web为4181，均仅绑定127.0.0.1。初始analyze及无输出Web构建中断记录保留，最终分析/Web以成功日志为准。

Flutter包装APK命令优先使用Studio自带JDK25.0.2，报plugin-loader解析错误；没有修改全局Flutter/JDK配置。随后当前进程JAVA_HOME=JDK17、ANDROID_HOME为已有SDK，通过既有官方离线Maven缓存直接Gradle构建成功。保留NDK23/插件25及KGP警告，未因构建成功隐去。Dart PDF检查先用的Python缺pypdf，改用已安装完整依赖的MinerU虚拟环境后通过，没有安装新全局包。

探索性综合脚本两次误用旧入口/旧样例假设，Flutter脚本还引用历史“重载并恢复记录”名称；按当前源码修正定位为“恢复记录”，保留初次失败日志，未改产品来迎合断言。最终结果以带verified的日志/JSON为准。Three.js弃用、Flutter字体及测试阻止service worker的提示保留；最终pageerror为0。这些通过不等于目标手机无问题。

## 命令复现

在工程根使用本地SDK的dart.exe执行flutter_tools.snapshot，统一加--no-version-check --suppress-analytics：pub get --offline；analyze --no-pub；test --no-pub --dart-define=TEST_ARTIFACT_DIR=output/stage7_v1.0 --dart-define=STAGE5_EXPORT_PDF=true --reporter expanded；build apk --debug --no-pub（首次失败）；build web --web-renderer html --no-pub（最终verbose成功）。本轮使用工程PUB_CACHE=output/pub-cache。

成功Debug替代在android目录、进程JAVA_HOME=JDK17执行：gradlew.bat --offline --no-daemon -I ../output/stage3C_v1.2/local-maven.gradle -Ptarget=lib/main.dart -Ptarget-platform=android-arm,android-arm64,android-x64 assembleDebug。SDK/Pub/Maven缓存不在源码ZIP内，新机器须准备工具和依赖。

Node：tools/stage7/prepare-checks.cjs；output/stage7_v1.0/{bridge,data,assistant-service}.cjs；Playwright CLI独立stage7会话run-code --filename运行本轮适配脚本/verify-integration.js；read-results.cjs生成JSON。PDF检查用现有MinerU Python运行output/stage7_v1.0/pdf.py。source-audit/archive/APK/ZIP校验工具见tools/stage7/。

## APK与最终交付

[Debug APK](../deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-debug.apk)：121992308 bytes；SHA256 **9f73e53ffce050fa1e86ee557aef437ba05bfe85ba0f9247830e8b01b1084c1b**；App0.5.3+19，com.example.ai_tooth_protection_elf，minSdk21/target34，ARM32/ARM64/x86_64。证书与旧包一致，但同版本与同签名不证明升级或数据保持，真机未安装；Debug性能不等同Release。

[源码/APK/证据ZIP](../deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-source-and-evidence.zip)含完整Flutter源码/必要配置、design_preview、模型/许可、文档、本轮APK和证据；排除SDK/依赖/构建缓存与历史存档。包内DELIVERY_MANIFEST.json/SHA256SUMS，外附ZIP哈希和PACKAGE_VERIFICATION.json。旧Release不覆盖，不重做旧整站离线单HTML。

## 尚未完成与停止点

[19项功能状态及四类清单](STAGE7_FUNCTIONS.md)；[运行说明](STAGE7_RUN.md)；[手机待验收](STAGE7_DEVICE_ACCEPTANCE.md)。本轮adb查询确实无设备、emulator列表为空。Android/Mate70 WebView、键盘/触控、冷启动/内存/FPS、覆盖安装、系统打印分享、iOS/Safari未执行。Stage6原生助手/全站英文/当前字体尚未迁移，最新HTML与Design System仍待确认。牙刷公开分发许可待核实；没有进行公网发布。

全部检测/连接/助手为Demo，未观测不等于0，菌斑参数不等于疾病或真实牙面面积。交接完成后停止；不自动进入Stage6原生迁移、生产发布或新业务。下一轮编辑前完整冻结stage7_v1.0基线，不复用历史存档标签。
