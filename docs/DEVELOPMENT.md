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

| 修改目标 | 优先查看的文件 / 目录 |
| --- | --- |
| HTML页面、导航和演示入口 | [app.js](../design_preview/app.js)、[index.html](../design_preview/index.html) |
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

### 按用户思维导图定位模块

索引版本：module-index_v1.0（2026-12-20），核对业务基线 HTML stage6_v1.4。以后用户可以直接使用下表中的导图名称；默认定位 HTML 原型，明确涉及 Flutter / Android / APK 时才检查原生实现。此处增量维护，不另建重复手册；映射改变时同步更新。

代码路径默认相对 `design_preview/`；`app.js` 中的函数名、事件和选择器是定位锚点，行号变化时按这些锚点搜索。统一事件入口为 `document` 的 click / change 监听，导航走 `go()`，页面表为 `pages` / `renderers`。先看 `index.html` 加载顺序，再看 `app.js`；翻译通过 `stage6-i18n.js`、`stage6-messages.js`、`stage6-report-messages.js` 交叉定位。

验证入口：从仓库根目录运行 `node design_preview/serve.cjs`（默认端口4173）。并排工作台为 `/design_preview/index.html`；独立页面为 `/design_preview/index.html?app=1#<路由>`。下表 `#home` 等均指独立页面的 hash；修改后同时核对并排模式和独立模式，页面至少1440×900及390×844，布局变化再补窄屏、短屏与横屏。本索引来自源码核对，不代表本轮运行过产品测试。

#### 牙刷页（实际导航：首页，`#home`）

| 导图名称 | 实际卡片 / 控件 | 页面 / UI函数 | 事件与数据 | 样式 / 资源 | 验证入口 |
| --- | --- | --- | --- | --- | --- |
| 牙刷立体卡片 | 我的 AI 智能牙刷 | `home()` → `model()` | `render()` 挂载 `ToothbrushViewer.mount()` | `.home-hero`；`product-stage.css` | `#home` |
| 牙刷立体卡片 → 牙刷模型 | 可交互3D牙刷 | `model()` | `model-viewer.js` 的 `mount()`；拖动、缩放、复位 | `.model-stage`；根目录 `assets/models/toothbrush/assembled-runtime.glb` | `#home`，拖动与复位 |
| 牙刷立体卡片 → 电量状态 | 电池图标、86% | `home()` | 固定演示值86%，不读取硬件 | `.hero-meta .battery` | `#home` |
| 牙刷立体卡片 → 已连接/未连接 | 模拟连接状态标签 | `home()` / `devices()` | `state.connected`；设备详情 `connect` 事件切换 | `.hero-meta .pill` | `#device` 切换后回 `#home` |
| 今日刷牙打卡 | 今日刷牙 | `home()` | 当前成员 `m.done`；目标2次、进度环 | `.progress-card`、`.progress-ring` | `#home`，切换成员 |
| 本周刷牙趋势 | 本周刷牙趋势 | `home()` → `chart()` | `m.weekly`；计算达标天数，null保留空白 | `.weekly`、`.chart` | `#home`，检查缺测 |
| 最近菌斑摘要 | 最近菌斑摘要 | `home()` → `summary()` | `summary(m.values)`；详情进入 `health` | `.summary-card`、`.mini-teeth` | `#home` → 详情 |
| 牙齿健康 | 快捷入口 | `home()` → `tile()` | `data-route="health"` | `.quick-grid .quick-link` | `#home` → `#health` |
| AI口腔助手 | AI 口腔助手快捷入口 | `home()` → `tile()` | `data-route="assistant"` | `.quick-link`；`assistant-view.js` | `#home` → `#assistant` |
| 家庭关怀（切换成员） | 家庭关怀快捷入口 | `home()` → `tile()` / `family()` | `data-route="family"` → `data-member` → `changeMember()` | `.quick-link`、`.member-card` | `#home` → `#family` |
| 当前刷牙模式 | 同名卡片、切换模式 | `home()` | `mode-picker` → `data-brush-mode` → `state.brushMode`；仅演示标签 | `.home-lower`、`.mode-name` | `#home`，切换模式 |
| 早晚刷牙日记 | 同名卡片、全部 | `home()` | 早晨读取 `m.done`；晚间固定未记录；全部进入 `archive` | `.diary-line` | `#home` → 全部 |
| 刷头更换提醒 | 同名卡片、管理 | `home()` / `devices(true)` | 固定32天/58天；管理进入 `device`；`head-reset` / `head-confirm` 仅反馈，不重置周期 | `.home-lower`、`.tiny-track` | `#home` → 管理 → 刷头更换记录 |

