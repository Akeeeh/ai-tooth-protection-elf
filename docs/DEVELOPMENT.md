**2026-12-28 · Flutter 家庭版 0.8.0+22** 主工程迁移 20 个网页入口，增加独立模拟模式、牙位聚焦、检测待确认保存和成员对话依据。保留真实 U-Net、Qwen 与家庭库。ARM64 包已签名校验。首屏对照和桌面测试有记录，未完成像素、真机及实物验收。详见 [迁移与验证](NATIVE_PARITY.md)。

**2026-12-28 · Flutter 家庭局域网版 0.7.0+21** 通过 ELF_CERT 选择联网入口，独立家庭库、配对、手选恒牙图像 U-Net 估算、手动计时、成员对话与本机 Qwen。原演示模式仍保留。详见 [家庭版部署和验证](LAN_APP.md)。构建与本机 HTTPS 通过，未在安卓实机或真实牙刷上验证。

2026-12-27 · 独立离线预览 APK 1.0.0 基于 294cc0d。用户选择用独立应用保留网页，正式 Flutter 工程不变。见 [构建与实机检查](../app-preview/README.md)。Android 8+，开发签名。APK v2/v3、对齐、资源逐项校验通过。解包后 Chrome 中英文各 20 路由、模拟启停与设备状态、模型与报告截图、刷牙记录重载通过。未做 Android 真机、硬件或真实推理验证。

# 开发指南

面向代码修改与回归验证。应用入口和下载见[项目主页](../README.md)。以下保留原有开发约定，历史测试数字仅适用于对应基线。

## 项目结构与技术栈

```text
.
├── design_preview/       HTML / CSS / 原生JS原型、Design System、模型适配
├── lib/
│   ├── app/              Flutter主题、路由、应用配置
│   ├── data/             数据模型、Mock仓储、本地存储、检测会话与统计
│   ├── features/         首页、健康、档案、流程、助手、设置、模型组件
│   ├── l10n/             当前Flutter语言资源
│   └── ui/               共享组件、页面壳、动效和模型按钮
├── assets/               本地模型、模型网页、图标、报告字体与许可
├── android/              Android工程
├── web/                  Flutter Web入口
├── test/                 单元 / Widget测试与报告图片fixtures
├── docs/                 功能状态、设计、模型、测试与协作说明
├── tools/                资源构建、版本归档和历次专项检查脚本
├── pubspec.yaml          App版本、Flutter依赖与资源登记
├── pubspec.lock          已解析依赖版本
├── PROJECT_CONTEXT.md    当前状态与后续开发边界
└── CHANGELOG.md          版本变更记录
```

Flutter 使用 Riverpod 管理状态、GoRouter 管理路由、fl_chart 绘制趋势，使用 pdf / printing 生成报告。Android 通过 webview_flutter 承载局部模型；Flutter Web 使用局部 iframe。**页面布局、导航、记录与业务状态由 Flutter 实现，只有 3D 区域使用网页模型。**

HTML 使用独立的本地演示仓储。两套界面沿用相同的数据语义，但没有自动互导或云同步。具体依赖以 `pubspec.lock` 为准。

## 想修改某个功能，从哪里开始

HTML stage6_v1.24 在五卡首页、刷牙日历与牙齿健康页上新增健康历史入口。用 #health 查看助手、周覆盖率卡，点击健康历史进入 #coverage；#home 仍为首页。

