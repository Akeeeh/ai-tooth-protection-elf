const fs=require('fs'),path=require('path'),crypto=require('crypto'),cp=require('child_process');
process.chdir(path.resolve(__dirname,'..'));
const version='stage1B_v1.1',out='output/'+version,delivery='deliveries/'+version;
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'');
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
for(const [file,text] of [['flutter-analyze.log','No issues found!'],['flutter-test.log','All tests passed!'],['build-web.log','Built build'],['gradle-build.log','BUILD SUCCESSFUL'],['gradle-emulator-build.log','BUILD SUCCESSFUL']]){
 if(!read(out+'/'+file).includes(text))throw Error('Required verification missing: '+file);
}
const match=read(out+'/shell-audit.log').match(/### Result\r?\n(\{[^\n]+\})/);
if(!match)throw Error('No shell audit result');
const audit=JSON.parse(match[1]);if(audit.failed||audit.passed!==23)throw Error('Shell audit failed');
fs.writeFileSync(out+'/shell-audit.json',JSON.stringify(audit,null,2));
const archived='archive/stage1B_v1.0';let count=0;
for(const line of read(archived+'/SHA256SUMS.txt').trim().split(/\r?\n/)){
 const m=line.match(/^([a-f0-9]{64})  (.*)$/i);if(!m||sha(archived+'/'+m[2])!==m[1])throw Error('Archive verification failed');count++;
}
if(count!==349)throw Error('Unexpected archive count');
const apks=fs.readdirSync(delivery).filter(f=>f.endsWith('.apk')).map(file=>{
 const p=delivery+'/'+file;
 const tool=process.env.AAPT_PATH;if(!tool)throw Error('Set AAPT_PATH for package metadata verification');
 const badging=cp.execFileSync(tool,['dump','badging',p],{encoding:'utf8'});
 if(!badging.includes("versionCode='3'")||!badging.includes("versionName='0.2.1'"))throw Error('APK version mismatch');
 return{file,bytes:fs.statSync(p).size,sha256:sha(p),versionName:'0.2.1',versionCode:3};
});
if(apks.length!==2)throw Error('Both APK variants required');
if(read('PROJECT_CONTEXT.md').startsWith('# 当前有效交接 · '+version))throw Error('Handoff already written; do not duplicate');
const intro=`# 当前有效交接 · ${version} · 2026-12-04

本节覆盖下方历史版本。当前 Flutter 应用 **0.2.1+3 / stage1B_v1.1**；仍停在 Stage 1B，待用户视觉验收。HTML 参考仍为已确认的 stage1A-2_v1.5。

## 修改前存档

已先将上一可用版本完整保存到 **archive/stage1B_v1.0/**，349 文件逐项复制、读取和 SHA-256 校验。包含全部 Flutter/HTML 源码、模型/许可、配置、正式文档、工具、工作区导航、v1.0 两份 APK/清单、验证截图与本地 Maven 依赖。未纳入依赖/构建缓存、历史存档和过时中间 APK。ARCHIVE_MANIFEST.md / SHA256SUMS.txt 记录范围。交付前再次核验349项，全部与原哈希一致。旧存档及 v1.0 交付未覆盖。

## 本轮三项修正

1. **顶部头像/成员入口**：恢复浅绿圆形字头像（手机30px/宽屏33px）、成员姓名与线性下箭头，移除选中态“姓名 · 角色”的默认显示。头像背景 #e8f2eb，名字/字头像字号12px，间隔10px，箭头12/14px，与参考CSS一致；仍通过同一个 Riverpod 成员状态切换。
2. **牙刷电量**：使用原型原始 battery SVG 路径绘制空心电池外壳、端子和内部电量条，并与86%并排，替换字符占位。BatteryStatus 同步用于首页和设备页，仍为 Demo，不读真实电量。
3. **底部导航图标**：首页/牙齿健康/健康档案/我的使用原型 home/tooth/archive/user 的同一套路径，统一24单位视图、21px尺寸、1.65线宽、圆头圆角、无填充。牙齿为牙形，档案为夹板；桌面侧栏复用相同组件。选中颜色对齐深绿。

实现文件：新增 lib/ui/care_icon.dart、member_switch.dart；修改 ui/app_shell.dart、app/app_theme.dart、features/home/home_page.dart、features/settings/settings_pages.dart、pubspec.yaml，及 Android 自动生成的版本配置。许可页版本和 APK 实际 versionName/versionCode 同步为 v1.1 / 0.2.1+3。不增加依赖。

## 本轮验证与交付

- flutter analyze：**No issues found**；既有 flutter test：**10/10**，涵盖17路由/五尺寸、成员与Demo交互。仅视觉修正，未新增重复实现的单元测试。
- Chrome 专项：**23/23**。检查360×740、390×844、430×932、1440×900的头像/姓名/电量占位移除；四个底部导航实际跳转；点击头像打开菜单并用键盘选择，等待页面标题实际变更与菜单动画结束，验证林沐→陈宇→悠悠→林沐。人工查看对应截图的圆形头像、空心电池与线性导航图标。
- 两份 APK Gradle assembleDebug 成功，aapt 实际读取均为 **versionName 0.2.1 / versionCode 3**，并生成SHA-256清单。标准版保留模糊，兼容版沿用无模糊参数。首轮编译发现圆形路径构造器不支持 const，已改为等价常量矩形边界后全部通过；发布包未混用失败产物。
- 新交付：deliveries/stage1B_v1.1/AI-Tooth-Elf-stage1B_v1.1-debug.apk / -emulator.apk；MANIFEST.json / SHA256SUMS.txt 记录当前哈希与源文件。
- 本机 Flutter 预览：http://127.0.0.1:4180/?v=stage1B_v1.1#/home 。刷新现有页面或使用带版本参数的新链接。未发布公网。
- 证据：output/stage1B_v1.1/ 下 home-360/390/430/1440.png、nav-*-390.png、member-chen/you-390.png、shell-audit.json/log、flutter-analyze/test.log、build-web.log、gradle-build/emulator-build.log；用户四张对照截图也保留于该目录。

本轮没有修改数据/Repository、模型原文件、3D接口或真实服务；没有重跑Android模拟器/真机安装验收，不把上一轮结果冒充本轮。旧模型在切页/隐藏时仍有 WebGL framebuffer resize 警告，字体/SDK/NDK也有既有非阻断警告；专项无未捕获JS页面错误，不等于控制台零警告或新GPU验收。现代 Android WebView/JS bridge/GPU验收、牙刷授权和大模型性能等边界继续沿用下面 v1.0 交接。

已更新交接并停止；不进入 Stage 2，等待用户对这三处视觉修正验收。

---

`;
const prepend=(p,s)=>fs.writeFileSync(p,s+read(p));
prepend('PROJECT_CONTEXT.md',intro);
prepend('../PROJECT_CONTEXT.md',`## 当前项目 · stage1B_v1.1 · 2026-12-04\n\n先存档archive/stage1B_v1.0/，349文件完整复制/读取/SHA-256核验。已对齐Flutter头像成员入口、电池图标和底部导航SVG图标；应用0.2.1+3。分析通过，既有测试10/10，Chrome专项23/23；新APK在deliveries/stage1B_v1.1/。详见ai_tooth_protection_elf/PROJECT_CONTEXT.md顶部。仍停Stage1B待视觉验收，现代Android模型联调边界不变。\n\n`);
prepend('CHANGELOG.md',`# stage1B_v1.1 · 2026-12-04\n\n- 修改前完整快照：archive/stage1B_v1.0/（349文件，复制后及交付前逐项SHA-256一致）。\n- 对齐顶部圆形字头像/姓名/线性箭头、牙刷空心电池+86%、四个底部导航图标；侧栏和设备电量复用同一组件。原型SVG路径直接映射到Flutter Path，新增care_icon.dart/member_switch.dart，主题新增原型头像表面令牌；不增加依赖。\n- 修改文件：lib/ui/care_icon.dart、member_switch.dart、app_shell.dart；lib/app/app_theme.dart；lib/features/home/home_page.dart、settings/settings_pages.dart；pubspec.yaml及Android自动生成版本配置；验证/交接工具、README/AGENTS/CHANGELOG/PROJECT_CONTEXT与docs/STAGE1B.md。\n- 应用0.2.1+3；修正Android生成配置与许可页版本，aapt验证两份APK的versionName/versionCode。\n- 分析通过，既有测试10/10，四宽度和成员/导航浏览器专项23/23。标准/兼容APK构建成功并另存deliveries/stage1B_v1.1/；旧交付不覆盖。\n- 更新README/AGENTS/docs/STAGE1B与交接；HTML视觉基线、模型/数据/服务不变；本轮未重跑Android安装或模型GPU验收。\n\n`);
prepend('README.md',`# AI 护牙精灵 · 当前 Flutter stage1B_v1.1\n\n本轮修正头像成员入口、空心电池和底部导航图标，使其与已确认原型一致。应用0.2.1+3；下方v1.0为历史交接。\n\n- [新版标准APK](deliveries/stage1B_v1.1/AI-Tooth-Elf-stage1B_v1.1-debug.apk) / [模拟器兼容APK](deliveries/stage1B_v1.1/AI-Tooth-Elf-stage1B_v1.1-emulator.apk)\n- [本机预览](http://127.0.0.1:4180/?v=stage1B_v1.1#/home) / [390px截图](output/stage1B_v1.1/home-390.png)\n- 修改前存档archive/stage1B_v1.0/，349文件；分析通过、测试10/10、Chrome UI专项23/23。\n- 仍为Demo/Stage1B；现代Android模型/GPU及最终用户视觉验收待完成。详见PROJECT_CONTEXT.md顶部。\n\n---\n\n`);
prepend('AGENTS.md',`# 当前版本：stage1B_v1.1 · Stage 1B\n\n本轮仅修正头像/电量/导航图标，已存档v1.0并验证。先读PROJECT_CONTEXT.md顶部；等待用户视觉确认，不进入Stage2。历史“当前v1.0”以下文版本记录理解；全阶段先存档规则继续强制。\n\n`);
prepend('docs/STAGE1B.md',`# 当前更新 · stage1B_v1.1 · 2026-12-04\n\n修正头像成员入口、空心电池与底部/侧栏原型线性图标。先完整存档archive/stage1B_v1.0/（349文件），新增两个共享组件并使用原型SVG路径，未改模型/数据或新增依赖。分析通过、测试10/10、Chrome四宽度/导航/成员专项23/23；应用/两份APK元数据均0.2.1+3。当前交付deliveries/stage1B_v1.1/，证据output/stage1B_v1.1/。下方v1.0实现说明与平台限制继续适用，本轮没有重跑Android模型安装/GPU验收。\n\n---\n\n`);
const changed=['lib/ui/care_icon.dart','lib/ui/member_switch.dart','lib/ui/app_shell.dart','lib/app/app_theme.dart','lib/features/home/home_page.dart','lib/features/settings/settings_pages.dart','pubspec.yaml','PROJECT_CONTEXT.md','CHANGELOG.md','README.md','AGENTS.md','docs/STAGE1B.md','tools/verify-shell-preview.js','tools/finalize-shell-v1.1.cjs'];
fs.writeFileSync(delivery+'/MANIFEST.json',JSON.stringify({version,applicationVersion:'0.2.1+3',date:'2026-12-04',previousArchive:archived,archiveFiles:count,checks:{analyze:'passed',tests:10,browser:23,android:'built; package versions inspected; no device revalidation this round'},apks,changedSources:changed.map(file=>({file,sha256:sha(file)}))},null,2));
fs.writeFileSync(delivery+'/SHA256SUMS.txt',apks.map(a=>`${a.sha256}  ${a.file}`).join('\n')+'\n');
fs.writeFileSync(delivery+'/README.md',`# ${version}\n\n应用版本0.2.1+3。修正顶部字头像/成员选择、电池图标与底部导航图标。debug.apk为标准版；emulator.apk沿用关闭磨砂模糊的兼容构建。依旧为Mock/Demo，现代Android模型/GPU待验收。本轮未作设备重装测试。修改前完整快照../../archive/stage1B_v1.0/（349文件）；详细记录../../PROJECT_CONTEXT.md。\n`);
console.log(JSON.stringify({version,archive:archived,archivedFiles:count,tests:10,browser:audit.passed,apks:apks.map(a=>({file:a.file,versionName:a.versionName,versionCode:a.versionCode})),handoffWritten:true}));