首页的 `m.done`、`m.weekly`、`m.values` 是成员演示模板。健康页读取 `latestRecord()`，保存检测走 `Stage4Demo.save()`；两条读取链不同，不能假定保存检测会更新首页摘要或刷牙打卡。

#### 牙齿页（实际导航：牙齿健康，`#health`）

| 导图名称 | 实际卡片 / 控件 | 页面 / UI函数 | 事件与数据 | 样式 / 资源 | 验证入口 |
| --- | --- | --- | --- | --- | --- |
| 模型卡片 | 牙菌斑分布示意 | `health()` → `dental()` → `dental3D()` | `latestRecord()` → `recordForModel()` → `dentalSnapshot()`；`render()` 挂载 `DentalViewer` | `.dental-card`；`dental-controls.css`；`dental-viewer.js` | `#health`，成人/儿童/无记录成员 |
| 模型卡片 → 显示范围 | 全口/上颌/下颌/前牙/后牙 | `dental3D()` | `data-dental-region` → 模型 `setRegion()` | `.dental-tools`；`care-select.js` | `#health`，切换范围 |
| 模型卡片 → 复位 | 模型右上角复位 | `dental3D()` | `data-dental-control="reset"` → `__careReset()`，恢复全口及张口25% | `.dental-reset`；`dental-viewer.js` | 旋转、切范围后复位 |
| 模型卡片 → 截图 | 截图预览图标 | `dental3D()` / `showDentalCapture()` | `data-dental-capture` → `viewer.capture()`；按成员/牙列/记录缓存 | `.dental-action-button`；`dentalActionIcons.capture` | 截图后查看弹层 |
| 模型卡片 → 适应尺寸 | 适应尺寸图标 | `dental3D()` | `data-dental-control="fit"` → `viewer.resize()` | `.dental-action-button` | 改尺寸后点击 |
| 模型卡片 → 还原 | 实际名称：恢复记录 | `dental3D()` | `data-dental-control="restore"` → `dental-viewer.js` 的 `apply()` 重放记录 | `.dental-action-button` | 清除显示后恢复 |
| 模型卡片 → 查看截图 | 查看截图按钮 | `dental3D()` / `showDentalCapture()` | `data-dental-control="view"`；会话缓存，刷新清除，可下载PNG | `.dental-view-captures` | 截图、切成员及无截图态 |
| 模型卡片 → 选择牙位查看详情 | 牙位下拉框及模型点牙 | `dental3D()` / `toothDetail()` | `#tooth-picker` change 或模型回调；按FDI读取 `modelValue()` | `.tooth-picker-label`、`.modal` | 选择未观测、0%及正值牙位 |
| 模型卡片 → 模型来源与许可 | 来源弹层、完整许可 | `showModelSource()` / `showModelLicense()` | `model-source` / `model-license`；fetch本地许可 | 根目录 `assets/licenses/`；模型为 `assets/web/dental/` 下恒牙/乳牙HTML及 `care-bridge.js` | `#health` → 来源 → 完整许可 |
| 护理摘要 | 这一次的护理摘要 | `health()` | `summary(record?.values)`，另列观测与未知数量 | `.health-stats`、`.stat-block` | `#health`，切成员 |
| 护理摘要 → 牙菌斑覆盖率均值 | 已检测牙位均值 | `summary()` / `percent()` | 有效0–100观测算术平均；未知排除，0保留 | `.health-stats` | 无记录显示—，不补0 |
| 护理摘要 → 发现菌斑牙位 | 发现演示菌斑牙位 | `summary()` | `s.positive`：有效观测中大于0的数量 | `.health-stats` | 对照牙位详情 |
| 下一步轻松一点 | 下一步，轻松一点 | `health()` → `list()` | 共用三个导航列表项 | `.stack .card`、`.list-row` | `#health` |
| 下一步轻松一点 → 体验一次检测 | 同名列表项 | `health()` / `scan()` | `data-route="scan"`；检测会话见 `beginScan()` / `advanceScan()`、`stage4-data.js` | `.list-row`；`stage4.css` | `#health` → `#scan` |
| 下一步轻松一点 → 咨询口腔助手 | 同名列表项 | `health()` / `assistant()` | `data-route="assistant"`；成员隔离会话 | `assistant-view.js`、`assistant-service.js`、`stage6.css` | `#health` → `#assistant` |
| 下一步轻松一点 → 查看变化趋势 | 同名列表项 | `health()` / `trends()` | `data-route="trends"` → `Stage5View.trends()` / `Stage5Data.analyze()` | `stage5-view.js`、`stage5-data.js`、`stage5.css` | `#health` → `#trends` |

