# 当前有效交接 · stage5_v2.1 / App0.5.1+17

最后更新时间：**2026-12-11 19:43:06 +08:00（Asia/Shanghai）**。本节覆盖版本与新增边界状态；下方stage5_v2.0完整14项技术交接及更早原文保留。

## 1. 项目目标与阶段

将用户2026-12-11明确确认的**当前stage5_v1.3 HTML及Design System**迁移到原生Flutter APK。本轮Stage5迁移（含所需Stage4演示记录闭环）已完成开发与构建，最终交付**stage5_v2.1 / 0.5.1+17**；Stage6/7未进入，连接/检测/覆盖率/AI均未真实接入。APK目标手机最终验收待完成。

## 2. 存档、版本与APK

初始修改前archive/project_v1.8/320文件SHA核验；首个可用迁移版stage5_v2.0/0.5.0+16已完整冻结至**archive/stage5_v2.0/，441文件逐项回读SHA一致**，包括源码/模型/配置/字体许可/旧APK/PDF/测试与交接。随后只在工作副本做三个边界补丁；两个旧存档和旧APK不覆盖。

最终APK：**deliveries/stage5_v2.1/AI-Tooth-Elf-stage5_v2.1-release.apk**，**52,501,641 bytes**，versionName0.5.1/code17，包名com.example.ai_tooth_protection_elf，minSdk21/targetSdk34，三ABI。SHA256 **0F8CE5D8BC9A036DD26F7A4BD88881638E09E05D1D28003311AF7E0636DCC3A0**。同原0.4.2+15/0.5.0+16证书db698d0309619c257cd95068f4245e00d3b1c5ff483f4f78d0e862341b307263，使用既有本地验收签名，不是商店生产签名。下轮修改前先冻结当前stage5_v2.1，不得覆盖任何冻结目录。

## 3. SDK与实际依赖

Flutter3.24.5/Dart3.5.4，SDK output/toolchain/flutter-sdk-3.24.5/flutter，PUB_CACHE output/pub-cache。当前锁文件66项（见output/stage5_v2.0/dependencies.json，补丁未改依赖）。fl_chart0.69.2、pdf3.11.1、printing5.13.4，Riverpod2.6.1、GoRouter14.8.1、intl0.19.0、path_provider2.1.3/Android2.2.1、WebView4.8.0/Android3.16.4/platform_interface2.10.0，flutter_lints4.0.0。离线Noto Sans SC静态400字体/OFL随包，PDF无需联网取字体。

## 4. HTML状态与预览结果

**已确认**，design_preview/index.html；设计/页面业务仍为确认的stage5_v1.3。本轮网页只更新确认状态、APK下载与共享版本元数据。http://127.0.0.1:4221/design_preview/index.html?rev=stage5_v1.3 的入口已更新0.5.1+17；电脑1440×900/手机390×844 iframe内部尺寸实测正确，真实点击下载200/MIME/文件名/字节数/SHA正确，archive403。服务仅本机，下载后可传手机；未重出最新离线单HTML/ZIP。

## 5. 已确认设计与待验收

用户本轮授权迁移当前HTML/Design System；历史v1.5确认不再是唯一授权。品牌色/白卡/圆角/留白/三SVG22px居中44px钮保持；Flutter布局导航数据由原生负责，只模型局部WebView。当前网页可行已确认，**原生手机视觉/覆盖安装/打印分享与性能未验收**。

## 6. Stage0–7真实状态

Stage0骨架、Stage1A-1全17页、Stage1A-2设计、Stage1B原生路由与仓储已有；当前网页已确认。Stage2仍固定成员和模拟连接，正式CRUD/设备绑定未完成。Stage3A–3D既有真实牙刷/两牙列/桥接/兼容代码与历史回归保留，原手机复验待完成。Stage4六步Mock/草稿/显式保存/成员隔离与Stage5原生档案/趋势/PDF三视角本轮已实现与开发验证。Stage6固定话术/语言演示未升级真实AI或全站翻译，Stage7未生产发布。

## 7. 页面、组件、Design System与补丁

17路由不变，完整表见下方stage5_v2.0及lib/app/app_router.dart。Design System design_preview/DESIGN_SYSTEM.md，历史逐页复核docs/ui_visual_review.md不冒充手机验收；本轮Flutter17路由在360×740/390×844/430×932/1440×900/844×390回归通过。新增原生记录分析、fl_chart、PDF/报告三图文件见docs/STAGE5_NATIVE.md。

本补丁修改scan_session.dart：草稿全局依赖memberId，不论当前哪个路由，切成员都丢弃旧草稿，切回不复活；report_page.dart：全局切成员重置手动报告选择/旧截图及异步任务；health_page.dart：牙列不明确的历史记录保留原覆盖率、有效观测、FDI数值和未知/0区别，模板保持未观测，不推算完整牙列或向模型写这些值。新增stage5_state_boundaries_test.dart三项边界回归。

## 8. 数据/Repository/状态

schema3写入，兼容schema1/2读取，原stage1b_demo_records私有存储键不变；JSON包含recordId/detectionTime/deviceId/mode/isDemo、coverageRate/severity/observedStatus/inventory及逐牙位状态，缺失设备元数据保留未记录。百分数0–100、null未观测、0已观测零；统一HTML12/24分档，Native low/medium/high枚举名兼容wire mild/moderate/severe。CareRepository→MockCareRepository→DemoStore；records/memberRecords按成员过滤倒序，保存串行幂等，损坏原数据不覆盖。草稿不是已保存记录。

