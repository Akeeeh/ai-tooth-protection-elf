接手前先查阅[项目交接与修改指南](docs/PROJECT_HANDOFF.md)，核对当前代码和外部模型依赖。

# 迭代维护 · HTML stage6_v1.25 · 2026-12-22

先读 PROJECT_CONTEXT.md 最新段与 docs/DEVELOPMENT.md 对应模块索引。“我的”、三项导航、设备和设置见该文档 v1.25 表。修改前在独立分支完整存档到唯一 archive/<原版本标签>/ 并逐项回读 SHA256。默认验证后推独立分支并建或更新指向 main 的 PR，仅本地任务不推送，合并和上线需当次明确授权。

# 迭代维护 · HTML stage6_v1.24 · 2026-12-22

牙齿健康页的口腔助手、健康历史卡和 #coverage 入口见 docs/DEVELOPMENT.md 健康页索引；周/月统计沿用 Stage5Data，并按成员及当前牙列过滤。维护源码为 design_preview/health-history.js/.css，助手沿用本地 Mock 会话。继续先完整存档并核验，默认验证后推独立分支、建指向 main 的 PR，合并及上线需当次明确授权。

先读 PROJECT_CONTEXT.md 最新段落和 docs/DEVELOPMENT.md 牙刷页五卡、日历与牙齿健康页索引。五卡首页已验收，旧首页卡片映射及下方发布指令属于历史记录。默认维护 HTML，保留 Flutter stage6_v2.0 和冻结交付。映射变化时同步更新索引。

修改前核对 main，保留本地工作，在独立分支操作。将完整受控文件和有关未提交内容保存到唯一的 archive/<基线标签>/，排除旧快照、缓存、密钥和个人数据。生成 ARCHIVE_MANIFEST.md 与 SHA256SUMS.txt，逐项回读一致后再改。更新两份交接和变更记录。仅本地任务不推送，常规同步在验证后推送独立分支并创建或更新指向 main 的 PR。合并与上线需要当次明确指令。

---

# HTML 在线原型部署 · 2026-12-19

用户明确要求在仓库主页添加可直接打开的预览网页，授权本轮 GitHub Pages 公网发布和首页链接。新增 Actions 工作流、静态构建脚本、根地址跳转及 docs/ONLINE_PREVIEW.md；README 提供自适应与并排预览入口。仅发布 design_preview/、assets/ 与根入口；构建时将本地 APK 链接转换为现有 Release 链接，不改冻结 APK。业务版本仍 HTML stage6_v1.4 / Flutter stage6_v2.0。牙刷资源公开分发授权待确认的说明保留。

修改前 archive/before-pages-20261219/396 个 Git 跟踪文件逐项 SHA256 核验。项目子路径下浏览器专项 7 项通过，无页面异常或资源失败；上线后的结果以最终在线检查为准。历史“不自动部署公网”不限制本轮明确要求。本轮不重建 Flutter/APK、不推进业务阶段；真机限制保留。

---


# GitHub 公开主页整理 · 2026-12-17

用户明确要求公开全部自有仓库，并整理项目首页与个人主页。本轮授权更新 main 的展示文档及 GitHub 简介、Topics；此前“保持私有/不自动推送”仅描述历史任务。本仓库现为 public。

首页精简下载、截图、运行与能力说明，详细开发约定移至 docs/DEVELOPMENT.md；三个项目互链，明确训练模型尚未接入应用。牙刷模型公开分发授权待确认，不新增统一许可证。业务版本仍为 HTML stage6_v1.4、Flutter stage6_v2.0 / 0.6.0+20；不改源码、不重建 APK、不覆盖既有 Release。本轮仅校验文档路径、版本链接与远端写入，未重跑产品功能测试；真机验收仍待完成。

修改前已在本机 archive/project_v1.19-before-public-homepage-20261217/ 保存 395 个 Git 跟踪文件并逐项核对 SHA256；另在 F:/GPTworkplace/github-homepage-20261217/before/ 保存四仓库原 README。个人简介采用用户要求的简洁风格，不列“正在学习”的内容。

---

# 当前GitHub交付 · project_v1.19 / stage6_v2.0

2026-12-17 22:20:05 +08:00。用户明确要求把最新版文件部署到其GitHub，授权本轮提交/推送main并创建新私有Demo Release stage6_v2.0；历史“不自动推送/未更新远端”仅描述当时状态，不限制本次明确授权。目标Akeeeh/ai-tooth-protection-elf保持private。改前archive/project_v1.18/共601份SHA回读一致，历史档/Stage7附件不覆盖。

