const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve(__dirname,'..');process.chdir(root);
const out='output/stage1B_v1.0',version='stage1B_v1.0';
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'');
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
for(const [file,expected] of [['flutter-test.log','All tests passed!'],['flutter-analyze.log','No issues found!'],['gradle-build.log','BUILD SUCCESSFUL'],['gradle-emulator-build.log','BUILD SUCCESSFUL']]){
  if(!read(`${out}/${file}`).includes(expected))throw Error(`Required check missing: ${file}`);
}
const browserLog=read(`${out}/browser-audit.log`),match=browserLog.match(/### Result\r?\n(\{[^\n]+\})/);
if(!match)throw Error('No browser result');
const browser=JSON.parse(match[1]);if(browser.failed!==0||browser.passed!==8)throw Error('Browser audit failed');
fs.writeFileSync(`${out}/browser-audit.json`,JSON.stringify(browser,null,2));
const integrity=JSON.parse(read(`${out}/apk-integrity.json`));
for(const apk of integrity){if(hash(`deliveries/${version}/${apk.file}`)!==apk.sha256||!apk.dentalAssetMatches)throw Error('APK integrity mismatch');}
const native=JSON.parse(read(`${out}/android-smoke.json`));
if(native.installedSha256!==integrity.find(p=>p.file.endsWith('-emulator.apk')).sha256||!native.runningPid)throw Error('Final Android artifact not smoke checked');
const archive=JSON.parse(read(`${out}/archive-integrity.json`));if(!archive.matched)throw Error('Archive integrity failed');
const nav=path.resolve(root,'../PROJECT_CONTEXT.md');
if(hash(nav)!==hash('archive/project_v1.1/WORKSPACE_PROJECT_CONTEXT.md'))throw Error('Workspace navigation changed unexpectedly; inspect before handoff');
const header=`# 当前有效交接 · ${version} · 2026-12-04`;
if(read('PROJECT_CONTEXT.md').startsWith(header))throw Error('Handoff already written; do not prepend twice');
const context=`${header}

本节覆盖下方历史状态。用户已明确确认 stage1A-2_v1.5 的 HTML 原型与 Design System，并授权本轮 Stage 1B。**Stage 1B 的 UI、导航和 Mock 演示已交付；现代 Android WebView 模型联调及用户 Flutter 视觉验收仍待完成。** 没有进入 Stage 2。

## 1. 版本、存档与资源

- 当前 Flutter 交付 **stage1B_v1.0**，应用 0.2.0+2；HTML 运行版仍 stage1A-2_v1.5，原 HTML/CSS/JS 未改。首次 Stage 1B 可用成果从 v1.0 编号。
- 修改前完整快照 **archive/project_v1.1/**：316 项目文件逐项 SHA-256 + 单独复制核验的工作区导航，共 317 文件。清单 ARCHIVE_MANIFEST.md / SHA256SUMS.txt。最终再次核验 316 个清单哈希与导航，均保持原样。
- 自动 dart fix 曾误向三份存档 pubspec 添加 intl；已精确撤销，并按原清单哈希验证恢复。analysis_options.yaml 现排除全部 archive/archives/output/deliveries，避免工具再扫描历史。后续不得编辑旧档。
- 指定牙齿单文件现在在用户给定目录可读，复制到 assets/web/dental/牙齿牙龈_精简交互预览.html；源/副本/两份 APK 载荷哈希一致：d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1。APK 自动将中文文件名百分号编码，Native 通过 rootBundle 读取后 loadHtmlString，避开 WebView 插件按文件名查找的差异；仍是同一个完整离线单文件。
- DentalVista MIT 许可在 assets/licenses/DentalVista-LICENSE.txt 与应用许可页；THIRD_PARTY.md 记录来源和教学边界。原始资源目录未修改。

## 2. Flutter 架构、页面与视觉

- Flutter 3.24.5 / Dart 3.5.4；Riverpod 2.6.1、GoRouter 14.8.1、intl 0.19.0、path_provider 2.1.3（Android 2.2.1）。锁文件为实际依赖依据。
- Riverpod + GoRouter。lib/data/ 为统一模型/Mock Repository/本地样例存储；lib/ui/ 为主题组件、共享图表、自适应导航与品牌矢量；lib/features/ 按 auth/home/health/archive/settings/flows/assistant/models 拆分。
- 17 路由：welcome/login/home/health/archive/record/:id/trends/devices/device/profile/family/language/brushing/scan/result/assistant/report。覆盖本阶段全部页面；页面、导航、表单、图表、弹窗和业务状态均为 Flutter，不是 HTML App WebView。
- CareTokens/ThemeExtension 映射确认的 #3f7d58、#2c5e40、绿白渐变、文字/边框、24px 圆角、白色 .64 / blur14 磨砂；复用原 mark.svg 的矢量形状。牙齿工具为 60/56px 正圆、1.5px 线性笔画、95% 按压及减少动效。标准版保留模糊；ELF_GLASS_BLUR=false 使用白色 .92 兜底，仅用于纯软件模拟器兼容版。
- 根据可用宽高安排侧栏/底部导航，宽屏侧栏铺满高度且可滚动，页面自己滚动。SafeArea、键盘缩放及短横屏保留。系统字体依设备回退；英文报告使用 44–56px 衬线主标题。

## 3. 数据、演示与未实现功能

- DetectionRecord 用成员 ID、检测时间与 Map<FDI,double?>；业务值 0–100，null/缺失与已检测 0 分开。均值分母只含已测牙位；趋势缺失点不补零、不连跨缺失线。修复了旧 JS 数组对 null 计数的问题，未改动已确认 HTML 本身。
- Mock 固定样例与原型一致：林沐 32 恒牙均值 11.6%，悠悠 20 乳牙二维均值 10.2%，陈宇无记录；日期固定 2026-12-03。首次写入应用私有 JSON / Web localStorage，重载读取同一批 Demo，按成员/牙位/时间隔离；不是生产数据库。
- 演示登录有昵称和确认校验；成员切换、设备模拟连接、模式/刷头反馈、120秒计时/暂停/结束、分步检测、固定回复聊天、档案筛选与报告排版可操作。计时离页/后台暂停，切换成员重置；检测流程只打开已有样例，不新增伪造记录。
- 语言页只保存本次选中状态，未完成全站翻译；家庭添加仅表单反馈；PDF 只预览 UI，未生成/打印/分享 PDF 文件。没有真实后台、账号、硬件、摄像头识别或 AI。所有相应内容明确标注 Demo，助手提示不替代专业牙医检查。

## 4. 3D 接入与平台边界

- DentalModelWebView 等 window.__lite.ready===true 后 clearAll + 重新下发当前记录；0–100 在边界除 100，未测值保留 null。区域/张口/缩放/复位/resize 与同步 capture、select 回传 Flutter 弹窗；每次重建/重新加载重新回写。
- Android 使用 webview_flutter 4.8.0 / android 3.16.4；Web 用同一单文件的局部 iframe，校验同源和实例 channel。旧系统能力不足时显示兼容性提示，宿主牙位列表仍保留。
- 仅成人 32 恒牙和上下牙龈；儿童是 20 牙位二维模板，不能称儿童真实 3D 牙列。紫红 #a32178 Shader 为教学模拟，不是实际牙面像素面积；模型非个体扫描，不用于临床诊断。
- 首页/设备页牙刷继续是真实 assembled.glb，非图片。Native 用仅绑定本机回环、白名单三项资源的只读宿主避免 file:// fetch 限制；离开组件关闭，不接收业务数据或连接外部后台。77 MB 资源的移动端性能与牙刷授权范围仍待确认。

## 5. 本轮实际验证与交付

- **flutter analyze：No issues found。flutter test：10/10。** 包含 17 路由 × 360×740、390×844、430×932、1440×900、844×390 五尺寸无布局异常；登录确认、计时/切换成员、儿童/无记录状态、可空统计/保存读取、单位转换与 readiness/capture 的回归。Widget 模型视图使用无插件平台的明确提示，并不等于真 WebView 验收。
- **Chrome Flutter Web：8/8。** 实际单文件 ready / 32 成人牙、FDI 14 的 36%→0.36 及模型读取、区域控制、模型选中进入 Flutter 弹窗、同步 PNG capture 进入 Flutter、刷新恢复记录、真实牙刷 GLB、无未捕获页面错误。代表页面 390/1440 截图在 output/stage1B_v1.0/；不是用户最终视觉确认。
- Android 标准/兼容 APK 均 **Gradle assembleDebug 成功**，arm/arm64/x64 库与指定牙齿 HTML 载荷已检查。原 flutter build 先遇 JDK25/Gradle 不兼容与 Google Maven TLS 错误；最终用 JDK17、现有完整 Gradle 缓存、Google 官方原版本 WebKit 1.11.0 和本地验证 init script 离线构建。未改插件缓存源码、未禁 TLS、未改全局 Flutter 配置。日志仍记录旧 NDK/SDK XML 等非阻断警告，不宣称工具链完全无警告。
- Android 9 既有模拟器以 read-only / 纯软件渲染启动，APK 安装和 Flutter 界面显示已观察到，并完成欢迎页→登录页→首页导航；实际读到应用私有 JSON 内 schema1 / Demo / 12条记录、lin/you 两位有记录成员、首条32牙位。软件输入/绘制很慢。测试用浏览器及无窗口只读模拟器已关闭，原AVD保存状态未覆盖；本机Flutter预览服务保留。**该模拟器 WebView66 / GLES2 无法执行指定模型，Android 模型 ready/回写/select/capture/GPU 未通过验收；无现代真机验收。** Web 通过不能代替这部分。
- 交付：deliveries/stage1B_v1.0/AI-Tooth-Elf-stage1B_v1.0-debug.apk（标准磨砂）及 -emulator.apk（无模糊兜底），MANIFEST.json 与 SHA256SUMS.txt 记录字节/哈希。两个 APK 是同一最终源码，不是正式发布版。
- 本地 Flutter 预览 http://127.0.0.1:4180/，启动 node tools/serve-flutter.cjs；原 HTML 预览仍是 design_preview/。证据 flutter-test.log、flutter-analyze.log、browser-audit.json/log、gradle-build.log、gradle-emulator-build.log、apk-integrity.json、archive-integrity.json。详见 docs/STAGE1B.md。

## 6. 停止点与下一步

本轮代码迁移和可执行交付完成，停止在 Stage 1B。待用户验收 Flutter UI，并在具备现代 System WebView/WebGL2 的 Android 真机或模拟器验证本地单文件、JS bridge、重载恢复、触控/GPU与大牙刷模型性能；未经下一轮明确授权，不进入 Stage 2，不接真实业务服务。旧“尚未确认 HTML”的段落均为历史，以本节用户确认记录为准。

---

`;
function prepend(file,text){fs.writeFileSync(file,text+read(file));}
prepend('PROJECT_CONTEXT.md',context);
prepend(nav,`## 当前项目 · stage1B_v1.0 · 2026-12-04\n\n用户已确认 HTML/Design System 并授权 Stage 1B。Flutter 17 路由、UI 与 Mock 演示已交付，分析通过、测试10/10、Chrome模型8/8。Android APK可安装和显示；旧模拟器WebView66不支持指定模型，现代Android模型联调和用户Flutter视觉验收仍待完成。详细信息：ai_tooth_protection_elf/PROJECT_CONTEXT.md。修改前存档archive/project_v1.1/，当前APK在deliveries/stage1B_v1.0/。停止在Stage1B。\n\n`);
prepend('CHANGELOG.md',`# ${version} · 2026-12-04\n\n- 用户确认 stage1A-2_v1.5 HTML/Design System，开始 Stage1B；修改前存档 archive/project_v1.1/，317文件。\n- 迁移 lib/app、main、pubspec/lock、android 配置、test，新增统一数据层、17路由页面、UI组件、局部模型桥接、资源/许可、验证工具与 docs/STAGE1B.md。HTML运行源码未改。\n- 保留未测/0值区别、Mock本地保存和重载回写；所有真实服务均未接入；报告仅UI。\n- 分析通过；测试10/10；Chrome8/8；双APK构建成功、模型载荷校验。Android旧模拟器已显示Flutter并导航；现代WebView模型联调与用户视觉验收待完成。\n- 本地Gradle的JDK/TLS问题与精确恢复过的自动工具存档误改均在PROJECT_CONTEXT.md记载。交付目录deliveries/stage1B_v1.0/。\n\n`);
prepend('README.md',`# AI 护牙精灵 · Flutter stage1B_v1.0\n\n当前 Flutter UI/导航/Mock 已迁移，17个路由。HTML与Design System已获用户明确确认；下方旧待确认状态为历史。\n\n- [阶段说明、运行方式与边界](docs/STAGE1B.md)\n- [当前交接](PROJECT_CONTEXT.md)\n- [标准APK](deliveries/stage1B_v1.0/AI-Tooth-Elf-stage1B_v1.0-debug.apk) / [纯软件模拟器APK](deliveries/stage1B_v1.0/AI-Tooth-Elf-stage1B_v1.0-emulator.apk)\n- flutter analyze通过，flutter test 10/10，Chrome模型联调8/8。旧Android模拟器可以显示UI，但WebView66不支持模型；现代Android模型和真机GPU验收待完成。\n- 本地Flutter预览：node tools/serve-flutter.cjs → http://127.0.0.1:4180/ 。仅本机，不是公网部署。\n\n---\n\n`);
prepend('AGENTS.md',`# 当前授权阶段：Stage 1B · stage1B_v1.0\n\n2026-12-04用户已确认当前HTML和Design System并授权Flutter UI迁移。本轮代码与交接已交付后停止，等待用户Flutter验收；现代AndroidWebView模型联调仍待完成，不进入Stage2或真实业务开发。先读PROJECT_CONTEXT.md顶部。下方旧“当前仅Stage1A-2/待HTML确认”属于历史阶段状态；通用存档、跨尺寸、版本、如实测试规则继续适用。\n\n`);
const accepted=`# 视觉确认记录 · 2026-12-04\n\n用户已明确确认当前 stage1A-2_v1.5 HTML 原型与 Design System，并授权 Stage1B。以下旧“待确认”是历史记录；本轮未修改HTML/CSS/JS视觉运行版本。Flutter迁移与平台验收边界见 ../docs/STAGE1B.md 和 ../PROJECT_CONTEXT.md。\n\n`;
prepend('design_preview/README.md',accepted);prepend('design_preview/DESIGN_SYSTEM.md',accepted);
const delivery=`deliveries/${version}`;
fs.writeFileSync(`${delivery}/README.md`,`# ${version}\n\n- debug.apk：标准磨砂玻璃，Android开发演示。\n- emulator.apk：同一源码，ELF_GLASS_BLUR=false，仅关闭背景模糊，供纯软件模拟器使用；启动还需enable-software-rendering。\n- 所有连接、检测、记录、回复均为Demo；没有真实服务。PDF仅UI。\n- 需要支持现代JavaScript、WebGL2、内联ES module和Pointer Events的系统WebView。旧模拟器WebView66不支持，现代Android模型联调和真机GPU验收待完成。\n- APK包含大型牙刷模型，首次渲染可能较慢；牙刷资源授权范围待对外分发前确认。\n- 原型HTML已获确认；Flutter最终视觉仍待用户验收。\n- 修改前存档../../archive/project_v1.1/；详见../../docs/STAGE1B.md。\n`);
const sourceFiles=[];
function walk(folder){for(const entry of fs.readdirSync(folder,{withFileTypes:true})){const p=path.join(folder,entry.name);if(entry.isDirectory())walk(p);else sourceFiles.push(p.replaceAll('\\','/'));}}
walk('lib');walk('test');walk('assets/web');walk('assets/licenses');
sourceFiles.push('pubspec.yaml','pubspec.lock','analysis_options.yaml','android/build.gradle','android/app/build.gradle','android/app/src/main/AndroidManifest.xml','android/app/src/main/res/xml/network_security_config.xml','PROJECT_CONTEXT.md','CHANGELOG.md','README.md','AGENTS.md','docs/STAGE1B.md');
const sourceHashes=sourceFiles.map(p=>({file:p,sha256:hash(p)}));
fs.writeFileSync(`${delivery}/MANIFEST.json`,JSON.stringify({version,date:'2026-12-04',flutter:'3.24.5',dart:'3.5.4',archive:'archive/project_v1.1/',checks:{analyze:'passed',tests:10,browser:8,androidModel:'pending modern WebView/GPU validation'},apks:integrity,sourceHashes},null,2));
fs.writeFileSync(`${delivery}/SHA256SUMS.txt`,integrity.map(p=>`${p.sha256}  ${p.file}`).join('\n')+'\n');
console.log(JSON.stringify({version,delivery,sourceFiles:sourceHashes.length,apks:integrity.map(x=>({file:x.file,bytes:x.bytes})),handoffWritten:true}));