共享RecordAnalysis按当前本地日历7/30/90天至当前时刻、排除未来；每日有效记录均值，缺口断开，两有效日期才绘变化；高频残留分牙列+FDI，阳性/有效观测，未观测不计分母。固定旧样例不挪日期，网页localStorage不自动导入手机。旧截图仓储独立，报告截图不持久化为检测记录。

## 9. Mock/真实边界与PDF

检测六步和固定pattern[null,0,8,18,36,0,12,24]均Demo，未调用真实硬件/摄像头/后端/AI。报告由Dart pdf原生生成，printing提供预览/系统分享保存/打印入口；只客观数据，无护理建议或诊断。三图用所选范围最新记录自身牙列/覆盖参数，0/+60/−60度、960×720，ready后同步PNG，三图身份匹配才导出，可重试并释放模型；无记录/牙列不明不造图。

本轮output/stage5_v2.0/五份实际PDF共75页（中文6、英文6、儿童5、50记录压力56、空报告2），表格/中文英文/字体嵌入/每份3图（空报告0）/全部页渲染和页边检查通过。补丁未改生成器、字体或相机脚本，SHA与冻结2.0一致，沿用这些证据；最终44测试仍实际生成PDF于内存，不把旧样例谎称补丁手机打印。新交付另附demo-report-zh/en/child样例。

## 10. 模型资源与许可

原牙齿根**F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/**；原成人牙齿牙龈_精简交互预览.html与独立牙齿乳牙_精简交互预览.html，Flutter副本assets/web/dental/同名。源码DentalVista/lite.js/lite.html/lite.css及vite.lite.config.js、儿童lite-child.*；维护原始路径只读，源码副本构建后手动内联，不改压缩产物。原文件/两个单文件副本和许可证未变。

局部WebView/CareBridge必须window.__lite.ready===true；setRegion/setJawOpen/plaque setFDI/getFDI/clearAll/resize/同步capture/select API与加载后重放、成员牙列记录隔离保留。成人32恒牙/乳牙隐藏，另有约3岁独立20乳牙，非混合/个体扫描；#a32178 Shader仅局部视觉模拟，参数非临床面积、模型不持久化。可选DentalVista/blender/dentalvista.glb实查32恒牙/0乳牙，缺菌斑Shader/区域/张口/UI功能，仍非当前首选。MIT/版权/教学声明、Three.js及Noto SIL OFL均保留/登记。

牙刷原路径**E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/**，原assembled.glb80,987,496 bytes；运行合批assembled-runtime.glb52,069,388 bytes/57 primitives/1,538,360三角形，首页/设备使用，不与牙齿模型混用。原资源已检查可访问、工程模型/查看器未改。牙刷公开分发许可仍待核实。

## 11. 3D验证与验收边界

本轮在浏览器实际执行APK相同report-capture.js，两牙列六张真实PNG、视角/分辨率/身份/相机参数11/11通过；脚本补丁未变。Flutter验证三图不全禁导出、拒旧记录图、生成真实PDF字节交printing分享接口；系统方法用明确测试替身。既有牙刷canvas7/7等历史证据保持；不是手机GPU、物理打印或系统分享对话框实测。

## 12. 本轮命令、测试与未执行项

最终flutter test --no-pub --reporter expanded --name排除一个会覆盖旧导出证据的历史fixture：**44项通过**；analyze --no-pub无问题；Android gradlew --offline --no-daemon -I本地Maven assembleRelease成功，详见本目录日志与summary。verify-stage5-v2.1-apk.ps1核对版本17/同证书/printing Provider与15资源SHA；Playwright实际下载与1440/390预览检查通过。初始320和补丁前441文件存档均回读SHA；最终完整性审计见verification.json。

补丁三项测试初次有夹具断言错误（把全局/报告两个下拉框混选、把全null教学映射错当空Map），修正断言后44通过，未以改产品来迎合错误断言。初轮环境/模板调试失败与已有KGP/NDK/manifest namespace/strip/Three弃用警告均保留。adb devices -l无设备，本轮未覆盖安装手机、未测系统预览/保存/打印/分享、实体打印机、Mate70帧率/内存/冷启动与长时切换。未新发布FlutterWeb或重测全部HTML17页。

## 13. 已知风险

APK真机最终验收仍待完成；同签名/升版本/schema兼容测试不等于实际验证旧数据保留。旧样例2026-12-03使7天可能无记录，可看30/90天或保存新Demo，不补成今天。浏览器与手机库独立。混合牙列/个人扫描/临床检测不支持；大牙刷GLB手机性能与公开授权待核实。Stage2正式成员设备、Stage6真实AI/全站翻译、生产签名均不在本轮范围。

## 14. 下一步与停止

本轮原生迁移及边界补丁交付完成后停止。用户在目标手机覆盖安装0.5.1+17，核对原档案、六步检测→显式保存→趋势→切成员/语言→三图→PDF预览/保存/打印，并记录WebView版本与问题。网页及Design System已确认；APK真机验收待完成，不自动进入下一阶段。