本轮发布范围：当前HTMLstage6_v1.4、Flutterstage6_v2.0/App0.6.0+20源码/锁文件/测试/资源/许可/交接，及Release APK、完整源码与证据ZIP、SHA256和PACKAGE_VERIFICATION.json。README提供新版下载入口；新增仓库内打开护牙精灵.cmd及tools/open-preview.ps1，解压可启动本地服务。不是公网网站或商店发布。SDK/依赖缓存、archive/output大目录、机器配置和签名私钥不进入Git。

业务代码与冻结APK不重建，本轮不重跑功能测试；沿用12月15日57 Flutter/3定向/19实际FlutterWeb/75页PDF/18APK资产证据，12月17日路径/依赖/访问核对另见上一节。手机安装/升级/性能/键盘/打印分享仍待验收。远端提交及附件哈希最终核验见output/github/stage6_v2.0/，发布过程成功后以GitHub实际记录为准。完成发布与核验后停止，不开发下一阶段。

---

# 当前规则 · stage6_v2.0 / App 0.6.0+20

先读PROJECT_CONTEXT.md及docs/STAGE6_NATIVE.md。用户本轮明确确认stage6_v1.4网页/Design System并授权迁移，原生Stage6/全站gen-l10n/近期UI已迁移并交付；历史“暂不迁移/待HTML确认”不适用于本轮授权。改前完整基线archive/project_v1.17/496份；project_v1.16/492份因旧.gitignore漏报告源码，已保留并在独立新档补全核验，详见恢复证据。下一次编辑前先完整冻结当前stage6_v2.0（包括lib/features/archive/及新字体/许可），不覆盖历史档/包。新包deliveries/stage6_v2.0/只读。57 Flutter/3定向/19实际Web/75页DartPDF/18APK资源与同证书检查通过，不扩张为真机结果。adb无设备，真机升级/键盘/WebView/性能/打印分享仍待验收。只模型用WebView；保留Mock、null/0、成员隔离与原资源路径。未提交/推送/更新远端Release；交接后停止，不自动开发下一阶段。

---

# 当前规则 · project_v1.16 / HTML stage6_v1.4

先读PROJECT_CONTEXT.md。本轮按用户要求复位图标实心、移除三句成人/首页文案；儿童原说明保留。复位SVG与四个模型操作图标均为实心例外，原路径不改；其余图标沿用线性。改前archive/project_v1.15/474份SHA核验，下一轮先冻结project_v1.16。本轮8组中英双端定向复核及复位/儿童检查通过，不冒称重跑旧246项。Flutter/APK仍0.5.3+19，HTML/Design System待确认，不自动迁移/构建/推送/发布；交接后停止。

---

# 当前规则 · project_v1.15 / HTML stage6_v1.3

先读PROJECT_CONTEXT.md。用户本轮三图反馈仅授权HTML UI调整：固定顶部留白/桌面助手卡吸顶、四个模型操作图标恢复原实心SVG、共享care-select列表。原select隐藏但value/input/change保留；新选择交互使用可见combobox，勿用旧原生弹层或强制隐藏控件冒称UI验收。字体仍由typography.css唯一管理，dental-action-icon为用户明确要求的实心例外，其余线性规则保留。修改前archive/project_v1.14/429份SHA一致；下轮先冻结当前project_v1.15。最新专项49+全站197通过，详见docs/STAGE6_UI_v1.3.md；旧550/PDF不算本轮。Flutter仍0.5.3+19；当前HTML/Design System待确认，真机未验收，不自动迁移/推送/发布，交接后停止。

---

# 当前规则 · project_v1.14 / HTML stage6_v1.2

先读 PROJECT_CONTEXT.md。用户明确选择“先复核 HTML，暂不迁移 Flutter”。本轮完成助手/双语 HTML 复核与深绿通知白字修正；Flutter 仍 stage5_v2.3 / 0.5.3+19。HTML / Design System 待明确确认，不得将此轮测试或复核当作 Flutter 迁移授权。改前 archive/project_v1.13/376 文件 SHA 一致；下轮先冻结当前 project_v1.14，不复用历史标签。新证据 output/stage6-review-20261214/，摘要 docs/verification/stage6_v1.2/summary.json；历史测试/交付只读。gen-l10n 550 项仅独立目录生成，未接正式 Flutter。不得声称原生 Stage6 或真机已完成；更新交接后停止，不自动推送/发布。

---

# 当前规则 · project_v1.13 · 两个下载直链

