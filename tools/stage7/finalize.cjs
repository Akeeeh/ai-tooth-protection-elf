const fs=require('node:fs');
const out='output/stage7_v1.0';
const read=p=>JSON.parse(fs.readFileSync(out+'/'+p,'utf8').replace(/^\uFEFF/,''));
const now=new Date().toISOString();
const localTime=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',dateStyle:'short',timeStyle:'medium'}).format(new Date())+' +08:00';
const names=['html-typography','html-assistant','html-flows','html-controls','html-integration-verified'];
const suites=names.map(n=>({name:n,...read(n+'.json')}));
const flutter=read('flutter-models-verified.json'),pdf=read('pdf-verification.json'),apk=read('apk-integrity.json'),audit=read('source-audit.json'),archive=read('archive-final-integrity.json');
const htmlChecks=suites.reduce((n,r)=>n+r.passed,0);
for(const suite of [...suites,flutter])if(suite.passed!==suite.total||suite.failure)throw Error('Unresolved regression: '+JSON.stringify(suite));
if(!pdf.passed||!audit.passed||!archive.passed||!apk.signatureVerified)throw Error('Evidence verification failed');
const tests=fs.readFileSync(out+'/flutter-tests.log','utf8');
const testsMatch=tests.match(/\+(\d+): All tests passed!/);
if(!testsMatch)throw Error('No passing Flutter test result');
const unitTests=+testsMatch[1];
if(!fs.readFileSync(out+'/flutter-analyze-elevated.log','utf8').includes('No issues found!'))throw Error('Analyze not clean');
if(!fs.readFileSync(out+'/gradle-debug-jdk17.log','utf8').includes('BUILD SUCCESSFUL'))throw Error('Debug build not verified');
if(!fs.readFileSync(out+'/flutter-build-web-verbose.log','utf8').includes('exiting with code 0'))throw Error('Web build not verified');
const summary={executedAt:now,stage:'stage7_v1.0',htmlVersion:'stage6_v1.1',flutterBusinessVersion:'stage5_v2.3',appVersion:'0.5.3+19',developmentRegressionPassed:true,fullNativeFeatureAcceptancePassed:false,archive,flutter:{pubGet:'offline passed',analyze:'No issues found',unitWidgetTests:unitTests,webModelChecks:flutter.passed,webBuild:'passed',debugApkBuild:'JDK17 offline Gradle assembleDebug passed',initialFlutterBuild:'failed: Studio JDK25.0.2 selected'},html:{checks:htmlChecks,viewportSamples:136,suites:suites.map(r=>({name:r.name,passed:r.passed,total:r.total}))},nodeChecks:{bridge:6,data:8,assistantService:12},pdf:{files:pdf.reports.length,totalPages:pdf.totalPages,passed:pdf.passed,source:'Fresh Dart PDFs; model PNG fixtures reused from test/fixtures/stage5; current HTML PDFs use live model captures'},apk,audit,unaccepted:['Stage6 HTML/Design System visual approval','Stage6 native AssistantService/full locale/current typography migration','Android real device/WebView/touch/performance/print/share/upgrade','iOS/Safari'],warnings:['Existing NDK23 vs plugin25 requirement warning','Existing KGP detection and Three.js deprecation warnings','Flutter Web font/service worker test warnings; no uncaught page exceptions']};
fs.writeFileSync(out+'/summary.json',JSON.stringify(summary,null,2));
const report=`# Stage7 回归与最终交付 · stage7_v1.0

更新时间：${localTime}。本轮完成现有成果的工程回归、状态审计与本地交付；完整原生功能验收尚未通过。网页仍stage6_v1.1，Flutter业务仍stage5_v2.3 / App0.5.3+19。Stage6新助手/全站中英/字体未迁移，最新HTML及Design System待确认，本轮不推定确认、不重写模块。

## 版本与修改

修改前完整冻结archive/project_v1.10/，${archive.files}份文件复制/回读SHA256一致；最终再次核验${archive.files}份无变化。清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。原始F/E资源只读，5组资源与工程副本哈希一致。

仅修订3份测试文件的证据输出目录，新增tools/stage7回归/审计/打包工具及Stage7文档，更新README、AGENTS、CHANGELOG、两份PROJECT_CONTEXT及资产清单。lib/、assets/、design_preview/、pubspec/lock共${audit.productFilesChecked}份与存档逐字节一致，没有迁移Stage6或重写业务、模型、依赖。android/local.properties为构建生成的机器配置，不入源码ZIP。

## 本轮实际结果

| 检查 | 结果 | 原始证据（工程根相对路径） |
| --- | --- | --- |
| Flutter pub get --offline | 通过，未升级锁定依赖 | output/stage7_v1.0/flutter-pub-get.log |
| Flutter analyze --no-pub | No issues found | output/stage7_v1.0/flutter-analyze-elevated.log |
| Flutter test --no-pub | ${unitTests}项通过；六种视口/17路由、数据/流程/报告/按钮/过渡等 | output/stage7_v1.0/flutter-tests.log |
| Flutter build apk --debug | 首次因包装工具选到JDK25失败；JDK17离线Gradle assembleDebug成功 | flutter-build-apk-debug.log / gradle-debug-jdk17.log |
| Flutter Web构建 | 本轮成功；用于开发浏览器验证 | flutter-build-web-verbose.log |
| 当前Flutter真实模型/布局 | ${flutter.passed}/${flutter.total}：牙刷、32恒牙/20乳牙、成员隔离、六尺寸、重载与空态 | flutter-models-verified.json |
| HTML字体/工作台/打印 | 292/292，17页×中英×4视口=136样本 | html-typography.json |
| HTML助手/中英/弹窗 | 197/197 | html-assistant.json |
| HTML刷牙/检测闭环 | 27/27 | html-flows.json |
| HTML模型五操作/截图 | 17/17 | html-controls.json |
| HTML启动/设备/FDI/重载/趋势/断网单文件 | 27/27 | html-integration-verified.json |
| Node行为检查 | Bridge6、记录8、Mock助手12，合计26通过 | bridge-lifecycle.json / data-tests.json / service-verification.json |
| Dart PDF生成/检验 | 五份共75页，文字/字体嵌入/三图/空态/50记录分页/每页渲染及安全边界通过 | pdf-verification.json / pdf-verified.log |
| APK | 签名验证通过、与旧Release同证书、16项包内资产SHA匹配 | apk-integrity.json / apk-signature.txt / apk-badging.txt |
| 历史保护 | 存档450份完好；旧Release SHA仍4186b1a…ad5334；产品138份未改 | archive-final-integrity.json / source-audit.json |

HTML共${htmlChecks}项浏览器检查；Flutter浏览器${flutter.passed}项与单元/Widget ${unitTests}项属于不同层面的证据，不与PDF页数合并成一个“全部测试”数字。机器可读汇总[summary.json](../output/stage7_v1.0/summary.json)。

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

[Debug APK](../deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-debug.apk)：${apk.bytes} bytes；SHA256 **${apk.sha256.toLowerCase()}**；App0.5.3+19，com.example.ai_tooth_protection_elf，minSdk21/target34，ARM32/ARM64/x86_64。证书与旧包一致，但同版本与同签名不证明升级或数据保持，真机未安装；Debug性能不等同Release。

[源码/APK/证据ZIP](../deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-source-and-evidence.zip)含完整Flutter源码/必要配置、design_preview、模型/许可、文档、本轮APK和证据；排除SDK/依赖/构建缓存与历史存档。包内DELIVERY_MANIFEST.json/SHA256SUMS，外附ZIP哈希和PACKAGE_VERIFICATION.json。旧Release不覆盖，不重做旧整站离线单HTML。

## 尚未完成与停止点

[19项功能状态及四类清单](STAGE7_FUNCTIONS.md)；[运行说明](STAGE7_RUN.md)；[手机待验收](STAGE7_DEVICE_ACCEPTANCE.md)。本轮adb查询确实无设备、emulator列表为空。Android/Mate70 WebView、键盘/触控、冷启动/内存/FPS、覆盖安装、系统打印分享、iOS/Safari未执行。Stage6原生助手/全站英文/当前字体尚未迁移，最新HTML与Design System仍待确认。牙刷公开分发许可待核实；没有进行公网发布。

全部检测/连接/助手为Demo，未观测不等于0，菌斑参数不等于疾病或真实牙面面积。交接完成后停止；不自动进入Stage6原生迁移、生产发布或新业务。下一轮编辑前完整冻结stage7_v1.0基线，不复用历史存档标签。
`;
if(fs.existsSync('docs/STAGE7.md'))throw Error('Stage7 report already exists; do not duplicate finalization');
fs.writeFileSync('docs/STAGE7.md',report);
const context=`# 当前交接 · stage7_v1.0 · 现有版本回归与本地最终交付

更新时间：${localTime}。工程根F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf。当前交付stage7_v1.0；HTML仍stage6_v1.1；Flutter业务仍stage5_v2.3 / App0.5.3+19。用户本轮明确指定Stage7回归、设计检查、工程检查及最终交付，不要求大规模重写。

本轮开发侧回归/交付完成，**整套原生功能与真机验收尚未全部完成**：Stage6新AssistantService/全站中英/最新字体仍未迁移，最新HTML与Design System仍待用户确认；原生英文仅选中状态、助手仍旧固定话术。本轮不把Stage7指令当作Stage6视觉签收，不擅自迁移。

## 存档、变更与真实测试

修改前archive/project_v1.10/ **450份**完整文件复制/回读SHA256一致，结束再次450份核验无变化，ARCHIVE_MANIFEST.md/SHA256SUMS.txt只读保留。仅3份测试改为TEST_ARTIFACT_DIR隔离输出，新增tools/stage7与交付/状态/运行/手机验收文档，更新README/AGENTS/CHANGELOG/资产清单和两份上下文。lib/assets/design_preview/pubspec+lock **138份字节未改**，5组原资源副本SHA一致；外部资源只读。

本轮新执行：pub get --offline通过；analyze无问题；Flutter测试**${unitTests}**通过；HTML浏览器**${htmlChecks}**通过（136组中英视口）；Bridge/数据/助手Node **26**通过；当前Flutter Web真实模型/六尺寸/重载/隔离 **${flutter.passed}**通过；五份新Dart PDF共**75页**全部渲染/文字/字体/图片/边界通过（复用既有PNG fixtures）；HTML中英新PDF各5页。本轮实际生成Debug APK、16项包内资源与签名核验通过。详细分项/失败过程/实际命令在docs/STAGE7.md和output/stage7_v1.0/summary.json，不沿用旧测试数字。

首次flutter build apk --debug因Studio JDK25失败，后用JDK17+已有官方离线Maven缓存在android执行assembleDebug成功；未改全局JDK配置。当前Web亦本轮构建成功。沙盒浏览器/ADB失败后在获准环境完成查询/测试；ADB无设备、AVD为空。Android真机/Mate70性能、系统WebView/触控/键盘/覆盖更新/打印分享及iOS/Safari未执行，桌面结果不替代。

## 交付与入口

- 新Debug：deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-debug.apk，**${apk.bytes} bytes**，SHA256 **${apk.sha256.toLowerCase()}**；0.5.3+19、minSdk21/target34、三ABI、与旧包同验收证书；无安装/升级验收，不是生产发布。
- 源码/原型/APK/证据ZIP：deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-source-and-evidence.zip；包内逐文件SHA，外附.sha256及PACKAGE_VERIFICATION.json。SDK/Pub/Gradle缓存和历史archive不打包，新机器需准备依赖。
- 旧Release仍deliveries/stage5_v2.3/AI-Tooth-Elf-stage5_v2.3-release.apk，52504934 bytes，SHA4186b1a041a261d1d7849b15d56112fe8cb717b19ae1b3e342f366e764ad5334，未覆盖。
- HTML当前本机服务http://127.0.0.1:4231/design_preview/index.html?rev=stage6_v1.1；独立手机加&app=1#home。Flutter Web验证服务http://127.0.0.1:4181。均本机只读预览，不是公网/另一台手机网址；重启见docs/STAGE7_RUN.md。
- 19项/已实现/部分实现/仅演示/未实现：docs/STAGE7_FUNCTIONS.md；待手机验收：docs/STAGE7_DEVICE_ACCEPTANCE.md；总报告docs/STAGE7.md。

## 设计、数据与模型边界

已查1440×900/390×844及360/430、短屏/横屏，查看本轮HTML首页/英文助手与Flutter首页/儿童健康截图；未宣称最新17页人工逐页或用户视觉签收。颜色/圆角/卡片沿用历史基线，但Flutter字号/字重/行高/图标未同步stage6_v1.1，设计一致性仅部分满足。

原生局部DentalModelWebView/CareBridge等待__lite.ready；只有模型区域WebView，业务/导航/仓储归Flutter。成人32恒牙、另有独立20乳牙文件；<12/≥12是教学展示规则，不支持混合牙列/个体扫描，不改历史记录。业务0–100仅边界除100，null未观测与0有效观测分开；模型Shader颜色不能反推数值。schema3兼容1/2、HTML/Web/Native仓储独立。登录/连接/86%/刷头固定例子/检测/AI均Demo，助手仅供参考，不替代专业牙医检查。

家庭/设备完整CRUD、BLE/真实相机/识别/后端/云同步/真实AI及生产签名未实现，见功能清单。DentalVista MIT/Three.js/OFL保留，牙刷公开分发授权未确认，本轮只做用户本地交付。历史日期仍2026-12-03，范围内无记录显示空态。

本轮停止于Stage7交接，不自动进行Stage6原生迁移、上线或新功能。下一轮任何源码/正式文档编辑前，先将含本节的当前完整成果冻结到未占用archive/stage7_v1.0/并核验，不复用project_v1.10。以下历史全文保留，当前结论以本节为准。

---

`;
function prepend(file,text){const previous=fs.readFileSync(file,'utf8');fs.writeFileSync(file,text+previous);if(!fs.readFileSync(file,'utf8').endsWith(previous))throw Error('History not preserved: '+file);}
prepend('PROJECT_CONTEXT.md',context);prepend('../PROJECT_CONTEXT.md',context);
prepend('CHANGELOG.md',`# stage7_v1.0 · 2026-12-14\n\n修改前archive/project_v1.10/450文件SHA核验。3份测试仅隔离证据输出；新增tools/stage7与docs/STAGE7*.md，更新README/AGENTS/资产清单/两份上下文。产品138份字节未改；HTML${htmlChecks}、Node26、Flutter${unitTests}+浏览器${flutter.passed}、PDF75页通过，JDK17离线Debug和Web构建成功，16项APK资产签名核验通过。全站原生英文/Stage6助手/当前字体未迁移，真机/打印分享未验收。交付deliveries/stage7_v1.0/；详见docs/STAGE7.md。\n\n---\n\n`);
prepend('README.md',`# 当前整合交付 · stage7_v1.0\n\n网页stage6_v1.1；Flutter业务stage5_v2.3 / App0.5.3+19。现有版本工程回归与本地打包完成；Stage6原生新助手/全站中英/字体尚未迁移，真机验收待完成。\n\n- [源码、HTML、APK与证据ZIP](deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-source-and-evidence.zip) · [Debug APK](deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-debug.apk)\n- [运行说明](docs/STAGE7_RUN.md) · [测试报告](docs/STAGE7.md) · [19项功能状态/四类清单](docs/STAGE7_FUNCTIONS.md) · [目标手机验收](docs/STAGE7_DEVICE_ACCEPTANCE.md)\n- [本机电脑/手机HTML预览](http://127.0.0.1:4231/design_preview/index.html?rev=stage6_v1.1)\n\n本轮HTML${htmlChecks}、Node26、Flutter${unitTests}及浏览器${flutter.passed}通过；五份新Dart PDF75页，Debug/Web构建与16项APK资产/签名校验通过。正式源码/模型/原型未改；改前archive/project_v1.10/450份完整快照。最新HTML/Design System与目标手机仍待用户验收，所有检测/连接/助手均Demo。源码ZIP不含SDK/依赖缓存，不是完整离线开发工具包。\n\n---\n\n以下为历史版本记录：\n\n`);
prepend('AGENTS.md',`# 当前规则 · stage7_v1.0 · 回归交付后停止\n\n先读PROJECT_CONTEXT.md及docs/STAGE7.md。本轮用户指定Stage7整合回归已完成；HTMLstage6_v1.1，Flutter业务stage5_v2.3/App0.5.3+19，Stage6原生/全站英文/当前字体仍未迁移，最新HTML/Design System待确认，真机未验收。下方旧“禁止进入Stage7”只适用于历史轮次，不覆盖用户本轮明确授权。下一轮改前完整冻结当前stage7_v1.0并核验；禁止复用archive/project_v1.10/或覆盖deliveries/stage7_v1.0/。测试用TEST_ARTIFACT_DIR隔离输出，勿写回历史版本证据。不得把560/46/14/75页等开发结果扩张成真机、全功能或医学验收。交接后停止，不自动迁移或发布。\n\n---\n\n`);
prepend('docs/3d_asset_inventory.md',`# Stage7资产审计 · stage7_v1.0\n\n${localTime}。模型/查看器/Bridge/许可未修改；5组原资源/副本SHA一致，产品138份字节未改，详见../output/stage7_v1.0/source-audit.json。当前Flutter Web真实牙刷57批次、成人32恒牙/独立20乳牙、重载及成员隔离14项通过；HTML两模型单文件断网及FDI/重载通过。新Debug APK16项模型/图标/字体/许可包内SHA匹配、签名通过。此为桌面开发验证，Android真机未测。\n\n成人主入口只支持32恒牙，儿童由另一个独立20乳牙HTML提供，不支持混合牙列或个人扫描；保留MIT/Three.js/OFL许可。原始F:/WorkBuddy_workplace/...牙齿目录及E:/工作 temp/...牙刷目录均只读；牙刷公开分发许可未确认。Dart新PDF使用现有PNG测试fixture，HTML新PDF使用本轮实际模型采集。详见STAGE7.md；以下历史记录保留。\n\n---\n\n`);
console.log(JSON.stringify({stage:summary.stage,htmlChecks,flutterTests:unitTests,flutterBrowser:flutter.passed,pdfPages:pdf.totalPages,fullNativeAcceptance:false,documentsUpdated:true}));
