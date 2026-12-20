# HTML stage6_v1.9 · 五卡首页已验收 · 2026-12-20

本次更新覆盖 HTML 首页。刷牙和模拟检测入口在牙刷主卡内，重点护理区域按当前成员最新记录展示，牙列不符时隐藏区域名和上下牙弓。详见[开发索引](DEVELOPMENT.md)与[设计规范](../design_preview/DESIGN_SYSTEM.md)。Flutter stage6_v2.0 仍对应下方历史迁移基线 stage6_v1.4。

---

# 当前Stage6 · 已确认并完成原生迁移 / stage6_v2.0

2026-12-15，用户明确确认当前HTML stage6_v1.4和Design System并授权迁移到APK。本轮已完成Flutter Mock助手、正式gen-l10n 821对资源、字体及后续UI调整；App0.6.0+20已冻结，手机验收待完成。详见[原生迁移报告](STAGE6_NATIVE.md)、[当前交接](../PROJECT_CONTEXT.md)与[验收摘要](verification/stage6_v2.0/summary.json)。以下原文为各历史轮次状态，不代表当前仍待迁移。

---

# 当前HTML · stage6_v1.4 / project_v1.16

2026-12-15。按用户要求将牙齿复位图标改实心，并移除三句成人/首页说明。改前archive/project_v1.15/474份SHA校验；本轮首页/健康×中英×电脑/手机8组定向检查通过，复位可点击、儿童说明保留。证据见[summary.json](verification/stage6_v1.4/summary.json)。未重跑上一版246项、Flutter/gen-l10n/PDF/构建，Flutter/APK仍0.5.3+19；HTML/Design System仍待确认，交接后停止。

---

# Stage6当前HTML · stage6_v1.3 / project_v1.15

2026-12-14。按用户三图反馈调整顶部滚动间距、四个模型操作实心图标、全站单选展开列表；最新源码/设计/测试说明见[STAGE6_UI_v1.3.md](STAGE6_UI_v1.3.md)。修改前archive/project_v1.14/429份完整文件SHA回读一致。

本轮实际49项专项+197项全站中英/助手回归通过；覆盖电脑/手机/360–430/短横屏与列表键盘/值/报告/模型/工作台联动。没有重新gen-l10n、生成PDF或运行Flutter/构建APK。正式Flutter仍stage5_v2.3/0.5.3+19，当前HTML/Design System等待明确确认；用户先前“暂不迁移Flutter”继续有效。更新交接后停止。

---

# Stage 6 复核 · stage6_v1.2 / project_v1.14

2026-12-14 21:18:15 +08:00。用户明确选择先复核 HTML、暂不迁移 Flutter；当前原生仍 stage5_v2.3 / App0.5.3+19，不能将本轮记为原生 Stage6 完成。

修改前 archive/project_v1.13/376份完整文件复制回读SHA256一致。发现并修正 typography.css 中深绿 .toast 的灰字覆盖：复用 --text-on-dark 白字；index.html 的 revision/资源缓存标签递增为 stage6_v1.2。业务、词条、模型、依赖未改。

| 本轮实际执行 | 结果 | 范围 |
| --- | --- | --- |
| Mock服务 | 12/12 | 成人/儿童、未知/0、空记录、非诊断边界、取消、重复发送、迟到回复隔离、重试、清空 |
| 主Chrome | 197/197 | 17页中英×1440×900/390×844/360×740/430×932，助手另测短屏/横屏；语言不丢成员/设备/历史/草稿与原输入；加载/重试/常驻免责声明 |
| 补充Chrome | 14/14 | 检测流程、草稿、弹窗、乳牙教学、会话清空、工作台实际内尺寸与单次语言同步 |
| HTML报告 | 12/12 | 跟随/独立语言、三张实际960×720模型PNG、未知与免责声明、空记录、仓储不变、实际PDF生成 |
| 独立gen-l10n | 550项，缺译0 | key/占位符一致，生成zh/en三份Dart类；正式Flutter仅旧4项，未接入 |
| CSS修正后定向核验 | 4组中英双端 | 实际白色通知文字、无横向溢出；另补拍儿童英文Mock回复 |

行为回归先在v1.1完成，随后仅改通知文字与缓存标签，最后执行相关颜色/截图核验；未重复跑全部业务套件。新证据 output/stage6-review-20261214/，截图 output/playwright/stage6-review-20261214/，摘要 [summary.json](verification/stage6_v1.2/summary.json)。本轮已查看稳定后的成人手机/电脑、通知、儿童回复及报告截图；不代表用户视觉签收或17页逐项人工签收。