模型卡片还包含导图未列出的张口滑杆、清除当前显示、检测图例及儿童 `childCompanion()`。清除只影响模型显示，不删除档案；复位、恢复记录、适应尺寸是不同事件。模型就绪后才下发状态；内部修改先查 `docs/3d_asset_inventory.md`，不直接改构建产物。

#### 健康档案页（`#archive`）

| 导图名称 | 实际卡片 / 控件 | 页面 / UI函数 | 事件与数据 | 样式 / 资源 | 验证入口 |
| --- | --- | --- | --- | --- | --- |
| 健康档案页 | 成员/日期筛选、记录列表、趋势入口 | `archive()` → `Stage5View.archive()` | `fixtures`、`state.memberId`、`state.archiveRange` → `Stage5Data.analyze()` | `stage5-view.js`、`stage5-data.js`、`stage5.css` | `#archive`，筛选与单次详情 |
| 导出档案 | 实际流程：报告预览 → 打印 / 另存为PDF | `Stage5View.archive()` → `report()` → `Stage5View.report()` | `s5-report` 设置报告成员/范围后进入 `report`；`print` → `window.print()` | `.report-sheet`；`stage5.css`；`report-dental-snapshots.js` | `#archive` → 报告预览 → 打印 |

“导出档案”目前没有同名直接导出按钮，也不是CSV/JSON备份。这里对应浏览器打印保存PDF；Flutter PDF属于另一套实现。

#### 我的（`#profile`）

| 导图名称 | 实际卡片 / 控件 | 页面 / UI函数 | 事件与数据 | 样式 / 资源 | 验证入口 |
| --- | --- | --- | --- | --- | --- |
| 头像、年龄、和我的关系 | 顶部个人信息卡 | `profile()` | `member()` 的 `initial`、`name`、`age`、`role`、`dentition`；头像为文字 | `.profile-hero`、`.avatar` | `#profile`，切成员后回看 |
| 我的家庭 | 设置列表项 | `profile()` → `family()` | `data-route="family"`；固定演示成员 `members` | `.list-row`、`.member-grid` | `#profile` → `#family` |
| 我的家庭 → 切换当前用户 | 切换到此成员 / 顶部切换成员 | `family()` / `changeMember()` | `data-member`；清理计时/检测草稿、更新报告成员并激活成员助手会话 | `.member-card`；顶部另有 `member-picker` 弹层 | 切成人、儿童、无记录成员 |
| 设备管理 | 设置列表项及设备信息卡 | `profile()` → `devices()` | `data-route="devices"`；详情进入 `device` | `.device-card`、`.device-info` | `#profile` → `#devices` → `#device` |
| 设备管理 → 设备名，设备型号 | AI 护牙精灵 V6 / V6-Demo | `devices(detail=false)` | 名称和型号为固定演示文案 | `.device-info` | `#devices`、`#device` |
| 健康档案 | 设置列表项 | `profile()` → `archive()` | `data-route="archive"`，与主导航共享页面 | `.list-row`；`stage5-view.js` | `#profile` → `#archive` |
| 健康报告 | 设置列表项 | `profile()` → `report()` | `data-route="report"`；报告成员/范围/语言由 `state.report*` 管理 | `stage5-view.js`、`stage5.css` | `#profile` → `#report` |
| 语言设置 | 设置列表项及语言选择页 | `profile()` / `language()` / `languages()` | `data-language` → `setLanguage()`；`language-save` 给出反馈 | `stage6-i18n.js`、`stage6-messages.js`、`stage6.css` | `#language`，中英切换与刷新 |
| 口腔助手 | 设置列表项 | `profile()` → `assistant()` | `assistantChat`、`sendChat()`；上下文来自 `assistantContext()` | `assistant-view.js`、`assistant-service.js`、`stage6.css` | `#profile` → `#assistant` |
| 关于此原型 | 设置列表项及说明弹层 | `profile()` / `modal()` | `data-action="about"`；版本取 `previewRevision`，可进入许可 | `.list-row`、`.modal`；`index.html` revision | `#profile` → 关于此原型 |

