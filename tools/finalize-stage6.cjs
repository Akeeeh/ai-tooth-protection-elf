const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const out='output/stage6_v1.0',archive='archive/project_v1.9';
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const archiveLines=fs.readFileSync(archive+'/SHA256SUMS.txt','utf8').trim().split(/\r?\n/);
for(const row of archiveLines){const [expected,file]=row.split('  ');if(sha(archive+'/'+file)!==expected)throw Error('Frozen archive changed: '+file);}
const results={};for(const name of ['service','browser','extra','report']){const r=JSON.parse(fs.readFileSync(out+'/'+name+'-verification.json','utf8'));if(r.passed!==r.total)throw Error('Failed result: '+name);results[name]={passed:r.passed,total:r.total};}
const resources=JSON.parse(fs.readFileSync(out+'/l10n-resources.json','utf8'));
if(Object.keys(JSON.parse(fs.readFileSync(out+'/l10n_contract/untranslated.json','utf8'))).length)throw Error('Missing translations');
const nativePrefixes=['lib/','test/','android/','assets/','web/','deliveries/','third_party_licenses/'];
let nativeCount=0;
for(const row of archiveLines){const [expected,file]=row.split('  ');if(nativePrefixes.some(p=>file.startsWith(p))||['pubspec.yaml','pubspec.lock','l10n.yaml'].includes(file)){if(sha(file)!==expected)throw Error('Native/model baseline changed: '+file);nativeCount++;}}
const date='2026-12-13',time=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date())+' +08:00';
const prefix=`# 当前阶段交接 · stage6_v1.0 · HTML 口腔助手与国际化

更新时间：**${time}（Asia/Shanghai）**。工程根目录为 **F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf**。本节为本轮增量交接，下方历史完整保留；当前状态以本节及 docs/STAGE6.md 为准。

## 当前版本、授权与停止点

用户本轮明确授权阶段6，按“先HTML、确认对应HTML/Design System后迁移Flutter”实施。**当前网页 stage6_v1.0 开发与检查完成，待用户本轮视觉/文案确认；Flutter及可下载APK仍 stage5_v2.3 / App0.5.3+19。** 本轮没有新的原生助手、原生全站国际化或Stage6 APK，不把历史HTML确认当成本轮新流程验收。阶段6整体尚未完成Flutter接入。更新交接后停止，不自动进入Flutter迁移或Stage7。

## 存档与文件追溯

修改前完整冻结 **archive/project_v1.9/**，**363份**源码/配置/关联模型资源/许可/正式文档/当前APK与最近测试及旧Dart PDF证据，保留目录结构；工作区原交接另存 WORKSPACE_PROJECT_CONTEXT.md。逐项复制回读SHA一致，清单 ARCHIVE_MANIFEST.md / SHA256SUMS.txt。完成时再次核对全部363存档SHA，未覆盖历史。旧archive、其他历史交付、SDK/Pub/构建缓存不重复复制，外部原资源只读。

本轮主要变更：design_preview/app.js、index.html、stage5-view.js，新增assistant-service.js/assistant-view.js、stage6-messages.js/stage6-report-messages.js、stage6-i18n.js、stage6.css、l10n/app_zh.arb/app_en.arb；更新Design System/预览README/AGENTS/CHANGELOG/两份PROJECT_CONTEXT，新增docs/STAGE6.md和实施/导出/验证工具、output/stage6_v1.0及截图。下轮编辑前先冻结当前 stage6_v1.0 到未占用新目录，禁止复用 project_v1.9 存档。

## 助手与状态

独立HTML **AssistantService.reply(request,{signal})** 接口及本地 **MockAssistantService**，有气泡、输入/发送、650ms等待、快捷问题、成员上下文、成人/儿童风格、错误重试、清空确认、空白禁发与300字符限制。未接真实AI/API，回复均Demo。上下文仅取当前成员已有演示记录，记录数/最近时间/有效牙位/均值；无记录不造数，未知不补零，未保存检测草稿不当成历史。

会话按成员在页面内存隔离，切回恢复，刷新清空；切成员abort并拒绝迟到回复，取消可重试。换语言保留输入/原始用户消息和业务上下文，模板按key/args重显；重试不重复用户消息，连续失败仍保留最多80条会话。成人/儿童语言风格按<18，模型<12策略用途不同。免责声明常驻“仅供参考，不替代专业牙医检查”；症状/用药问题仅提示边界，不诊断。

## 国际化、报告与gen-l10n

中文/English覆盖17路由、导航/按钮、弹窗/提醒、完整检测六步及结果、牙位/截图/加载提示、助手与HTML报告。语言独立偏好 tooth_elf_language_v1，不改成员、设备连接/模式、历史或检测草稿；工作台单次切换同步两iframe。姓名/输入/设备ID/许可原文保持原样。旧页面由集中资源适配文本及可访问名称，新助手显式t(key,args)；不改业务form values/枚举/仓储。

**550项双语ARB**（63新语义+487旧页面/报告）位于design_preview/l10n/；本地Flutter3.24.5/Dart3.5.4实际 **gen-l10n成功，缺译0**，生成类在output/stage6_v1.0/l10n_contract/generated/。这是独立迁移资源验证，尚未绑定正式lib/l10n与Flutter页面/PDF。正式Flutter源码/测试/Android/模型/许可/当前APK及pubspec/锁文件/l10n配置共${nativeCount}份与改前SHA一致；没有新原生构建或Flutter业务回归。

报告默认跟随界面，可独立选语言；沿用记录自身牙列/未知/0与同一记录三视角。实际Chromium输出 demo-report-zh.pdf **768,755 bytes/5页**、demo-report-en.pdf **643,744 bytes/5页**；它们不是Flutter pdf/printing新输出。核对PDF头/大小/页对象、打印前文本、三张实际960×720PNG并查看打印首屏，未逐页做字体/文本提取审计，未验收系统打印/分享。

## 入口、资源与实际验证

工作台：**http://127.0.0.1:4221/design_preview/index.html?rev=stage6_v1.0#assistant**；独立聊天加 ?app=1&rev=stage6_v1.0#assistant。保留电脑/手机/并排，实测内部1440×900和390×844及360/430切换。服务本机127.0.0.1:4221，非公网/手机局域网链接；下载按钮明确“上一版Stage5 APK”。旧0.5.3+19冻结包不覆盖。

指定牙齿 F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/ 主入口与DentalVista/，牙刷 E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/ 本轮直接检查可访问。没有修改原资源或工程几何/Bridge，局部模型ready门槛保留。成人32恒牙与此前独立20乳牙教学资源继续分开，不宣称混合牙列或个人扫描；牙位英文名读取已有entry.name.en。现有Three.js弃用警告保留。

真实检查：**服务12/12，Chrome主回归197/197，补充14/14，HTML报告12/12，gen-l10n550项缺译0**。主回归覆盖17页中英1440×900/390×844/360×740/430×932；助手另含390×560、844×390、加载/取消/重试/XSS纯文本/语言及成员设备历史保持。补充覆盖六步真实按钮、草稿切语言/保存、成人/乳牙牙位与截图弹窗、双iframe单次语言传播。无外部API请求、最终主/补充无未捕获页面错误。截图已查看中英电脑/手机与报告打印首屏。证据见output/stage6_v1.0/{service,browser,extra,report}-verification.json、gen-l10n.log、l10n_contract/untranslated.json；截图output/playwright/stage6_v1.0/。

如实保留调试边界：npx联网失败改用已缓存CLI；沙盒Chrome crashpad失败后在获准本机Chrome验证。补充夹具曾误等窄屏隐藏desktop iframe；之后发现并修复工作台语言事件$/$$(字符串替换)错误，增加单次传播与pageerror断言，最终14通过。初审遗漏单位/分档/扫描步骤已补资源。未使用浏览器通过冒充真机验收。

## 待确认与下一轮条件

本轮HTML/Design System、成人/儿童语气和双语文案待用户确认。确认后才能存档并迁移Dart AssistantService、异步会话/Riverpod、gen-l10n全站原生文案与Dart PDF，验证语言切换不重建Repository或丢失成员/设备/历史。当前不接真实后端、BLE、图像识别或AI；未构建/安装Stage6 APK、未做目标手机键盘/性能/系统分享打印测试。旧Stage5真机待验收事项依然保留。

---

以下为本轮更新前交接原文（完整保留）：

`;
function prepend(file,text){const old=fs.readFileSync(file,'utf8');fs.writeFileSync(file,text+old);if(!fs.readFileSync(file,'utf8').endsWith(old))throw Error('History preservation failed: '+file);}
if(fs.readFileSync('PROJECT_CONTEXT.md','utf8').startsWith('# 当前阶段交接 · stage6_v1.0'))throw Error('Already finalized; do not prepend twice');
for(const file of ['PROJECT_CONTEXT.md','../PROJECT_CONTEXT.md'])prepend(file,prefix);
prepend('AGENTS.md',`# 当前规则 · stage6_v1.0 · HTML待确认\n\n先读PROJECT_CONTEXT.md。本轮用户授权Stage6 HTML助手与双语；当前网页stage6_v1.0，Flutter/APK仍stage5_v2.3/0.5.3+19。HTML/Design System待本轮确认，确认后再迁移Dart AssistantService/gen-l10n；550项ARB仅在独立验证目录实际生成，非原生全站接入。改前archive/project_v1.9/363文件SHA核验；历史不可覆盖，下轮先冻结stage6_v1.0。服务12/主Chrome197/补充14/报告12通过，真机未测。交接后停止，不自动迁移或进入Stage7。下方旧规则保留，当前以本节和用户新指令为准。\n\n---\n\n`);
prepend('CHANGELOG.md',`# stage6_v1.0 · ${date} · HTML助手与中英国际化\n\n- 新增独立Mock AssistantService/成员隔离异步会话、成人儿童模板、输入/加载/取消/重试/清空；恒显Demo和免责声明。\n- 17页、导航、弹窗、提醒、检测全流程、牙位详情及HTML报告中英文；换语言保留成员、连接/模式、历史、草稿/原输入；工作台同步两预览。\n- 改动design_preview/app.js/index.html/stage5-view.js，新增assistant-service/view、stage6资源/i18n/CSS、l10n双ARB；更新Design System、README、AGENTS、两份PROJECT_CONTEXT，新增docs/STAGE6.md及相关工具/证据。\n- 改前完整存档archive/project_v1.9/，363文件SHA一致；正式Flutter/模型/当前APK${nativeCount}份与基线SHA一致。\n- 验证：服务12/12，主浏览器197/197，补充14/14，报告12/12；550资源实际gen-l10n成功/缺译0。中英实际浏览器PDF各5页。工作台语言事件错误经修复和单次传播断言通过；证据output/stage6_v1.0/。\n- 状态：本轮HTML/Design System待用户确认。Flutter仍stage5_v2.3/App0.5.3+19，未接原生Stage6或构建新APK；未做真机/系统打印分享。确认后另轮存档迁移，当前更新交接后停止。\n\n---\n\n`);
prepend('design_preview/DESIGN_SYSTEM.md',`# Stage6助手与双语 · stage6_v1.0（待本轮视觉确认）\n\n沿用已确认鼠尾草绿#3f7d58/深绿#2c5e40、浅绿至白背景、白卡、大圆角/浅边框/轻阴影。桌面聊天主列+270px成员上下文；窄屏改紧凑成员摘要在上、聊天在下，输入可随页面滚动并兼容键盘可视高度。新增文本气泡、44px以上快捷问题/发送、加载点、失败重试/清空确认；减少动效时加载点不跳动。对话按成员隔离，儿童使用同一演示业务记录的友善话术，不加入新诊断。\n\n全站中英文，常驻EN/中文切换；名称/用户输入/许可保留原文。未知与已观测0语义一致。报告默认跟随界面也可单选；PDF仅客观演示数据。中文390px标题与成员摘要压缩留白，英文允许长标签换行；沿用电脑1440×900/手机390×844并检查360–430、短屏/横屏。主197及补充14开发检查通过，截图output/playwright/stage6_v1.0/；不代表用户视觉签收。详见docs/STAGE6.md，确认后才迁移Flutter。\n\n---\n\n`);
prepend('design_preview/README.md',`# 当前网页 · stage6_v1.0\n\n入口 index.html，工作台 http://127.0.0.1:4221/design_preview/index.html?rev=stage6_v1.0#assistant ，独立页加app=1。Mock助手与17页中英已开发检查；本轮HTML/Design System待确认，确认后才迁移Flutter。下载入口是上一版Stage5 APK 0.5.3+19。完整交接见../docs/STAGE6.md；改前存档../archive/project_v1.9/363文件SHA一致。\n\n新增assistant-service.js/assistant-view.js、stage6-messages/i18n/report-messages、stage6.css、l10n双ARB。tools/export-stage6-l10n.cjs从集中资源导出550项；gen-l10n仅在output/stage6_v1.0/l10n_contract验证，未接正式Flutter。旧离线单文件/ZIP未重出，不作为最新Stage6交付。下方历史说明按原日期解释。\n\n---\n\n`);
const changed=[];
for(const row of archiveLines){const [expected,file]=row.split('  '),current=file==='WORKSPACE_PROJECT_CONTEXT.md'?'../PROJECT_CONTEXT.md':file;if(fs.existsSync(current)&&sha(current)!==expected)changed.push(file);}
const result={version:'stage6_v1.0',status:'HTML developed and checked; awaiting explicit HTML/Design System confirmation before Flutter migration',updatedAt:time,archive,archiveFilesVerified:archiveLines.length,nativeModelApkFilesUnchanged:nativeCount,existingBaselineFilesChanged:changed,results,resources,untranslatedMessages:0,historyPreserved:true,flutterVersion:'stage5_v2.3 / 0.5.3+19'};
fs.writeFileSync(out+'/verification.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