| 修改目标 | 优先查看的文件 / 目录 |
| --- | --- |
| HTML页面、导航和演示入口 | [app.js](../design_preview/app.js)、[index.html](../design_preview/index.html) |
| 全站字号与线性图标 | [字体规范](TYPOGRAPHY.md)、最后加载的 design_preview/typography.css。运行 node tools/verify-typography.cjs，检查首页、日历、个人页、健康数据、牙模图标、中英文和打印。 |
| HTML颜色、间距、字体和交互 | [Design System](../design_preview/DESIGN_SYSTEM.md)、[styles.css](../design_preview/styles.css)、[typography.css](../design_preview/typography.css)、[interaction-motion.js](../design_preview/interaction-motion.js) |
| HTML检测数据 | [stage4-data.js](../design_preview/stage4-data.js) |
| HTML档案趋势 / 助手 | [stage5-data.js](../design_preview/stage5-data.js)、[stage5-view.js](../design_preview/stage5-view.js) / [assistant-service.js](../design_preview/assistant-service.js)、[assistant-view.js](../design_preview/assistant-view.js) |
| Flutter主题、路由、共享组件 | [app_theme.dart](../lib/app/app_theme.dart)、[app_router.dart](../lib/app/app_router.dart)、[ui/](../lib/ui/) |
| Flutter成员、牙位、记录字段 | [models.dart](../lib/data/models.dart)、[mock_repository.dart](../lib/data/mock_repository.dart) |
| 本地保存、检测流程与统计 | [data/ 平台存储](../lib/data/)、[scan_session.dart](../lib/data/scan_session.dart)、[record_analysis.dart](../lib/data/record_analysis.dart) |
| Flutter首页 / 健康 / 刷牙检测 | [home/](../lib/features/home/)、[health/](../lib/features/health/)、[flows/](../lib/features/flows/) |
| Flutter档案、趋势与PDF | [archive/](../lib/features/archive/)、[report_pdf.dart](../lib/features/archive/report_pdf.dart) |
| Flutter助手 / 家庭设备设置 | [assistant/](../lib/features/assistant/)、[settings/](../lib/features/settings/) |
| 模型组件、ready与JS Bridge | [models/](../lib/features/models/)、[care-bridge.js](../assets/web/dental/care-bridge.js)、[dental-viewer.js](../design_preview/dental-viewer.js) |
| 牙刷网格与查看器 | [网格资源](../assets/models/toothbrush/)、[Flutter查看器](../assets/web/toothbrush/)、[HTML查看器](../design_preview/model-viewer.js) |

修改前请先阅读 [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md)、[开发约定](../AGENTS.md)和 [Design System](../design_preview/DESIGN_SYSTEM.md)。界面或业务变化按“HTML 原型 → 设计确认 → Flutter 迁移”推进；不要把网页已实现的功能直接当作原生已完成。

协作时从当前代码建立独立分支，修改前按项目规则将受影响的完整源文件及关联配置存入 `archive/<修改前版本>/`，确认可回读，再修改工作副本。提交说明中写清改动、验证和剩余限制，并更新 `CHANGELOG.md` 与 `PROJECT_CONTEXT.md`。缓存、密钥、签名文件和历史交付不入 Git；原模型、旧存档和已冻结 Release 不覆盖。

### 牙刷页五卡索引（HTML stage6_v1.9 已验收）

从仓库根目录运行 `node design_preview/serve.cjs`。并排入口为 `/design_preview/index.html#home`，独立入口为 `/design_preview/index.html?app=1#home`。主导航仍叫“首页”。从 [home()](../design_preview/app.js) 定位，布局见 [home.css](../design_preview/home.css)，文案见 [stage6-messages.js](../design_preview/stage6-messages.js)。

