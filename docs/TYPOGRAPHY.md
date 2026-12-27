# HTML 全站排版 · type1 · 2026-12-27

本节为当前网页规范，取代下方历史版本中的实心工具图标例外。原生端独立维护。[统一样式表](../design_preview/typography.css) 最后加载。新增组件优先复用语义选择器，局部样式仅引用变量或继承。

| 用途 | 令牌 | 字号 / 字重 / 行高 | 应用 |
|---|---|---|---|
| 主标题 | `--fs-hero` | 48 或 24 / 400 / 1.15 | 每页 h1，打印时仅报告标题。宽度 ≤700px，或宽度 ≤950px 且高度 ≤500px 时用 24px |
| 核心数据 | `--fs-data` | 36 / 700 / 1.15 | 今日次数、统计卡、检测结果、健康历史、日历汇总和报告 |
| 区块标题 | `--fs-section` | 18 / 500 / 1.4 | h2、h3、卡片和弹窗标题。品牌名同档 400 |
| 正文 | `--fs-body` | 14 / 400 / 1.6 | 正文、输入、聊天、报告段落 |
| 导航与按钮 | `--fs-nav`、`--fs-button` | 14、12 / 400 / 1.4 | 导航、按钮标签、工具栏。选中可用 700。可点击卡片中的标题和数据按内容角色取值 |
| 说明 | `--fs-note`、`--fs-caption` | 13、12 / 400 / 1.6 | 提示、图例、辅助标签、次要日期 |
| 底栏 | `--fs-tab` | 11 / 400 或 700 / 1.4 | 手机底部导航，当前项加粗 |

中文、正文英文和普通数字依次使用 PingFang SC、Microsoft YaHei、Noto Sans SC、sans-serif。英文主标题和品牌名使用 Georgia、Noto Serif、serif。浅底正文 #333，说明 #56646e，深底白字。状态色保留。紧凑进度环和悬浮计时使用正文或说明字号加粗，完整统计值用数据档。

界面图标由 `--icon-stroke` 和 `--icon-baseline` 控制。牙模工具栏与复位通过 CSS path 指定中心线，原始 SVG 保留。图表、牙位图、插画及品牌标识独立。按 `node tools/verify-typography.cjs` 检查 CSS。浏览器还应覆盖英文报告标题和打印、缩窄、语言切换及成员切换。

# 原生字体迁移 · stage6_v2.0 / 0.6.0+20

2026-12-15，HTML stage6_v1.4与Design System已获用户确认。Flutter CareTokens已统一48/24主标题、36核心数字、18区块、14正文、12按钮/辅助、13解释、11底栏及1.5px线性导航；英文标题使用打包NotoSerif，中文/正文NotoSansSC，辅助灰#5f6b63。模型四操作图标与复位继续原路径实心例外。新字体许可assets/licenses/NotoSerif-OFL.txt，PDF继续原有离线中文字体/A4表格。真实Flutter中英手机/桌面已查看，最终图标颜色/按钮字号后3项测试通过；手机实机未验收。以下为历史规范记录。

---

# 图标补充 · stage6_v1.4

2026-12-15。用户要求牙齿复位图标也为实心；typography.css的.dental-reset svg/path与.dental-action-icon均fill:currentColor、stroke:none。原路径、28px复位图形/48px按钮及交互保留；其余导航图标继续线性。未改变字体/字号/字重/行高。8组中英双端定向检查通过，改前archive/project_v1.15/。

---

# 字体/图标补充 · stage6_v1.3 · 用户指定实心例外

2026-12-14。图2四枚牙齿模型操作图标恢复原SVG路径填充：typography.css的.dental-action-icon及path为fill:currentColor、stroke:none；从统一线性图标选择器中排除。22px图形/44px按钮尺寸保留；导航和顶部复位规则不变。本轮没有改变字体、字号、字重或行高数值。

新下拉组件ui-refinements.css全部引用既有--font-zh/--fs-body/--fs-caption/--fw-regular/--lh-control/--icon-stroke等令牌，typography.css继续最后加载。顶部间距仅screen生效，避免改动报告打印留白。专项49+全站197为本轮结果；原296/550/PDF属于历史。详见STAGE6_UI_v1.3.md。

---

# 字体补充 · stage6_v1.2 · 通知文字可读性