先读PROJECT_CONTEXT.md。用户要求HTML原型ZIP与APK各有明显直链，README已分别指向冻结Stage7附件；ZIP明确含源码/模型/证据，不是新在线站点。127.0.0.1只以代码展示，启动Node后才可用。改前archive/project_v1.12/374文件SHA核验；下轮冻结project_v1.13，不复用旧标签。不改产品/附件/私有权限，不自动部署公网。只做文档校验，不冒称新产品测试；原生Stage6与真机限制仍有效，交接后停止。

---

# 当前规则 · project_v1.12 · GitHub首页文档

先读PROJECT_CONTEXT.md。README面向协作者重写，旧原文在docs/history/README_before_project_v1.12.md；四张docs/images/readme/截图为Stage7真实页面原件副本，Flutter图仅是Web开发检查，不称真机。改前archive/project_v1.11/369文件SHA核验；下一轮冻结当前project_v1.12。仅文档同步main，业务与Stage7 Release不变，不重跑或冒称新产品测试；原生Stage6/最新视觉/真机限制继续有效。保持GitHub私有；交接后停止。

---

# 当前规则 · project_v1.11 · GitHub私有备份完成

先读PROJECT_CONTEXT.md和docs/GITHUB.md。用户明确授权本轮GitHub上传，已建Akeeeh/ai-tooth-protection-elf私有仓库、main源码及Stage7 Demo Release；此前“不自动提交/推送”不限制此次明确请求。后续不得据此自动公开或发布新业务。local master跟踪origin/main；不要强制推送、改写历史或上传archive/output/SDK/密钥。模型/源码按.gitattributes保留字节，旧Stage7交付和存档只读。下一轮改前冻结当前project_v1.11。业务与未验收状态仍见Stage7交接；本轮未重跑产品测试。交接后停止。

---

# 当前规则 · stage7_v1.0 · 回归交付后停止

先读PROJECT_CONTEXT.md及docs/STAGE7.md。本轮用户指定Stage7整合回归已完成；HTMLstage6_v1.1，Flutter业务stage5_v2.3/App0.5.3+19，Stage6原生/全站英文/当前字体仍未迁移，最新HTML/Design System待确认，真机未验收。下方旧“禁止进入Stage7”只适用于历史轮次，不覆盖用户本轮明确授权。下一轮改前完整冻结当前stage7_v1.0并核验；禁止复用archive/project_v1.10/或覆盖deliveries/stage7_v1.0/。测试用TEST_ARTIFACT_DIR隔离输出，勿写回历史版本证据。不得把560/46/14/75页等开发结果扩张成真机、全功能或医学验收。交接后停止，不自动迁移或发布。

---

# 当前规则 · stage6_v1.1 · 字体统一

先读PROJECT_CONTEXT.md。本轮仅HTML字体/图标样式统一，文案/结构/业务不改；唯一令牌design_preview/typography.css最后加载。字体与大小映射见docs/TYPOGRAPHY.md，禁止新加独立字号/字体族/行高/字重值；8组件CSS共403声明已引用令牌。改前archive/stage6_v1.0/374文件SHA核验，后续先冻结stage6_v1.1。296检查通过，最新视觉待用户复核；Flutter/APK仍stage5_v2.3/0.5.3+19，不自动迁移或下一阶段。交接后停止。

---

# 当前规则 · stage6_v1.0 · HTML待确认

先读PROJECT_CONTEXT.md。本轮用户授权Stage6 HTML助手与双语；当前网页stage6_v1.0，Flutter/APK仍stage5_v2.3/0.5.3+19。HTML/Design System待本轮确认，确认后再迁移Dart AssistantService/gen-l10n；550项ARB仅在独立验证目录实际生成，非原生全站接入。改前archive/project_v1.9/363文件SHA核验；历史不可覆盖，下轮先冻结stage6_v1.0。服务12/主Chrome197/补充14/报告12通过，真机未测。交接后停止，不自动迁移或进入Stage7。下方旧规则保留，当前以本节和用户新指令为准。

---

# 当前规则 · stage5_v2.3 / 0.5.3+19

先读PROJECT_CONTEXT.md。五按钮同排/阴影/按压已按用户要求网页/APK同步；网页截图为12项会话缓存，APK仍原私有仓库，禁止混称。改前archive/stage5_v2.2/337文件SHA核验，最终APK只读；下轮先冻结stage5_v2.3。45Flutter/17浏览器通过，真机验收待完成，交接后停止。

---

以下为此前交接原文（完整保留）：

# 当前规则 · stage5_v2.2 / App0.5.2+18