| 导图名称 | 卡片与代码 | 事件、数据与验收 |
| --- | --- | --- |
| 牙刷模型主卡片（牙刷立体卡片） | `.brush-main`、`model()`、`model-viewer.js` | 首页 app.js 的 model(true) 启用 data-swipe-only。model-viewer.js 仅响应单指横滑或鼠标左右拖动，纵向滑动留给页面，忽略多指操作，固定模型缩放，不再响应双击复位或键盘操作。设备详情沿用 model() 原交互。核对 app.js 的 showStatus、renderBrushStatus（连接在左、电量在右，靠左等宽同色，中文手机/桌面宽 82/90px，英文 110/118px，无边框，阴影为 `0 8px 30px rgba(0,0,0,.08)`，低电量仅圆环变红，电量环 18px，手机 16px，无数字和帧信息）、home.css 的 brush-power、brush-link 与 live-api.js 的 status。手机网关可用 POST /api/device/status 每 3 秒上报 device_id、connected、battery_percent 和 charging，断开立即报 false。GET /api/status 按设备查询，满 10 秒无更新失效。旧设备通过近期推图或启停判断，无法直接确认蓝牙。静态预览才使用模拟电量。验证用 tools/verify-brush-events.py。启停由硬件上报，网页不发送启停命令，不再提供刷牙和检测启动按钮。 |
| 预览电量和连接 | app.js 的 initBrushPreview、simulatedDevice 和 renderBrushStatus，brush-orb.css，stage6-messages.js | 子页发送 preview-device-ready，工作台用 preview-device 下发状态。只在静态模拟模式接受同源父窗口消息。电量足、充电中、需充电分别模拟 86%、42%、6%。重载子页保留选择，工作台重载复位。 |
| 线上预览模拟刷牙 | tools/build-pages.cjs、app.js 的 initBrushPreview、brush-orb.js 的 preview-brush 消息 | Pages 工作台顶部的“模拟刷牙”按钮统一控制电脑和手机预览，点“暂停模拟”后可点“继续模拟”。停振不足 2.5 秒可续刷，暂停不计时。累计不足 10 秒且停满 2.5 秒时，再次启动从 00:00 开始。满 2.5 秒后累计达到 30 秒计一次。累计 120 秒自动完成，2.5 秒后同步今日和日历，期间重启另开一轮。两端共用起止时间，子页面重载可恢复，刷新整个工作台重置。悬浮球不控制启停，拖动松手自动贴近左右边，记录同步后立即缩至侧边，未计入的短按停满 60 秒收边。结算后计入开始时成员的模拟记录，同步今日刷牙、早晚标记和周月日历。按开始时的本地日期归属，同一时段多次分别计数。两端若选择不同成员，以开始时最近切换成员的可见预览为准，中途换人不会转移记录。浏览器 localStorage 按成员分键保存模拟开始时间和时长，刷新保留，禁用存储时仅本次页面有效。模拟不请求硬件 API，不写入 SQLite。硬件版不加载模拟记录脚本。 |
| 硬件启停与悬浮球 | `brush-orb.js/.css`（.brush-orb.running 控制线框，非运行时实心，图标和数字始终白色）、`app.js` 的 mountBrush、`live-api.js` | 浏览器按成员和设备每秒读取 brush/state，使用服务返回的时长和 performance.now()。不切页。板卡使用 server/device/brush_cycle.h 本地计时，按最新 session_id 上报本段 duration_ms。start 提供 remaining_ms，state 提供 stop_required。服务按到限时间结算，未收到 end 时仍会完成计时。placement() 处理指针捕获和窗口边界。悬浮球按拖动距离用 320–560 毫秒减速贴边，收起用 520 毫秒并淡出，展开用 560 毫秒轻微回弹。拖动可打断，尊重减少动态效果。外层统一启停不变。悬浮球使用冰蓝、薄荷绿和淡紫渐变，支持鼠标或单指拖动。切页保留位置，刷新复位。本轮 session_id 匹配已刷新日历的 last_counted_id 时立即就近收边，留 12px 可点开。普通拖动不延迟收边。硬件同成员同设备续刷须保存新 session_id，duration_sec 只上报当前段。/api/brush/end 返回 pending=true、counted=false。server/store.py 在读取 state 和 calendar 时按停振时间结算，无需补发结束。旧库启动时自动增加 segment_start、remainder_ms 两列。last_counted_id 或日期改变后重读日历。详见 [API 契约](API_CONTRACT.md)。 |
| 今日刷牙卡片（今日刷牙打卡） | `.brush-today`、`.brush-ring` | todayCard() 读取 calendarState.log，Pages 分支经 preview-brush-log.js 读取模拟记录，硬件分支经 brushCalendar 读取服务记录。按有效会话数显示，进度最多 100%，早晚标记按实际 slots。首页 showCalendarLog 用 700 毫秒动画同步圆环和百分比，开启减少动态效果时直接显示结果。 |
| 今日刷牙卡片 → 刷牙日历 | `.calendar-link` → `#calendar` → `calendar()` → `BrushCalendar.render()` | stage6_v1.22 整合本地 v1.12。见 `brush-calendar.js`、`brush-calendar.css` 和 `stage6-messages.js`。用 `data-calendar` 切换周月、日期和返回，核对成员、设备、同一时段多次、空记录和断网。无数据源时不填演示次数。 |
| 当前模式卡片（当前刷牙模式） | `.brush-mode` | 点击标题打开 `mode-picker`，选择后核对 `state.brushMode`。 |
| 刷头状态卡片（刷头更换提醒） | `.brush-head`、`.head-life` | 按演示周期 90 天剩 58 天展示，点击标题进入 `#device`。 |
| 重点护理区域卡片 | `.focus-card`、`careFocus()` | `recordForModel(latestRecord())` → `Stage5Data.summarize().teeth` → `focusAreas()`。当前成员与牙列最近记录按左右、上下及前牙（序号 1–3）和后牙（4 起）分区。按每区最大值取前三个正值区域，同值按 FDI 升序。`focusArches()` 和列表共用 `focusAreaKey()`。按本人方向绘制恒牙或乳牙弓，浅紫标区、深紫标峰值牙、空心虚线标未观测。`brushingFocus()` 在 `.focus-today` 用墨绿大字直接显示卡片所列最高值区域（含并列），无正值不指定重点。卡面保留区域名和百分比，点区域触发 `toothDetail()`，详情进入 `#health`。区分未观测、0% 和正值。 |

