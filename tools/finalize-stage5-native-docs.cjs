const fs=require('node:fs'),crypto=require('node:crypto');
const root='output/stage5_v2.0',json=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''));
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const apk=json(root+'/apk-integrity.json'),pdf=json(root+'/pdf-verification.json'),capture=json(root+'/model-capture-verification.json'),download=json(root+'/download-check.json');
if(!fs.readFileSync(root+'/flutter-tests-final.log','utf8').includes('+41: All tests passed!')||!fs.readFileSync(root+'/flutter-analyze-release.log','utf8').includes('No issues found!')||!pdf.passed||capture.passed!==11||!download.passed)throw Error('Final validation evidence incomplete');
if(sha(apk.apk)!==apk.sha256.toLowerCase()||sha(root+'/browser-downloaded.apk')!==apk.sha256.toLowerCase())throw Error('APK/download SHA mismatch');
const lock=fs.readFileSync('pubspec.lock','utf8'),dependencies=[];
for(const m of lock.matchAll(/^  ([a-zA-Z0-9_]+):\r?\n([\s\S]*?)(?=^  [a-zA-Z0-9_]+:|^sdks:|$(?![\s\S]))/gm)){const version=m[2].match(/version: "([^"]+)"/)?.[1];if(version)dependencies.push({name:m[1],version,source:m[2].match(/source: ([^\r\n]+)/)?.[1]});}
const stamp=new Date().toLocaleString('sv-SE',{timeZone:'Asia/Shanghai'})+' +08:00（Asia/Shanghai）';
for(const [file,old] of [['PROJECT_CONTEXT.md','PROJECT_CONTEXT.md'],['../PROJECT_CONTEXT.md','WORKSPACE_PROJECT_CONTEXT.md'],['CHANGELOG.md','CHANGELOG.md'],['AGENTS.md','AGENTS.md'],['README.md','README.md'],['docs/STAGE5.md','docs/STAGE5.md']])if(sha(file)!==sha('archive/project_v1.8/'+old))throw Error('Documentation changed since snapshot: '+file);
const section=`# 当前交接 · stage5_v2.0 · 已确认网页的原生APK迁移

最后更新时间：**${stamp}**。本节为当前有效状态，以下旧交接按各自时间解释；完整历史保留。

## 1. 目标、授权与当前阶段

AI护牙精灵采用HTML先行、确认后Flutter迁移。本轮用户于**2026-12-11明确确认“当前网页版本可行”并要求完成APK更新**，确认对象是当前stage5_v1.3网页与其Design System。已完成本轮Stage5原生迁移，包含形成档案数据所必需的Stage4六步演示/草稿/显式保存前置闭环；没有自动开发Stage6/7或真实设备业务。所有连接、检测、覆盖参数、助手仍为Demo。

当前 **Flutter stage5_v2.0 / App0.5.0+16 / 已确认HTML设计基线stage5_v1.3**。最新APK已构建、校验并可从网页工作台下载；原生真机视觉、安装、打印/分享和性能尚待目标设备验收。不能把HTML确认等同于APK真机验收。

## 2. 版本、修改前存档与交付

修改前完整冻结**archive/project_v1.8/**，320份源码/配置/模型/许可/正式文档/旧APK与最近证据，保留目录结构并逐项SHA256回读一致，清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。原archive/stage5_v1.3等历史目录未改。新交付只写deliveries/stage5_v2.0/，禁止覆盖冻结APK。下轮编辑前先冻结当前stage5_v2.0到未占用的新存档目录。

APK：**deliveries/stage5_v2.0/AI-Tooth-Elf-stage5_v2.0-release.apk**，**${apk.bytes.toLocaleString('en-US')} bytes**，versionName0.5.0 / code16，包名com.example.ai_tooth_protection_elf，minSdk21/targetSdk34，ARM32/ARM64/x86_64。SHA256 **${apk.sha256}**。与0.4.2+15相同证书：${apk.certificateSha256}。沿用本地验收签名，并非商店生产发布；未执行手机覆盖安装。

## 3. SDK与实际依赖

Flutter **3.24.5 stable** / Dart **3.5.4**；SDK仍output/toolchain/flutter-sdk-3.24.5/flutter，PUB_CACHE=output/pub-cache。新增锁定**fl_chart0.69.2、pdf3.11.1、printing5.13.4**；原flutter_riverpod2.6.1、riverpod2.6.1、go_router14.8.1、intl0.19.0、path_provider2.1.3/Android2.2.1、webview_flutter4.8.0/Android3.16.4/platform_interface2.10.0保持。当前pubspec.lock共**${dependencies.length}项**，完整解析版本见output/stage5_v2.0/dependencies.json，SDK占位0.0.0不等于Flutter版本。没有升级Flutter SDK或擅自修改Pub缓存插件源码。

构建：现有JDK17、AndroidSDK D:/AndroidStudio/SDK、Gradle8.2.1/AGP8.2.1，本机路径仅生成配置/工具使用，App运行资源全部相对路径。离线中文字体assets/fonts/NotoSansSC-Regular.ttf由官方Noto Sans SC可变TTF静态实例化wght400，完整SIL OFL随包，PDF不联网取字体。来源与SHA见STAGE5_NATIVE.md和完整校验。

## 4. HTML状态与双端预览

状态：**已确认（2026-12-11用户明确确认当前网页）**。入口design_preview/index.html；设计基线仍stage5_v1.3，本轮仅改APK下载链接、共享发布信息与确认文案，未改已确认页面业务/样式。工作台http://127.0.0.1:4221/design_preview/index.html?rev=stage5_v1.3；静态服务仅127.0.0.1，不是手机可远程访问的公网/局域网地址。

本轮实际检查iframe内部**电脑1440×900、手机390×844**正确；真实点击下载200、正确MIME/附件名、下载SHA与APK一致，archive路径403。Flutter17路由在360×740、390×844、430×932、1440×900、844×390均通过布局回归。网页更全的360–430/短屏等历史报告仍在旧证据中，本轮未重新逐页签收全部HTML。旧离线单HTML/ZIP未重出，不能当作本轮新包。

## 5. 设计决策与验收状态

继承当前确认的鼠尾草绿#3f7d58、浅绿/白卡、圆角/留白、统一组件及原三枚22px图标/44px圆钮；牙刷与牙齿仍为真实3D，Flutter负责页面/导航/仓储，仅局部模型WebView。原Design System在design_preview/DESIGN_SYSTEM.md，旧逐页13组/17路由记录在docs/ui_visual_review.md；历史v1.5的确认与本次v1.3当前整体确认均有记录，不把旧开发复核误当真机签收。新APK最终视觉及Mate70/HarmonyOS4.3.0性能仍待用户现场验收。

## 6. 阶段真实状态

| 阶段 | 当前事实 |
| --- | --- |
| Stage0 | 骨架/路由/状态基础已有。 |
| Stage1A-1 | 17页初稿与双端预览已有。 |
| Stage1A-2 | Polished UI/Design System已实现；v1.5历史确认，当前stage5_v1.3网页本轮确认。 |
| Stage1B | 已有原生17路由与本地模型、Mock仓储。 |
| Stage2 | 固定成员/演示连接；正式CRUD/分配/绑定仍未实现。 |
| Stage3A–3D | 既有资源/桥接/两牙列/牙刷canvas兼容代码与历史回归保留；原手机复验仍待完成。 |
| Stage4 | 本轮补齐原生计时后进入检测、六步Mock、成员锁定、草稿3D、显式保存/刷新档案，开发测试通过；无真实检测。 |
| Stage5 | 原生倒序档案/7、30、90日趋势/高频残留/演示分档、pdf+printing报告/三视角已实现，APK已交付；系统对话框与手机性能未实测。 |
| Stage6 | 固定话术/语言选择仍是既有演示，无真实AI或全站翻译新开发。 |
| Stage7 | 未开展生产发布或完整真机矩阵/临床验证。 |

## 7. 页面、组件与文件变更

17个路由保持：/welcome、/login、/home、/health、/archive、/record/:id、/trends、/devices、/device、/profile、/family、/language、/brushing、/scan、/result、/assistant、/report；牙位详情仍弹窗。新增lib/data/{record_analysis,scan_session}.dart、lib/ui/record_charts.dart、features/archive/{report_page,report_pdf,report_model_views}.dart及局部assets/web/dental/report-capture.js。修改models/mock_repository、flow_pages、health_page、home_page、model_bridge、main、build_info与依赖/生成插件配置。原archive_pages.dart负责档案/趋势并导出原生ReportPage；没有整站WebView。

首页摘要显示记录真实存储日期，不把12.03固定文案放在新记录上；历史详情按记录自身牙列显示，健康首页仍年龄自动教学展示。网页app.js/serve.cjs只更新已校验APK下载与确认状态；两端SVG及原两个单文件模型不改。

## 8. 数据模型、Repository与状态

DetectionRecord保留id/memberId/time/dentition?/teeth(Map<int,double?>)，补deviceId?/mode?/isDemo及recordId/detectionTime/inventory/coverageRate/severity/observedStatus与逐牙位字段的序列化别名。coverageRate为0–100或null；未观测null不计均值，已观测0计入；分档统一HTML：0为none、(0,12] mild、(12,24] moderate、>24 severe，unknown另列。原DemoPlaqueBand枚举unknown/none/low/medium/high保留兼容名字，wireName按上述映射。

CareRepository→MockCareRepository→DemoStore；**写schema3，读schema1/2/3**，仍使用应用私有stage1b_demo_records.json/Web同名键，不换库或清空旧数据。deviceId未知保留历史未记录，不按当前设备回填。保留串行保存、身份保护、损坏数据拒写；重复草稿ID保存幂等。未观测与0、成员/牙列/记录隔离测试通过。

scanDraftProvider是暂存草稿，DemoScanSession锁定开始时成员/年龄/模式，固定pattern[null,0,8,18,36,0,12,24]生成；六步不调用摄像头/AI，只有结果页显式保存才入仓储，成功后invalidate(recordsProvider)。切成员/取消/重启取消旧回调；结果页拒用其他成员草稿。原有memberId/memberRecords/connected/brushMode/language等Riverpod关系保持；clockProvider提供可测试当前时刻。DentalCaptureRepository原独立12条截图存储不变，报告三图不写入该仓储。

RecordAnalysis由档案/趋势/报告共用：当前本地日历N天至当前时刻，排除未来；按记录日期倒序；日点是当日有效记录均值的等权平均，缺日/全未观测断开，两个有效日期才绘变化图。高频残留=阳性/有效观测，按牙列+FDI隔离；每日分档按观测次数统计。已修复原Flutter固定2026-12-04筛选/固定报告日期与20/50分档差异。网页localStorage与原生私有库仍独立，**没有导入电脑浏览器历史到手机**。

## 9. PDF、Mock与真实接口边界

报告是原生Dart pdf生成，printing负责原生预览/系统分享保存/打印入口，不再是占位页或浏览器打印冒充。只列基本信息、范围/时区、设备/历史未记录、检测次数/覆盖参数、牙位分布/演示分档、趋势、逐次未观测与Demo边界，无护理建议/诊断。包含所选范围最新记录的正前0°/模型左前+60°/右前−60°三图，960×720、zoom1.45、同半径/高度；等待ready和记录写入，三图全部匹配后才允许导出，失败可重试，切范围/成员销毁旧模型。无记录/牙列不明不伪造模型，未知/0默认白色仍以表格区分。

样例output/stage5_v2.0/：native-report-zh6页、native-report-en6页、native-child-zh5页、native-pagination-5056页（50条）、native-empty-en2页，共**75页**；前四各3张真实教学模型PNG，空报告0图。图片来自实际模型渲染并保存为回归fixture，App运行每次从本地模型/记录实时生成，不用这些静态图替代3D。PDF仅Demo客观数据；没有真实账号/后端/蓝牙/摄像头/检测/AI接入，助手仅供参考不替代牙医。

## 10. 模型来源、API、维护与许可

牙齿原资源根：**F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/**；原成人主入口根目录/牙齿牙龈_精简交互预览.html，原儿童独立牙齿乳牙_精简交互预览.html；Flutter副本assets/web/dental/同名。DentalVista/lite.js、lite.html、lite.css、vite.lite.config.js为成人维护源码，儿童lite-child.*独立；原始目录不改。重新构建在源码副本npm install、npx vite build --config vite.lite.config.js，再手动内联dist-lite脚本/样式，原交付没有自动内联工具。当前原单文件与必要资产哈希保持，本轮未重建几何。

WebView4.8.0/Android3.16.4、CareBridge、ModelSurface/ModelController；load不等于**window.__lite.ready===true**。原setRegion五区域、setJawOpen0–1、plaque setFDI/getFDI/clearAll、viewer resize/capture同步PNG、select.detail.entry接口保留，桥接30秒/外层35秒与generation/成员/牙列/记录隔离保持。业务0–100在边界除100一次，每次加载清除/重放；模型不持久化，业务由Flutter仓储负责。报告新增局部相机适配脚本，不修改压缩单文件或官方源码。

成人单文件32恒牙及牙龈、内部乳牙隐藏；现有独立儿童文件约3岁20乳牙，不支持混合牙列/个人扫描。#a32178 Shader是局部视觉模拟，100%仍可留白，不等于真实面积，不用于诊断治疗。可选DentalVista/blender/dentalvista.glb仍仅原生引擎备选，当前实查32恒牙/0乳牙；不含菌斑Shader/区域/张口/UI交互，未切换GLB路线。DentalVista MIT版权/教学声明及Three.js完整许可资产保留，LicenseRegistry继续登记；新增Noto Sans SC SIL OFL并登记。

牙刷原来源仍**E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/**，原models/assembled.glb与工程原副本80,987,496 bytes；运行assembled-runtime.glb52,069,388 bytes/57 primitives/1,538,360三角形。两牙刷查看器逻辑与原资源不改；牙刷用于首页/设备，牙齿用于健康/报告，两者不混用。指定牙齿入口/源码和牙刷原GLB本轮可访问。牙刷公开分发授权仍待核实，不能用DentalVista MIT代替。

## 11. 3D与页面验证结论

本轮真实执行APK所用report-capture.js于浏览器WebGL，两牙列六张PNG、相机角度/半径/高度、960×720及记录身份**11/11**通过；阅图显示牙齿/牙龈完整。原场景带低透明地面阴影；图像边界检查按不透明几何判断，不把阴影平面误报为牙体截断。Flutter UI回归验证三图不全时禁止导出、旧记录截图不接受，实际PDF字节传入printing分享接口（系统方法明确用测试替身）。这些不等于手机WebView/GPU或系统对话框实测。原Stage3B–3D牙刷/两牙列API历史验证保持，不以本轮重新建模/新手机性能测试宣传。

## 12. 本轮命令、测试与未执行项

Flutter工具通过dart.exe flutter_tools.snapshot --no-version-check运行；PUB_CACHE/APPDATA/TEMP指向工程output工作目录，Flutter测试因本机回环限制在受控本地环境执行。实际命令：pub get；test --no-pub --reporter expanded --name '^(?!export actual native checks for real canvas regression).*'；test test/stage5_pdf_test.dart --dart-define=STAGE5_EXPORT_PDF=true；analyze --no-pub；android/内gradlew --offline --no-daemon -I ../output/stage3C_v1.2/local-maven.gradle -Ptarget=lib/main.dart -Ptarget-platform=android-arm,android-arm64,android-x64 assembleRelease；Playwright CLI独立stage5-native会话run-code两脚本；python tools/verify-stage5-native-pdf.py；tools/verify-stage5-native-apk.ps1；adb devices -l。

最终**41项Flutter测试通过**（含17路由5尺寸），静态分析无问题；排除一个会改写旧导出证据的历史fixture，其余执行。两轮AndroidRelease成功，最终**3m12s/161 tasks**；15项包内资产SHA、printing Provider/注册、版本/签名通过，浏览器下载SHA一致。PDF6项生成测试、5份75页提取/嵌入字体/三图/逐页渲染/页边检查通过。主要证据在output/stage5_v2.0/及output/playwright/stage5_v2.0/，summary.json汇总。

保留失败过程：最初受限临时目录OS650、回环套接字10057导致测试未启动，调整本地环境后通过；最初浏览器srcdoc测试夹具使用null targetOrigin导致超时，修正夹具后11/11；初次透明阴影边界误判经原场景源码/alpha与阅图核实；格式lint已修复。既有KGP/NDK推荐版本、printing manifest namespace与libapp.so strip/Three.js弃用警告保留，不称无警告。

**未执行**：adb当前无连接设备；未安装/覆盖更新手机，未实测Android/iOS系统预览、打印、分享/文件保存对话框、实体打印机、Mate70冷启动/手势/FPS/内存与持续切换。未做新的FlutterWeb发布、离线单HTML/ZIP重出、完整17页HTML逐页复测或生产发布。样例PDF不是手机插件对话框的验收证据。

## 13. 剩余问题与风险

原生新UI及原手机需验收；同签名/版本递增/仓储schema兼容测试支持升级，但不冒称已验证覆盖安装后数据保留。旧样例日期仍2026-12-03，7天可能无记录，不自动挪日期；可查看30/90天或保存新Demo。网页和手机历史不互通。Stage2正式成员/设备与Stage6全站语言/真实AI仍未实现。模型教学与年龄阈值不能代表真实牙列；牙刷大GLB性能/公开授权边界保留；缓存SDK不可当正式源码归档清理后还可无条件构建。

## 14. 下一步与停止条件

本轮APK迁移交付完成后停止，不自动开发下一阶段。用户可在原手机覆盖安装新包，检查原记录是否保留，完成六步检测→不保存/保存→刷新档案→7/30/90趋势→报告切成员/语言/三图→PDF预览/保存/打印；保留系统WebView版本与复现信息。当前网页/Design System已确认；**APK真机最终验收待完成**。任何下一阶段业务另按用户指令执行。
`;
const separator='\n\n---\n\n以下为此前交接原文，完整保留供版本追溯；当前状态以上文为准：\n\n';
for(const file of ['PROJECT_CONTEXT.md','../PROJECT_CONTEXT.md'])fs.writeFileSync(file,section+separator+fs.readFileSync(file,'utf8'));
fs.writeFileSync(root+'/current-context-section.md',section);
const doc=`# Stage5原生迁移 · stage5_v2.0 / App0.5.0+16\n\n更新：${stamp}\n\n${section.slice(section.indexOf('## 1.'))}\n\n依赖资料：[fl_chart0.69.2](https://pub.dev/packages/fl_chart/versions/0.69.2)、[pdf3.11.1](https://pub.dev/packages/pdf/versions/3.11.1)、[printing5.13.4](https://pub.dev/packages/printing/versions/5.13.4)。字体原件https://raw.githubusercontent.com/google/fonts/main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf；许可证同目录OFL.txt；原件SHA256 ${sha(root+'/NotoSansSC-variable.ttf')}；静态400字体SHA256 ${sha('assets/fonts/NotoSansSC-Regular.ttf')}，转换使用fontTools.varLib.instancer.instantiateVariableFont。\n`;
if(fs.existsSync('docs/STAGE5_NATIVE.md'))throw Error('New stage document unexpectedly exists');
fs.writeFileSync('docs/STAGE5_NATIVE.md',doc);
for(const [file,head] of [
 ['docs/STAGE5.md','# 当前增量 · Stage5原生迁移已交付\n\n2026-12-11用户确认当前HTML并授权迁移，已完成stage5_v2.0 / App0.5.0+16。详见[原生迁移交接](STAGE5_NATIVE.md)。下方HTML阶段记录完整保留；不再以其中“Flutter未迁移”描述当前状态。'],
 ['README.md','# 当前交付 · stage5_v2.0 / App0.5.0+16\n\n2026-12-11已将确认网页的检测演示闭环、档案/趋势与PDF三图报告迁入Flutter。下载[Android APK](deliveries/stage5_v2.0/AI-Tooth-Elf-stage5_v2.0-release.apk)，交接见[PROJECT_CONTEXT.md](PROJECT_CONTEXT.md)与[STAGE5_NATIVE](docs/STAGE5_NATIVE.md)。网页设计基线stage5_v1.3已确认；目标手机验收未执行。下面保留原README历史内容。'],
 ['AGENTS.md','# 当前执行规则 · stage5_v2.0 原生迁移交付\n\n先读PROJECT_CONTEXT.md。用户已于2026-12-11确认当前stage5_v1.3网页及其Design System并明确要求迁移APK，本轮完成stage5_v2.0 / App0.5.0+16，包含Stage4必要数据闭环与Stage5原生档案/趋势/pdf+printing及三图。旧“仅允许按钮同步/HTML未确认”只适用于其历史轮次，不限制已获新授权工作。\n\n修改前archive/project_v1.8/320文件SHA核验；新APKdeliveries/stage5_v2.0/只读，下一轮改前冻结新标签stage5_v2.0，禁止复用旧存档。schema3兼容1/2；未知不补零、历史日期不挪到今天、12/24分档与HTML一致、网页/原生仓储仍独立。原模型与牙刷查看器只读，报告脚本仅局部适配。最新41测试/11模型采集/75页PDF与签名资产校验见当前交接；adb无设备，手机系统对话框/性能未验收。交接后停止，不自动进入Stage6/7。']
])fs.writeFileSync(file,head+separator+fs.readFileSync(file,'utf8'));
const changes=`# stage5_v2.0 · 2026-12-11 · 已确认网页迁移到Flutter APK0.5.0+16\n\n- 用户明确确认stage5_v1.3 HTML/Design System并授权APK更新；本轮补齐检测六步/草稿/显式保存及原生档案、7/30/90日fl_chart趋势、残留牙位/演示分档。统一12/24阈值、当前日历窗口、元数据与schema3兼容旧记录；原模型不改。\n- pdf3.11.1+printing5.13.4、离线中文字体/OFL、实时三视角/记录匹配/重试/资源释放，客观中英文报告、预览/分享保存/打印入口；不接真实硬件/检测/AI。\n- 修改lib/data、flows/health/home/models/archive、record_charts/main/build_info、pubspec与生成插件配置；新增报告相机脚本/字体许可/回归fixture与测试、验证/发布工具。网页仅下载入口/确认状态/共享版本元数据同步。更新上下文/AGENTS/README/STAGE5与新增STAGE5_NATIVE。\n- 41项Flutter测试通过、analyze无问题、最终Release3m12s；11/11模型采集、5PDF75页验证、15资产SHA、签名/版本、真实浏览器下载及双端尺寸通过。系统分享测试为明确替身；无连接设备，未实装或验证物理打印。\n- 修改前archive/project_v1.8/320文件SHA回读；新交付deliveries/stage5_v2.0/不可覆盖，SHA256 ${apk.sha256}。证据output/stage5_v2.0/summary.json。本轮结束，不自动进入下一阶段。\n`;
fs.writeFileSync('CHANGELOG.md',changes+separator+fs.readFileSync('CHANGELOG.md','utf8'));
fs.writeFileSync(root+'/dependencies.json',JSON.stringify({source:'Current pubspec.lock',dependencies},null,2));
const summary={updatedAt:new Date().toISOString(),localTime:stamp,stage:'stage5_v2.0',app:'0.5.0+16',htmlBaseline:'stage5_v1.3',userConfirmedOn:'2026-12-11',archive:{path:'archive/project_v1.8',files:320},flutter:{tests:41,analyze:'No issues',release:'BUILD SUCCESSFUL in 3m12s'},apk,download:{...download,sha256:sha(root+'/browser-downloaded.apk'),matchesFrozenApk:true},models:capture,pdf,dependencies:dependencies.length,limitations:['No connected adb device; no physical installation/native system dialog/performance test','Same existing acceptance signing, not production store release','Web and native history remain separate; Stage2 and Stage6/7 are outside this migration']};
fs.writeFileSync(root+'/summary.json',JSON.stringify(summary,null,2));
fs.writeFileSync('deliveries/stage5_v2.0/README.md',`# AI护牙精灵 · stage5_v2.0\n\nApp0.5.0+16，${apk.bytes} bytes。\n\nAPK：AI-Tooth-Elf-stage5_v2.0-release.apk；SHA256 ${apk.sha256}。与0.4.2+15同包名/签名、版本号提高；测试支持schema1/2旧档案读取，未在手机覆盖安装验证。建议通过覆盖更新保留原应用数据，安装后自行核对；不要为了更新先清空应用数据。\n\n包含检测演示闭环、档案/趋势、原生中英文PDF与模型三图/预览/分享保存/打印入口。所有数据为Demo，不调用真实摄像头/识别/AI。网页工作台已提供新APK，127.0.0.1链接仅电脑本机，下载后可传手机。网页localStorage历史不会自动导入手机。\n\n41项Flutter测试、11模型采集、75页PDF检查及15包内资产SHA通过。当前adb无设备，真机冷启动/手势/系统预览分享打印/性能仍待验收。详情见工程PROJECT_CONTEXT.md与docs/STAGE5_NATIVE.md。本目录APK和SHA只读，下一版使用新目录。\n`);
console.log(JSON.stringify({stage:summary.stage,version:summary.app,dependencies:dependencies.length,tests:41,pdfPages:pdf.totalPages,documentsUpdated:true}));