中文浏览器PDF630894 bytes/5页，英文615900 bytes/5页。生成于色彩修正前，通知打印时隐藏；报告代码/打印样式未改。没有全PDF逐页字体/边界审计，不是Flutter pdf/printing或系统打印分享验收。无页面未捕获异常、无外部API请求；保留原Three.js弃用警告。首次浏览器沙盒crashpad失败后获准使用隔离本机Chrome；首次gen-l10n受AppData写入限制，改为本轮目录内进程级APPDATA及抑制分析后成功，未改变全局设置。

预览：http://127.0.0.1:4222/design_preview/index.html?rev=stage6_v1.2#assistant ，独立页加 &app=1。本机静态服务已HTTP200验证，不是公网；重启设置PREVIEW_PORT=4222并运行node design_preview/serve.cjs。

**停止点：HTML与Design System待明确确认，用户已选择暂不迁移Flutter。** 后续原生待独立Dart AssistantService、异步成员会话/成人儿童模板、全站gen-l10n及Dart PDF绑定与状态保持。未构建新APK、未改冻结Stage7 ZIP/APK、未推送；真机/键盘/WebView/性能/打印分享未验收。本轮交接完成后停止。下方历史报告保留原日期解释。

---

# Stage 6 · stage6_v1.0 · HTML 口腔助手与国际化

2026-12-13。当前有效网页为 **stage6_v1.0**；Flutter 和可下载 APK 仍为 **stage5_v2.3 / 0.5.3+19**。本轮完成 HTML 开发侧检查，**等待本轮 HTML / Design System 明确确认后再迁移 Flutter**，不进入 Stage7。历史设计确认不冒充本轮新聊天流程与全站双语的验收。

## 追溯与入口

- 改前存档：`archive/project_v1.9/`，363 份文件保留原目录，逐项复制并回读 SHA256 一致。包含全套源文件/配置/关联资源/许可/正式文档、旧 APK 与最近证据；工作区交接另存 `WORKSPACE_PROJECT_CONTEXT.md`。清单为 `ARCHIVE_MANIFEST.md` 和 `SHA256SUMS.txt`。排除依赖、SDK、构建缓存及旧存档，原始资源只读。
- 工作台：<http://127.0.0.1:4221/design_preview/index.html?rev=stage6_v1.0#assistant>。
- 独立聊天：<http://127.0.0.1:4221/design_preview/index.html?app=1&rev=stage6_v1.0#assistant>。
- 工作台支持电脑/手机/并排，内部实际 1440×900 和 390×844；手机可选 360、390、430 宽度及横屏。
- 服务由 `design_preview/serve.cjs` 提供，监听本机 127.0.0.1:4221；它不是手机可直接访问的局域网或公网地址。需重启时在工程根设置 `PREVIEW_PORT=4221` 后执行 `node design_preview/serve.cjs`。
- 下载入口明确标记为**上一版 Stage5 APK**，没有 Stage6 新包。旧交付和 archive 不覆盖；下轮修改前冻结当前 `stage6_v1.0` 到新目录。

## HTML 助手

`assistant-service.js` 提供独立异步 `AssistantService.reply(request,{signal})` 接口；`MockAssistantService` 只等待本地计时并返回模板 key、参数和 intent，没有 fetch、后端或模型 API。`assistant-view.js` 负责气泡、输入/发送、四个快捷问题、当前成员上下文、加载、错误重试和清空确认；`AssistantSession` 负责请求与会话。

请求上下文来自当前成员的已有本地演示记录：memberId/name/age、记录数、最近日期、有效牙位/模板总数、有效均值。它不会读取另一位成员或未保存的检测草稿。记录问题回放这些演示数值，不能据此产生诊断。未观测不补零；没有记录不生成覆盖率。模板支持菌斑指标、未知与0、演示记录、刷头提醒、个人症状边界和兜底；“再解释”只重复已有 intent，不代表多轮推理。

- 成人与儿童话术按成员年龄 `<18` 区分；这是语言风格。牙齿模型的 `<12` 教学展示策略沿用前版，两个阈值用途不同。
- 聊天/输入草稿按 memberId 在当前页面会话内隔离；切回恢复，刷新清空。切成员会 abort 等待任务，并用 generation 拒绝迟到回复；原成员可重试取消的请求。
- 请求期间禁用重复发送和快捷问题；空白不能发送；输入最多300个 UTF-16字符单位，Enter发送，Shift+Enter换行，输入法组合中不误发送。
- 失败保留输入消息，重试不重复插入；清空只影响当前成员的对话/草稿。助手消息保留最多80条，避免会话无限增长。
- 用户输入作为纯文本转义。切语言保留原始用户输入，模板回复以 key/args 重新渲染；等待中的请求及上下文不因换语言重建。
- 免责声明常驻：“仅供参考，不替代专业牙医检查”。当前是 Mock 预设回复，不是实时 AI、诊断或用药服务；所有助手回复明确 Demo。

## 国际化与 gen-l10n 边界