本版首页取消独立的周趋势、菌斑摘要、早晚日记和三个快捷入口。家庭、助手和牙齿健康仍可经原导航访问。旧版首页映射仅适用于 stage6_v1.4。验收时切换林沐、悠悠、陈宇，核对恒牙、乳牙与成员隔离。390×844 首屏可读墨绿标题，向下滚动查看完整牙弓。

### 牙齿健康页（HTML stage6_v1.24）

| 用户叫法与路由 | UI 与事件 | 数据、样式与验证 |
| --- | --- | --- |
| 牙齿 3D 卡片 #health | app.js 的 health → dental3D，dental-viewer.js 处理截图、复位与查看 | dental-controls.css、assets/web/dental/care-bridge.js。等待 ready，切换成员后检查截图隔离。#record 和 #result 仍为完整工具栏。 |
| 牙位定位图标与点击转向 #health | dental-viewer.js 的 healthFocus 从 app.js 的 dentalSnapshot 读取百分比。网页健康页的 3D 牙模最多显示三个定位点。按覆盖率降序取已观测牙位，同值沿用牙列顺序。统一取前三。仅 1 颗超过 60% 时补 2 颗最高的 ≤60% 牙位。未聚焦时重叠光点适当错开。缺少候选时不补位，null 排除，0 有效。≤60% 使用浅蓝光点（不透明度 58%），同步中英文图例。project 投影蓝点，data-locate 按钮只执行 focus。定位、旋转和缩放共用初始全口中心，不允许平移。模型选牙经 selected 进入 app.js 的 toothDetail | dental-controls.css 的 .tooth-pin、stage6-messages.js 图例。点蓝点只转向，点空心圈里的牙面才打开详情。检查左右后牙、复位、切换牙列和无记录。 |
| 牙位详情弹窗 | app.js 的 toothDetail → modal | dental-controls.css 的 .tooth-dialog 与 .tooth-detail-body。短屏滚动时检查关闭按钮、键盘焦点。 |
| 护理摘要、重点护理区域 #health | healthSummary → data-tooth → toothDetail | modelInventory、modelValue、summary 与 stage6-messages.js。复用 health-stats 和 flow-actions。检查 0%、未观测、60% 及超过 60% 的牙位。 |
| 口腔助手卡 #health → #assistant | health → healthEntries → HealthHistory.cards；整卡按钮 data-route="assistant" | health-history.js/.css、现有 assistant-view.js 和 assistant-service.js。进入本地 Mock 对话；切换成员核对当前对话及数据。 |
| 健康历史卡 #health → #coverage | healthEntries → HealthHistory.cards；整卡按钮 data-route="coverage" | Stage5Data.analyze(...,7) 与 Stage5View.coverageChart。当前成员、当前牙列的每日演示及已保存记录；近 7 天有效检测均值，按日绘点，缺测留空、0% 保留。 |
| 覆盖率变化页 #coverage | coverage → HealthHistory.page；data-record → 现有 #record 详情，返回按钮 → #health | Stage5Data.analyze(...,30)、health-history.js/.css、stage6-messages.js；近 30 天曲线、首末有效日期百分点差、最多 5 次近期检测、每日数值。无有效观测显示 —；单日只显示点、不计算变化。刷新、中英、成人/儿童、空成员、键盘与宽窄屏复核。 |

根目录运行 node design_preview/serve.cjs，分别打开 /design_preview/index.html#health 与 /design_preview/index.html?app=1#health。

v1.24 的原生整卡按钮仅替换 #health 上的“下一步，轻松一点”；单次检测详情原有操作区不变。app.js 的 fillDemoMonth 为三位成员补齐近 30 天缺少有效观测的日期，保留原始日期和本地记录。验证正文、箭头和图表点击以及 7/30 个连续点；月曲线表示覆盖率百分数随日期变化，首末差使用百分点，避免与相对变化率混淆。共享 coverageChart 的默认行为保留，仅新视图启用单点和紧凑绘制。