2026-12-14。本轮发现 .toast 被辅助文字公共选择器设置成 --text-secondary；其背景为 rgba(44,94,64,.94)，灰字对比不足。将 .toast 纳入既有深底白字选择器，复用 --text-on-dark，不新增字体数值。修正后中英×1440×900/390×844共4组 computed color 均为 rgb(255,255,255)，已查看通知截图；保留原字号/字重/行高。更早的296项结果仍是历史结果，本轮没有重跑。当前HTML stage6_v1.2，改前 archive/project_v1.13/，原生和用户视觉验收待完成。

---

# 字体规范与实施清单 · stage6_v1.1

日期：2026-12-14（Asia/Shanghai）。本轮仅统一 HTML 原型字体及操作图标样式。页面文案、元素结构、数据、交互与3D几何保持原样；Flutter/APK仍为stage5_v2.3 / 0.5.3+19。

改前完整存档：`archive/stage6_v1.0/`，374份文件逐项复制/回读SHA256一致，清单为`ARCHIVE_MANIFEST.md`与`SHA256SUMS.txt`。历史不覆盖。当前网页元数据为stage6_v1.1；报告正文中原有版本字样按“不改文案”保留。

## 固定令牌与用途

所有有效数值集中在`design_preview/typography.css`，该文件最后加载。其他样式只能引用变量或继承，禁止自行添加字号/字体族/行高/字重数值。后续若需调整全站档位，修改此文件的`:root`即可。

| 档位 / 令牌 | 固定值 | 应用元素 |
| --- | --- | --- |
| 主标题 `--fs-hero` | 48px；窄屏24px | 页面h1、欢迎/登录h1；打印时报告h2成为唯一主标题 |
| 核心数据 `--fs-data` | 36px / 700 | `.metric`、统计卡数值、记录重点百分比、检测结果、倒计时 |
| 区块标题 `--fs-section` | 18px / 500 | 卡片h2/h3、产品标题、模式名、聊天/成员标题、弹窗标题；品牌使用18px / 400 |
| 正文 `--fs-body` | 14px / 400 | 气泡正文、正文段落、详情数值、表单输入/下拉框 |
| 导航 `--fs-nav` | 14px / 400，选中700 | 侧栏、快捷导航标题、导航列表 |
| 按钮 `--fs-button` | 12px / 400 | 普通/主要按钮、模式与成员选择操作、语言按钮、模型文字按钮；明确选中态可700 |
| 说明 `--fs-note` | 13px / 400 | 助手免责声明、等待/错误提示、流程解释 |
| 辅助 `--fs-caption` | 12px / 400 | 副标题、标签、单位、表格、说明、提醒、图表刻度、图标下文字 |
| 底部导航 `--fs-tab` | 11px / 400，选中700 | 手机底部标签导航 |

中文使用`"PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`。英文品牌及页面主标题使用`Georgia, "Noto Serif"`并接中文栈回退；其余英文与数字为同一无衬线栈。中文主标题继续遵循中文无衬线规则，字号与英文主标题相同。没有联网下载字体。

`--fw-regular/medium/bold`分别为400/500/700。主标题行高`--lh-hero=1.15`，数字`--lh-data=1.15`，区块标题与控件`1.4`，正文及说明`--lh-body=1.6`。仅主标题在现有窄屏/短屏断点改变字号，其余档位固定。标题自然换行，完整保留文案；极窄屏长英文标题可能超过两行，不截断文字或改变现有头部结构。

主文字使用`--text-on-light=#333333`，辅助灰为`--text-secondary-light=#5f6b63`；主要按钮保持白字。现有显式深色容器使用白色主文字及浅色辅助灰，白底输入仍用深灰。辅助灰在指定白/浅绿背景上的对比度由浏览器校验，不将CSS颜色测量当成所有背景组合的完整无障碍认证。

操作图标使用`--icon-stroke=1.5px`、圆端点/圆转角、`vector-effect:non-scaling-stroke`，用`vertical-align:-0.125em`进行基线光学校正。原SVG路径保留，填充操作图标改用轮廓描边；品牌标志、菌斑伙伴插图和数据图表保留原图形，不被当成操作图标改画。原3D资源、许可与模型文件不改。

## 关键样式位置