`stage6-messages.js` 为新界面的语义资源及旧页面的集中短语资源；`stage6-report-messages.js` 从既有报告翻译对生成。`stage6-i18n.js` 只翻译文本节点/可访问名称/placeholder/alt，不改 form value、memberId、设备标识、枚举、业务数值或仓储。旧页面保留原结构，通过集中资源适配；新助手显式使用 `t(key,args)`。

覆盖17路由、导航/按钮、弹窗、提醒、检测六步和结果、牙位详情、模型加载/失败提示、聊天及报告。外部模型几何/原单文件不改；牙位英文名直接取已有模型 entry.name.en。姓名、用户输入、设备ID、资源路径、许可法律原文保留原样。儿童继续用已经验证的独立20乳牙教学资源，不把成人32恒牙称为儿童真实牙列。

语言偏好单独存于 `tooth_elf_language_v1`；不替换成员、连接、刷牙模式、历史或检测草稿。存储偏好失败时仍切换本次界面并如实提醒。工作台单次切换以同源 postMessage 同步两预览。独立页有常驻语言快捷键和语言设置页。报告默认跟随界面语言，可单独选中英文。

`tools/export-stage6-l10n.cjs` 输出 `design_preview/l10n/app_zh.arb`、`app_en.arb`：**550项**，其中63项新语义资源、487项旧界面/报告资源，key与占位符集合一致。短语键采用源文SHA前缀，避免重排导致键漂移。迁移时新旧 Flutter 文案需逐处绑定生成类，不能把 HTML 的 DOM 适配器用于 Flutter。

本轮用工程本地 Flutter3.24.5/Dart3.5.4 **实际执行 `gen-l10n`**，在独立 `output/stage6_v1.0/l10n_contract/` 生成 `Stage6Localizations` 及 zh/en Dart 类，`untranslated.json` 为 `{}`。正式 `lib/l10n`、`l10n.yaml`、pubspec 与业务 Dart 未接入新资源，哈希与存档一致；这属于迁移资源准备，**不是原生全站双语已经完成**。

## 开发验证

证据均在 `output/stage6_v1.0/`，截图在 `output/playwright/stage6_v1.0/`。

| 检查 | 结果 | 范围 |
| --- | --- | --- |
| 独立服务 | 12/12 | 双语意图、儿童/成人、无记录、症状边界、abort、重复请求、迟到回复隔离、重试、清空隔离、空白与连续失败时的会话上限 |
| Chrome主回归 | 197/197 | 聊天与语言/输入/原消息/成员/设备/历史保持、转义、取消/错误重试；17页中英各1440×900/390×844/360×740/430×932；助手另含短屏与横屏 |
| 补充流程 | 14/14 | 六步检测/保存及未保存草稿切语言、牙位/截图弹窗、独立乳牙、清空、工作台真实尺寸、单次语言传播与360–430宽度 |
| HTML报告 | 12/12 | 中英跟随、独立语言、三张960×720真实模型PNG、未知/免责声明、空记录不造图、仓储不变、实际PDF生成 |
| ARB/gen-l10n | 550资源、缺译0 | 生成成功，未集成至正式Flutter |

两份实际浏览器 PDF 为 `demo-report-zh.pdf`（768,755 bytes / 5页）、`demo-report-en.pdf`（643,744 bytes / 5页）。验证了PDF头/大小/页对象数量、打印前文本与实际PNG，已查看中英报告打印首屏截图；**没有逐页进行PDF字体/文本提取审计，也不是 Flutter pdf/printing 新输出或系统打印/分享验收**。

真实Chrome未见外部API请求；主/补充流程无未捕获页面错误。原 Three.js 的时钟与阴影弃用警告仍保留，没有为消除警告去修改原模型。静态JS语法通过。

调试过程如实记录：npx首次联网不可达，改用本机已有Playwright CLI；沙盒Chrome crashpad失败，使用获准的本机Chrome检查。补充夹具曾在窄屏等待被设计隐藏的电脑iframe，改为宽屏测内部尺寸。之后确实发现工作台语言事件的 `$`/`$$` 拼接错误，修复并新增单次切换传播与无页面异常断言，最终14项通过。英文初审补齐了单位、分档和各扫描步骤；没有将首轮零遗漏审查扩张为所有后续状态都已测。

## 后续与停止点

请确认本轮 HTML 助手布局、成人/儿童语气、中英文文案和 Design System。确认后下一轮先存档，再迁移 Flutter：独立 Dart `AssistantService`、可取消的成员会话状态、用 `gen-l10n` 绑定全部原生页面/弹窗/通知/助手和 Dart PDF，并验证换语言不重建 Repository/成员/设备。沿用必要的局部模型WebView。

当前未构建Stage6 APK，未测试Android/iOS系统键盘、真实设备/系统打印分享、真实后端或AI。本轮更新交接后停止，不自动进入Flutter迁移或下一阶段。