### 我的、设备与设置（HTML stage6_v1.25）

从 design_preview/index.html 并排模式与 ?app=1#profile 独立模式核对。以下函数在 app.js，新增样式见 profile.css，文案见 stage6-messages.js。

| 用户叫法与路由 | UI、事件与数据 | 样式、资源与验证 |
| --- | --- | --- |
| 导航、我的 #profile | primaryNav、navItems、sectionRoute、profile() | v1.26 桌面侧栏与手机底栏共用三项。设备管理从我的进入，口腔助手从牙齿健康进入。.account-grid 四卡。档案及下级路由高亮我的。 |
| 头像、用户名、年龄、性别 #editProfile | editProfile → loadPhoto / saveProfile → applyProfile。profileKey 按成员存储，图片本地居中裁为 192px JPEG。 | .account-form。切换 #family → changeMember，验证刷新、年龄跨 12 岁与 visibleRecords 成员牙列隔离。 |
| 健康档案 #archive | archive → Stage5View.archive，沿用 record、trends、report | stage5-view.js、stage5.css。点击卡片检查成员和记录。 |
| 设备管理 #devices、牙刷详情 #device | deviceList、deviceDetail、rename-device、pair、pair-confirm、connect。deviceKey 保存共用 V6 名称。 | .account-device、model-viewer.js。核对模型 ready、改名刷新、当前成员、连接状态。 |
| 设置 #settings、语言 #language | settings、previewRevision、setLanguage、about、logout | .account-line。检查模拟绑定、双语、版本和退出到 #login。 |

### 修改数据或模型时必须保留的约定

- **未知与0不同**：`null` / 未观测不能改成 `0%`；只有有效观测参与均值，0是有效值。
- **单位只转换一次**：业务覆盖参数为0–100；传入模型的0–1参数在边界除以100，不能从模型颜色反推检测值。
- **记录属于成员**：记录、草稿、截图和回调必须按成员及牙列隔离，保存后才能进入正式演示档案。
- **年龄是教学展示规则**：年龄小于12用独立20乳牙模型，12及以上用32恒牙；不代表实际牙列，不重写历史记录，不支持混合牙列。
- **页面加载不等于模型就绪**：等待 `window.__lite.ready === true` 再调用模型API，重载后从仓储重放状态。
- **保留原始资源**：当前牙齿单文件是构建产物。若需改动模型本身，先查[资产清单](../docs/3d_asset_inventory.md)，取得对应维护源码，在项目副本修改、构建和验证；不直接修改外部原资源目录。

### 页面文案（HTML v1.27）

公共页头、导航、弹窗和检测在 app.js，助手在 assistant-view.js，报告在 stage5-view.js。中英文对照检查 stage6-messages.js、stage6-report-messages.js 和 stage6-i18n.js。页面不再显示演示徽标和通用免责声明，保留存储状态、数据定义与授权信息。内部 demo 字段、设备 ID 和记录 ID 用于兼容既有记录。

## 验证修改

常规 Flutter 检查：

```bash
flutter analyze
flutter test --dart-define=TEST_ARTIFACT_DIR=output/local-check
```

需要生成测试用 Dart PDF 时，在测试命令后增加 `--dart-define=STAGE5_EXPORT_PDF=true`。使用独立输出目录，避免覆盖已冻结的历史证据。

HTML界面至少检查 1440 × 900、390 × 844，并补查360–430px、短屏及横屏。修改模型或数据时，重点回归成人/儿童/无记录成员、未观测/0%、FDI映射、重载恢复、取消与显式保存。`tools/` 中部分历史脚本依赖作者本机的 `output/` 目录，执行前阅读脚本，不要批量运行旧的 apply / prepare / finalize 脚本。

最近一次完整回归为 Stage7（2026-12-14）：Flutter测试46项、HTML浏览器检查560项、Flutter Web模型检查14项，五份Dart PDF共75页验证通过。它们是对应基线的开发侧结果；本次README更新没有重跑产品测试，也不代表Android/Mate70实机、系统打印分享或医学有效性验收。详见[测试报告](../docs/STAGE7.md)及[验证JSON](../docs/verification/stage7_v1.0/summary.json)。