| 文件 / 定位方式 | 修改内容 |
| --- | --- |
| `design_preview/typography.css` 的`:root` | 唯一字体族、字号、字重、行高、字色与图标笔宽值；旧变量只保留指向新令牌的别名 |
| 同文件`h1, .page-heading h1…` | 唯一主标题层级、英文衬线与中文无衬线、400字重/1.15行高 |
| 同文件`.metric, .summary-card .metric…` | 统一36px/700及无衬线等宽数字特性；百分比不再各页自行定字号 |
| 同文件`p, li, dd…`与`button, .btn…` | 正文14、按钮12、导航14、列表导航/操作语义区别 |
| 同文件`small, .small…`与`.bottom-nav button…` | 辅助12/13、底部11及选中加粗 |
| 同文件`.icon, .dental-action-icon…` | 1.5px线性操作图标与基线校正 |
| 同文件`@media screen…` / `@media print` | 窄屏只切主标题24；打印报告使用同一字号阶梯，移除旧pt字号 |
| `design_preview/styles.css` | 基础组件所有字体声明改引用令牌，移除Segoe UI等混用字体族 |
| `design_preview/mobile.css` | 手机规则引用同一档位，不再把正文/说明缩到8–10px或为输入单设16px |
| `design_preview/polished.css` | 清除旧精修层散落的标题、数字、辅助字号和权重 |
| `design_preview/dental-controls.css` | 模型文字按钮与行高改为按钮令牌 |
| `design_preview/stage4.css` | 检测结果大字、记录ID、模型按钮引用公共令牌 |
| `design_preview/stage5.css` | 档案/趋势/表格/报告及打印样式统一，打印也不另设pt字号 |
| `design_preview/stage6.css` | 助手、成员上下文、语言按钮、免责声明、手机样式统一 |
| `design_preview/stage3c.css`、`stage3c.html` | 历史专项入口接同一字体规则；不改其中历史文案或交互 |
| `design_preview/index.html` | 将字体规范置于最后加载、样式缓存版本更新为stage6_v1.1；页面文案不改 |
| `design_preview/app.js` | 仅把一处剩余天数字重内联数值改为`var(--fw-regular)` |
| `tools/unify-stage6-typography.cjs` | 本轮一次性403处声明迁移工具，已经执行后拒绝再次覆盖当前规范 |

正式文档同步更新：两份`PROJECT_CONTEXT.md`、工程`CHANGELOG.md`/`AGENTS.md`、`design_preview/DESIGN_SYSTEM.md`/`README.md`及本文件。工具与开发证据在`output/stage6_v1.1/`，截图在`output/playwright/stage6_v1.1/`。

## 验证与验收边界

实际Chrome字体检查292项通过，含17页×中英文×1440×900/390×844/360×740/430×932的136组视口样本：字号只取固定档位、h1/数字/导航字重、唯一主标题、字体族、辅助灰、1.5px图标、页面宽度无横向溢出；另外检查9类弹窗、聊天发送、检测流程与结果、报告打印及工作台。正文/辅助文字的档位在各手机宽度保持一致。

补充颜色/换行4项通过：浅色主文字为#333、辅助灰为#5f6b63；辅助灰在白/浅绿指定背景对比度约4.96–5.57；现有显式深色容器为白色/浅灰文字；360px英文教学标签不超卡片。合计296项开发检查，不代表用户视觉签收。

实际生成新排版中英文浏览器PDF各5页，分别位于`output/stage6_v1.1/report-zh.pdf`和`report-en.pdf`；核对PDF头与页对象，已查看打印首屏截图，不宣称逐页字体提取/物理打印验收。既有Three.js弃用警告未改模型去消除，最终292项未见未捕获页面异常。

静态范围审计`style-scope.json`确认：除公共字体文件外，其他CSS只修改字体或图标描边声明，布局属性相同；app.js去除唯一内联字重差异后与存档逐字一致；其余服务/文案资源/页面模板保持SHA一致；374份存档未变，138份原生/模型/许可/当前APK及配置与基线SHA一致。没有迁移Flutter或构建新APK。

调试过程保留：英文导航的语言选择器优先级曾覆盖选中加粗，已补相应选中规则；成员/模式选择操作与导航列表按12/14语义明确；英文长标签允许自然换行。补充颜色夹具曾误选窄屏隐藏侧栏，改为点可见底部导航，不修改产品逻辑。

当前等待本轮视觉复核。下次修改前完整存档当前stage6_v1.1，继续保持HTML确认后再迁移Flutter的边界。
