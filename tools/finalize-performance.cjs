const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');process.chdir(path.resolve(__dirname,'..'));
const v='stage3C_v1.4',out='output/'+v,delivery='deliveries/'+v,apk='AI-Tooth-Elf-'+v+'-release.apk';
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
function result(log,file){const m=read(out+'/'+log).match(/### Result\r?\n([^\r\n]+)/);if(!m)throw Error('Missing result '+log);const r=JSON.parse(m[1]);if(r.failed)throw Error('Failed '+log);r.executedAt=fs.statSync(out+'/'+log).mtime.toISOString();write(file,JSON.stringify(r,null,2)+'\n');return r;}
const checks={};
checks.dual=result('dual.log','output/web-versions/'+v+'/dual.json').passed;
checks.dental=result('dental.log',out+'/dental.json').passed;
checks.brush=result('brush-regression.log',out+'/brush.json').passed;
checks.flutter=result('flutter-browser-final.log',out+'/flutter-browser.json').passed;
checks.flutterBrush=result('flutter-brush-acceptance.log',out+'/flutter-brush.json').passed;
checks.ui=result('ui-final.log',out+'/ui.json').passed;
for(const kind of ['package','single']){
 result(kind+'/dual'+(kind==='single'?'-acceptance':'')+'.log','output/web-versions/'+v+'/'+kind+'/dual.json');
 result(kind+'/dental'+(kind==='single'?'-acceptance':'')+'.log',out+'/'+kind+'/dental.json');
}
const before=result('brush-before-complete.log',out+'/brush-before.json'),after=result('brush-after.log',out+'/brush-after.json');
const proof=JSON.parse(read(out+'/apk-integrity.json')),integrity=JSON.parse(read(out+'/integrity.json')),singleProof=JSON.parse(read(out+'/single-integrity.json')),geometry=JSON.parse(read(out+'/brush-asset.json')),pixels=JSON.parse(read(out+'/brush-pixels.json'));
if([proof,integrity,singleProof,pixels].some(r=>r.failed))throw Error('Integrity/pixels incomplete');
if(!read(out+'/analyze-acceptance.log').includes('No issues found!')||!read(out+'/test-acceptance.log').includes('+17: All tests passed!')||!read(out+'/build-release.log').includes('BUILD SUCCESSFUL'))throw Error('Build/checks incomplete');
const zip='deliveries/AI-Tooth-Elf-'+v+'.zip',single='deliveries/AI-Tooth-Elf-'+v+'-offline.html';
const summary={version:v,applicationVersion:'0.3.5+12',date:'2026-12-06',archive:'archive/stage3C_v1.3/',archiveFiles:256,apk:{path:delivery+'/'+apk,bytes:proof.apkBytes,sha256:proof.apkSha256},zip:{path:zip,bytes:fs.statSync(zip).size,sha256:hash(zip)},offline:{path:single,bytes:fs.statSync(single).size,sha256:hash(single)},checks:{...checks,flutterTests:17,archivePackageIntegrity:integrity.passed,offlineIntegrity:singleProof.passed,apkIntegrity:proof.passed,pixelViews:pixels.passed},performance:{sourceBytes:geometry.sourceBytes,runtimeBytes:geometry.runtimeBytes,sourceTriangles:geometry.triangles,sourceVertices:geometry.sourceVertices,runtimeVertices:geometry.runtimeVertices,drawCallsBefore:before.drawCallsPerFrame,drawCallsAfter:after.drawCallsPerFrame,cpuSubmitBeforeMs:before.cpuSubmitMs,cpuSubmitAfterMs:after.cpuSubmitMs,reflectionCopiesDuringRotationBefore:before.copyCount,reflectionCopiesDuringRotationAfter:after.copyCount,scope:after.environment,renderer:after.renderer},device:{model:'Huawei Mate 70',os:'HarmonyOS 4.3.0',source:'user-provided',nativeRetested:false},status:'Implementation and development checks complete; target-device performance and visual acceptance pending',rejectedCandidate:'deliveries/AI-Tooth-Elf-stage3C_v1.4-single.html (old filename guard; use offline.html)'};
write(out+'/summary.json',JSON.stringify(summary,null,2)+'\n');
const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',dateStyle:'short',timeStyle:'long'}).format(new Date());
const changes=`本轮实现：所有Flutter路由（含Shell/登录）改为不透明底色遮挡旧页、220ms左右滑入/180ms返回，不混合页面文字透明度；尊重减少动效。HTML改为单页面DOM左右滑入、无页面淡入。Flutter卡片默认关闭BackdropFilter模糊，保留浅色表面、圆角和轻阴影。

牙刷采用项目内原GLB生成的静态合批运行副本，保留1,538,360个三角形、材质和透明绘制顺序；运行顶点2,213,344→1,398,406，绘制批次483→57。新增VAO复用、转动时暂停倒影复制/闲置120ms后更新，松手触发补绘；只首次检查GL错误，保留上下文丢失降级及按需绘制，不增加持续渲染场景。资源只读localhost宿主明确Content-Length/私有缓存；原始外部文件和工程原GLB未覆盖。

复位使用用户提供复位.svg的同一填充路径：网页内联SVG，Flutter由该路径生成原生Dart Path绘制，无新增图标字体/插件；28px图形居于48px按钮内，上/右12px。HTML深绿#2c5e40、Flutter主绿#3f7d58，均为既有品牌令牌。原牙齿HTML、care-bridge.js、紫红局部Shader和Demo业务记录未改。`;
const tests=`| 验证 | 本轮实际结果 |
| --- | --- |
| Flutter最终分析/测试 | 无问题 / 17项通过，含两方向路由替换中途像素遮挡 |
| Flutter Web构建 / 牙齿集成 | 成功 / 93项通过 |
| 牙刷真实GPU像素/旋转/双指/缩放/失败降级 | HTML56项、Flutter Web45项通过 |
| 网页SVG居中/颜色/水平过渡/减少动效 | 5项通过 |
| 活动网页、分享包、正式离线单文件 | 各320双端布局+83牙齿模型通过 |
| 正面/侧面外观像素对照 | 2项通过；正面完全一致，侧面平均通道差约0.000007/255 |
| 存档/分享完整性、正式单文件核验 | ${integrity.passed}项、12项通过 |
| Release/AOT/R8/lintVital、APK签名/资源/DEX | 成功 / ${proof.passed}项通过 |

视口：1440×900、390×844、360×740、430×932、390×560短屏及844×390横屏。包含32恒牙、未知/0区分、五区域、张口/旋转/精确复位、真实选牙、PNG保存重读、重载恢复、成员/历史/儿童隔离。所有浏览器均为独立测试实例，非目标真机。`;
const limits=`用户设备：华为Mate70，HarmonyOS4.3.0（用户提供）；用户截图显示首页/档案、健康/档案文字叠加，并反馈牙刷转动严重卡顿、复位图标错位。已复制证据到docs/feedback/${v}/。Android API、系统WebView及具体点击顺序仍未采集。本机adb无连接设备，未安装/运行本版APK；原生WebView合成、触控、截图、离线冷启动、覆盖安装、持续FPS/内存和本次问题在Mate70上的改善程度均待复验，不可写成真机已修复或已验收。

性能数字来自相同桌面Chrome/Intel Iris Xe、相同358×260画布与60次旋转采样；CPU提交约${before.cpuSubmitMs.toFixed(2)}ms→${after.cpuSubmitMs.toFixed(2)}ms，转动期倒影复制60→0。它们不是GPU帧耗时或手机FPS，不能据此推断Mate70的帧率。几何三角形未删减，若目标机仍受GPU吞吐限制，再测量并考虑LOD；不盲目牺牲外观。

保留既有Android NDK23/插件要求25、KGP检测、Web字体及Three.js弃用提示。故障注入专项的ERR_FAILED属于主动阻断模型请求，不是正常运行失败。中途测试定位/异步截图/弃用回调问题已修正，最终以acceptance/final日志与JSON为准。双端脚本历史静态date未改，新JSON含真实executedAt。首次离线-single.html因旧文件名校验未通过，文件和元数据只读保留并旁附REJECTED.md；**正式交付为-offline.html**，已经实际回归。`;
const handoff=`# AI护牙精灵 · 当前独立交接

更新：${now}（Asia/Shanghai）。**后续Agent先读本文件即可掌握当前版本、授权边界、资源、构建及验收；无需重读聊天或历史上下文。** 旧版完整交接及源文件在archive/stage3C_v1.3/只读保留。

## 1. 当前阶段与停止点

当前 **${v} / Flutter0.3.5+12 / HTML${v}**。用户授权同步修复切页重影、首页牙刷转动卡顿、以指定SVG替换复位，并输出网页与安卓APK。本轮实现/开发侧检查完成，**Mate70真机复验及最新视觉待确认**；更新交接后停止，不自动推进下一功能阶段。早期HTML/Design System基础迁移已获授权，当前仍是本地Demo，不接真实后端/硬件/检测/AI。

## 2. 版本存档（每次修改前强制）

修改前 **archive/stage3C_v1.3/**：256份完整项目文件+工作区导航，复制/读取/SHA-256核验。清单ARCHIVE_MANIFEST.md、SHA256SUMS.txt。独立ZIP **archives/stage3C_v1.3-before-stage3C_v1.4.zip**，${proof.archiveZipBytes.toLocaleString('en-US')}bytes，SHA-256 **${proof.archiveZipSha256}**。旧存档/交付只读保留，不能覆盖、删除或复用标签。下一轮先完整存档本版为archive/stage3C_v1.4/并核验，再改工作副本并递增v1.5；不能只存差异或截图。源码/配置/许可/正式文档/关联资源均须纳入，依赖与build缓存可排除。存档失败立即停改。

## 3. 当前正式交付（只使用本节文件）

- 双端工作台：**http://127.0.0.1:4196/design_preview/index.html?rev=${v}**；顶部可选电脑/手机/并排及页面。独立完整页：http://127.0.0.1:4196/design_preview/index.html?app=1&rev=${v}#home。
- APK：**${delivery}/${apk}**，${proof.apkBytes.toLocaleString('en-US')}bytes，SHA-256 **${proof.apkSha256}**；旁附.sha256和验收说明.md。包名com.example.ai_tooth_protection_elf，versionName0.3.5/code12，minSDK21/target34，armeabi-v7a/arm64-v8a/x86_64，Release/AOT与本地测试签名，v1/v2有效、证书与前包一致。实际覆盖安装待测，不是商店签名。
- 分享包：**${zip}**，${summary.zip.bytes.toLocaleString('en-US')}bytes，SHA-256 **${summary.zip.sha256}**。完整解压后用包内启动器启动，仅需Node，不需Flutter。
- 正式离线单文件：**${single}**，${summary.offline.bytes.toLocaleString('en-US')}bytes，SHA-256 **${summary.offline.sha256}**。现代桌面浏览器直接file://运行。**本版-single.html是未通过验收的初次候选，不要使用。**
- 本机127.0.0.1网址不供另一台手机访问；手机安装APK。当前不是公网部署。

## 4. 本轮修改与方案

${changes}

## 5. 项目结构与架构

design_preview/是HTML/CSS/原生JS完整17页原型，index.html为当前入口；旧stage3c.html仅历史专项页。lib/是原生Flutter页面/导航/成员/业务状态，**只模型区域是WebView**，不得将整套平台HTML包进WebView冒充原生。入口lib/main.dart；路由lib/app/app_router.dart；过渡lib/ui/page_transition.dart；布局lib/ui/app_shell.dart；令牌lib/app/app_theme.dart；模型lib/features/models/；数据lib/data/。没有新增运行依赖。关键锁定依赖webview_flutter4.8.0/android3.16.4/platform_interface2.10.0、path_provider2.1.3；实际以pubspec.lock为准。

## 6. UI与响应式

沿用鼠尾草绿#3f7d58、深绿#2c5e40、浅绿/白背景、圆角/留白/轻阴影。所有布局按实际约束宽高，不按手机型号/平台分布局。必检1440×900、390×844及360–430px、短屏与横屏，真实iframe内部尺寸必须与标签一致。HTML与Flutter主导航为首页、牙齿健康、健康档案、我的。Flutter默认关闭卡片背景模糊以降低合成成本；本轮没有宣称网页与原生逐像素一致。

## 7. 页面与统一状态

17条页面：welcome、login、home、health、archive、record/:id、trends、devices、device、profile、family、language、brushing、scan、result、assistant、report。Flutter使用Riverpod+GoRouter，共用Repository，模型适配集中在model_bridge.dart和ModelSurface；勿在各Widget散落JS。HTML共用app.js状态/演示记录和同一模型适配层。最新/历史记录、成人/儿童、无记录成员必须隔离。

## 8. 数据、存储与医学边界

固定演示日期2026-12-03。业务覆盖参数统一0–100，模型边界除100为0–1且校验；null未观测、已观测0%、模型不支持必须区分。业务数值来自记录，不从模型颜色反推。Flutter原生用应用私有存储、Web用localStorage；记录CareRepository/MockCareRepository，截图DentalCaptureRepository，平台存储demo_store_io.dart/web.dart。截图带成员/记录/检测时间，不写相册。全部登录/连接/检测/AI为Demo；菌斑不是疾病诊断；助手仅供参考，不替代专业牙医检查。

## 9. 牙齿模型与稳定接口

优先原件：F:\\WorkBuddy_workplace\\AI_smart_toothbrush\\智能牙刷牙齿模型搜集\\牙齿牙龈_精简交互预览.html；可编辑源码同目录DentalVista/。本轮确认路径可访问，原单文件与工程副本未改，SHA-256 d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1。运行资产assets/web/dental/牙齿牙龈_精简交互预览.html；共用care-bridge.js等待window.__lite.ready===true再写数据/注册事件。保留MIT与Copyright(c)2026 FreedomAI 自由动脉 / FreedomIntelligence。

只显示32成人恒牙（11–18、21–28、31–38、41–48）及上下牙龈；紫红#a32178局部Shader为教学模拟，不是整牙换色或真实面积。儿童使用20牙位2D，不虚构乳牙/混合牙列3D。稳定API：setRegion(all/upper/lower/anterior/posterior)、model.setJawOpen(0–1)、plaque.setFDI/getFDI/clearAll、viewer.resize、viewer.capture同步PNG、interact select完整FDI/中文名/Universal/Palmer。getFDI null表示找不到，不是0；每次重载由Dart重新下发记录。__careReset清除阻尼并恢复相机。每区域一个WebGL场景，容器变化resize；截图立即取回。

## 10. 牙刷模型与重建

原始收集目录记录：E:\\工作 temp\\teeth\\AI护牙精灵-模型离线网站\\AI护牙精灵-V6离线网站\\。工程原GLB **assets/models/toothbrush/assembled.glb** 保留不改；运行副本 **assets/models/toothbrush/assembled-runtime.glb**，SHA-256 **${geometry.runtimeSha256}**。不是图片/视频替代3D，牙刷资源只用于首页。

重建工具node tools/build-brush-runtime.cjs（从工程原GLB生成静态合批，修改前仍须存档）。HTML查看器design_preview/model-viewer.js与Flutter局部assets/web/toothbrush/viewer.js仅fetch相对路径不同，修改须同步。保持原感应底座中心对齐光环、正面默认、0.8–1.15缩放、旋转/双指/双击复位。原生牙刷用只读本机loopback三文件宿主以规避file-fetch限制，非后端；牙齿是本地内联单文件，不使用此宿主。正式运行代码不得写用户Windows绝对资源路径，不得改原始外部目录。原牙刷对外分发授权此前未确认，保留原资源说明，不新增许可声明。

## 11. 复位SVG与复现证据

用户原SVG已复制docs/feedback/${v}/reset-source.svg；标准化资产assets/icons/reset.svg，生成原生lib/ui/reset_icon.dart。重建：node tools/import-reset-vector.cjs docs/feedback/${v}/reset-source.svg；不需新的Flutter SVG插件。用户3张截图同目录保留；原文件未改。网页与原生同一填充轮廓，避免原圆弧/箭头端点错位。按钮48px、图形28px、上/右12px；禁用与无障碍名称“复位视角”保留。

## 12. 本轮实测与证据

${tests}

证据索引 **${out}/summary.json、README.md**；双端截图output/web-versions/${v}/；性能brush-before.json/brush-after.json；合批brush-asset.json；像素brush-pixels.json；最终日志analyze-acceptance.log、test-acceptance.log、build-web.log、build-release.log、flutter-browser-final.log、flutter-brush-acceptance.log、ui-final.log；APK实查apk-integrity.json/signature.txt/apk-badging.txt/dexdump.txt。下次不能把本轮测试数字当新测试。

## 13. 用户反馈、未完成与风险

${limits}

详细状态见 **docs/ANDROID_PERFORMANCE_ISSUES.md**；用户安装检查见 **docs/ANDROID_ACCEPTANCE_${v}.md**。后续若用户仍报告卡顿，先采集目标机WebView/Android API、准确路径、冷/热加载、UI/raster与GPU数据，再决定进一步资源压缩或页面生命周期调整；不能直接改成静态图、虚构FPS或宣称通用解决。

## 14. 后续Agent最短接续与命令

先读本文件和AGENTS.md，只按本轮授权范围打开相关源码；无需重读长聊天。细节按任务读docs/ANDROID_PERFORMANCE_ISSUES.md或docs/3d_asset_inventory.md。编辑前冻结当前完整版本；交付时更新当前版本、CHANGELOG、清单和本文件，完成后停止。

工具现状：Flutter3.24.5/Dart3.5.4，SDK **F:/GPTworkplace/smart_toothbrash/output/flutter-tools/flutter**；JDK17 **D:/AndroidStudio/build-tools/jdk-17.0.21.1+2**，不要用Android Studio的JDK25；Android SDK **D:/AndroidStudio/SDK**，AGP8.2.1。Windows环境部分SDK/浏览器/Gradle缓存不在工作区，工具若被沙盒限制按实际需要申请执行权限，不改全局配置、不关闭TLS。

在工程根目录PowerShell运行：

\x60\x60\x60powershell
$taskSdk='F:/GPTworkplace/smart_toothbrash/output/flutter-tools/flutter'
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" analyze --no-pub
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" test --no-pub
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" build web --web-renderer html --no-pub
$env:PREVIEW_PORT=4196
node design_preview/serve.cjs
\x60\x60\x60

Release在android/运行（本轮使用已验证官方离线Maven缓存，不需重新下载）：

\x60\x60\x60powershell
$env:JAVA_HOME='D:/AndroidStudio/build-tools/jdk-17.0.21.1+2'
$env:ANDROID_HOME='D:/AndroidStudio/SDK'
& ./gradlew.bat --offline --no-daemon -I ../output/stage3C_v1.2/local-maven.gradle '-Ptarget=lib/main.dart' '-Ptarget-platform=android-arm,android-arm64,android-x64' assembleRelease
\x60\x60\x60

浏览器使用已安装Playwright CLI，路径C:/Users/keeehli/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/@playwright/cli/playwright-cli.js；隔离配置${out}/browser.config.json，勿操作用户日常浏览器。先open本地页，再run-code --filename指定脚本；原始日志须保留。当前可直接复跑${out}/verify-dual.js、verify-dental.js、verify-brush.js、verify-flutter.js、verify-flutter-brush.js及tools/verify-performance-ui.js。Flutter Web服务node tools/serve-flutter.cjs（4180）；新的Go URL应带唯一查询参数，避免驻留在故障注入页。短屏必须滚动Flutter实际绘制区域，不能依靠DOM自动滚动。

版本化导出node tools/package-preview.cjs；正式离线node tools/export-stage3c-single.cjs offline。二者拒绝覆盖已冻结同名交付，先更新版本；不要重跑历史prepare/apply/finalize脚本来修改当前源码。当前校验工具verify-performance-platform.ps1、verify-performance-export.cjs、inspect-performance-apk.ps1；源码原始文件未改，仍须下轮重新验证。
`;
write('PROJECT_CONTEXT.md',handoff);
write('../PROJECT_CONTEXT.md',`# AI护牙精灵 · 当前导航交接\n\n更新：${now}（Asia/Shanghai）。实际项目 **ai_tooth_protection_elf/**，当前 **${v} / Flutter0.3.5+12**，HTML同版。\n\n**后续只需先读 [项目独立交接](ai_tooth_protection_elf/PROJECT_CONTEXT.md) 与AGENTS.md，即可接续；完整构建路径/命令、资源、17页状态、测试、用户反馈和停止点已集中整理，不必重读聊天。** 历史完整导航在项目archive/stage3C_v1.3/WORKSPACE_PROJECT_CONTEXT.md，只读保留。\n\n本轮不透明左右滑入、牙刷483→57绘制批次及闲时倒影、用户SVG复位已实现并验证。修改前archive/stage3C_v1.3/（256项目文件+导航及独立ZIP）。当前APK ${delivery}/${apk}；预览http://127.0.0.1:4196/design_preview/index.html?rev=${v}；正式离线文件使用-offline.html，-single.html是失败候选。\n\n已收到用户华为Mate70/HarmonyOS4.3.0重影、牙刷严重转动卡顿与旧复位错位截图；本版Agent未在该机安装运行，真机复验待完成。实现完成后停止，不自动进入后续阶段。\n`);
write('AGENTS.md',`# 当前执行规则 · ${v}\n\n每轮先读PROJECT_CONTEXT.md。该文件是独立完整交接，无需重读历史聊天；最新版本${v}/0.3.5+12，当前Stage3C实现及开发侧验证完成，Mate70真机复验/最新视觉待确认。交接后停止，不自动开发下一阶段。\n\n- 每次修改前先完整冻结当前可用版本到archive/<当前标签>/，保留源文件、配置、关联资源、许可和正式交接；建立ARCHIVE_MANIFEST与SHA清单并实际读取核验，失败即停改。历史存档/交付禁止覆盖、重命名或删除。新工作在工作副本增量编号，完成后更新CHANGELOG、PROJECT_CONTEXT和资产清单。下一轮基线为stage3C_v1.4。\n- 同功能/同数据同时修改HTML电脑、手机与Flutter；必检1440×900、390×844、360–430px、短屏/横屏，iframe内部尺寸标签必须真实，按约束适配布局。当前网页用index.html，旧stage3c.html仅历史专项页。导出分享/离线后须分别实际验证。\n- Flutter负责页面/导航/成员/Repository，只模型区域WebView；不得整HTML包App，不接线上DentalVista或用图片/视频伪装3D。原牙齿单文件本地运行，ready后调用；窗口变化resize、截图同步取回、重载恢复业务状态。儿童20牙位2D，成人32恒牙，不虚构乳牙/混合牙列。\n- 外部原资源及工程原GLB只读；运行牙刷使用assembled-runtime.glb。两份牙刷查看器仅fetch相对路径不同，逻辑须同步；共用用户SVG填充路径，勿重新拼接复位圆弧/箭头。代码运行时只用相对资源路径。保留MIT及资源版权说明。\n- Demo/模拟标记、未知/0/不支持牙位分开、0–100业务值仅在边界除100。模型Shader不是实测面积或临床诊断，助手不替代专业检查。\n- 不使用浏览器通过冒充真机性能验收，不虚构帧率/内存/根因。桌面性能对比仅适用该桌面环境；目标Mate70/HarmonyOS4.3.0仍待复验。具体证据与下一步见PROJECT_CONTEXT及docs/ANDROID_PERFORMANCE_ISSUES.md。\n- 原有大量未提交工作保留，不自动提交/推送；不重跑历史apply/prepare/finalize脚本覆盖当前成果。\n`);
write('docs/ANDROID_PERFORMANCE_ISSUES.md',`# 手机体验问题 · ${v}\n\n更新：${now}。当前状态：**实现与开发侧验证完成，Mate70真机待复验，问题尚未正式关闭**。\n\n## 用户证据\n\n${limits}\n\n附件：feedback/${v}/ghosting-health-archive.png、ghosting-home-archive.png、reset-offset.png、reset-source.svg。截图显示健康/档案及首页/档案内容叠加，但具体点击方向、操作速度、已装版本和WebView版本未从设备采集。\n\n| 编号 | 优先级 | 已做修改 | 验收状态 |\n| --- | --- | --- | --- |\n| PERF-01 | P1 | 不透明页面底层遮挡旧页，取消页面淡入/缩放合成，改左右滑入；原生默认关闭背景模糊 | 两方向替换中途像素、网页动画检查通过；目标机待复验 |\n| PERF-02 | P1 | 牙刷静态合批/顶点焊接/VAO、闲时倒影、移除逐帧错误查询；资源81→52MB | 桌面CPU提交2.51→0.37ms，HTML56/Flutter Web45手势检查通过；手机载入/转动/FPS/内存待复验 |\n| UI-01 | P1 | 用户SVG同路径填充矢量替换旧复位弧线，28px居于48px圆键 | 网页居中/颜色与两端截图检查通过；手机视觉待确认 |\n| PERF-03 | P2 | 同导航与业务/模型，后续保留跨端回归 | 全链路视觉/性能仍需功能稳定后统一验收 |\n\n## 已实施\n\n${changes}\n\n## 复验优先顺序\n\n1. 安装本版0.3.5+12，核对关于页，连续切换首页/牙齿健康/健康档案及返回/快速反向；记录是否还有叠字、黑屏或卡顿。查看复位矢量是否完整居中。\n2. 分别比较冷启动首次首页、离开返回、持续拖转/双指缩放，注意松手约120ms后倒影更新。检查飞行模式冷启动、旋转屏幕、成员切换、截图和重载恢复。\n3. 若仍不流畅，先采集目标机Android API/WebView、UI/raster、GPU及内存轨迹；按证据决定进一步LOD、资源加载或生命周期优化，保留原资源与外观基线。不得仅凭包是Release或桌面Chrome流畅就关闭问题。\n\n实现依据：[Flutter性能建议](https://docs.flutter.dev/perf/best-practices)、[WebGL性能建议](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)。当前是对已知开销与截图对应合成方式的修正，不能证明所有目标机卡顿都由同一根因造成。\n`);
const acceptance=`# 安卓安装与复验 · ${v}\n\n版本 **0.3.5+12**；文件 **${apk}**，${proof.apkBytes.toLocaleString('en-US')}bytes，SHA-256 **${proof.apkSha256}**。v1/v2签名通过，测试签名与前版一致，包名相同且code12递增；具备覆盖安装条件，实际覆盖结果待手机确认。\n\n## 安装与本轮重点\n\n1. 将APK传到Mate70并安装；进入演示后，在“我的 → 关于此演示”核对${v}/0.3.5+12。无需账户、网络或真实硬件。\n2. 连续切换首页、健康档案、牙齿健康，含快速反向；本版为不透明底色+左右滑入，应检查有无文字叠加、异常闪烁。\n3. 冷启动及返回首页，持续拖转牙刷、双指缩放、双击复位；倒影在停止约120ms后刷新。检查感应底座仍对齐光环、0.8–1.15缩放范围、无触控冲突。\n4. 牙齿框右上角只有一个复位键，图形应为用户提供的双向箭头/中心点填充矢量，完整居中；复位恢复全口、张口25%和相机。区域/张口/点击牙位/截图、保存重读和重载恢复正常。\n5. 无记录成员保持未检测；儿童仍20牙位2D；历史与成员不串用。飞行模式冷启动、横竖屏、退出重进、截图私有存储与持续操作内存需真机确认。\n\n## 已做与待做\n\n${tests}\n\n**本机未连接目标手机，未安装此APK。** 用户报告Mate70/HarmonyOS4.3.0问题及截图已记录；本版原生合成/触控/GPU/截图/离线/覆盖安装/FPS/内存仍待真机复验。不能把桌面2.51→0.37ms CPU提交数据当作手机FPS。详见docs/ANDROID_PERFORMANCE_ISSUES.md。\n\n全部数据Demo，模型非个体扫描/临床诊断；助手仅供参考，不替代专业牙医检查。\n`;
write('docs/ANDROID_ACCEPTANCE_'+v+'.md',acceptance);write(delivery+'/验收说明.md',acceptance);
write('README.md',`# AI护牙精灵 · ${v}\n\n当前Flutter **0.3.5+12**，HTML同版；本地Demo，原生页面+局部模型WebView。\n\n- [独立完整交接](PROJECT_CONTEXT.md)：后续先读即可接续，无需回读聊天。\n- [电脑/手机预览](http://127.0.0.1:4196/design_preview/index.html?rev=${v})\n- [安卓APK](${delivery}/${apk}) · [安装复验](docs/ANDROID_ACCEPTANCE_${v}.md)\n- [分享ZIP](${zip}) · [正式离线HTML](${single})\n- [手机问题与实现](docs/ANDROID_PERFORMANCE_ISSUES.md) · [测试及性能索引](${out}/README.md)\n\n本轮不透明左右滑入、牙刷483→57批次/闲时倒影、用户SVG复位。开发侧通过，Mate70/HarmonyOS4.3.0真机复验待完成。修改前archive/stage3C_v1.3/，历史只读。交接后停止，不自动进入下一阶段。\n`);
function prepend(file,s){write(file,s+'\n\n---\n\n'+read(file));}
prepend('docs/STAGE3C.md',`# 当前实现 · ${v}\n\n最新独立接续入口为../PROJECT_CONTEXT.md。${changes}\n\n${tests}\n\n用户Mate70/HarmonyOS4.3.0待本版真机复验，见ANDROID_PERFORMANCE_ISSUES.md。修改前archive/stage3C_v1.3/，256份完整文件+导航及独立ZIP；正式APK/ZIP/-offline.html见交接，-single.html候选未通过。后续先存档当前版，交接后停止。\n\n以下为历史阶段记录，不代表当前版本状态。`);
prepend('docs/3d_asset_inventory.md',`# 当前3D资产 · ${v}\n\n更新：${now}。牙齿原单文件、care-bridge.js、32恒牙/成人边界及MIT未改。牙刷外部原目录及工程assembled.glb未改（SHA-256 ${geometry.sourceSha256}）；新增运行副本assets/models/toothbrush/assembled-runtime.glb，${geometry.runtimeBytes.toLocaleString('en-US')}bytes，SHA-256 ${geometry.runtimeSha256}。\n\n静态合批/完整三角形/同材质及透明顺序保留，483→57批次，2,213,344→1,398,406顶点，1,538,360三角形未减。原AABB/底座锚点作为extras保留；逐位置分量浮点舍入检查6,640,032项，最大误差约7.45e-9模型单位。正面/侧面像素对照通过。两份查看器同步VAO、闲时倒影与初次GL错误查询，不再逐帧读回画布。Flutter/APK/网页/分享/正式离线使用同一运行GLB；原GLB仍保留作重建来源。\n\n用户复位.svg只读副本docs/feedback/${v}/reset-source.svg；标准assets/icons/reset.svg、原生lib/ui/reset_icon.dart，46条填充路径操作，无新增插件或字体。运行数据/未知语义与截图持久化不改。\n\n本轮HTML牙刷56/Flutter Web45、牙齿93、三交付各320+83、像素2、SVG/过渡5及APK538通过；目标Mate70原生性能与触控仍待复验。来源与资源版权说明保留；没有宣称牙刷获得新的对外分发许可。修改前archive/stage3C_v1.3/。详见../PROJECT_CONTEXT.md。\n\n以下为历史盘点记录。`);
prepend('design_preview/DESIGN_SYSTEM.md',`# 本轮视觉与交互 · ${v}\n\n页面改为单一内容左右滑入，220ms，无页面文字opacity交叉渐变；Flutter不透明背景遮挡旧页并默认关闭卡片背景模糊，保留圆角/浅色表面/柔影。减少动效时直接切换。网页既有弹窗/展开反馈保留。\n\n复位采用用户SVG同填充路径，28px图形居于48px圆键，模型框上/右12px；HTML深绿#2c5e40、Flutter主绿#3f7d58。移除旧手绘弧线+箭头，旋转/缩放按钮不加回。牙刷仅作静态合批与闲时倒影，正面形状/材质/底座位置/缩放不改。\n\n1440×900、390×844及短横屏均检查；本轮视觉与Mate70体验待用户确认，详见../PROJECT_CONTEXT.md。`);
write('design_preview/README.md',`# 当前HTML原型 · ${v}\n\n完整17页、电脑/手机/并排工作台，HTML/CSS/原生JS。入口index.html。设置PREVIEW_PORT=4196后node design_preview/serve.cjs；访问http://127.0.0.1:4196/design_preview/index.html?rev=${v}。\n\n当前牙齿局部单文件、优化牙刷GLB、同用户SVG复位；分享与正式离线分别为../${zip}和../${single}。旧stage3c.html仅历史专项，-single.html未通过候选勿用。当前三种交付各320双端+83牙齿模型，牙刷56、过渡/SVG5通过；完整接续与边界见../PROJECT_CONTEXT.md，无需回读聊天。\n`);
prepend('docs/WEB_VERSION_WORKFLOW.md',`# 当前运行校验 · ${v}\n\n先读../PROJECT_CONTEXT.md。当前用${out}/verify-dual.js、verify-dental.js、verify-brush.js与tools/verify-performance-ui.js；Flutter对应verify-flutter.js、verify-flutter-brush.js。改完同时重建分享包和正式-offline.html并分别实际运行，不能只比较哈希。旧483批次断言仅适用原GLB；本版57批次，三角形未减。导出器fetch文件名必须匹配assembled-runtime.glb；本版初次候选失败已保留，不可冒充正式单文件。历史工具的硬编码版本不能直接重跑覆盖当前文件。`);
prepend('CHANGELOG.md',`# ${v} · 2026-12-06\n\n- 修改前：archive/stage3C_v1.3/（256完整项目文件+导航，逐文件SHA及独立ZIP）。\n- UI：lib/app/app_router.dart、lib/ui/page_transition.dart、components.dart改为不透明底色+左右滑入，默认关闭卡片模糊；HTML interaction-motion.js去页面opacity。\n- 模型：新增tools/build-brush-runtime.cjs与assembled-runtime.glb；两份viewer.js、native资源宿主、pubspec资源路径同步，483→57批次、资源81→52MB；原GLB/外部目录不改。\n- 图标：用户SVG副本/标准化SVG、import-reset-vector.cjs、reset_icon.dart、health_page.dart、app.js/dental-controls.css；同填充路径替换旧弧线，28px图形居中于48px按钮。\n- 版本：BuildInfo/index.html/pubspec/android local.properties同步${v}/0.3.5+12。\n- 交付工具：package-preview.cjs、export-stage3c-single.cjs及本轮验证/像素/基线工具；首次单文件旧文件名校验错误已修正，失败候选只读保留，正式为-offline.html。\n- 文档：重整两级PROJECT_CONTEXT、AGENTS、README为独立接续；更新Stage3C、Design System、3D清单、工作流、性能问题与安卓验收，保留用户截图。\n- 验证：最终分析无问题/17测试、Flutter Web93+牙刷45、HTML牙刷56+SVG/过渡5、三形式各320+83、像素2、完整性594/12与APK538，Web和Release构建通过。Mate70原生体验/性能未复验，不宣称问题已正式关闭。\n- 正式交付哈希与证据：${out}/summary.json。本轮交接后停止。`);
write(out+'/README.md',`# 本轮验证索引 · ${v}\n\n${tests}\n\n## 性能对比\n\n同桌面Chrome/Intel Iris Xe、358×260画布、60次旋转探针：绘制483→57、三角形1,538,360不变、CPU提交2.51→0.37ms、转动期倒影复制60→0。见brush-before.json/brush-after.json；不是GPU耗时或手机FPS。正面像素完全一致、侧面平均通道差约0.000007/255，见brush-pixels.json。\n\n## 当前证据\n\nsummary.json为交付及检查汇总；原始日志/对应JSON、before/after-front/side.png、reset-html.png、slide-*-mid.png、Flutter五尺寸截图与output/web-versions/${v}/双端截图保留。最终Flutter结果以analyze-acceptance.log、test-acceptance.log、flutter-browser-final.log、flutter-brush-acceptance.log为准。\n\n## 过程记录与限制\n\n${limits}\n`);
console.log(JSON.stringify(summary));
