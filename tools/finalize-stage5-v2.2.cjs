const fs=require('node:fs'),crypto=require('node:crypto');
const out='output/stage5_v2.2',sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'),json=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''));
const apk=json(out+'/apk-integrity.json'),download=json(out+'/download-check.json'),vector=json(out+'/vector-import.json');
if(!fs.readFileSync(out+'/flutter-tests.log','utf8').includes('+44: All tests passed!')||!fs.readFileSync(out+'/flutter-analyze.log','utf8').includes('No issues found!')||!download.passed)throw Error('Validation incomplete');
if(sha(apk.apk)!==apk.sha256.toLowerCase()||download.sha256!==apk.sha256.toLowerCase())throw Error('APK mismatch');
const existing=[['PROJECT_CONTEXT.md','PROJECT_CONTEXT.md'],['../PROJECT_CONTEXT.md','WORKSPACE_PROJECT_CONTEXT.md'],['CHANGELOG.md','CHANGELOG.md'],['README.md','README.md'],['AGENTS.md','AGENTS.md']];
for(const [p,old] of existing)if(sha(p)!==sha('archive/stage5_v2.1/'+old))throw Error('Document changed after baseline '+p);
const section=`# 当前修订 · stage5_v2.2 / App0.5.2+18

更新时间：${new Date().toLocaleString('sv-SE',{timeZone:'Asia/Shanghai'})} +08:00（Asia/Shanghai）。本轮只完成用户2026-12-13要求的牙齿展示控件修订，不进入新阶段。

- “适应尺寸”由文字按钮改为用户提供的**E:/浏览器/适应尺寸.svg**图标，精确SVG路径转换为原生填充Path；22px图形居中于44px圆钮，保留Tooltip/语义名称“适应尺寸”、加载禁用和原controller.resize()操作。“查看已保存截图”改成**“查看截图”**，读取当前成员/记录截图的逻辑不变。
- 原始SVG不修改，完整副本assets/icons/dental/fit.svg、design_preview/assets/icons/dental/fit.svg；SHA256 ${vector.sha256}。不新增SVG运行插件；原有三个图标不改。共用组件覆盖Flutter Android/Web的健康/记录/结果展示。HTML原型此前无额外“适应尺寸/已保存截图”控件，本轮不新增原型持久化功能；其工作台下载、资源副本与版本元数据已同步。
- 修改前完整快照**archive/stage5_v2.1/**，**336份完整文件**（源码、配置、模型、许可、交接、当前APK/报告副本与最近证据），逐项SHA256回读一致，清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。旧目录/旧APK不覆盖。下轮改前先冻结当前stage5_v2.2。
- 最终APK **deliveries/stage5_v2.2/AI-Tooth-Elf-stage5_v2.2-release.apk**，0.5.2/code18，${apk.bytes} bytes，SHA256 **${apk.sha256}**；与0.5.1+17同包名/签名。沿用本地验收签名，非商店正式发布。
- 本轮44项Flutter回归通过，含四个图标44/22尺寸、居中/点击，以及17路由360/390/430/1440/横屏布局与新按钮文案检查；native-toolbar.png已实际阅图。analyze无问题，Release成功；16项包内资产SHA/版本/签名检查及实际HTTP下载SHA通过。没有把此前3D/75页PDF或手机验收写成本轮重跑；本轮未连接手机安装、验证系统对话框或性能。既有构建警告保留。
- 关键变更：lib/ui/dental_action_icon.dart、dental_action_button.dart、health_page.dart；pubspec/AppBuildInfo/local版本、两端release-info、app.js/serve.cjs下载白名单；新fit.svg、版本验证/发布工具、现有按钮/布局回归用例与交接。依赖/数据结构/仓储/检测/报告/模型几何未改，SDK仍Flutter3.24.5/Dart3.5.4，依赖仍66项；原始牙齿/牙刷资源不动。HTML/Design System既有确认有效，APK真机最终验收仍待完成，所有检测数据仍Demo。
- 本轮命令：prepare.cjs（复用现有SVG路径转换器的纯解析部分）、dart format、flutter test/analyze --no-pub、离线Gradle assembleRelease、verify-stage5-v2.2-apk.ps1、publish-stage5-v2.2-preview.cjs、本机下载/完整性核对。详细证据output/stage5_v2.2/。完成交接后停止。

下方完整14项技术交接和历史记录保留；当前版本/修改范围以本节为准。
`;
const separator='\n\n---\n\n以下为此前版本原文（完整保留）：\n\n';
for(const p of ['PROJECT_CONTEXT.md','../PROJECT_CONTEXT.md'])fs.writeFileSync(p,section+separator+fs.readFileSync(p,'utf8'));
fs.writeFileSync(out+'/current-context-section.md',section);
fs.writeFileSync('CHANGELOG.md',`# stage5_v2.2 · 2026-12-13 · 适应尺寸SVG与查看截图文案 / 0.5.2+18\n\n- 使用用户指定fit.svg，22px居中/44px圆钮，保留适应尺寸Tooltip及resize功能；“查看已保存截图”改为“查看截图”。共享Flutter Android/Web展示组件，HTML工作台同步下载/资源元数据；无业务或模型改动。\n- 更新UI/health/version/assets、现有按钮/布局回归、独立SVG导入/发布验证工具与交接。44测试通过、analyze无问题、Release成功、16资产/同签名/实际下载SHA通过；未真机测试。\n- 修改前archive/stage5_v2.1/336文件SHA回读；最终deliveries/stage5_v2.2/只读，SHA256 ${apk.sha256}。旧包不覆盖。\n`+separator+fs.readFileSync('CHANGELOG.md','utf8'));
for(const [p,s]of [['README.md','# 当前交付 · stage5_v2.2 / App0.5.2+18\n\n[下载最新APK](deliveries/stage5_v2.2/AI-Tooth-Elf-stage5_v2.2-release.apk)。适应尺寸采用用户SVG，截图入口改名“查看截图”；详见[当前交接](PROJECT_CONTEXT.md)。下方为历史版本。'],['AGENTS.md','# 当前规则 · stage5_v2.2 / App0.5.2+18\n\n先读PROJECT_CONTEXT.md。本轮只修订适应尺寸图标和查看截图文案，数据/模型不变；改前archive/stage5_v2.1/336文件SHA核验。最终APK在deliveries/stage5_v2.2/只读，下轮改前冻结stage5_v2.2，不覆盖历史。44回归通过，真机验收仍待完成，交接后停止。']])fs.writeFileSync(p,s+separator+fs.readFileSync(p,'utf8'));
fs.writeFileSync('deliveries/stage5_v2.2/README.md',`# AI护牙精灵 0.5.2+18\n\n适应尺寸按钮改为用户指定SVG；查看已保存截图更名为查看截图，原功能保留。\n\nAPK ${apk.bytes} bytes，SHA256 ${apk.sha256}。与0.5.1+17同包名/签名、版本提高。网页下载入口已同步。44测试/静态分析/构建和16资产/下载SHA核对通过，未真机安装测试。旧包只读保留；改前archive/stage5_v2.1/336文件已核验。\n`);
const archive='archive/stage5_v2.1',lines=fs.readFileSync(archive+'/SHA256SUMS.txt','utf8').trim().split('\n'),failed=[];
for(const line of lines){const [hash,p]=line.replace(/\r$/,'').split('  ');if(sha(archive+'/'+p)!==hash)failed.push(p);}
const checks=[{name:'archive336',pass:lines.length===336&&!failed.length},{name:'exact source SVG copies',pass:sha('E:/浏览器/适应尺寸.svg')===sha('assets/icons/dental/fit.svg')&&sha('assets/icons/dental/fit.svg')===sha('design_preview/assets/icons/dental/fit.svg')},{name:'old models and report unmodified',pass:['assets/web/dental/牙齿牙龈_精简交互预览.html','assets/web/dental/牙齿乳牙_精简交互预览.html','assets/models/toothbrush/assembled-runtime.glb','lib/features/archive/report_pdf.dart','pubspec.lock'].every(p=>sha(p)===sha(archive+'/'+p))},{name:'context histories preserved',pass:existing.slice(0,2).every(([p,old])=>fs.readFileSync(p,'utf8').endsWith(fs.readFileSync(archive+'/'+old,'utf8')))}, {name:'old APK preserved',pass:sha('deliveries/stage5_v2.1/AI-Tooth-Elf-stage5_v2.1-release.apk')===sha(archive+'/deliveries/stage5_v2.1/AI-Tooth-Elf-stage5_v2.1-release.apk')}];
const result={stage:'stage5_v2.2',app:'0.5.2+18',executedAt:new Date().toISOString(),archive:{path:archive,files:lines.length,failed},tests:44,apk,download,vector,checks,passed:checks.every(c=>c.pass)};
fs.writeFileSync(out+'/verification.json',JSON.stringify(result,null,2));if(!result.passed)throw Error('Final integrity check failed');console.log(JSON.stringify({stage:result.stage,app:result.app,archiveFiles:lines.length,checks:checks.length,passed:result.passed}));
