const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');process.chdir(path.resolve(__dirname,'..'));
const out='output/stage3C_v1.2',delivery='deliveries/stage3C_v1.2',apk='AI-Tooth-Elf-stage3C_v1.2-release.apk';
const proof=JSON.parse(fs.readFileSync(`${out}/apk-integrity.json`,'utf8'));if(proof.failed)throw Error('APK verification is incomplete');
function result(log,name){const raw=fs.readFileSync(`${out}/${log}`,'utf8'),m=raw.match(/### Result\r?\n([^\r\n]+)/);if(!m)throw Error(log);const value=JSON.parse(m[1]);if(value.failed)throw Error(log);value.executedAt=fs.statSync(`${out}/${log}`).mtime.toISOString();fs.writeFileSync(`${out}/${name}`,JSON.stringify(value,null,2)+'\n');return value;}
const browser=result('flutter-browser.log','flutter-browser.json'),controls=result('controls-delivery.log','controls.json');
const build=fs.readFileSync(`${out}/build-release-acceptance.log`,'utf8');if(!build.includes('BUILD SUCCESSFUL'))throw Error('Release build has not succeeded');
const tests=fs.readFileSync(`${out}/test-acceptance.log`,'utf8');if(!tests.includes('+15: All tests passed!'))throw Error('Acceptance tests not complete');
const checklist=`# AI 护牙精灵 · 安卓安装验收说明

- 交付版本：**stage3C_v1.2 / 0.3.3+10**；对应网页平台：**stage3C_v1.1**。
- 安装文件：**${apk}**，${proof.apkBytes.toLocaleString('en-US')} bytes（约${(proof.apkBytes/1000000).toFixed(1)}MB）。
- 包名：com.example.ai_tooth_protection_elf；versionCode=10，versionName=0.3.3；Android最低安装API21，目标API34。
- 这是优化的Release/AOT验收包，保留本地测试签名；不是把整个平台HTML包进WebView。17页布局/导航/业务状态由Flutter实现，牙齿3D仅为局部WebView。
- SHA-256：**${proof.apkSha256}**。签名v1/v2验证通过，与此前stage3C_v1.0测试包签名一致，包名相同且versionCode更高；具备覆盖安装条件，但本机没有设备，尚未验证实际升级安装。

## 安装

1. 将本APK传到安卓手机，用系统文件管理器打开；如系统要求，允许该文件来源安装应用，再点击安装。
2. 打开“AI 护牙精灵”，点击“开始体验”，勾选演示说明，再点“进入演示”。无需真实账户、手机号或后端。
3. 在“我的 → 关于此演示”核对 stage3C_v1.2 / 0.3.3+10；页面会说明对应网页stage3C_v1.1。
4. 3D需要系统WebView支持WebGL2、内联ES module及Pointer Events；若出现兼容性提示，先更新系统Android System WebView/Chrome。旧WebView或不支持WebGL2的GPU仍可查看牙位记录，但不算3D验收通过。

## 逐项验收

- [ ] 首页牙刷3D可显示、旋转、缩放和复位；四个主导航可正常跳转。
- [ ] “牙齿健康”成人模型显示32颗恒牙与上下牙龈，区域筛选、左右旋转、放大/缩小、张口、复位正常。
- [ ] 点击模型牙齿，或通过牙位下拉框选择，详情包含FDI、中文牙名、Universal、Palmer，数值来自该成员当前记录。
- [ ] 切换陈宇显示无记录/未检测，不显示虚构0%；切换悠悠显示20牙位二维示意，不把成人模型冒充乳牙。
- [ ] 打开历史检测，再返回最新记录，不串用成员、记录或覆盖值。
- [ ] “截图预览”回传PNG并保存应用私有存储；“查看已保存截图”可重读。它不会自动写入系统相册，不需要相册权限。
- [ ] 清除当前显示后，重载模型恢复保存的记录；强制关闭并重新打开App后仍可读取本地演示记录/截图。
- [ ] 开启飞行模式后冷启动，牙齿和牙刷模型仍可加载；旋转手机、滚动页面、双指缩放时无明显冲突。
- [ ] 连续操作和切换成员10分钟，记录机型/Android/WebView版本、卡顿、内存增长或崩溃情况。

## 已验证与待验证

已完成：Flutter分析无问题、15项单元/Widget测试（含17页五尺寸）、Flutter Web模型集成${browser.passed}/${browser.passed}、控件专项${controls.passed}/${controls.passed}、Release编译/检查/R8、APK签名和${proof.passed}项存档/资源/ABI/版本/权限/DEX核验。最终启动页版本文字另已修正并通过最终15项测试。

**尚未在安卓真机安装运行。** adb当前无连接设备；原生WebView ready/JS Channel、实际GPU、触控/离线冷启动/截图私有文件/FPS/内存和覆盖安装结果均待按以上清单确认。浏览器检查不能替代这些真机结果。

全部登录、连接、检测、记录和助手均为Demo。紫红局部Shader参数不是实测面积；模型为教学示意，不替代专业牙医检查。
`;
fs.writeFileSync(`${delivery}/验收说明.md`,checklist);fs.writeFileSync('docs/ANDROID_ACCEPTANCE_stage3C_v1.2.md',checklist);
function prepend(file,text){const old=fs.readFileSync(file,'utf8');if(old.startsWith('# 安卓验收包 · stage3C_v1.2')||old.startsWith('> 安卓验收包 · stage3C_v1.2'))throw Error('Already finalized '+file);fs.writeFileSync(file,text+'\n\n---\n\n'+old);}
const time=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',dateStyle:'short',timeStyle:'long'}).format(new Date());
const note=`# 安卓验收包 · stage3C_v1.2 · 2026-12-06

最后更新：${time}（Asia/Shanghai）。用户要求当前平台可安装验收的Android APK，本轮已按现有原生Flutter架构同步牙齿工具区并构建Release/AOT包，**开发侧交付完成，真机安装及3D/性能验收待用户完成**。App **0.3.3+10 / stage3C_v1.2**；网页完整平台仍 **stage3C_v1.1**，没有修改已冻结的网页/ZIP/离线单文件，也不把整个平台包进WebView。本轮结束后停止，不推进后续阶段。

## 本轮版本追溯与交付

- 修改前 **archive/stage3C_v1.1/**：217项目文件及1份工作区导航已复制/读取/SHA-256核验。独立ZIP **archives/stage3C_v1.1-before-stage3C_v1.2.zip**，${proof.archiveZipBytes.toLocaleString('en-US')} bytes；SHA-256 **${proof.archiveZipSha256}**。历史目录未改。
- **最终安装文件：deliveries/stage3C_v1.2/${apk}**，${proof.apkBytes.toLocaleString('en-US')} bytes，SHA-256 **${proof.apkSha256}**；同名.sha256旁附。验收说明：**docs/ANDROID_ACCEPTANCE_stage3C_v1.2.md** 及交付目录“验收说明.md”。初次acceptance候选包保留溯源，**用户只使用本节release.apk最终文件**。
- 包名com.example.ai_tooth_protection_elf，versionName0.3.3 / code10；minSDK21 / targetSDK34。三ABI：armeabi-v7a、arm64-v8a、x86_64，均有AOT libapp.so及libflutter.so，无debug kernel，application未设debuggable。
- 签名v1/v2通过，证书SHA-256 **${proof.certificateSha256}**；沿用本地测试签名，与此前stage3C_v1.0 APK一致，具备包名/签名/版本升级条件；未做真实设备覆盖安装。不用于商店发布。apksigner保留v1的META-INF项提示，v2验证通过，不称工具零警告。

## 同步内容与架构

- Flutter牙齿区顺序改为“区域选择 + 左右旋转/放大/缩小/复位五个圆按钮 → 模型 → 张口/截图”，按现有网页布局同步；手机圆按钮56px，电脑局部宽度足够时60px，360宽度换行，画布310/370px。沿用CareTokens、Pressable、原17路由/导航与Demo数据，不新增UI库或新业务阶段。
- ModelController增加左右旋转/按FDI选牙，复位同时恢复全口、张口25%及相机，并重置可恢复的视图偏好。牙位下拉选择也经模型事件回传完整中文名/Universal/Palmer；加载失败仍可用业务数据查看详情。原0–100→0–1边界、null/0区分、成员/历史隔离、重载恢复和私有截图保留。
- 新BuildInfo统一应用版本/阶段/HTML基线，更新启动/登录与“关于此演示”的旧Stage1B字样。pubspec为0.3.3+10；本机android/local.properties同步Release版本，未修改全局Flutter/JDK配置。
- 原始牙齿单文件、care-bridge.js、牙刷GLB和MIT许可未改；APK内相应资源逐项解压流SHA-256与工程一致。牙齿仍本地单文件loadHtmlString，不依赖网络/服务器；首页牙刷沿用只读本机loopback资源宿主。儿童继续20牙位二维，非乳牙/混合牙列3D。
- Android Release检查发现旧network_security_config缺少includeSubdomains，现明确false，仅允许localhost/127.0.0.1，base仍禁止明文；未扩大到外部域名。新增app/proguard-rules.pro保留真实JavascriptInterface方法；最终APK的DEX已确认public postMessage及runtime JavascriptInterface注解，不只根据R8映射推测。

## 实际验证

| 项目 | 本轮结果 | 证据 |
| --- | --- | --- |
| Flutter最终分析 | No issues found | output/stage3C_v1.2/analyze-acceptance.log |
| 最终单元/Widget回归 | 15/15 | test-acceptance.log，含17路由五尺寸、模型单位/持久化/截图与视图偏好门控 |
| Flutter Web构建 | 成功 | build-web.log；保留既有CupertinoIcons字体提示 |
| Flutter Web模型集成 | ${browser.passed}/${browser.passed} | flutter-browser.json / flutter-browser.log |
| 工具/牙位下拉/尺寸/版本专项 | ${controls.passed}/${controls.passed} | controls.json / controls-delivery.log |
| 最终Release/AOT/R8/lintVital | 成功 | build-release-acceptance.log |
| 存档/ZIP/APK资产/ABI/签名/版本/权限/DEX | ${proof.passed}/${proof.passed} | apk-integrity.json、signature.txt、apk-badging.txt、apk-permissions.txt、dexdump.txt |

浏览器覆盖1440×900、390×844、360×740、430×932、844×390；控制方向、区域数量、相机复位、选牙元数据、截图保存重读、断网缓存重载、未知成员/儿童/历史隔离和原首页牙刷均有实际检查。最终仅另改启动页阶段文字，最终15项测试及Release包使用最新源码；未把Chrome结果当原生WebView结果。

构建环境仍Flutter3.24.5/Dart3.5.4、JDK17、AGP8.2.1。首次Release离线缺少原版Maven依赖，已从Flutter/Google/Maven Central官方下载固定版本到output/stage3C_v1.2/maven，来源/字节/SHA-256见maven-downloads.json；未修改插件缓存源码、未禁用TLS/跳过lint。临时init script使用这些本地原版依赖，最终所有Release检查正常通过。保留NDK版本/KGP检测/不可strip库等非阻断构建警告，不宣称零警告。源码改写脚本中的模板转义错误已在编译前修正；中途静态分析/测试等待/依赖与lint失败日志保留为排查记录。

**本机adb无连接设备，未安装/运行最终APK。** 现代Android原生ready/JS channel/WebGL、真正触控/离线冷启动/截图文件/FPS/内存和覆盖安装尚未验收；唯一现有旧API28镜像不满足模型现代WebView条件，本轮未用其冒充验收。最终UI视觉需用户安装后确认；不宣称17页与HTML逐像素一致或生产业务完成。

本轮更新两级交接、CHANGELOG、资源清单、Stage3C说明及安卓验收清单后停止。`;
prepend('PROJECT_CONTEXT.md',note);prepend('docs/STAGE3C.md',note);
prepend('docs/3d_asset_inventory.md',`> 安卓验收包 · stage3C_v1.2 · 2026-12-06：Flutter0.3.3+10已同步当前网页牙齿工具区并生成最终Release/AOT APK：deliveries/stage3C_v1.2/${apk}，${proof.apkBytes.toLocaleString('en-US')}bytes。原单文件、共用care-bridge.js、牙刷和许可未改，APK资源哈希逐项一致，三ABI libapp/libflutter与public JavascriptInterface入口已查。15项测试、浏览器83+专项11、最终Release检查与${proof.passed}项完整性通过。修改前archive/stage3C_v1.1/（217源文件+导航及独立ZIP）。网页仍stage3C_v1.1，本轮未重建HTML分享；真机安装/原生GPU/触控/FPS/内存待测，见[安卓验收清单](ANDROID_ACCEPTANCE_stage3C_v1.2.md)。交接后停止。`);
prepend('README.md',`# 安卓验收包 · stage3C_v1.2 · 2026-12-06

[下载当前安卓验收APK](${delivery}/${apk}) · **0.3.3+10** · 约${(proof.apkBytes/1000000).toFixed(1)}MB · [安装与验收说明](docs/ANDROID_ACCEPTANCE_stage3C_v1.2.md)

同步现有完整平台stage3C_v1.1牙齿工具区，原生Flutter页面/导航+局部WebView；优化Release/AOT、三ABI、测试签名。最终分析/15测试/Release检查通过，浏览器83+11，签名与${proof.passed}项资源/版本核验通过。真机尚未安装，不宣称设备验收完成。修改前archive/stage3C_v1.1/及独立ZIP；网页/旧交付未改。完整交接见PROJECT_CONTEXT.md，交接后停止。`);
prepend('AGENTS.md',`# 安卓验收包 · stage3C_v1.2 · 本轮停止点

用户本轮授权当前平台安卓验收APK，已交付后停止；先读PROJECT_CONTEXT.md顶部。Flutter0.3.3+10 / stage3C_v1.2，网页仍stage3C_v1.1。最终文件deliveries/stage3C_v1.2/${apk}；旧acceptance候选包仅保留溯源，不当最终文件。修改前archive/stage3C_v1.1/与独立ZIP已冻结。15项测试/浏览器83+11/Release检查/签名资源核验通过，现代Android实机仍待安装验收。保持原生Flutter页面与局部模型WebView，不将全HTML包进App；原始资源未改，新增依赖仅构建缓存。后续修改先为当前完整版本建新快照，不自动推进下一阶段。`);
prepend('../PROJECT_CONTEXT.md',`# 安卓验收包 · stage3C_v1.2 · 2026-12-06

当前Flutter0.3.3+10，已对齐完整网页stage3C_v1.1牙齿工具区并交付优化Release/AOT APK：ai_tooth_protection_elf/${delivery}/${apk}（${proof.apkBytes.toLocaleString('en-US')}bytes）。原生17页导航/状态保留，牙齿仅局部WebView；签名与旧包一致，v1/v2验证通过。15项测试、浏览器83+11、Release检查、${proof.passed}项存档/资源/ABI/版本/DEX核验通过。修改前archive/stage3C_v1.1/（217项目文件+导航及独立ZIP）。无连接设备，真机安装/原生GPU/触控/FPS/内存待验收；详见项目PROJECT_CONTEXT.md及docs/ANDROID_ACCEPTANCE_stage3C_v1.2.md。网页/ZIP/单文件仍v1.1，本轮交接后停止。`);
prepend('CHANGELOG.md',`# 安卓验收包 · stage3C_v1.2 · 2026-12-06

- 修改前archive/stage3C_v1.1/，217项目文件+工作区导航逐项核验，独立ZIP57,931,047bytes；旧目录/交付未覆盖。
- lib/features/health/health_page.dart对齐网页区域/相机工具→模型→张口/截图顺序及完整下拉牙位元数据；model_bridge.dart增加左右旋转/选牙及复位偏好；app_theme.dart/brand_mark.dart沿用令牌补尺寸与线性图标。原单文件/Shader/数据/许可不变。
- 新lib/app/build_info.dart统一stage3C_v1.2/0.3.3+10/HTML基线v1.1；pubspec、启动/登录、设置About、本机local.properties同步版本。新增视图偏好门控测试，保留17页回归。
- network_security_config.xml明确本地domain includeSubdomains=false，proguard-rules.pro保留JavascriptInterface方法；按真实DEX核对优化后入口。Release/AOT/R8/lintVital通过，未跳过检查或改插件缓存。补齐官方固定Maven构建缓存并记录来源/hash。
- 最终文件${delivery}/${apk}，${proof.apkBytes.toLocaleString('en-US')}bytes；签名v1/v2、旧包同证书、三ABI及所有模型/许可校验通过；15测试/浏览器83+专项11/${proof.passed}完整性。首次候选包保留，最终以release.apk为准。
- 更新两级交接、AGENTS、README、资源清单、STAGE3C和安卓验收清单。网页仍v1.1，本轮未改分享交付；真机待测，更新后停止。`);
fs.writeFileSync(`${out}/README.md`,`# 安卓验收包证据 · stage3C_v1.2 · 2026-12-06

最终交付：${delivery}/${apk}；验收说明docs/ANDROID_ACCEPTANCE_stage3C_v1.2.md。

- analyze-acceptance.log / test-acceptance.log：最终源码分析无问题、15/15测试，包含17页五尺寸；最后修正启动页版本文字后实际复跑。
- build-web.log / flutter-browser.json：Flutter Web构建及模型集成83/83；controls.json / controls-delivery.log：左右按钮、真实下拉详情、56/60px及换行/顺序、About版本11/11。浏览器不是安卓原生验收。
- build-release-acceptance.log：最终Release/AOT/R8/lintVital成功。早期build-release/retry/final/delivery日志保留依赖缺失、旧network config检查和首次候选构建；没有跳过lint。
- apk-integrity.json：${proof.passed}/${proof.passed}。冻结存档/ZIP、模型/许可/牙刷字节、三ABI AOT库、无debug kernel/整站WebView、版本/签名/权限、DEX真实public postMessage及runtime JavascriptInterface。R8映射省略未改名方法，最初仅看映射的断言不适用，最终改查实际DEX；初次候选完整性结果保留apk-integrity-initial.json。
- signature.txt / previous-signature.txt、apk-badging.txt、apk-permissions.txt、apk-manifest.txt、dexdump.txt为最终APK实查；签名META-INF提示保留，v1/v2有效。maven-downloads.json为官方构建依赖来源/字节/SHA，不是运行依赖。
- adb-devices.txt：无连接设备。APK未安装；现代Android原生Channel/WebGL/离线冷启动/触控/FPS/内存/实际覆盖安装均待验收。

原模型不变、网页仍v1.1。修改前archive/stage3C_v1.1/（217项目文件+导航、57,931,047bytes独立ZIP）。当前阶段停止，等待用户安装查看。
`);
const changed=[];for(const line of fs.readFileSync('archive/stage3C_v1.1/SHA256SUMS.txt','utf8').trim().split(/\r?\n/)){const file=line.slice(66).replaceAll('\\','/');if(fs.existsSync(file)&&crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').toUpperCase()!==line.slice(0,64).toUpperCase())changed.push(file);}
fs.writeFileSync(`${out}/source-delta.json`,JSON.stringify({version:'stage3C_v1.2',comparedWith:'archive/stage3C_v1.1',changed},null,2)+'\n');
console.log(JSON.stringify({apk:`${delivery}/${apk}`,bytes:proof.apkBytes,sha256:proof.apkSha256,unitTests:15,browser:browser.passed,controls:controls.passed,integrity:proof.passed}));
