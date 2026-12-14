const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');process.chdir(root);
const out='output/stage4_v1.0/';
const tests=['data-tests.json','browser.json','edges.json'].map(p=>JSON.parse(fs.readFileSync(out+p,'utf8')));
if(tests.some(t=>t.results.some(r=>!r.pass)))throw Error('Tests not passing');
const digest=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const archive='archive/project_v1.5/';
const frozen=fs.readFileSync(archive+'SHA256SUMS.txt','utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/);
for(const line of frozen){const [,hash,file]=line.match(/^([A-Fa-f0-9]+)  (.+)$/);if(digest(archive+file)!==hash.toLowerCase())throw Error('Archive damaged '+file);}
if(digest(archive+'WORKSPACE_PROJECT_CONTEXT.md')!==digest('../PROJECT_CONTEXT.md'))throw Error('Parent context changed before finalization');
const changed=[];for(const line of frozen){const [,hash,file]=line.match(/^([A-Fa-f0-9]+)  (.+)$/);if(digest(file)!==hash.toLowerCase())changed.push(file);}
if(changed.some(p=>!['design_preview\\app.js','design_preview\\index.html','design_preview\\stage4.css'].includes(p)))throw Error('Unexpected existing source edits: '+changed);
function prepend(p,text){fs.writeFileSync(p,text+'\n\n---\n以下为历史记录，当前状态以上文为准。\n\n'+fs.readFileSync(p,'utf8'));}
const context=`# 当前交接 · stage4_v1.0 HTML · 2026-12-09（Asia/Shanghai）

本轮用户明确授权阶段4刷牙与检测演示闭环。按本轮“所有功能先HTML、确认后Flutter”规则，**Stage4 HTML实现与开发验证完成，待用户视觉确认；Stage4 Flutter业务迁移尚未实施**。现有Flutter保持stage3D_v1.1 / App0.4.1+14，不能将旧APK标为Stage4。既有历史授权和成果保留，未自动进入Stage5或补做Stage2。

实际工程：F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf。以下路径相对此工程。当前HTML **stage4_v1.0**，设计沿用已存在的鼠尾草绿、玻璃卡片和局部3D组件。新视觉与交互需用户确认后才能迁移到Flutter。

修改前存档：**archive/project_v1.5/**，242份工程文件+WORKSPACE_PROJECT_CONTEXT.md；源文件/必要配置/资源/许可/正式文档保留目录结构，复制后逐份SHA-256回读一致。ARCHIVE_MANIFEST.md、SHA256SUMS.txt存在可读。历史存档及交付只读保留。

实现：
- 首页开始刷牙→成员/当前V6演示牙刷/模式/120秒计时，开始/暂停/重置/结束，按计时计算演示清洁进度。计时完成自动进入检测，提前结束同样可体验。
- 六步：模拟设备检查（未连接先模拟连接）→图像采集演示→有效帧筛选演示→本地AI分析动画→加载固定Mock模板→查看结果。取消/重启/切换成员均清理相关分析计时与草稿；无真实蓝牙、摄像头、图像处理或AI。
- 结果：覆盖率（仅观测牙位算术平均）、观测数、mild/moderate/severe分布、0%与未观测、牙位级表格、同一草稿的真实3D示意和固定护理建议。分档只为Demo：0 none、(0,12] mild、(12,24] moderate、(24,100] severe，未知 unknown；不是临床严重程度。
- 明确点击“保存演示记录”才保存；刷新后档案→详情可查看，同成员/牙列记录重放到局部模型。重复保存同recordId不新增，失败保留草稿可重试，异常旧存储不覆盖。未观测为null，不当0；模型边界除100一次。

数据：design_preview/stage4-data.js统一生成/校验/保存，localStorage键 tooth_elf_stage4_demo_records_v1，schema1。记录含recordId（兼容id）、memberId、deviceId=v6-demo、detectionTime（ISO时间）、coverageRate（0–100/null）、severity、observedStatus（unobserved/partial/observed）、isDemo=true，以及dentition/inventory/values/toothStates/mode/date/time。原fixture仍保留真实样例日期；档案按实际当前日期筛选、按检测时间倒序。数据只在本机浏览器当前origin；换端口/清除浏览器数据会影响可见性，不是账号云端或Flutter存储。电脑/手机工作台会话独立，已保存数据同origin共享，另一个视图刷新后可读取。

资源：本轮直接检查用户指定牙齿原HTML、DentalVista目录及牙刷原目录，均可访问，原件未改。工程成人/儿童模型与存档哈希相同。本轮沿用Stage3D已有经验证的20乳牙/32恒牙按年龄教学展示，不新增/改造牙列资源，不宣称混合牙列、个人扫描或真实检测。牙刷许可风险与Mate70待复验事项延续。

预览：http://127.0.0.1:4215/design_preview/index.html?rev=stage4_v1.0 （电脑/手机/并排），独立首页加 ?app=1#home。重启：在工程目录设置 PREVIEW_PORT=4215，再 node design_preview/serve.cjs。Node只作本地静态文件服务；页面为HTML/CSS/原生JS。新功能未导出离线单HTML、ZIP或APK，deliveries下旧Stage3D交付不是本轮交付。

测试：8项数据检查、27项浏览器主流程、5项边界流程通过（共40项）；JS语法检查通过。覆盖1440×900、390×844、360×740、430×932、390×560、844×390，以及工作台真实iframe 1440×900/390×844。自动计时完成用Playwright虚拟时钟；保存失败为隔离测试页注入，不改生产存储。浏览器无未捕获JS错误、未请求外部服务；模型原有Three.Clock/PCFSoftShadowMap弃用警告仍存在。测试先遇到脚本会话初始化问题，修正测试后主流程27/27，旧失败日志保留。未进行真实Android/iOS/WebView/移动GPU或Flutter测试/构建，不将浏览器通过算作真机验收。

证据：output/stage4_v1.0/{data-tests,browser,edges}.json、browser-final.log、edges.log及截图；docs/STAGE4.md提供验收路径；CHANGELOG.md记录变更。Stage4 HTML使用Design System原有token，没有新引入UI框架。

停止点：当前只交付Stage4 HTML原型，等待用户确认本轮HTML与Design System后，再按明确授权实施Stage4 Flutter；不进入Stage5、不接真实服务。本轮更新两份PROJECT_CONTEXT并停止。
`;
prepend('PROJECT_CONTEXT.md',context);prepend('../PROJECT_CONTEXT.md',context);
prepend('AGENTS.md','# 当前执行规则补充 · stage4_v1.0 HTML\n\n每轮先读PROJECT_CONTEXT.md。当前Stage4仅HTML闭环已实现/验证，待用户视觉确认；Flutter仍stage3D_v1.1/0.4.1+14。用户本轮明确要求确认新HTML后才迁移Flutter，优先于下方历史“同功能同时改Flutter”规则。先存档后修改；下轮先冻结当前stage4_v1.0完整成果，禁止覆盖archive/project_v1.5。未获确认不得进入Stage4 Flutter或Stage5。');
prepend('CHANGELOG.md',`# stage4_v1.0 · 2026-12-09 · HTML刷牙与检测演示闭环

- 修改 design_preview/app.js、index.html；新增stage4-data.js、stage4.css：刷牙计时/清洁进度、六步检测、Mock草稿、3D与牙位详情、显式保存、刷新后成员档案查看，失败重试与取消隔离。
- 新记录保留全部指定字段，区分null与0，分档与均值仅基于已观测数据。档案/报告日期范围使用实际当前日期，不改历史样例日期。
- 更新两份PROJECT_CONTEXT、AGENTS、design_preview/README、docs/3d_asset_inventory；新增docs/STAGE4、tools/verify-stage4-{data,browser,edges}及本轮实现/整理脚本。
- 数据8/8、浏览器27/27、边界5/5通过；六尺寸布局及双预览内部尺寸通过。未捕获JS错误0；既有Three.js弃用警告保留。原生/Flutter未测未构建。
- 修改前完整快照archive/project_v1.5/，242文件+根上下文SHA回读；当前stage4_v1.0仅HTML，待用户确认后迁移Flutter。`);
prepend('design_preview/README.md','# 当前HTML · stage4_v1.0\n\n本地演示：首页→开始刷牙→开始/暂停/结束→六步检测→结果→保存演示记录→档案查看。未保存草稿刷新丢失，已保存记录保留在当前浏览器origin。电脑/手机/并排预览使用index.html；设置PREVIEW_PORT=4215后运行node design_preview/serve.cjs。\n\n详见../docs/STAGE4.md。当前无新版离线HTML/ZIP/APK；下列Stage3D文件仅为历史交付。');
prepend('docs/3d_asset_inventory.md','# Stage4 HTML资产核对 · 2026-12-09\n\n用户指定牙齿HTML、DentalVista与牙刷原目录本轮可访问，原件未改。继续使用既有局部3D适配器与工程模型：成人HTML SHA256 d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1；乳牙HTML SHA256 37d8ce11b402e1b575bd6cac8c29f923f6c9c9eb1961775d2b48d5dcf03f7644。与存档逐字节一致，运行只用相对路径。本轮不新增资源/许可、不改模型源码；Stage4结果将同一Mock草稿交给既有Bridge，浏览器验证通过，原生未测。');
fs.writeFileSync('docs/STAGE4.md',context+`
## 用户验收操作

1. 打开上述预览，选择手机或电脑；首页点击“开始刷牙”。核对成员、V6设备、模式、计时和Demo标识。
2. 开始、暂停、继续；可提前结束或等待两分钟。依次通过设备检查、采集演示、筛选演示、分析动画、加载Mock、查看结果。
3. 查看覆盖率、分布、3D和牙位表。点击未观测牙位及0%牙位，对比两者语义。
4. 点击保存；进入档案，刷新，查看最新详情。切换成员，确认记录不串用。
5. 确认新HTML/Design System的视觉及交互后，再安排Flutter迁移。本轮不将HTML开发侧验收当用户签收。
`);
fs.writeFileSync(out+'summary.json',JSON.stringify({version:'stage4_v1.0',scope:'HTML only; Flutter pending user confirmation',date:'2026-12-09 Asia/Shanghai',archive:'archive/project_v1.5',archivedProjectFiles:frozen.length,tests:tests.map(t=>({passed:t.results.filter(r=>r.pass).length,total:t.results.length})),warnings:[...new Set(tests.flatMap(t=>t.warnings||[]))],notTested:['Android/iOS native','Flutter','mobile GPU','new exports'],changedExistingCode:changed},null,2));
console.log('Stage4 docs and summary written; archive verified');