先读PROJECT_CONTEXT.md。本轮只修订适应尺寸图标和查看截图文案，数据/模型不变；改前archive/stage5_v2.1/336文件SHA核验。最终APK在deliveries/stage5_v2.2/只读，下轮改前冻结stage5_v2.2，不覆盖历史。44回归通过，真机验收仍待完成，交接后停止。

---

以下为此前版本原文（完整保留）：

# 当前执行规则 · stage5_v2.1 / App0.5.1+17

先读PROJECT_CONTEXT.md。用户2026-12-11确认stage5_v1.3网页/Design System并授权迁移，最终原生Stage5与必要Stage4闭环已交付；补丁全局清草稿/报告跟随成员/未知牙列保留原数值，44测试通过。修改前stage5_v2.0已冻结441文件，最终APK在deliveries/stage5_v2.1/只读；下轮先冻结stage5_v2.1，不覆写旧包。手机验收待完成，交接后停止，不自动进入Stage6/7。

---

以下为此前版本原文，完整保留；当前状态以上文为准：

# 当前执行规则 · stage5_v2.0 原生迁移交付

先读PROJECT_CONTEXT.md。用户已于2026-12-11确认当前stage5_v1.3网页及其Design System并明确要求迁移APK，本轮完成stage5_v2.0 / App0.5.0+16，包含Stage4必要数据闭环与Stage5原生档案/趋势/pdf+printing及三图。旧“仅允许按钮同步/HTML未确认”只适用于其历史轮次，不限制已获新授权工作。

修改前archive/project_v1.8/320文件SHA核验；新APKdeliveries/stage5_v2.0/只读，下一轮改前冻结新标签stage5_v2.0，禁止复用旧存档。schema3兼容1/2；未知不补零、历史日期不挪到今天、12/24分档与HTML一致、网页/原生仓储仍独立。原模型与牙刷查看器只读，报告脚本仅局部适配。最新41测试/11模型采集/75页PDF与签名资产校验见当前交接；adb无设备，手机系统对话框/性能未验收。交接后停止，不自动进入Stage6/7。

---

以下为此前交接原文，完整保留供版本追溯；当前状态以上文为准：

# 当前执行规则 · stage5_v1.3 · 网页/APK按钮同步

先读PROJECT_CONTEXT.md。用户明确要求新截图SVG、三图缩小居中，并同步网页/可下载APK，已实现。当前HTML与UI补丁stage5_v1.3，App0.4.2+15；同步范围为模型三操作按钮，其余Flutter业务仍原stage3D_v1.1基线，不称Stage4/5整体迁移完成。用户本次授权支持这三个按钮的Flutter更新与APK构建，不代替其他功能的HTML视觉验收。

改前archive/stage5_v1.2/281文件SHA核验。交付deliveries/stage5_v1.3/只读，禁止覆写APK；后续修改先冻结当前stage5_v1.3。SDK已恢复于output/toolchain/flutter-sdk-3.24.5/flutter，PUB_CACHE为output/pub-cache，使用--no-version-check避免旧SDK远程更新；工具/构建缓存不纳入源码快照。交接后停止，目标手机验收待用户。

---

以下为历史记录；当前状态以上文为准。

# 当前执行规则 · stage5_v1.2 图标修订

先读PROJECT_CONTEXT.md。当前HTMLstage5_v1.2，仅将牙齿模型下方截图/清除/恢复三个文字按钮替换为SVG。按钮事件与可访问名称保留；相机按用户PNG重绘，其余两份来自用户SVG。报告内容仍v1.1，Flutter仍stage3D_v1.1/0.4.1+14。

改前完整快照archive/stage5_v1.1/316文件SHA核验；下一轮改前冻结stage5_v1.2，不覆盖历史。用户本轮只要求网页原型，不据此迁移Flutter或修改模型/报告。交接后停止。

---

以下为历史记录；当前状态以上文为准。

# 当前执行规则 · stage5_v1.1 HTML报告

每轮先读PROJECT_CONTEXT.md。用户本轮要求先存档当前网页/模型/报告，再新增正前/左前60°/右前60°三张报告模型截图，已在HTML实现并验证。当前HTMLstage5_v1.1；Flutter仍stage3D_v1.1/0.4.1+14。基线archive/stage5_v1.0/共305份SHA核验文件，含PDF/模型/验证证据，只读保留。

报告截图用所选范围最新记录自身的牙列和数据；空记录不造图，未知/0不可从默认牙色混同；等待模型ready与PNG解码，成功后打印。正/左/右按模型自身方向0/+60/-60度。原模型及现有交互不改，截图只是报告插图，不用于替代可操作3D。后续改前先冻结当前stage5_v1.1（不得覆盖旧档），更新交接后停止。未经HTML/Design System确认不迁移Flutter。

