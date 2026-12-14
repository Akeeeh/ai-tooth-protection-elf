const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');process.chdir(path.resolve(__dirname,'..'));
const out='output/stage3C_v1.1',revision='stage3C_v1.1';
function extract(log,target){const raw=fs.readFileSync(`${out}/${log}`,'utf8'),match=raw.match(/### Result\r?\n([^\r\n]+)/);if(!match)throw Error(log);const result=JSON.parse(match[1]);if(result.failed)throw Error(`Checks failed: ${log}`);result.executedAt=fs.statSync(`${out}/${log}`).mtime.toISOString();fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,JSON.stringify(result,null,2)+'\n');return result;}
for(const [log,target]of [['dual-log.txt','output/web-versions/stage3C_v1.1/dual.json'],['package-dual-log.txt','output/web-versions/stage3C_v1.1/package/dual.json'],['single-dual-log.txt','output/web-versions/stage3C_v1.1/single/dual.json'],['dental-log.txt',`${out}/dental.json`],['package-dental-log.txt',`${out}/package/dental.json`],['single-dental-log.txt',`${out}/single/dental.json`]])extract(log,target);
const integrity=JSON.parse(fs.readFileSync(`${out}/integrity.json`,'utf8')),single=JSON.parse(fs.readFileSync(`${out}/single-integrity.json`,'utf8'));
if(integrity.failed||single.failed)throw Error('Integrity failed');
const meta=JSON.parse(fs.readFileSync('deliveries/AI-Tooth-Elf-stage3C_v1.1-single.html.json','utf8'));
const time=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',dateStyle:'short',timeStyle:'long'}).format(new Date());
function prepend(file,text){const old=fs.readFileSync(file,'utf8');if(old.startsWith('# 完整平台 · stage3C_v1.1')||old.startsWith('> 完整平台 · stage3C_v1.1'))throw Error(`Already updated ${file}`);fs.writeFileSync(file,text+'\n\n---\n\n'+old);}
const note=`# 完整平台 · stage3C_v1.1 · 2026-12-06

最后更新：${time}（Asia/Shanghai）。用户要求将当前牙齿模型置入完整平台网页，包含电脑/手机预览。本轮已完成 HTML 平台集成与独立分享交付，**停在 Stage3C，不推进下一阶段**；最新视觉与手机实机仍待用户验收。当前完整平台 HTML **stage3C_v1.1**；Flutter/APK仍为上轮 **0.3.2+9 / stage3C_v1.0**，本轮未修改 Dart、pubspec、Flutter资产或重建APK。

## 存档与当前入口

- 修改前 **archive/stage3C_v1.0/**：211 项目文件（完整源文件、资源、必要配置、许可及v1.0证据）和上级工作区导航已实际复制、读取、SHA-256核验；清单 ARCHIVE_MANIFEST.md / SHA256SUMS.txt。旧存档未修改。独立ZIP **archives/stage3C_v1.0-before-stage3C_v1.1.zip**，52,906,232 bytes，SHA-256 **${integrity.archiveZipSha256}**。
- 完整平台电脑/手机工作台：**http://127.0.0.1:4189/design_preview/index.html?rev=stage3C_v1.1**。顶部“页面”选择“牙齿健康”即可在同一工作台并排查看；也支持电脑/手机切换、手机宽高/横屏设置。
- 直接进入完整平台牙齿健康：**http://127.0.0.1:4189/design_preview/index.html?app=1&rev=stage3C_v1.1#health**。1440×900为电脑布局，390×844及360–430px为手机布局；导航、成员、档案和其它页面均可操作。
- 启动活动服务：设置 PREVIEW_PORT=4189 后 node design_preview/serve.cjs。原 stage3c.html 是v1.0专项联调页，**本轮完整平台入口是 index.html**，不再把专项页当全平台。

## 实际变化

- design_preview/dental-viewer.js 改用当前 **assets/web/dental/牙齿牙龈_精简交互预览.html** 和共用 care-bridge.js；从本地文件读取为局部srcdoc iframe，等待 __lite.ready 与适配层就绪，再清空并写入当前成员/记录全部有效牙位。没有重建模型、没有加载线上Demo、没有在默认路径继续使用旧GLB。
- app.js 的“牙齿健康”和“单次检测详情”同时接入；保持完整17页平台、首页牙刷、页内导航、成员切换和档案数据结构。0–100业务覆盖率只在模型边界除100；无记录保持32个null，已观测0单独保存。正常齿色不能代表已检测；模型斑块不能反推真实面积。
- 复用原单文件的32成人恒牙/上下牙龈与#a32178局部Shader，和上一轮Flutter/专项模型一致。支持五区域、拖动、左右旋转按钮、缩放、张口、精确复位、真实单牙点击；详情显示FDI、中文牙名、Universal、Palmer。新增“截图预览”，同步读取PNG后在平台弹窗显示，可由用户点击“保存PNG”；没有宣称HTML平台已实现正式健康数据库或自动保存截图到相册。
- 儿童继续20牙位二维模板、同一份业务演示数据，不虚构乳牙/混合牙列3D。原模型单文件与外部资源均未改，SHA-256仍为 **d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1**。MIT版权原文随新包和单文件保留。
- 沿用现有布局、绿色玻璃卡、桌面60px/手机56px圆形控件；截图操作放在单独一行，避免挤压五个圆按钮。清理旧“指定单文件尚待接入”与About中的旧GLB说明，页面版本及工作台阶段同步更新。每次离开牙齿页停止其渲染循环/释放renderer，不创建第二套场景。
- 更新package-preview.cjs和build-single-html.cjs的Stage3C分支（新export-stage3c-single.cjs）；新版分享运行文件只含当前牙齿单文件/适配脚本及许可，旧牙齿GLB与embed.js不再打入运行包。历史源码/交付仍只读保留。

## 本轮验证

| 交付形式 | 完整17页、六种视口及工作台 | 牙齿专项五尺寸 |
| --- | --- | --- |
| 活动平台 | **320/320** | **73/73** |
| 独立分享包 | **320/320** | **73/73** |
| file://离线单文件 | **320/320** | **73/73** |

双形态视口：1440×900、390×844、360×740、430×932、390×560短屏、844×390横屏；覆盖每页布局/导航/滚动末尾、弹层/输入、真实预览内部尺寸、相同内容与模型数据。专项覆盖当前__lite与32恒牙/单canvas、正确单位、五区域、张口、旋转/缩放/精确复位、真实表面点选、完整牙名编号回传、同步PNG、成人/儿童/未知成员/历史记录隔离与返回恢复。三个形式均无未捕获异常；双形态检查无外部运行请求。截图已查看电脑/手机健康及并排工作台。原Three.Clock/ShadowMap弃用提示保留，不作为失败或性能验收。

文件核验 **504/504**：冻结存档/独立ZIP、分享文件及22份源文件、分享ZIP载荷、原模型/默认包排除旧GLB。离线导出核验 **12/12**：模型HTML、牙刷字节、全部8层CSS、许可和整体哈希；不是只用源文件存在证明导出可运行。JS语法检查通过。原双形态脚本输出的date仍是历史静态2026-12-05，原日志保留不篡改；实际本轮运行于2026-12-06，各结果JSON另含executedAt，业务Demo日期仍2026-12-03。

本轮未运行Flutter/Dart测试/构建、未做现代Android原生/真机、移动GPU/触控/FPS/内存或另一实体电脑验收；不复用上轮14项Flutter测试当本轮结果。网页浏览器尺寸通过不等于手机实机通过。

## 新交付与证据

- 分享目录 **deliveries/AI-Tooth-Elf-stage3C_v1.1/**，22份运行/来源文件；新版ZIP **deliveries/AI-Tooth-Elf-stage3C_v1.1.zip**，**22,887,688 bytes**，SHA-256 **${integrity.deliveryZipSha256}**。完整解压后用包内启动器启动，只需本机Node，不需要Flutter。
- 离线单文件 **deliveries/AI-Tooth-Elf-stage3C_v1.1-single.html**，**109,077,807 bytes**，SHA-256 **${meta.sha256}**。现代桌面Chrome直接file://打开，不需服务器；体积主要来自原牙刷GLB，牙齿单文件未膨胀为旧GLB。
- 证据：**output/stage3C_v1.1/**（dental.json、package/dental.json、single/dental.json、原始日志、截图、integrity.json、single-integrity.json）；**output/web-versions/stage3C_v1.1/**（dual.json、package/dual.json、single/dual.json及逐页截图）。
- 复跑：design_preview/verify-dual.js（按实际服务端口生成副本）、tools/verify-platform-dental-lite.js；导出文件核验tools/verify-stage3c-platform-integrity.ps1与tools/verify-stage3c-export.cjs。旧verify-dental.js针对历史GLB，不再用其“没有__lite”等旧断言评价当前模型。

已同步PROJECT_CONTEXT.md、资源清单、CHANGELOG和两种分享说明。历史未提交工作保留，未自动提交/推送。本轮交接后停止，等待用户查看完整平台两端预览。`;
prepend('PROJECT_CONTEXT.md',note);
prepend('docs/STAGE3C.md',note);
prepend('docs/3d_asset_inventory.md',`> 完整平台 · stage3C_v1.1 · 2026-12-06：当前单文件HTML + __lite已置入完整17页平台的牙齿健康/单次检测详情，电脑/手机和工作台共用同一模型及演示记录。原件/副本哈希不变，GLB已退出当前Web运行及新分享包；Flutter仍0.3.2+9/v1.0，本轮没有改APK。活动/分享包/file://单文件各320/320双形态和73/73专项，存档/ZIP504/504、导出12/12。成人32、儿童2D、紫红局部Shader与许可边界不变。入口index.html?rev=stage3C_v1.1；专项stage3c.html是旧v1.0联调页。先存档archive/stage3C_v1.0/（211项目文件+工作区导航及独立ZIP），详见[STAGE3C](STAGE3C.md)和output/stage3C_v1.1/README.md。更新交接后停止；真机未验收。`);
const links=`- [完整平台电脑/手机预览](http://127.0.0.1:4189/design_preview/index.html?rev=stage3C_v1.1)：顶部“页面”选择“牙齿健康”。\n- [直接进入牙齿健康](http://127.0.0.1:4189/design_preview/index.html?app=1&rev=stage3C_v1.1#health)，保留完整平台导航。\n- [分享ZIP](deliveries/AI-Tooth-Elf-stage3C_v1.1.zip) / [离线单文件](deliveries/AI-Tooth-Elf-stage3C_v1.1-single.html)。`;
prepend('README.md',`# 完整平台 · stage3C_v1.1 · 2026-12-06

当前牙齿单文件模型已置入完整平台的牙齿健康/历史详情，电脑1440×900与手机390×844共用相同记录，兼容360–430px。原始模型不变，儿童仍二维。

${links}

活动页/分享包/离线单文件各320/320布局与73/73模型检查。修改前archive/stage3C_v1.0/（211文件+工作区导航、独立ZIP）；Flutter/APK不变，本轮只做HTML集成，真机未测。详见[交接](PROJECT_CONTEXT.md)及[证据](output/stage3C_v1.1/README.md)。交接后停止。`);
prepend('design_preview/README.md',`# 完整平台 · stage3C_v1.1 · 2026-12-06

入口index.html，牙齿健康及单次检测详情已使用当前__lite单文件，与Flutter/专项页共用assets/web/dental/原始模型及care-bridge.js。旧stage3c.html仅为v1.0专项联调，完整平台请打开 http://127.0.0.1:4189/design_preview/index.html?rev=stage3C_v1.1 并在顶部选择牙齿健康；也可?app=1#health直接进入含导航的独立页。设置PREVIEW_PORT=4189后node design_preview/serve.cjs。

电脑/手机/并排及精确预览尺寸保留；当前三种交付各320/320完整页面和73/73模型专项，无外部运行请求或未捕获异常。截图/单位/成员/历史隔离均已测；未做手机实机验收。新分享包不再使用旧dental GLB/旧embed.js。详见../output/stage3C_v1.1/README.md。`);
prepend('AGENTS.md',`# 完整平台 · stage3C_v1.1 · 停止点

用户本轮仅授权将当前牙齿模型置入完整平台电脑/手机预览，已完成后停止。每轮先读PROJECT_CONTEXT.md顶部。当前全平台HTMLstage3C_v1.1；Flutter/APK仍0.3.2+9/stage3C_v1.0，本轮未改。先存档archive/stage3C_v1.0/（211项目文件+导航及独立ZIP），历史只读。牙齿页通过dental-viewer.js接当前原始单文件和共用care-bridge.js，业务百分数只在边界除100。旧GLB/verify-dental.js仅历史；当前用verify-dual.js及tools/verify-platform-dental-lite.js。活动/ZIP/单文件各320/320和73/73；真机/视觉仍待验收，不自动推进下一阶段。下次编辑前先冻结本轮完整版本。`);
prepend('../PROJECT_CONTEXT.md',`# 完整平台 · stage3C_v1.1 · 2026-12-06

ai_tooth_protection_elf/当前牙齿模型已置入完整17页HTML平台的牙齿健康/历史详情，电脑和手机共享原单文件及演示记录。完整入口http://127.0.0.1:4189/design_preview/index.html?rev=stage3C_v1.1，顶部选牙齿健康；独立完整页?app=1#health。修改前archive/stage3C_v1.0/（211文件+工作区导航及52,906,232bytes独立ZIP）。三种交付各320/320布局与73/73模型，文件完整性504/504、离线导出12/12；新ZIP22,887,688bytes、离线单文件109,077,807bytes。Flutter/APK仍0.3.2+9/v1.0，本轮未改未测Flutter，真机仍待验收。完整交接见项目PROJECT_CONTEXT.md及output/stage3C_v1.1/README.md；交接后停止。`);
prepend('CHANGELOG.md',`# 完整平台 · stage3C_v1.1 · 2026-12-06

- 修改前archive/stage3C_v1.0/（211项目文件+工作区导航、清单/SHA及独立ZIP），已验证可读，历史未改。
- design_preview/dental-viewer.js改为加载原单文件+共用care-bridge.js及__lite；app.js同时接入牙齿健康/历史详情，元数据详情/截图弹窗、原5个圆按钮/区域/张口/复位保留；index版本统一v1.1，dental-controls.css补截图行。固定Demo与成人32/儿童2D不变，业务0–100边界转换及无记录null保留。
- 更新verify-dual.js针对真实__lite快照的版本/数据断言，新增tools/verify-platform-dental-lite.js；旧GLB专项保留为历史，不伪造兼容API。资源说明/平台阶段/旧GLB待接入文案同步。
- package-preview.cjs改为只带当前牙齿HTML/适配脚本/许可；build-single-html.cjs添加Stage3C分支并由export-stage3c-single.cjs生成新离线整个平台。新ZIP22,887,688bytes、单文件109,077,807bytes；不覆盖旧交付。新增导出/ZIP核验与本轮验证证据。
- 实际：活动/分享包/单文件各320/320，模型各73/73；完整性504/504、导出12/12、JS语法通过。Flutter/依赖/APK未改，本轮未运行Dart测试或设备验收。
- 同步两级交接、AGENTS、README、资源清单、STAGE3C及分享/版本工作流。视觉与实机仍待验收，更新交接后停止。`);
prepend('docs/SHARE_PREVIEW.md',`# 完整平台 · stage3C_v1.1

新分享包deliveries/AI-Tooth-Elf-stage3C_v1.1.zip（22,887,688bytes），完整解压后双击包内启动器；电脑装Node即可，不需Flutter/npm install。index.html是完整平台，顶部选牙齿健康后可电脑/手机并排，含原32恒牙单文件与许可；不再依赖旧牙齿GLB。包本身已在4191独立验证320/320与模型73/73。直接file://版本见SINGLE_HTML.md。活动入口4189，127.0.0.1不能跨机器直接访问；另一台实体电脑尚未验收。`);
prepend('docs/SINGLE_HTML.md',`# 完整平台 · stage3C_v1.1

当前离线单文件deliveries/AI-Tooth-Elf-stage3C_v1.1-single.html（109,077,807bytes）；包含完整平台电脑/手机视图、当前原始牙齿HTML、原牙刷GLB、8层CSS和许可。桌面Chrome直接打开，无服务器或外部运行请求；独立执行320/320页面与73/73模型检查、12/12导出字节/许可核验。内嵌牙齿HTML的解码哈希与原始文件相同。生成命令node tools/build-single-html.cjs，Stage3C自动使用export-stage3c-single.cjs，不覆盖冻结文件。移动实机内存/触控未测。`);
prepend('docs/WEB_VERSION_WORKFLOW.md',`# 完整平台 · stage3C_v1.1 · 当前模型验证入口

完整平台已使用__lite单文件，不再使用旧__dentalEmbed/GLB。继续先存档、统一版本、执行design_preview/verify-dual.js（当前__careSnapshot/0–1断言）和tools/verify-platform-dental-lite.js（控制/选择/截图/成员/历史）。旧verify-dental.js针对历史GLB，不用其“无__lite”断言评价当前模型。生成分享包/单文件后分别复跑两套检查；新运行文件清单含assets/web/dental/与MIT许可。当前v1.1三份各320/320和73/73，后续修改先冻结当前版本。`);
fs.writeFileSync(`${out}/README.md`,`# stage3C_v1.1 · 完整平台牙齿模型 · 2026-12-06

正式说明：docs/STAGE3C.md；完整平台index.html，旧stage3c.html为上一轮专项页。

| 形式 | 全17页双形态 | 模型专项 | 日志 |
| --- | --- | --- | --- |
| 活动 | 320/320 | 73/73 | dual-log.txt / dental-log.txt |
| 分享目录4191 | 320/320 | 73/73 | package-dual-log.txt / package-dental-log.txt |
| file://单文件 | 320/320 | 73/73 | single-dual-log.txt / single-dental-log.txt |

双形态JSON与逐页截图：output/web-versions/stage3C_v1.1/{dual.json,package/dual.json,single/dual.json}；专项JSON在本目录dental.json、package/dental.json、single/dental.json。双形态date字段为旧脚本静态值，原日志完整保留；各JSON的executedAt为本轮真实运行时间，业务Demo日期未改。

integrity.json为504/504：冻结archive/stage3C_v1.0和ZIP、分享27文件与22源文件、分享ZIP载荷及原件；single-integrity.json为12/12：模型HTML/牙刷字节、8层CSS、许可及整体哈希。文件核验不代替运行验证。

platform-both.png、health-1440/390/360/430/844.png为模型专项截图；package/、single/对应独立交付。已人工查看电脑/手机与并排效果。原模型Three弃用提示保留；正常路径无未捕获异常/外部运行请求。

先存档211项目文件+工作区导航，独立ZIP52,906,232bytes。新ZIP22,887,688bytes，单文件109,077,807bytes；旧交付只读。Flutter/APK未修改，本轮未重跑Flutter或真机。当前阶段停止，待视觉和实机验收。
`);
const changed=[];for(const line of fs.readFileSync('archive/stage3C_v1.0/SHA256SUMS.txt','utf8').trim().split(/\r?\n/)){const relative=line.slice(66).replaceAll('\\','/');if(fs.existsSync(relative)&&crypto.createHash('sha256').update(fs.readFileSync(relative)).digest('hex').toUpperCase()!==line.slice(0,64).toUpperCase())changed.push(relative);}
fs.writeFileSync(`${out}/source-delta.json`,JSON.stringify({revision,comparedWith:'archive/stage3C_v1.0',changed},null,2)+'\n');
console.log(JSON.stringify({revision,dual:[320,320,320],dental:[73,73,73],integrity:integrity.passed,singleIntegrity:single.passed,changed}));
