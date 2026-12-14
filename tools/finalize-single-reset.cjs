const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
process.chdir(path.resolve(__dirname,'..'));
const version='stage3C_v1.3',out='output/'+version,delivery='deliveries/'+version,apk='AI-Tooth-Elf-'+version+'-release.apk';
const read=p=>fs.readFileSync(p,'utf8'),hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
function result(log,dest){
 const m=read(out+'/'+log).match(/### Result\r?\n([^\r\n]+)/);if(!m)throw Error('Missing result '+log);
 const r=JSON.parse(m[1]);if(r.failed)throw Error('Failed checks '+log);
 r.executedAt=fs.statSync(out+'/'+log).mtime.toISOString();
 fs.writeFileSync(dest,JSON.stringify(r,null,2)+'\n');return r;
}
const html=result('dental-final.log',out+'/dental.json');
const dual=result('dual.log','output/web-versions/'+version+'/dual.json');
const flutter=result('flutter-browser-final.log',out+'/flutter-browser.json');
for(const kind of ['package','single']){
 result(kind+'/dual'+(kind==='package'?'-final':'')+'.log','output/web-versions/'+version+'/'+kind+'/dual.json');
 result(kind+'/dental'+(kind==='package'?'-final':'')+'.log',out+'/'+kind+'/dental.json');
}
const integrity=JSON.parse(read(out+'/integrity.json')),proof=JSON.parse(read(out+'/apk-integrity.json'));
const singleProof=JSON.parse(read(out+'/single-integrity.json'));
if(integrity.failed||proof.failed||singleProof.failed)throw Error('Integrity incomplete');
if(!read(out+'/build-release.log').includes('BUILD SUCCESSFUL')||!read(out+'/test-final.log').includes('+15: All tests passed!')||!read(out+'/analyze.log').includes('No issues found!'))throw Error('Build/test incomplete');
const zip='deliveries/AI-Tooth-Elf-'+version+'.zip',single='deliveries/AI-Tooth-Elf-'+version+'-single.html';
const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',dateStyle:'short',timeStyle:'long'}).format(new Date());
const summary={version,applicationVersion:'0.3.4+11',updatedAt:now,archive:'archive/stage3C_v1.2/',archiveFiles:229,apk:{path:delivery+'/'+apk,bytes:proof.apkBytes,sha256:proof.apkSha256},zip:{path:zip,bytes:fs.statSync(zip).size,sha256:hash(zip)},single:{path:single,bytes:fs.statSync(single).size,sha256:hash(single)},checks:{flutterTests:15,flutterBrowser:flutter.passed,htmlDualEach:dual.passed,htmlDentalEach:html.passed,platformIntegrity:integrity.passed,singleIntegrity:singleProof.passed,apkIntegrity:proof.passed},deviceFeedback:{device:'Huawei Mate 70',os:'HarmonyOS 4.3.0',source:'user report',reportedApkVersion:null,systemWebViewVersion:null,transitionRoute:null,agentReproduced:false},performanceIssues:['PERF-01 text ghosting and page transition jank: unresolved','PERF-02 toothbrush model loading jank: unresolved'],scope:'Dental camera buttons only; performance diagnosis recommendation recorded; no performance fix claimed'};
fs.writeFileSync(out+'/summary.json',JSON.stringify(summary,null,2)+'\n');
const checklist=`# 安卓按钮调整验收 · ${version}

当前版本 **0.3.4+11**；对应完整网页 **${version}**；文件 **${apk}**，${proof.apkBytes.toLocaleString('en-US')} bytes，SHA-256 **${proof.apkSha256}**。

本轮仅精简牙齿模型相机按钮并记录性能问题，**没有修复手机加载卡顿或切页重影**。已收到华为 Mate 70 / HarmonyOS 4.3.0 的实际体验反馈，Agent 未连接此设备复现。详细问题、代码排查方向及处理顺序见 docs/ANDROID_PERFORMANCE_ISSUES.md。

## 安装及本轮检查

1. 将本 APK 传入手机并打开安装。“我的 → 关于此演示”应显示 ${version} / 0.3.4+11；沿用此前测试签名、包名 com.example.ai_tooth_protection_elf，versionCode=11。签名相同且版本递增，具备覆盖安装条件，实际覆盖安装结果仍待手机确认。
2. 进入牙齿健康，成人模型框右上角只保留一个48px圆形复位键，上/右各12px；原左右旋转、加、减按钮已移除。模型就绪前复位不可用。
3. 在模型内拖拽旋转、双指缩放；复位应恢复默认视角、全口与张口25%。检查按钮能接收触控，不被原生WebView遮挡。
4. 区域筛选、张口、单牙详情、截图保存、重载恢复与成员/历史隔离仍需正常；儿童仍为20牙位二维示意。
5. 本轮性能问题保持未关闭：记录准确切换路径、已装版本、系统WebView版本、冷/热进入首页情况；不将按钮布局通过当作性能验收通过。

## 开发侧验证与边界

Flutter分析无问题，15项单元/Widget测试通过（17页五种尺寸，含复位键实际RenderBox的48px与12px边界），Web构建成功；Flutter Web ${flutter.passed}/${flutter.passed}；三种HTML交付各 ${dual.passed}/${dual.passed} 双形态与 ${html.passed}/${html.passed} 模型专项；Release/AOT/R8/lintVital构建通过；APK ${proof.passed}/${proof.passed} 存档、资源、三ABI、版本、签名及真实DEX Bridge核验通过。v1/v2签名通过，证书与前包一致，仍为本地测试签名，不用于商店发布。

本机adb当前未连接目标设备，**没有安装本版APK，也未测本版原生GPU、触控、帧率、内存或Mate 70性能**。浏览器结果不替代原生测试。Release构建保留既有NDK/KGP等非阻断提示，Web保留既有字体与Three.js弃用提示。

页面与状态仍由原生Flutter实现，只有模型局部使用WebView。资源/许可未变，原始模型未覆盖。全部业务为Demo，覆盖参数为模拟指标，模型不用于临床诊断。
`;
fs.writeFileSync('docs/ANDROID_ACCEPTANCE_'+version+'.md',checklist);
fs.writeFileSync(delivery+'/验收说明.md',checklist);
function prepend(file,text){const old=read(file);if(old.startsWith('# 模型按钮与手机反馈 · '+version)||old.startsWith('> '+version))throw Error('Already finalized '+file);fs.writeFileSync(file,text+'\n\n---\n\n'+old);}
const note=`# 模型按钮与手机反馈 · ${version} · 2026-12-06

最后更新：${now}（Asia/Shanghai）。按用户本轮要求完成牙齿模型相机按钮精简，并记录手机性能反馈和处理建议。当前完整HTML与Flutter同为 **${version}**，App **0.3.4+11**。本轮不进行性能架构改造、不推进后续功能阶段，交接完成后停止。

## 版本、存档与交付

- 修改前完整快照 **archive/stage3C_v1.2/**：229项目文件及工作区导航已复制/读取/SHA-256验证；ARCHIVE_MANIFEST.md、SHA256SUMS.txt可读取。独立ZIP **archives/stage3C_v1.2-before-stage3C_v1.3.zip**，${proof.archiveZipBytes.toLocaleString('en-US')} bytes，SHA-256 **${proof.archiveZipSha256}**。历史目录及原交付不改。
- 新APK **${delivery}/${apk}**，${proof.apkBytes.toLocaleString('en-US')} bytes，SHA-256 **${proof.apkSha256}**；三ABI Release/AOT、versionCode11、测试签名与前包一致。验收说明 **docs/ANDROID_ACCEPTANCE_${version}.md**，交付目录旁附说明与.sha256。
- 完整平台双端预览：**http://127.0.0.1:4189/design_preview/index.html?rev=${version}**，顶部选择牙齿健康；独立页加 **&app=1#health**。
- 同步新分享ZIP **${zip}**，${summary.zip.bytes.toLocaleString('en-US')} bytes，SHA-256 **${summary.zip.sha256}**；离线单文件 **${single}**，${summary.single.bytes.toLocaleString('en-US')} bytes，SHA-256 **${summary.single.sha256}**。v1.0专项stage3c.html仍为历史联调页，当前完整平台入口为index.html。

## 本轮UI修改

- 去掉图示中的左右旋转、放大、缩小按钮，原五键相机工具区只保留一个复位键，移入模型展示框右上角。HTML健康/历史详情与Flutter DentalModelWebView同步；统一48px圆键，上/右各12px，轻边框与柔和阴影，就绪前禁用。
- 拖拽旋转、手势/滚轮缩放、区域筛选、张口、选牙、截图与保存记录恢复保留；复位恢复相机、全口与张口25%。没有改原始牙齿HTML、菌斑Shader、共用Bridge、牙刷资源、业务单位或依赖。
- Flutter仍负责17页布局、导航及Repository状态，模型局部WebView；儿童仍20牙位2D，成人32恒牙。未接真实后端、检测或AI。

## 手机反馈与建议（必须交接）

设备 **华为 Mate 70，HarmonyOS 4.3.0**，用户提供；用户认为网页更流畅，手机存在 **牙刷模型载入不够流畅**、**切页卡顿及前后文字重影**。两项均登记P1、**尚未解决**。具体切换路径、已安装版本、系统WebView版本、冷/热加载与性能数据待采集；不能把HarmonyOS版本当作Android API级别。Agent尚未在此机复现，不能宣称修复或通过手机性能验收。

详情及下一轮排查清单：**docs/ANDROID_PERFORMANCE_ISSUES.md**。源码确认牙刷GLB为80,987,496 bytes（约77.2MiB），模型加载涉及WebView/资产解析/GPU上传，且卡片有模糊/半透明表面、路由有默认过渡；这些只是排查线索，未证明根因。前APK已为Release/AOT，不能简单归因于Debug慢。

**建议现在优先解决切页重影，再处理模型首次加载/再次进入的卡顿，不等全部功能完成；后续功能开发保留回归，功能稳定后统一打磨动效与全链路性能。** 下一轮在目标手机profile采集UI/raster和加载分段数据，再以Release复验；分别对照过渡、模糊/透明合成及模型生命周期，避免盲目大改。

## 本轮实际验证

| 项目 | 结果 | 证据 |
| --- | --- | --- |
| Flutter分析 / 单元与Widget | 无问题 / 15项通过 | ${out}/analyze.log、test-final.log |
| 五尺寸复位键准确布局 | 48px，上/右各12px | test/app_smoke_test.dart内RenderBox断言 |
| Flutter Web构建与模型回归 | 成功 / ${flutter.passed}/${flutter.passed} | build-web.log、flutter-browser.json |
| 活动平台、分享包、离线单文件 | 各${dual.passed}/${dual.passed}双端、各${html.passed}/${html.passed}模型 | output/web-versions/${version}/、${out}/ |
| 分享包/存档完整性、单文件 | ${integrity.passed}/${integrity.passed}、${singleProof.passed}/${singleProof.passed} | integrity.json、single-integrity.json |
| Release构建与APK核验 | 成功 / ${proof.passed}/${proof.passed} | build-release.log、apk-integrity.json |

覆盖1440×900、390×844、360×740、430×932、短屏与横屏，模型拖拽/滚轮、复位、选牙、数据单位、清除/恢复、截图、成员/历史/儿童隔离均实测。电脑/手机截图已查看。短横屏最初手势测试落在可触区之外，已修正父滚动位置并复跑通过；Flutter精确边界用真实RenderBox核对，避免把滚动后HTML无障碍节点的偏移误作视觉位置。原始失败日志保留。

双端脚本保留历史静态date=2026-12-05不篡改，各新JSON另记录真实executedAt；本轮运行日为2026-12-06。分享服务初次4193不可访问，换隔离浏览器可访问的4194后完整通过，未降低测试要求。既有字体、Three.js弃用与Android NDK/KGP提示保留。

**本机adb仍无连接设备，没有安装新版APK。** 已收到上述用户手机反馈，不能再说完全无真机反馈；但本版原生WebView叠层触控、GPU、断网冷启动、覆盖安装、FPS/内存和性能修复仍待目标机验证。没有把功能自动检查当作Mate 70性能验收。

本轮已更新交接、CHANGELOG、Design System与3D清单，修改前存档可追溯；停止等待用户下一步。
`;
prepend('PROJECT_CONTEXT.md',note);
prepend('docs/STAGE3C.md',note);
const brief=`> ${version} · 2026-12-06：牙齿模型相机工具区精简为框内右上角单个48px复位键，上/右12px；HTML与Flutter0.3.4+11同步。新APK ${delivery}/${apk}。修改前archive/stage3C_v1.2/，229项目文件+导航及独立ZIP。原模型/Bridge/牙刷/许可未改。用户华为Mate70 / HarmonyOS4.3.0报告牙刷加载卡顿、切页卡顿与文字重影，均未解决；见[手机性能问题](docs/ANDROID_PERFORMANCE_ISSUES.md)。建议现在先解决基础问题，再继续功能，最后统一打磨。15测试、Flutter Web93、三种HTML各320+83、完整性540/12与APK484通过；Agent未在目标机复现或测性能。交接后停止。`;
prepend('README.md',brief);
prepend('AGENTS.md',brief.replace('[手机性能问题](docs/ANDROID_PERFORMANCE_ISSUES.md)','docs/ANDROID_PERFORMANCE_ISSUES.md')+' 下次修改前先冻结当前完整版本，保持原生页面与局部模型WebView。');
prepend('docs/3d_asset_inventory.md',brief.replace('(docs/ANDROID_PERFORMANCE_ISSUES.md)','(ANDROID_PERFORMANCE_ISSUES.md)'));
prepend('design_preview/README.md',brief.replace('(docs/ANDROID_PERFORMANCE_ISSUES.md)','(../docs/ANDROID_PERFORMANCE_ISSUES.md)')+' 完整平台入口index.html?rev=stage3C_v1.3。');
prepend('design_preview/DESIGN_SYSTEM.md',`# 模型按钮与手机反馈 · ${version} · 2026-12-06\n\n仅牙齿模型相机工具区修改：移除左右旋转、加、减按钮，只保留模型框内右上角复位，48px圆形，距上/右各12px，24px线性图标，白色94%表面、浅边框与轻阴影。两端一致，就绪前禁用并保留无障碍名称“复位视角”。拖动/双指缩放继续可用，区域/张口/业务操作保留。未修改全站过渡、卡片模糊或牙刷模型。Mate70/HarmonyOS4.3.0手机性能问题待定位，详见../docs/ANDROID_PERFORMANCE_ISSUES.md。`);
prepend('docs/WEB_VERSION_WORKFLOW.md',`> ${version}：当前使用tools/verify-platform-single-reset.js及tools/verify-flutter-single-reset.js，验证单复位叠层和真实模型手势；旧五按钮专项仅适用历史版本。继续逐交付运行verify-dual.js；当前三种形式各320双端+83模型，Flutter Web93。修改前archive/stage3C_v1.2/只读。`);
prepend('CHANGELOG.md',`# 模型按钮与手机反馈 · ${version} · 2026-12-06\n\n修改文件：design_preview/app.js、index.html、dental-controls.css、DESIGN_SYSTEM.md；lib/features/health/health_page.dart、lib/app/app_theme.dart、build_info.dart；pubspec.yaml、android/local.properties；test/app_smoke_test.dart；新增单复位检查/交付工具，docs/ANDROID_PERFORMANCE_ISSUES.md、ANDROID_ACCEPTANCE_${version}.md；更新两级PROJECT_CONTEXT、资源清单、Stage3C/README/AGENTS及工作流。\n\n删除牙齿左右/缩放按钮、复位移至框内右上角，统一HTML/Flutter与分享交付，版本0.3.4+11；记录Mate70/HarmonyOS4.3.0用户加载卡顿及切页重影，P1未解决，建议先处理基础问题。未改性能机制或原始资源。测试：15项、Web93、三种HTML各320+83、Release成功、完整性540/12及APK484；目标机本版未测。修改前archive/stage3C_v1.2/及archives/stage3C_v1.2-before-stage3C_v1.3.zip。新APK/ZIP/单文件详见${out}/summary.json。`);
prepend('../PROJECT_CONTEXT.md',`# 模型按钮与手机反馈 · ${version} · 2026-12-06\n\n当前ai_tooth_protection_elf/HTML与Flutter0.3.4+11统一为stage3C_v1.3；牙齿五键工具区改为框内右上角一个复位。新APK ai_tooth_protection_elf/${delivery}/${apk}，${proof.apkBytes.toLocaleString('en-US')}bytes；分享ZIP/离线HTML同步。修改前ai_tooth_protection_elf/archive/stage3C_v1.2/（229项目文件+导航及独立ZIP）。15测试、Flutter Web93、三种HTML各320+83、Release与完整性540/12/APK484通过。用户华为Mate70/HarmonyOS4.3.0反馈牙刷载入卡顿、切页卡顿及文字重影，**未解决**；Agent未在目标机复现/测性能。建议现在先修重影再优化加载，功能稳定后统一打磨；详见项目PROJECT_CONTEXT.md及docs/ANDROID_PERFORMANCE_ISSUES.md。本轮停止，不自动开始性能改造。`);
fs.writeFileSync(out+'/README.md',note+'\n\n## 机器可读索引\n\nsummary.json；各日志保留过程结果，最终以dental-final.log、flutter-browser-final.log、test-final.log、package/*-final.log及对应JSON为准。\n');
console.log(JSON.stringify(summary));
