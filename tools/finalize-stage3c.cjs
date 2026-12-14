const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');process.chdir(root);
const out='output/stage3C_v1.0';
function result(log,file){const match=fs.readFileSync(`${out}/${log}`,'utf8').match(/### Result\r?\n([^\r\n]+)/);if(!match)throw Error(log);const value=JSON.parse(match[1]);if(value.failed)throw Error(`Failed checks: ${log}`);fs.writeFileSync(`${out}/${file}`,JSON.stringify(value,null,2)+'\n');return value;}
const preview=result('preview-final-log.txt','preview.json');
const browser=result('flutter-browser-final-pass.log','flutter-browser.json');
const extra=result('extra-delivery-log.txt','extra.json');
const integrity=JSON.parse(fs.readFileSync(`${out}/integrity.json`,'utf8'));
if(integrity.failed)throw Error('integrity failed');
const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',dateStyle:'short',timeStyle:'long'}).format(new Date());
function prepend(file,text){const old=fs.readFileSync(file,'utf8');if(old.startsWith('# Stage 3C')||old.startsWith('> Stage 3C'))throw Error(`Already finalized: ${file}`);fs.writeFileSync(file,text+'\n\n---\n\n'+old);}
const summary=`# Stage 3C · stage3C_v1.0 · 2026-12-06

最后更新：${now}（Asia/Shanghai）。本轮用户明确授权牙齿局部 WebView 集成与菌斑数据可视化；**开发实现已交付，现代 Android 原生设备验收和用户视觉确认待完成**。交接后停止，不推进下一阶段。Flutter **0.3.2+9**；新增专项 HTML 预览 **stage3C_v1.0**，既有全站 HTML / 分享包 / 离线单文件仍为 **stage3B_v1.1**，没有覆盖旧交付。

修改前快照 **archive/project_v1.4/**，159 项目文件及 1 份上级工作区导航已复制和读取核验；ARCHIVE_MANIFEST.md、SHA256SUMS.txt 均可读取。独立 ZIP **archives/project_v1.4-before-stage3C_v1.0.zip**（51,279,148 bytes），SHA-256 **${integrity.archiveZipSha256}**；旧目录未修改，完整性复核见 output/stage3C_v1.0/integrity.json。

## 本阶段实现与数据边界

- 先制作 design_preview/stage3c.html / .css / .js（HTML、CSS、原生 JS），使用同一原始单文件模型和项目新增 care-bridge.js 适配层；电脑真实内部 1440×900、手机 390×844，提供电脑/手机/并排切换，独立页兼容 360–430px、短横屏。旧 17 页原型未改，旧 320/320 不是本轮结果。专项原型有自己的最小本地演示记录与截图键，不冒充完整 Repository 或 Flutter App。
- Flutter 页面布局、成员切换、导航、数据与保存仍由 Dart/Riverpod 负责；仅 DentalModelWebView→ModelSurface 为局部模型区域。Android 沿用 webview_flutter **4.8.0** / android **3.16.4**，无需新增依赖。rootBundle 读取 assets/web/dental/牙齿牙龈_精简交互预览.html，再 loadHtmlString；牙齿组件不启动服务器、不加载线上 Demo 或默认 GLB。Web 平台用局部 srcdoc iframe 作为浏览器适配，不能将其测试等同原生 WebView。
- 页面完成后继续等待 __lite.ready；统一 ModelController 门控 JS 命令、保留区域/张口偏好，重载重新清空并下发当前记录的全部有效牙位。care-bridge.js 与原型/Flutter 共用，增加完整 FDI/中文名/Universal/Palmer 回传、ResizeObserver、自定义复位适配；复位先清除 OrbitControls 阻尼残留，再恢复启动相机。**源模型 HTML 与外部原始资源未改**，原件及资产 SHA-256 仍为 d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1。
- 覆盖业务单位始终 **0–100**，仅 normalizedCoverage / snapshotScript 边界除 100；拒绝 NaN/Infinity/越界，保留 null/缺失为未观测，已观测 0 单独计数，模型不支持牙位记录到 unsupported 且不写成 0。getFDI(51)=null 不是零菌斑。Repository.save 按成员/FDI/检测时间保存，校验牙列归属，串行写入避免并发覆盖，保护记录身份不跨成员更换。schema=1 兼容旧 teeth 字段，新增序列化 toothStates 记录观测状态、观测时间和 DemoPlaqueBand；分档 unknown/none/low(0–20]/medium(20–50]/high(50–100] 仅为模拟分档，不是临床严重程度。
- screenshot 在同一 JS 调用里同步 capture 并立即通过 CareBridge/浏览器消息回传，携带 snapshotId 防止旧记录截图串入当前界面；Dart 校验 PNG 并按 memberId/recordId/detectedAt/capturedAt 保存，提供“查看已保存截图”。Android 为应用私有目录 stage3c_dental_captures.json，Web 为同名 localStorage 键；每成员/记录保留最新一张，总计最多 12 张，单张 data URL 上限 8 MiB。失败显式提示，不误报成功，不请求相册/存储权限，不宣称已导出系统相册。
- 32 颗成人恒牙与上下牙龈，紫红 #a32178 局部 Shader 保留；覆盖参数不等于真实面积，不从颜色反推业务数据。儿童继续 20 牙位二维模板，全未知记录的最高值提示改为未知；没有乳牙/混合牙列 3D。所有数据仍为 Demo，不接真实采集、算法、后台或 AI。
- Android 画布使用实际插件支持的 gestureRecognizers / EagerGestureRecognizer，在画布内旋转缩放、画布外滚动；原生触控仍待设备验证。MIT/版权原文保留 third_party_licenses/DentalVista_LICENSE.txt 和 assets/licenses/DentalVista-LICENSE.txt，并已核对 APK 载荷。

## 本轮实际验证与交付

| 检查 | 本轮结果 | 证据 |
| --- | --- | --- |
| 专项 HTML，1440×900 / 390×844 / 360×740 / 430×932 / 844×390 | ${preview.passed}/${preview.passed} | output/stage3C_v1.0/preview.json、preview-final-log.txt |
| Flutter 分析 | No issues found | analyze-final.log |
| Flutter 全部单元/Widget 测试 | 14/14 | test-final.log；含 17 路由五尺寸原回归及新增持久化/单位校验/截图隔离/并发保存测试 |
| 最终 Flutter Web | 成功 | build-web-final.log；保留既有缺少 CupertinoIcons 的字体提示 |
| Flutter Web 五尺寸集成 | ${browser.passed}/${browser.passed} | flutter-browser.json、flutter-browser-final-pass.log |
| 真实点击/张口/同场景 resize/精确预览尺寸 | ${extra.passed}/${extra.passed} | extra.json、extra-delivery-log.txt |
| APK | JDK17 离线 Gradle assembleDebug 成功 | build-apk-jdk17.log |
| 存档/ZIP/原件/许可/APK 资产和三 ABI 库 | ${integrity.passed}/${integrity.passed} | integrity.json；这是文件核验，不是设备运行验收 |

集成检查覆盖 ready、FDI26=.45 且其他牙位不变、clearAll、五区域、张口、真实 Pointer 旋转/选牙、缩放、精确复位、同步 PNG 回传/保存/重读、完整页面重载、缓存资产下断网重载、成员无记录隔离、儿童二维和原牙刷仍可加载；正常 Flutter 流程无未捕获浏览器异常、无外部运行请求。截图为桌面 Chrome/模拟尺寸，不能替代手机 GPU、原生 JS channel、触控/FPS/内存或设备离线冷启动结果。

- 新 Debug APK：**deliveries/stage3C_v1.0/AI-Tooth-Elf-stage3C_v1.0-debug.apk**，111,662,261 bytes；versionName0.3.2 / code9；SHA-256 **${integrity.apkSha256}**；三 ABI 为 armeabi-v7a / arm64-v8a / x86_64。许可与模型/适配脚本均在 APK 内且字节相同。权限仅 INTERNET 和 AndroidX 自有接收器权限，无相册/外部存储权限。
- 专项 HTML 工作台：http://127.0.0.1:4189/design_preview/stage3c.html；独立页添加 ?app=1。启动：设置 PREVIEW_PORT=4189，node design_preview/serve.cjs（只读回环服务仅用于开发预览）。Flutter Web：http://127.0.0.1:4180/#/health，启动 node tools/serve-flutter.cjs。Android 牙齿 WebView 本身不使用这两个服务器。

## 环境、失败记录与未完成验收

首次 APK 构建自动选择 AndroidStudio JDK25.0.2，旧 Gradle8.2.1 不兼容；沿用已有 **D:/AndroidStudio/build-tools/jdk-17.0.21.1+2**、既有官方本地 Maven 验证 init script 后离线构建成功。android/local.properties 的旧空 C 盘 SDK 改为实际 **D:/AndroidStudio/SDK**；这是被 Git 忽略的本机配置，产品代码没有新增 Windows 绝对资源路径。没有更改全局 JDK/Flutter 配置、插件源码或升级依赖。Gradle 保留既有 NDK 版本与 KGP 检测警告，不能称构建完全无警告。

已有 D 盘 adb 实际可运行，devices -l 当前**无已连接设备**。现有系统镜像为 API28，原交接记录 WebView66 不满足此模型；本轮未启动旧模拟器、未安装 APK、未做现代 Android/实机 WebGL、原生 JS Channel、离线冷启动、旋转/捏合/滚动手势、原生截图私有文件、FPS/内存压力或 iOS 测试。需要现代 Android System WebView / Chrome 和支持 WebGL2 的目标设备完成第9项；当前不能宣称 Stage3C 全量验收完成。

初次 HTML 测试过滤到了内部隐藏乳牙的条目标志，修正为只检查成人恒牙。初次 Flutter 测试等待异步 Bridge 的相机更新不足、短横屏画布未滚入交互位置，修正等待真实相机变化和模型外滚动后，原断言 83/83；成员下拉测试使用可见 button，避免误点 Flutter 绘制层隐藏文本。预览框 border-box 导致内部少2px，改 content-box 后实测正确；隐藏预览保留尺寸，避免0尺寸 framebuffer警告。原模型 Three.Clock/ShadowMap 弃用提示与测试主动阻止 Service Worker 的提示保留，不伪装为移动性能通过。中途失败日志保留；旧代码 Git 工作区已有大量未提交内容，本轮使用版本快照追溯，未自动提交或推送。

后续先由用户查看 APK/专项预览，并在现代 Android 设备完成待验收项；**本轮至此停止，不自动推进下一阶段**。详见 docs/STAGE3C.md、docs/3d_asset_inventory.md 和 output/stage3C_v1.0/README.md。`;
prepend('PROJECT_CONTEXT.md',summary);
prepend('docs/3d_asset_inventory.md',`> Stage 3C 更新 · stage3C_v1.0 · 2026-12-06：已采用本地单文件 HTML + Flutter 局部 DentalModelWebView。原始单文件756,034 bytes及其 SHA-256保持不变，MIT版权两份保留并随APK分发；新增 care-bridge.js 为项目适配层，共用原型/Flutter。补齐完整选牙元数据、参数校验、Repository保存/重载恢复、私有截图保存及尺寸/精确复位。成人32颗、儿童20牙位二维、#a32178局部Shader及教学边界不变。HTML36/36、Flutter测试14/14、浏览器83/83、专项7/7、APK编译和332项文件核验通过。D盘adb无连接设备，现代Android原生WebGL/Channel/离线冷启动/触控/FPS/内存仍未验收；不覆盖下方历史测试结论。实现/路径/实际命令/10项验收矩阵见 [STAGE3C.md](STAGE3C.md)，证据 output/stage3C_v1.0/。修改前 archive/project_v1.4/，新APK deliveries/stage3C_v1.0/。更新交接后停止。`);
prepend('README.md',`# Stage 3C · stage3C_v1.0 · 2026-12-06

Flutter0.3.2+9：局部牙齿 WebView、完整牙位详情、严格单位与未知状态、重载恢复、私有截图保存。开发实现已交付；现代Android原生与真机验收待完成。

- [Stage3C专项电脑/手机预览](http://127.0.0.1:4189/design_preview/stage3c.html) / [Flutter牙齿健康](http://127.0.0.1:4180/#/health)
- [Debug APK](deliveries/stage3C_v1.0/AI-Tooth-Elf-stage3C_v1.0-debug.apk) / [阶段说明](docs/STAGE3C.md) / [证据](output/stage3C_v1.0/README.md)
- 修改前 [archive/project_v1.4/](archive/project_v1.4/ARCHIVE_MANIFEST.md)；HTML36/36、Flutter14/14、浏览器83/83与专项7/7；APK/Web构建成功。原全站HTML及分享交付仍stage3B_v1.1，不覆盖旧包。更新交接后停止。`);
prepend('design_preview/README.md',`# Stage 3C 专项预览 · stage3C_v1.0

新增 stage3c.html/.css/.js 为原生HTML/CSS/JS的局部牙齿集成联调预览，与 Flutter 复用 assets/web/dental/care-bridge.js 和原单文件模型。电脑/手机/并排切换，内部真实1440×900与390×844；独立页兼容360–430px。固定Demo记录FDI26=45%、11=已检测0%、其余未知；与Flutter业务记录分开保存为stage3c-preview-*键，不能当作正式数据保存系统。

PREVIEW_PORT=4189 后运行 node design_preview/serve.cjs，访问 http://127.0.0.1:4189/design_preview/stage3c.html 。旧17页原型及其分享包仍stage3B_v1.1，本轮未重跑旧320项。专项36/36，精确框尺寸/切换7项补验中通过；证据output/stage3C_v1.0/。`);
prepend('AGENTS.md',`# Stage 3C · stage3C_v1.0 · 本轮停止点

用户明确授权的Stage3C局部牙齿WebView开发已交付，Flutter0.3.2+9；先读PROJECT_CONTEXT.md顶部。新增独立HTML专项stage3C_v1.0；原17页HTML/分享包仍stage3B_v1.1，不把旧测试当本轮结果。现代Android原生/真机与用户视觉待验收，交接后停止，不自动推进阶段。修改前archive/project_v1.4/与独立ZIP已冻结，后续修改先存档当前完整版本。原单文件HTML不变，原型与Flutter共享assets/web/dental/care-bridge.js；截图存储在Dart Repository，儿童只用2D。详见docs/STAGE3C.md及output/stage3C_v1.0/README.md。`);
prepend('../PROJECT_CONTEXT.md',`# Stage 3C · stage3C_v1.0 · 2026-12-06

当前项目 ai_tooth_protection_elf/ 已按用户授权交付牙齿局部WebView、完整牙位详情、严格覆盖单位/未知状态、记录保存/重载恢复与本地截图保存；Flutter0.3.2+9，独立专项HTMLstage3C_v1.0。旧全站原型/分享仍stage3B_v1.1。修改前ai_tooth_protection_elf/archive/project_v1.4/（159项目文件+导航及独立ZIP）。HTML36/36、Flutter14/14、浏览器83/83+专项7/7、完整性332/332、Web与Debug APK构建通过。adb无连接设备，现代Android原生WebGL/Bridge/断网冷启动/触控/FPS/内存仍未验收；不能称全部验收完成。完整交接见项目PROJECT_CONTEXT.md顶部及docs/STAGE3C.md；本轮更新交接后停止，不进入下一阶段。`);
prepend('CHANGELOG.md',`# Stage 3C · stage3C_v1.0 · 2026-12-06

- 修改前完整快照archive/project_v1.4/（159项目源文件+工作区导航、MANIFEST/SHA清单），独立ZIP archives/project_v1.4-before-stage3C_v1.0.zip；历史只读保留。
- 新增HTML专项stage3c.html/.css/.js与共用care-bridge.js，支持真实电脑/手机/并排预览；serve.cjs仅增加本地dental资产白名单。原始HTML与旧全站/分享交付不变。
- model_bridge.dart统一ready门控/区域张口恢复/单位校验/不支持牙位/完整选牙及截图身份；native/web surfaces注入共用适配层，原生使用真实插件手势API与重载恢复。health_page.dart保存/重读截图、显示牙名与编号、清除/重载入口及儿童全未知提示。
- models.dart增加严格覆盖校验、观测状态与模拟分档；mock_repository.dart新增串行保存与成员牙列校验；demo_store条件实现可命名；新增dental_capture_repository.dart按成员/记录/时间保存PNG。新增stage3c_data_test.dart并扩展FixtureRepository接口，保留既有测试。
- pubspec版本0.3.2+9，app_shell显示Stage3C；本机android/local.properties修正SDK/版本（被Git忽略）。更新两级交接、AGENTS、README、资源清单与Stage3C说明，新增验证/交付证据。无新依赖、真实业务服务或模型源码修改。
- 本轮验证：HTML36/36、Flutter分析通过/14测试、Web构建、浏览器83/83及专项7/7；JDK17离线APK编译成功/三ABI及资产/许可核验，完整性332/332。首次JDK25失败、测试定位/异步与预览边框问题及原始日志保留。
- 新交付deliveries/stage3C_v1.0/AI-Tooth-Elf-stage3C_v1.0-debug.apk，111,662,261 bytes。现代Android原生/真机/GPU/FPS/内存仍待验收；交接后停止。`);
fs.writeFileSync('docs/STAGE3C.md',summary+`

## 十项验收矩阵

| 用户验收项 | 真实结论 |
| --- | --- |
| 1 本地单HTML断网 | 原件/资产/APK哈希相同，浏览器缓存资产下断网重载通过；Android离线冷启动未测 |
| 2 ready=true | HTML和Flutter Web实际通过；Android原生未测 |
| 3 FDI26=.45且其他不变 | 浏览器逐牙读取通过；Dart单位/边界测试通过 |
| 4 clearAll | 五尺寸通过，业务记录不被清除 |
| 5 区域/张口/旋转/缩放/点击 | 浏览器真实Pointer/相机/下颌变换与事件通过；Android触控未测 |
| 6 FDI/名称回传Flutter | Web适配回传原生Flutter弹窗通过；CareBridge已编译，Android运行未测 |
| 7 重载恢复 | 组件/完整页面重载、部分未知/0与成员隔离通过；Android未测 |
| 8 resize/截图回传保存 | 同一场景resize、同步PNG、保存重读通过；APK无存储权限，Android私有文件运行未测 |
| 9 目标Android/GPU/性能/权限 | APK编译与清单权限通过，无连接设备；WebGL/FPS/内存/触控/原生截图未测 |
| 10 成人32/儿童不虚构3D | 模型成人32与隐藏乳牙核对；Flutter儿童2D/无iframe通过 |

## 实际依赖来源与复跑

插件使用已锁定版本，控制器/JavaScript channel/gestureRecognizers接口对照本机包源码及[webview_flutter4.8.0官方文档](https://pub.dev/packages/webview_flutter/versions/4.8.0)。模型稳定API对照指定DentalVista/lite.js，不依赖压缩变量名。

Flutter分析、测试、Web构建沿用Dart执行SDK的flutter_tools.snapshot（命令见本轮日志）。Android以进程级JAVA_HOME指向既有JDK17，android目录执行：

\`\`\`powershell
./gradlew.bat --offline --no-daemon -I ../output/stage1B_v1.0/local-maven.gradle '-Ptarget=lib/main.dart' '-Ptarget-platform=android-arm,android-arm64,android-x64' assembleDebug
\`\`\`

本机Playwright CLI运行 tools/verify-stage3c-preview.js、tools/verify-stage3c-flutter.js、tools/verify-stage3c-extra.js；原件/APK/存档核验运行 tools/verify-stage3c-integrity.ps1。浏览器须使用隔离上下文，不向日常用户浏览器写入测试记录。
`);
fs.writeFileSync(`${out}/README.md`,`# Stage 3C 验证证据 · stage3C_v1.0 · 2026-12-06

完整说明见 [docs/STAGE3C.md](../../docs/STAGE3C.md)。本目录仅本阶段证据；旧日志保留不覆盖。

- preview.json / preview-final-log.txt：HTML36/36，五尺寸；preview-*.png。
- flutter-browser.json / flutter-browser-final-pass.log：Flutter83/83，五尺寸、离线重载、持久化、成员/儿童/牙刷回归；flutter-*.png。
- extra.json / extra-delivery-log.txt：7/7，真实单牙点击、张口变换、FDI隔离、同场景resize、真实预览内部尺寸与切换。extra-log/extra-final-log保留首次尺寸问题。
- analyze-final.log / test-final.log：分析无问题、14/14测试；初次测试同步异常断言写法错误保留test.log。
- build-web-final.log：最终成功。build-apk-jdk17.log：离线Gradle成功；build-apk-attempt.log首次JDK25失败，其部分stderr未被Tee捕获，原因在阶段说明中记录。
- integrity.json：332/332，冻结159源文件+导航、ZIP、原始模型/许可、APK资产/三ABI；不代表设备运行。APK权限见apk-permissions.txt。
- flutter-browser-initial/final/confirmed/verified为未完成或中途失败记录；verified中77/83后修正异步等待/短屏交互位置，最终83/83在final-pass。
- 现代Android设备未连接，原生Channel/GPU/触控/FPS/内存/离线冷启动未测；不使用历史或浏览器结果代替。

修改前archive/project_v1.4/与独立ZIP已冻结。新APK在deliveries/stage3C_v1.0/，签名为debug，仅本地演示。用户视觉与现代Android验收仍待完成；本轮停止。
`);
const deltas=[];for(const line of fs.readFileSync('archive/project_v1.4/SHA256SUMS.txt','utf8').trim().split(/\r?\n/)){const relative=line.slice(66).replaceAll('\\','/');if(!fs.existsSync(relative)){deltas.push({path:relative,status:'missing'});continue;}const current=crypto.createHash('sha256').update(fs.readFileSync(relative)).digest('hex');if(current.toUpperCase()!==line.slice(0,64).toUpperCase())deltas.push({path:relative,status:'modified'});}
fs.writeFileSync(`${out}/source-delta.json`,JSON.stringify({version:'stage3C_v1.0',comparedWith:'archive/project_v1.4',deltas},null,2)+'\n');
console.log(JSON.stringify({preview:preview.passed,browser:browser.passed,extra:extra.passed,integrity:integrity.passed,modifiedArchivedFiles:deltas.length}));
