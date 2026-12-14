# 当前交接 · stage4_v1.0 HTML · 2026-12-09（Asia/Shanghai）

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

## 用户验收操作

1. 打开上述预览，选择手机或电脑；首页点击“开始刷牙”。核对成员、V6设备、模式、计时和Demo标识。
2. 开始、暂停、继续；可提前结束或等待两分钟。依次通过设备检查、采集演示、筛选演示、分析动画、加载Mock、查看结果。
3. 查看覆盖率、分布、3D和牙位表。点击未观测牙位及0%牙位，对比两者语义。
4. 点击保存；进入档案，刷新，查看最新详情。切换成员，确认记录不串用。
5. 确认新HTML/Design System的视觉及交互后，再安排Flutter迁移。本轮不将HTML开发侧验收当用户签收。