“我的”多数分支是设置卡片内的列表项，共享卡片容器；页面另有退出演示。跨页面同名入口通常共用路由与函数，不是独立副本。

样式入口：通用卡片、列表和布局先查 `styles.css`，手机覆盖查 `mobile.css`，再按 `index.html` 顺序检查 `polished.css`、`glass.css`、模块CSS、`ui-refinements.css` 等；字体令牌由最后加载的 `typography.css` 管理。下拉框共用 `care-select.js`。实际修改以浏览器最终生效规则为准，限定目标组件。

修改前请先阅读 [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md)、[开发约定](../AGENTS.md)和 [Design System](../design_preview/DESIGN_SYSTEM.md)。界面或业务变化按“HTML 原型 → 设计确认 → Flutter 迁移”推进；不要把网页已实现的功能直接当作原生已完成。

协作时从当前代码建立独立分支，修改前按项目规则将受影响的完整源文件及关联配置存入 `archive/<修改前版本>/`，确认可回读，再修改工作副本。提交说明中写清改动、验证和剩余限制，并更新 `CHANGELOG.md` 与 `PROJECT_CONTEXT.md`。缓存、密钥、签名文件和历史交付不入 Git；原模型、旧存档和已冻结 Release 不覆盖。

### 修改数据或模型时必须保留的约定

- **未知与0不同**：`null` / 未观测不能改成 `0%`；只有有效观测参与均值，0是有效值。
- **单位只转换一次**：业务覆盖参数为0–100；传入模型的0–1参数在边界除以100，不能从模型颜色反推检测值。
- **记录属于成员**：记录、草稿、截图和回调必须按成员及牙列隔离，保存后才能进入正式演示档案。
- **年龄是教学展示规则**：年龄小于12用独立20乳牙模型，12及以上用32恒牙；不代表实际牙列，不重写历史记录，不支持混合牙列。
- **页面加载不等于模型就绪**：等待 `window.__lite.ready === true` 再调用模型API，重载后从仓储重放状态。
- **保留原始资源**：当前牙齿单文件是构建产物。若需改动模型本身，先查[资产清单](../docs/3d_asset_inventory.md)，取得对应维护源码，在项目副本修改、构建和验证；不直接修改外部原资源目录。

## 验证修改

常规 Flutter 检查：

```bash
flutter analyze
flutter test --dart-define=TEST_ARTIFACT_DIR=output/local-check
```

需要生成测试用 Dart PDF 时，在测试命令后增加 `--dart-define=STAGE5_EXPORT_PDF=true`。使用独立输出目录，避免覆盖已冻结的历史证据。

HTML界面至少检查 1440 × 900、390 × 844，并补查360–430px、短屏及横屏。修改模型或数据时，重点回归成人/儿童/无记录成员、未观测/0%、FDI映射、重载恢复、取消与显式保存。`tools/` 中部分历史脚本依赖作者本机的 `output/` 目录，执行前阅读脚本，不要批量运行旧的 apply / prepare / finalize 脚本。

最近一次完整回归为 Stage7（2026-12-14）：Flutter测试46项、HTML浏览器检查560项、Flutter Web模型检查14项，五份Dart PDF共75页验证通过。它们是对应基线的开发侧结果；本次README更新没有重跑产品测试，也不代表Android/Mate70实机、系统打印分享或医学有效性验收。详见[测试报告](../docs/STAGE7.md)及[验证JSON](../docs/verification/stage7_v1.0/summary.json)。