---

以下为历史记录；当前状态以上文为准。

# 当前执行规则 · stage5_v1.0 HTML

每轮先读PROJECT_CONTEXT.md。用户本轮已明确授权Stage5，按最新用户规则先实现HTML；Stage5 HTML档案、趋势与客观报告完成开发验证，待视觉确认。Flutter保持stage3D_v1.1/0.4.1+14，fl_chart/pdf/printing均待HTML确认后实施，禁止把浏览器PDF说成Flutter成果。

下一轮改前先冻结当前stage5_v1.0新标签，禁止覆盖既有archive。恢复旧基线用archive/project_v1.7/，其为原project_v1.6快照补全（307文件），细节见docs/STAGE5.md。只做已授权阶段，更新交接后停止。历史Stage4禁止进入Stage5的记录由本轮明确Stage5任务替代，不代表用户已确认HTML或允许Flutter迁移。

---

以下为历史记录；当前状态以上文为准。

# 当前执行规则补充 · stage4_v1.0 HTML

每轮先读PROJECT_CONTEXT.md。当前Stage4仅HTML闭环已实现/验证，待用户视觉确认；Flutter仍stage3D_v1.1/0.4.1+14。用户本轮明确要求确认新HTML后才迁移Flutter，优先于下方历史“同功能同时改Flutter”规则。先存档后修改；下轮先冻结当前stage4_v1.0完整成果，禁止覆盖archive/project_v1.5。未获确认不得进入Stage4 Flutter或Stage5。

---
以下为历史记录，当前状态以上文为准。

# 当前执行规则 · stage3D_v1.1

每轮先读PROJECT_CONTEXT.md。该文件是独立完整交接，无需重读历史聊天；最新版本stage3D_v1.1/0.4.1+14，当前Stage3D开发侧实现与验证见docs/STAGE3D_v1.1.md，Mate70真机复验/最新视觉待确认。交接后停止，不自动开发下一阶段。

- 每次修改前先完整冻结当前可用版本到archive/<当前标签>/，保留源文件、配置、关联资源、许可和正式交接；建立ARCHIVE_MANIFEST与SHA清单并实际读取核验，失败即停改。历史存档/交付禁止覆盖、重命名或删除。新工作在工作副本增量编号，完成后更新CHANGELOG、PROJECT_CONTEXT和资产清单。下一轮基线为stage3D_v1.1。
- 同功能/同数据同时修改HTML电脑、手机与Flutter；必检1440×900、390×844、360–430px、短屏/横屏，iframe内部尺寸标签必须真实，按约束适配布局。当前网页用index.html，旧stage3c.html仅历史专项页。导出分享/离线后须分别实际验证。
- Flutter负责页面/导航/成员/Repository，只模型区域WebView；不得整HTML包App，不接线上DentalVista或用图片/视频伪装3D。原牙齿单文件本地运行，ready后调用；窗口变化resize、截图同步取回、重载恢复业务状态。儿童为约3岁完整20乳牙局部3D，成人32恒牙；按用户最新规则：年龄<12自动乳牙，>=12自动恒牙，不提供健康页牙列选择；此为教学展示策略，不推断真实牙列，不改历史记录，不支持混合牙列。记录/截图按成员、牙列、记录隔离，历史不明确牙列保留待核实。
- 外部原资源及工程原GLB只读；运行牙刷使用assembled-runtime.glb。两份牙刷查看器仅fetch相对路径不同，逻辑须同步；共用用户SVG填充路径，勿重新拼接复位圆弧/箭头。代码运行时只用相对资源路径。保留MIT及资源版权说明。
- Demo/模拟标记、未知/0/不支持牙位分开、0–100业务值仅在边界除100。模型Shader不是实测面积或临床诊断，助手不替代专业检查。
- 不使用浏览器通过冒充真机性能验收，不虚构帧率/内存/根因。桌面性能对比仅适用该桌面环境；目标Mate70/HarmonyOS4.3.0仍待复验。具体证据与下一步见PROJECT_CONTEXT及docs/ANDROID_PERFORMANCE_ISSUES.md。
- 原有大量未提交工作保留，不自动提交/推送；不重跑历史apply/prepare/finalize脚本覆盖当前成果。

- Native兼容性探测禁止在实际展示canvas上调用getContext；牙刷异步GLB返回后必须由自身WebGL1渲染器独占初始化，牙齿由自己的WebGL2渲染器初始化。以真实ready/error判定加载，不用类型检测替代模型就绪。
