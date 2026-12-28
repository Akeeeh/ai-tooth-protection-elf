**2026-12-28 · Flutter 家庭版 0.8.0+22** 主工程迁移 20 个网页入口，增加独立模拟模式、牙位聚焦、检测待确认保存和成员对话依据。保留真实 U-Net、Qwen 与家庭库。ARM64 包已签名校验。首屏对照和桌面测试有记录，未完成像素、真机及实物验收。详见 [迁移与验证](docs/NATIVE_PARITY.md)。

**2026-12-28 · Flutter 家庭局域网版 0.7.0+21** 通过 ELF_CERT 选择联网入口，独立家庭库、配对、手选恒牙图像 U-Net 估算、手动计时、成员对话与本机 Qwen。原演示模式仍保留。详见 [家庭版部署和验证](docs/LAN_APP.md)。构建与本机 HTTPS 通过，未在安卓实机或真实牙刷上验证。

2026-12-27 · 独立离线预览 APK 1.0.0 基于 294cc0d。用户选择用独立应用保留网页，正式 Flutter 工程不变。见 [构建与实机检查](app-preview/README.md)。Android 8+，开发签名。APK v2/v3、对齐、资源逐项校验通过。解包后 Chrome 中英文各 20 路由、模拟启停与设备状态、模型与报告截图、刷牙记录重载通过。未做 Android 真机、硬件或真实推理验证。

**2026-12-27 · 白色悬浮球图标** 悬浮球牙齿和计时文字固定白色，运行时线框，非运行时实心，保留原渐变和计时逻辑。本地 Chrome 静态模拟双端验证待机、运行、暂停和继续，未接真机。

**2026-12-27 · 网页排版** 网页 type1 统一字体、字号、字重、行高、文字颜色及 1.5px 线性界面图标。typography.css 在 profile.css 后加载。页面文案、DOM 结构和业务 JS 不变。本地静态构建 Chrome 中文 390×844、1440×900 及英文 360×740、1440×900，20 个路由共 80 组。各页一个主标题，最多两行，未发现档位外字号、页面横向溢出或脚本异常。另验中英文打印媒体、切换成员、导航、模拟启停、充电和刷新。窄屏工作台需滚动到手机预览后操作。未做实体手机、硬件、纸质打印或 Flutter 验收。 详见 docs/TYPOGRAPHY.md，样式静态检查用 node tools/verify-typography.cjs。

**2026-12-27 · 模拟设备状态** 静态工作台在“模拟刷牙”旁新增电量和连接选择，电脑与手机同步。未连接时电量未知，重新连接恢复原选择。切换状态不改变刷牙计时。Chrome 本地 Pages 中英文双端验证切换、子页重载、换成员、设备详情、计时独立及 360–1280px 工具栏宽度。实测充电旋转，刷新工作台恢复默认。无硬件 API 请求。普通源码页配合模拟离线响应验证忽略模拟消息。模拟日历自检通过。未接真机。

**2026-12-27 · 加深药丸阴影** 首页连接和电量药丸的阴影不透明度从 4% 调至 8%，保持无边框、原尺寸和底色。Chrome 390px 中文、360px 和 1440px 英文模拟接口验证阴影、低电量、充电、断开、刷新、切成员和详情返回。未接真机。

**2026-12-27 · 首页药丸无边框** 首页连接与电量药丸去掉边框，保留原底色、尺寸及 0 8px 30px rgba(0,0,0,.04) 阴影。Chrome 390px 中文、360px 和 1440px 英文模拟接口实测边框 0px、阴影、低电量、充电、断开、刷新、切成员和详情返回。未接真机。

**2026-12-27 · 首页药丸尺寸与配色** 首页双药丸各缩短 10px，在线底色 #f0faf6，离线浅灰。圆角外沿 1px 淡边框，阴影 0 8px 30px rgba(0,0,0,.04)，阴影绘制在模型区域上方。Chrome 中英文桌面和手机尺寸模拟接口验证同排等宽、边框、阴影、充电、低电量、离线、刷新、切成员及详情返回。层级微调后复测 390、360、1440px。未接真机。

**2026-12-27 · 首页状态并排** 首页连接在左、电量在右，靠左同排，间距 8px。两项等宽同高、底色和文字颜色一致，低电量仅圆环变红。Chrome 模拟接口验证 390×844 中文、1440×900 英文的正常、低电量、旋转、离线、刷新、换成员和详情返回。360×740 英文模拟预览检查通过。未测真机。

**2026-12-27 · 首页状态药丸** 首页电量和连接使用同高同圆角药丸。电量环桌面 18px、手机 16px，保留充电旋转，低电量药丸变红，断开后两项变灰。Chrome 390×844 中文、1440×900 英文模拟接口验证两项对齐、低电量、旋转、断开、刷新、切成员和详情返回，360×740 英文静态模拟预览检查通过。未接真机。

**2026-12-27 · 简化首页牙刷状态** 首页电量环桌面 32px、手机 28px，保留进度、低电量红环、充电旋转和连接药丸。隐藏电量数字、帧号及振动档位。设备详情仍显示电量百分比，服务接口不变。Chrome 390×844 中文及 1440×900 英文模拟接口验证正常、低电量、旋转、离线、刷新、切换成员和详情返回。360×740 英文模拟预览检查状态栏。未测真机。

**2026-12-27 · 首页牙刷状态** 首页模型卡显示双语电量进度环与连接药丸。充电旋转，未充电低于 10% 变红，离线清空电量。设备详情和检测入口共用上报值。静态预览明确标注模拟设备，86% 仅为示例。手机网关可用 POST /api/device/status 每 3 秒上报 device_id、connected、battery_percent 和 charging，断开立即报 false。GET /api/status 按设备查询，满 10 秒无更新失效。旧设备通过近期推图或启停判断，无法直接确认蓝牙。Chrome 390×844 中文、360×740 和 1440×900 英文，模拟上报验证 0/9/10/100%、6% 充电、掉线恢复、刷新、切换成员及详情返回，另实测旋转和超时。静态双端未请求硬件接口。临时库状态、刷牙边界、模拟日历及三张样例真实 U-Net 自检通过。待手机网关和实体牙刷联调。

**2026-12-26 · 更新记录后收边** 本轮有效记录同步后悬浮球立即动画收边，保留 2.5 秒续刷窗口。未计入的短按仍在停振 60 秒后收边。新一轮启动自动展开，不受上一轮延迟同步影响。Chrome 本地 Pages 双端用测试时钟验证 31 秒暂停、120 秒完成、立即重启和日历次数。跨午夜时按开始日期入账。手机尺寸配合隔离 SQLite 模拟硬件事件验证日历更新与收边，未接真机。

**短按重启验证** 累计不足 10 秒，暂停满 2.5 秒后再次启动从 00:00 开始，不计入今日或日历。暂停不足 2.5 秒仍续刷。现有计时逻辑已满足，未改运行代码。Chrome 本地双端实测 8 秒后暂停超过 2.5 秒，重启均为 00:00，随后正常走秒。tools/verify-brush-events.py 和 tools/verify-brush-cycle.c 新增 9999 毫秒短按归零测试，隔离库与 GCC 模拟回调通过，未接真机。

# 2026-12-26 · 两分钟自动完成

停振不足 2.5 秒可续刷，暂停不计时。满 2.5 秒后累计达到 30 秒计一次。累计 120 秒自动完成，2.5 秒后同步今日和日历，期间重启另开一轮。板卡使用 server/device/brush_cycle.h 本地计时，按最新 session_id 上报本段 duration_ms。start 提供 remaining_ms，state 提供 stop_required。服务按到限时间结算，未收到 end 时仍会完成计时。Chrome 本地 Pages 并排预览实际等待两分钟，中途续刷，02:00 自动结束，等待期 0 次，随后首页和日历 1 次，刷新保留 120 秒。Python 隔离测试覆盖 2499/2500 ms、漏报、迟报和立即重启。模拟记录及三帧样例真实 U-Net 隔离自检通过。GCC 编译 tools/verify-brush-cycle.c，模拟回调验证到时停止、跨计数器回绕。项目缺少主控固件，尚未接入实体电机或真机验证。

# 2026-12-26 · 暂停续刷与今日进度动画

暂停不足 5 秒时重启会继续累计，暂停时间不计入。连续暂停满 5 秒后，累计有效时长满 30 秒才计入一次。首页 showCalendarLog 用 700 毫秒动画同步圆环和百分比，开启减少动态效果时直接显示结果。硬件同成员同设备续刷须保存新 session_id，duration_sec 只上报当前段。/api/brush/end 返回 pending=true、counted=false。server/store.py 在读取 state 和 calendar 时按停振时间结算，无需补发结束。旧库启动时自动增加 segment_start、remainder_ms 两列。Pages 模拟仍只写浏览器，刷新整个工作台会清除未结算计时。

Chrome 本机 Pages 电脑首页和手机日历分两段累计 32 秒，暂停期未入账，随后仅新增一次，圆环采样 0% 至 50%，切换周月和刷新一致。临时库模拟上报 29 秒加 1 秒，手机尺寸核对硬件与模拟隔离。tools/verify-brush-events.py 覆盖 4999/5000 毫秒、重复启停和多段累计。模拟记录脚本及三帧样例真实 U-Net 隔离自检通过。未测真实牙刷或实体手机。

# 早期记录

# Pages 根入口图标 · HTML stage6_v1.27 不变

PR #8 的 caed4a9 已部署，中英文 21 页与三项导航复测通过。根入口跳转时偶发请求域名 /favicon.ico 返回 404。tools/pages-entry.html 指向项目内 design_preview/assets/mark.svg。archive/stage6_v1.27-before-pages-icon/ 共 412 文件逐项 SHA-256 回读通过。本地 Pages 构建成功，Chrome 1440×900、390×844 加载构建入口，首页跳转、图标与并排预览通过。未改应用逻辑。

# 2026-12-26 · 模拟刷牙日历

Pages 工作台只在停止时结算一次。满 30 秒计入当前成员的模拟记录，同步今日刷牙、早晚标记和周月日历。按开始时的本地日期归属，同一时段多次分别计数。两端若选择不同成员，以开始时最近切换成员的可见预览为准，中途换人不会转移记录。浏览器 localStorage 按成员分键保存模拟开始时间和时长，刷新保留，禁用存储时仅本次页面有效。模拟不请求硬件 API，不写入 SQLite。硬件版不加载模拟记录脚本。 基线 c4cc538，archive/stage6_v1.27-c4cc538-before-sim-log/ 245 份回读一致。Chrome 本地 Pages 双端实际等待 31 秒，停止后首页 1/2、日历 1 次，周月切换和刷新一致。短按未计入。英文快进验证连续记录、成员隔离。临时库模拟硬件事件并预置两条浏览器模拟记录，硬件版仅显示服务返回的 1 次。node tools/verify-preview-brush-log.cjs 边界、跨日与存储自检通过。未测真机。

# 2026-12-26 · 悬浮球侧边动效

悬浮球按拖动距离用 320–560 毫秒减速贴边，收起用 520 毫秒并淡出，展开用 560 毫秒轻微回弹。拖动可打断，尊重减少动态效果。停振 60 秒和外层统一启停不变。 基线 4dae862，archive/stage6_v1.27-4dae862-before-orb-motion/ 共 245 份核验一致。Chrome 工作台实测桌面鼠标和手机尺寸模拟触控拖动，采样左右收起与点击展开的中间位置，验证中途反向与减少动态效果。收起用模拟时间戳触发，未测真机。

# 2026-12-26 · 工作台统一模拟刷牙

Pages 工作台顶部的“模拟刷牙”按钮统一控制电脑和手机预览，再点“停止模拟”结束。两端共用起止时间，子页面重载可恢复，刷新整个工作台重置。悬浮球不控制启停，拖动松手自动贴近左右边，停止满 60 秒后缩至侧边。模拟不访问硬件服务或写入日历，硬件版只读。 基线 1be4ea5，archive/stage6_v1.27-1be4ea5-before-pages-orb/ 共 245 份回读一致。Chrome 双端实测同时启停、鼠标和触摸拖动、真实等待一分钟收边与重新展开。浏览器时钟快进验证半满、满水及子页面重载。临时库模拟硬件启停和断网验证通过，未测真机。 追加备份 archive/stage6_v1.27-ffb76fb-before-workbench/ 共 245 份核验一致。

# 2026-12-26 · 恢复悬浮球原配色

悬浮球恢复 8ad97d4 的冰蓝、薄荷绿和淡紫渐变，恢复减少动态效果设置，保留拖动与就近收边。 Chrome 1440×900、390×844 模拟计时并验证色值和鼠标拖动，减少动态效果检查通过。未测真机。

# 2026-12-26 · 可拖动绿蓝悬浮球

悬浮球改用薄荷绿和湖蓝渐变，支持鼠标或单指拖动。切页保留位置，刷新复位。停振 60 秒后就近收至左侧或右侧，留 12px 可点开。普通拖动不延迟收边。 基线 8ad97d4，archive/stage6_v1.27-8ad97d4-before-drag/ 共 245 份核验一致。Chrome 390×844 模拟触控和 1440×900 鼠标验证拖动、左右收边和点开，窗口缩至 360×600 后仍在可视范围。使用临时库模拟事件并调整结束时间，未测真机。

# 2026-12-26 · 硬件刷牙计时与水波悬浮球

板卡或网关须在电机实际起振和停振时分别 POST /api/brush/start 和 /api/brush/end，网页按设备和成员读取 /api/brush/state，不跳页。120 秒水位升满后继续计时，停振 60 秒收边。低于 30 秒的原始事件不进入 /api/brush/calendar、今日刷牙和日历。移除手动启动和检测入口。

基线 db9215b，archive/stage6_v1.27-db9215b-before-brush-orb/ 下 242 份回读一致，03 交接另行核验。网页组件 design_preview/brush-orb.js 和 brush-orb.css，接口和测试见 docs/API_CONTRACT.md 与 docs/DEMO_RUNBOOK.md。静态预览无硬件服务，不填模拟刷牙次数。

Chrome 1440×900、390×844 以临时 SQLite 和模拟硬件事件验证中英文、刷新、切页、切换成员、断网恢复、29/30 秒、超时和重新展开。水位及长时场景通过调整测试库时间验证。360×740 另测实际等待，3 秒误按未计入，停振约 60.1 秒收边。tools/verify-brush-events.py 通过，三帧样例真实 U-Net 隔离自检通过。无板卡固件、实际电机、手机或局域网验收。

# 首页牙刷横向旋转 · 2026-12-26

首页 app.js 的 model(true) 启用 data-swipe-only。model-viewer.js 仅响应单指横滑或鼠标左右拖动，纵向滑动留给页面，忽略多指操作，固定模型缩放，不再响应双击复位或键盘操作。设备详情沿用 model() 原交互。

基线 4276909，archive/stage6_v1.27-4276909-before-swipe/ 共 242 份 SHA256 核验一致。Chrome 1440×900、390×844 使用本地 GLB，验证左右转动、纵滑、滚轮、双指、键盘、双击、设备详情缩放、返回、刷新和切换成员。触摸为浏览器模拟，未测真机。

# 牙齿健康页定位光点 · 2026-12-26

网页健康页的 3D 牙模最多显示三个定位点。按覆盖率降序取已观测牙位，同值沿用牙列顺序。统一取前三。仅 1 颗超过 60% 时补 2 颗最高的 ≤60% 牙位。未聚焦时重叠光点适当错开。缺少候选时不补位，null 排除，0 有效。≤60% 使用浅蓝光点（不透明度 58%），同步中英文图例。

追加备份 archive/stage6_v1.27-ff1792f-before-top3/ 共 242 份回读一致。01 的 fix/dental-focus-60 更新 design_preview/dental-viewer.js 和 index.html。仅 1 颗超标时补 2 颗浅蓝点。Chrome 1440×900 和 390×844 模拟 61%、60%、50%、44%，选中前三，17、18、15 号牙逐一点击和复位通过。仅 2 颗已观测时显示 2 颗。未测真机或实时推理。

基线 5643113，archive/stage6_v1.27-5643113-before-focus/ 含总目录指南，共 242 份 SHA256 回读一致。Chrome 1440×900、390×844 用模拟覆盖率核对定位、复位、返回、刷新和成员切换，手机尺寸加测英文与边界。静态预览期间本机 8000 服务未启动，切页可中止牙刷资源请求。未测实时推理、硬件或真机。

# HTML stage6_v1.26 → stage6_v1.27 · 统一中英文页面文案

PR #7 合并后的 d87f1de 为基线，archive/stage6_v1.26-before-copy/ 共 412 个受控文件逐项 SHA-256 回读一致。

演示备注分散在 app.js 模板、助手、日历、健康历史、记录、打印和翻译资源。按本次要求移除页面演示标签、重复免责声明与开发备注，保留未观测和零值区别、保存状态、症状求助回复与模型许可。同步网页入口、旧独立预览文案和图标。旧页面默认请求 favicon.ico 返回 403，改用现有 mark.svg。没有修改模型包、检测算法、内部存储标识、Flutter 或 APK。登录、连接、检测及助手仍为本地模拟。

Chrome 检查中文 1440×900 和英文 390×844 各 21 个路由的正文，另测两种并排入口、两种语言的登录、检测、保存、牙位、打印视图、设备弹窗、儿童切换与助手。360×640、430×932、844×390 检查我的、助手、健康与首页。未测实体设备、实际打印或 Flutter。

# HTML stage6_v1.25 → stage6_v1.26 · 桌面侧栏只保留三项

design_preview/app.js 的 render() 在 navItems() 后额外渲染设备管理、口腔助手和分隔线。移除附加片段及 styles.css 的 .side-divider，index.html 更新缓存，docs/DEVELOPMENT.md 补充入口。基线 406dbfc，archive/stage6_v1.25-before-sidebar/ 共 412 文件逐项 SHA-256 回读一致。

Chrome 独立页 1440×900、390×844、360×640、430×932、844×390 核对三项导航。前两种尺寸另测并排双框、中英文切换、我的进入设备管理和牙齿健康进入口腔助手，未见控制台或 HTTP 错误。未测真机，Flutter 和 APK 不变，未上线。

# 2026-12-22 · 我的、设备与设置 · HTML stage6_v1.24 → stage6_v1.25

原 profile() 混排多个列表，primaryNav 共用四项且手机固定四列，设备列表与详情共用完整模型页。design_preview/app.js 改为成员资料、健康档案、设备管理、设置四卡，导航改三项，档案保留原页面。profile.css 管理新布局，styles.css 调整底栏，stage6-messages.js 补双语，index.html 更新缓存。维护入口见 AGENTS.md 和 docs/DEVELOPMENT.md。

基线 c651e2d，修改前 archive/stage6_v1.24-before-profile/ 的 411 个受控文件逐项 SHA-256 回读一致。Chrome 独立页 1440×900、390×844 测试资料修改、头像上传和恢复、年龄跨牙列、切换成员、档案、设备改名和刷新、发现与模拟连接、语言和退出。并排入口两个尺寸检查双框四卡。另测 360×640、430×932、844×390 中英布局及长用户名，未见控制台或 HTTP 错误。

资料按成员保存在当前浏览器，性别默认未设置。年龄变化按当前牙列展示记录，保留历史数据。设备名为家庭共用，连接仅本次会话模拟，缩略图复用原 GLB（首次约 77 MB）。绑定信息为固定脱敏样例。未接真实账号或硬件，未测真机，Flutter stage6_v2.0 与 APK 保持不变。本次仅分支和 PR，未上线。

---

# HTML stage6_v1.23 → stage6_v1.24 · 每日检测和整卡跳转

原样例仅有六个固定检测日，周月曲线会缺点。app.js 在读取本地记录后为三个成员各自的当前牙列补齐近 30 个本地日期，使用日期和成员生成稳定的演示数值。保留原有数据与有效零值，补充记录不写入本地存储。陈宇现在也有演示数据。档案、助手和报告共用这些记录。
旧卡片仅标题是按钮，依赖伪元素扩展点击区。未稳定复现用户环境中的失效。health-history.js/.css 改为原生整卡按钮，stage6-messages.js 更新说明，index.html 更新缓存版本。
基线 87b5be8，archive/stage6_v1.23-before-daily-1797873197606/ 共 412 份 SHA256 回读一致。Chrome 验证独立 1440×900、390×844、360×740、430×932、390×640、844×390，工作台 1440 和 390 宽可见预览，鼠标、模拟触屏、键盘、7/30 日连续曲线、成员切换、刷新、详情、英文与隔离保存样例。未测用户内置浏览器、真机、打印或 Flutter。沿用 PR #5，未合并或部署。

---

# 牙齿健康入口与覆盖率历史 · HTML stage6_v1.22 → stage6_v1.23

旧 #health 将检测、助手、趋势合在“下一步，轻松一点”操作卡内，缺少周覆盖率预览。现仅在牙齿健康主页移除该卡，新增口腔助手和健康历史两张可整卡点击的卡片。助手进入原有 #assistant 本地 Mock 会话；健康历史显示近 7 天每日有效检测均值及该期检测平均，进入 #coverage 查看近 30 天曲线、首末有效日期百分点差、最多 5 次近期检测和可展开每日数值。近期检测可进入原 #record 详情，返回按钮进入 #health。单次详情原操作区保留。

实现：app.js 接入路由与入口，health-history.js/.css 提供隔离视图，stage5-view.js 导出既有 coverageChart 并增加可选紧凑/单点绘制，默认报告与趋势行为保留；stage6-messages.js 提供双语；index.html 更新资源加载和缓存标识。Stage5Data 统计逻辑不改，按当前成员与当前牙列过滤已保存记录，保留有效 0%，未观测不计平均，缺测不跨线，单日期不计算变化。旧演示检测日期不挪到今天，近一周无记录时显示空状态。

工作副本：F:/GPTworkplace/re_develop_app/health-history；分支 feat/health-history；基线 fetch 核对的 origin/main bcc773c39969da9e01c76c93f78d509748334b75。原 ai_tooth_protection_elf 日历工作区及 health-care-summary worktree 保留，未带入它们的改动。修改前 archive/stage6_v1.22-before-health-history-1797872072787/ 保存 409 个受控文件及外层交接，共 410 份，SHA256SUMS.txt 逐项回读一致，ARCHIVE_MANIFEST.md 可读；存档仅本机。

本次验证：Node 语法与 git diff --check；9 类数据检查覆盖零值/未知、同日均值、缺测断点、成员与牙列隔离、全未知、单日、原图表默认行为及周边界。隔离 Chrome 在 4399 验证独立 #health/#coverage 的 1440×900、390×844、360×740、430×932、390×640、844×390，未横向溢出；并排入口在 1440×900 与 390×844 核对预览及可见模型，窄屏隐藏电脑预览只检查已挂载。检查卡片/键盘跳转、助手预设回复、成人/儿童/空成员、英文、刷新、检测详情、每日数值；隔离测试数据验证真实保存格式下 0% 保留、全未知排除、不跨缺测连线。并排双卡与页面选择器、首页、日历、原趋势30天和档案入口通过，手机图表标签边界通过。

本次未见页面或控制台错误及 HTTP 资源失败；既有模型仍有 THREE.Clock 与 PCFSoftShadowMap 两类弃用警告（修改前已复现）。截图与检查脚本仅本机 output/playwright/health-history/，不入公开仓库。测试数据仅隔离浏览器上下文，不写入源码或真实用户存储。未测真机、Flutter、浏览器打印/PDF导出；未构建 APK 或 Release。Flutter stage6_v2.0 / 0.6.0+20 不变。

同步范围为验证后的独立分支和指向 main 的 PR，不合并或部署；线上仍按 main/Pages 的既有发布。本机启动 node design_preview/serve.cjs（本次 PREVIEW_PORT=4399），打开 /design_preview/index.html#health 或 /design_preview/index.html?app=1#health。最终提交、推送、PR结果见本轮回复及 GitHub 记录。

---

# 刷牙日历并入五卡首页与牙齿健康页 · HTML stage6_v1.21 → stage6_v1.22

首页原先缺少刷牙日历入口。以 f267bd8 为基线接入本地 v1.12 的日历改动，design_preview/brush-calendar.js 仅规范文件末尾换行，brush-calendar.css 与原版逐字节一致。app.js 接入今日刷牙卡片、#calendar 和周月切换，stage6-messages.js 增加双语文案，index.html 更新资源与缓存。保留 v1.21 健康页。演示记录按本机日期生成，时间为模拟值，未新增持久化或设备接入。

整合工作区 archive/stage6_v1.21-before-calendar-1797870973491/ 的 407 份文件及日历工作区 archive/stage6_v1.12-local-before-sync-1797870982095/ 的 409 份文件均已逐项回读核验，原日历工作区未提交内容保留。

Chrome 独立与并排 1440×900、390×844 验证五卡、日历，独立补测 360、430、短屏与横屏。周月、上期、回到今天、返回首页、刷新、键盘、英文与成员切换通过。上周林沐 10 次、悠悠 8 次、陈宇无记录。复测健康页蓝点转向未自动弹窗。未见控制台或 HTTP 错误。未测真机、Flutter，未发布。

---

# 五卡首页与牙齿健康页整合 · HTML stage6_v1.21

在 PR #3 的 feat/home-five-cards（566c6e2，v1.9）合入 PR #4 的健康页（7d81902，v1.20）。保留首页五卡、牙弓、区域详情及健康页蓝色标记、固定模型中心、健康评级。未纳入其他工作区的刷牙日历。两版入口和文案在同一位置有改动，index.html 保留 home.css 并统一缓存版本，stage6-messages.js 同时保留两组文案。合并 app.js、dental-viewer.js、dental-controls.css 与开发索引，保留两条历史记录。

合并前逐项回读校验 archive/stage6_v1.9-before-home-health-1797861357307/ 的 407 份文件和 archive/stage6_v1.20-before-home-health-1797861339891/ 的 406 份文件。首页核心函数及 home.css 对照 566c6e2 一致，健康页核心函数、详情、模型适配与样式对照 7d81902 一致。

Chrome 独立与并排 1440×900、390×844 验证首页五卡、牙刷与牙齿模型就绪、导航和健康摘要。独立页另查首页区域详情、14 与 26 号标记转向和牙面详情、英文儿童首页与乳牙健康页。通过的检查未见控制台或 HTTP 错误。并排直接加载 /design_preview/index.html#home，已打开的工作台用页面选择器切换，仅更改地址片段不会重载内页。未测真机和 Flutter，未合并 main 或部署。

---

# 健康页固定模型中心 · HTML stage6_v1.19 → stage6_v1.20

定位时原先将相机目标插值到单颗牙，且双指缩放可附带平移。design_preview/dental-viewer.js 的 healthFocus 改为保留每套模型初始全口中心，关闭平移和指针中心缩放，定位仅改变视角。dental-controls.css 缩小标记光晕，保持点击范围，index.html 刷新缓存。改前 archive/stage6_v1.19-before-pivot-1797860466529/ 已逐项回读核验 406 份。

Chrome 独立与并排 1440×900、390×844，独立另查 360、430、短屏和横屏。定位 26、点牙面查看详情、鼠标旋转、滚轮放大缩小及复位通过。成人、儿童、无记录成员模拟双指缩放前后目标坐标一致。未见控制台或 HTTP 错误。未测真机和 Flutter。

---

# 蓝色圆形定位标记 · HTML stage6_v1.18 → stage6_v1.19

原编号标记通过 data-tooth 进入详情，转向后定时弹窗。design_preview/dental-viewer.js 将标记改为独立 data-locate 按钮，取消延迟弹窗。dental-controls.css 用蓝色同心圆替代编号与引线，定位后空心圈允许直接点牙面。app.js 的 toothDetail 直接显示详情，原下拉选择和摘要详情入口保留。stage6-messages.js 同步中英提示，index.html 更新缓存。

改前 archive/stage6_v1.18-before-targets-1797860099104/ 已逐项回读核验 406 份。Chrome 独立与并排 1440×900、390×844，独立另查 360、430、短屏和横屏。点击 14、26 号标记只转向，点对应牙面打开详情。临时数据验证鼠标和模拟触控点击 16、75，另查复位、成员切换与空记录。未见控制台或 HTTP 错误。密集投影可能重叠，定位时暂隐紧邻选中牙位的标记。未测真机或 Flutter。

---

# 牙位定位图标 · HTML stage6_v1.17 → stage6_v1.18

原蓝色光晕在浅色牙面不明显。design_preview/dental-viewer.js 改为投影牙齿中心，显示带 FDI 编号的定位按钮和引线。沿用 data-tooth 选牙、转向与详情。dental-controls.css、stage6-messages.js 更新图标和中英图例，index.html 更新缓存。高亮筛选规则不变。图标属于网页层，模型截图不含标记。

改前 archive/stage6_v1.17-before-pins-1797824311882/ 已回读核验 406 份文件。Chrome 独立与并排 1440×900、390×844，独立另查 360、430、短屏和横屏。验证定位按钮、张口、缩放、下颌筛选、复位、成员切换和空记录。临时数据核对 16、26 左右转向、乳牙 75 和 360×640 下全部 32 颗同时标记的点击中心。极密集时仍可能出现引线交叉。未见控制台或 HTTP 错误。未测真机或 Flutter。

---

# 牙位蓝光和详情弹窗 · HTML stage6_v1.16 → stage6_v1.17

design_preview/dental-viewer.js 及 dental-controls.css、stage6-messages.js 将橙光和图例改为蓝色。原手机弹窗标题栏为不透明白底，自动聚焦关闭按钮时焦点圈超出白底。app.js 与 dental-controls.css 让牙位弹窗先接收焦点，标题栏透明，正文独立滚动，保留键盘焦点提示。index.html 更新缓存。修改前 archive/stage6_v1.16-before-blue-1797824067442/ 已逐项回读校验 406 份文件。

Chrome 独立与并排 1440×900、390×844 验证蓝光图例与弹窗。另查独立 360、430、短屏、横屏、点击 22 号牙、英文、头部固定、关闭、Tab、Shift+Tab 和 Escape。未见控制台或 HTTP 错误。未测真机与 Flutter。

---

# 牙齿健康高亮与转向 · HTML stage6_v1.15 → stage6_v1.16

原模型只显示菌斑着色，选牙直接弹窗。仅在 #health 就绪后由 design_preview/dental-viewer.js 按有效覆盖率添加橙色发光轮廓。优先所有 >60% 的牙位，否则取全部并列最高非零值。未观测及全零不高亮，摘要仍只列 >60%。app.js 从模型、牙位选择器和摘要共用 toothDetail，发光牙先依据实际坐标转向，再打开详情。dental-controls.css 和 stage6-messages.js 增加中英图例，index.html 更新缓存。共享模型和演示记录不变。

改前 archive/stage6_v1.15-before-glow-1797823006407/ 已逐项核验 406 个文件。Chrome 独立与并排 1440×900、390×844，独立另查 360、430、短屏与横屏。默认 36% 并列高亮，直接点击 22、下拉选择 26 验证转向。浏览器临时数据检查超过 60%、60% 并列、全零、无记录、16/26 左右转向和乳牙 75、成员切换、复位、截图、英文、档案详情隔离。未见控制台或 HTTP 错误。未测真机和 Flutter。

---

# 健康评级文案 · HTML stage6_v1.13 → stage6_v1.15

按要求将 design_preview/stage6-messages.js 的 careRating 中文改为“健康评级”，保留原样式、英文及计算规则。index.html 更新缓存版本，避开已回退的 v1.14。改前 archive/stage6_v1.13-before-health-label-1797822494903/ 已逐项核验 406 个文件。Chrome 并排与独立 1440×900、390×844 以及独立 360、430、短屏和横屏均显示新标签及原评级结果，无控制台或 HTTP 错误。未测真机及 Flutter。

---

# 牙齿健康页恢复 stage6_v1.13

按用户要求撤销 v1.14 的评级放大及文案调整。app.js、stage6-messages.js、typography.css、index.html 与开发索引恢复到 73b6898，评级计算不变。回退前 archive/stage6_v1.14-before-revert-1797790257438/ 的 406 个文件均已回读校验。Chrome 独立与并排 1440×900、390×844，独立另查 360、430、短屏及横屏。已核对旧版评级、三项模型操作入口与版本，无控制台或 HTTP 错误。未测真机及 Flutter。

---

# 健康页评级字号 · HTML stage6_v1.13 → stage6_v1.14

原评级使用普通标题和小标签，弱于统计数字。design_preview/app.js 改用独立 care-rating，stage6-messages.js 去除总括点评前缀，typography.css 局部放大标签和结果，index.html 更新缓存版本。评级规则未变。改前 archive/stage6_v1.13-before-rating-1797790083803/ 共 406 份已逐项回读校验。

Chrome 独立和并排 1440×900、390×844，独立另查 360、430、短屏、横屏及英文。评级标签 38px、结果 42px、统计数字 36px，摘要无横向溢出，未见控制台及 HTTP 错误。未测真机和 Flutter。

---

# 牙齿健康页 · HTML stage6_v1.13 · 2026-12-21

以 main 2000345（stage6_v1.4）为基线，版本号避开独立工作区的 v1.5–v1.12，不包含五卡首页及刷牙日历。改前 archive/stage6_v1.4-before-health-1797789666834/ 已存档 406 个受控文件并逐项回读比对 SHA256。

健康页与记录详情共用模板，模型工具栏还用于检测结果。design_preview/app.js 仅在 #health 精简为截图、复位、查看截图，将来源许可移至下一步卡片，合并页尾提示。护理摘要按当前牙列有效观测计算，均值不超过 20%、40%、60% 依次为优秀、良好、合格，超过 60% 显示需就医，仅为演示分档。正值计数，超过 60% 的牙位按区域分组，未观测不评级。stage6-messages.js 增加中英文，index.html 更新缓存版本。

Chrome 独立和并排 1440×900、390×844，独立另查 360、430、短屏与横屏。验证模型就绪、截图和复位、成员切换、空数据、英文、刷新、记录详情。临时数据覆盖分档边界、60% 排除和牙位详情。未见控制台错误或 HTTP 错误。未测真机和 Flutter，未发布。

---

# 五卡首页已验收 · HTML stage6_v1.9 · 2026-12-20

**当前基线**　用户已验收 HTML 首页。相对 main `2000345` 的 stage6_v1.4，本次汇总 v1.5 至 v1.9 本地改动。验收标识已更新，业务版本仍为 stage6_v1.9。下方各次“仅本地”“待确认”描述历史状态。

**页面与数据**　原首页信息分散，卡片直接使用牙位编号。现有五卡为牙刷模型、今日刷牙、当前模式、刷头状态、重点护理区域。刷牙和检测收进主卡。重点区域按当前成员最新记录和牙列展示，最多三个区域，按区内最高演示值排序。墨绿标题只显示入选区域中最高值对应的名称，保留并列。牙弓按本人左右排列，详细牙位在弹层查看。未知、观测为 0% 和正值分开处理。今日次数、刷头和电量仍是演示数据。

**文件与存档**　入口为 design_preview/index.html、app.js、home.css、stage6-messages.js。同步 README、AGENTS、设计规范、开发索引、Stage 6 说明、GitHub 和线上预览文档、变更记录及两份 PROJECT_CONTEXT。验收同步前已在 archive/stage6_v1.9-before-github-handoff/ 保存 408 份文件（含未提交的首页和工作区交接），逐项 SHA256 回读一致。历次改前快照见下文。

**本次复测**　Chrome 独立和并排首页加载模型，核对 1440×900、390×844、360×740、430×932、844×390，检查模式、设备、刷牙、检测、牙位与健康入口，中英文验收标识，成人、儿童、空成员、单区、并列、0% 与未观测状态。未发现控制台或 HTTP 错误。截图仅保存在本机 output/playwright/home-accepted/。手机首屏可读重点区域，完整卡片可下滑查看。

**同步范围**　分支 `feat/home-five-cards` 的[PR #3](https://github.com/Akeeeh/ai-tooth-protection-elf/pull/3) 已创建，目标分支为 `main`。首页提交 [`6762fcc`](https://github.com/Akeeeh/ai-tooth-protection-elf/commit/6762fcce26945b672229133f8b1ec631f991e10c) 已推送并核对远端。未合并或部署。Flutter stage6_v2.0 / 0.6.0+20、冻结 APK 和 ZIP 仍使用旧首页。本轮未运行 Flutter 或真机测试，未构建安装包或创建 Release。后续按需核对 PR 与 main 的差异，网页发布需另行明确指令。

---

# 重点区域标题 · HTML stage6_v1.9 本地预览 · 2026-12-20

按截图精简标题。design_preview/app.js 与 stage6-messages.js 移除中英文引导语，home.css 仅将大号区域名改成墨绿（--deep，#2C5E40），index.html 更新缓存版本。HTML stage6_v1.8 → stage6_v1.9，Flutter 未改。基于 2000345 和本地五卡草稿，archive/stage6_v1.8-before-area-green/ 共 408 份逐项 SHA256 回读一致。

Chrome 校验独立页、并排页、1440×900、390×844、窄屏和横屏。单区、并列区域和英文标题颜色正确，无前缀，0% 和未观测无标题。首次并排检查沿用未观测测试数据导致等待标题超时，使用独立默认成员环境复测通过。截图见 output/playwright/home-green/。未测真机，未提交或发布。

---

# 首页今日重点刷牙提示 · HTML stage6_v1.8 本地预览 · 2026-12-20

原卡片只列出牙弓和覆盖率，用户需要自行比较。现在在牙弓上方用大字提示“今天重点刷”，加粗突出最近一次演示记录中卡片所列最高值对应的区域，卡内同值并列。无记录、全部未观测或无正值沿用原有说明。调整 design_preview/app.js、home.css、stage6-messages.js、index.html 及开发索引、交接和日志。HTML stage6_v1.7 → stage6_v1.8，Flutter 仍为 stage6_v2.0。

沿用 2000345 上的 feat/home-five-cards 本地草稿。改前 archive/stage6_v1.7-before-home-today/ 共 408 份文件逐项 SHA256 回读一致。Chrome 已检查独立与并排首页 1440×900、390×844、360 和 430 宽度、短屏、横屏、英文、成员切换、单区与并列、0% 和未观测、详情入口。调整中文断行后复核电脑与手机截图。390×844 首屏能读到结论，下滑可见完整卡片。证据在 output/playwright/home-today/。未测真机，未提交、推送或部署。

---

# 重点护理区域牙弓示意 · HTML stage6_v1.7 本地预览 · 2026-12-20

原图把牙位排成两条直线，只高亮每区的峰值牙齿。首页改用上、下牙弓与不同牙冠轮廓，按本人左右方向排列。浅紫标出入选区域，深紫标出该区最高值对应的牙齿，未观测牙位用空心虚线。区域排名、百分比和详情入口沿用上一版。调整 design_preview/app.js、home.css、stage6-messages.js、index.html 及开发索引、交接和日志。HTML stage6_v1.6 → stage6_v1.7，Flutter 仍为 stage6_v2.0。

基于 2000345 和 feat/home-five-cards 本地草稿，改前 archive/stage6_v1.6-before-home-arches/ 共 408 份文件逐项 SHA256 回读一致。Chrome 验证独立页和并排页 1440×900、390×844，补查 360、430、短屏、横屏、英文、成人 32 颗、儿童 20 颗、无记录、区域与单牙详情。窄屏并排工作台首次点击时弹层在视口外，滚动外层后复测切换成功。截图见 output/playwright/home-arches/。未测真机，未提交、推送或发布。

---

# 首页重点护理区域 · HTML stage6_v1.6 本地预览 · 2026-12-20

原卡片直接拼接象限和牙位编号，用户难以辨认位置。改为按成员自身左右、上下颌及前后牙给出区域名。每区取最高有效演示覆盖率，显示最多三个正值区域，点击打开对应单牙详情。首页卡面隐藏编号，保留牙位详情中的编号。HTML stage6_v1.5 → stage6_v1.6，Flutter 仍为 stage6_v2.0。改动 design_preview/app.js、stage6-messages.js、index.html、docs/DEVELOPMENT.md 与交接、日志。

沿用 feat/home-five-cards 的本地五卡草稿，基线 2000345。修改前 archive/stage6_v1.5-before-home-areas/ 含未提交改动和工作区交接，408 份逐项 SHA256 回读一致。Chrome 验证独立和并排首页 1440×900、390×844，补查 360、430、短屏、横屏及英文。成人、儿童、无记录、同区合并、牙位详情、未观测与 0% 检查通过，无控制台和 HTTP 错误。截图见 output/playwright/home-areas/。未测真机，未提交、推送、发布。

---

# 牙刷首页五卡本地预览 · HTML stage6_v1.5 · 2026-12-20

原首页的趋势、摘要、快捷入口、日记和独立操作区占用较多纵向空间。按需求将主内容收为五卡，保留导航，把刷牙和检测收进模型主卡，今日刷牙显示早晚进度，模式和刷头并排。新增重点护理区域，暂按档案同一规则展示当前成员、当前牙列最近记录中最多三个正值牙位及详情。卡片 UI 与重点区域表达待用户确认。

基于 main 2000345，新建本地 feat/home-five-cards。修改前 archive/stage6_v1.4-before-home-2000345/ 的 406 个受控文件及工作区交接共 407 份已逐项回读校验 SHA256。改动 design_preview/ 下 app.js、home.css、stage6-messages.js、index.html 及开发索引、交接和日志。HTML stage6_v1.4 → stage6_v1.5，Flutter stage6_v2.0 / 0.6.0+20 未改。导图索引分支与 Pages 入口分支的提交均未带入，当前基线单独补充五卡映射。

Chrome 独立与并排首页均加载真实牙刷，1440×900、390×844 首屏显示五卡。另查 360×740、430×932、390×650、844×390、1130×800 和英文窄屏，卡片未横向溢出，短屏需滚动。检查了旋转复位、模式选择、设备/刷牙/检测入口、牙位弹层、健康详情入口、成人/儿童/空记录和隔离浏览器下未观测、0%、单牙正值刷新。并排工作台无 hash 时默认助手，切换首页和直达 #home 均通过，最终验证未发现控制台或 HTTP 错误。截图在 output/playwright/home-five/。未做真机或 Flutter 测试，未提交、推送、合并、部署或构建 APK。

---

# HTML 在线原型部署 · 2026-12-19

用户明确要求在仓库主页添加可直接打开的预览网页，授权本轮 GitHub Pages 公网发布和首页链接。新增 Actions 工作流、静态构建脚本、根地址跳转及 docs/ONLINE_PREVIEW.md；README 提供自适应与并排预览入口。仅发布 design_preview/、assets/ 与根入口；构建时将本地 APK 链接转换为现有 Release 链接，不改冻结 APK。业务版本仍 HTML stage6_v1.4 / Flutter stage6_v2.0。牙刷资源公开分发授权待确认的说明保留。

修改前 archive/before-pages-20261219/396 个 Git 跟踪文件逐项 SHA256 核验。项目子路径下浏览器专项 7 项通过，无页面异常或资源失败；上线后的结果以最终在线检查为准。历史“不自动部署公网”不限制本轮明确要求。本轮不重建 Flutter/APK、不推进业务阶段；真机限制保留。


在线验收补记（2026-12-19）：Pages Actions 50471853693 成功，真实 HTTPS 网址同组 7 项检查全部通过，无页面异常或资源请求失败。证据 docs/verification/pages_20261219/online-checks.json；运行方式见 docs/ONLINE_PREVIEW.md。

---


# 关联分割仓库更名 · 2026-12-19

用户要求让 U-Net 与 YOLO 项目便于区分。关联仓库现为 Akeeeh/tooth-fluorescence-unet（多牙荧光语义分割 · U-Net）和 Akeeeh/tooth-fluorescence-yolo（多牙荧光实例分割 · YOLOv8n-seg）。本仓库 README 和个人主页链接已同步；两个训练项目标题、克隆命令及本地 origin 已同步。模型仍未接入应用。本次仅更名与文档更新，不改业务、模型、数据或发布附件，未重跑功能测试。修改前 archive/before-repo-rename-20261219/396 个 Git 跟踪文件已逐项回读 SHA256 核验；旧仓库 ID 与历史保留。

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

# 当前完整交接 · project_v1.18 · Stage6原生交付后文档更新

最后更新：**2026-12-17 22:13:17 +08:00**。项目目标：用HTML原型和Flutter实现智能牙刷场景的家庭口腔护理演示，串联真实可交互3D、模拟刷牙/检测、本地档案/趋势/PDF及Mock助手。当前业务 **stage6_v2.0 / App0.6.0+20**，HTML **stage6_v1.4**。本轮只核对事实、增量更新交接，不新增业务、不构建新APK、不进入下一阶段。以下本节为当前状态；其后历史记录中的“待HTML确认/未迁移/正式l10n仅4项”等仅代表当时版本。

## 1. 基线与本轮范围

更新前完整冻结 **archive/stage6_v2.0/**，599份文件逐项复制回读SHA256一致，含报告源码、新字体/许可、现有交付及近期证据，清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。此前project_v1.17完整496份基线和不完整project_v1.16均保留，本轮不覆写历史。证据 **output/handoff-20261217/evidence.json**。本轮同步工程与工作区两份PROJECT_CONTEXT.md，历史字节完整保留；下一次改动前冻结含本节的新基线，勿复用旧目录。

## 2. 工具链及实际锁依赖

本机Flutter **3.24.5 stable**（revision dec2ee5c1f98f8e84a7d5380c05eb8a3d0a81668）、Dart **3.5.4**；SDK路径output/toolchain/flutter-sdk-3.24.5/flutter/。本轮实际运行dart.exe --version确认3.5.4；读取SDK版本文件，不下载或升级工具链。pubspec约束与实际版本分开：下表来自当前pubspec.lock，完整66项（含传递/SDK包）见evidence.json。SDK包版本0.0.0为lock记录，不代表Flutter版本0。

| 直接依赖/开发依赖 | 实际锁版本 |
| --- | --- |
| fl_chart | 0.69.2 |
| flutter | 0.0.0 |
| flutter_lints | 4.0.0 |
| flutter_localizations | 0.0.0 |
| flutter_riverpod | 2.6.1 |
| flutter_test | 0.0.0 |
| go_router | 14.8.1 |
| intl | 0.19.0 |
| path_provider | 2.1.3 |
| path_provider_android | 2.2.1 |
| pdf | 3.11.1 |
| printing | 5.13.4 |
| webview_flutter | 4.8.0 |
| webview_flutter_android | 3.16.4 |
| webview_flutter_platform_interface | 2.10.0 |

Android最终构建使用本机JDK17.0.21.1+2、Android SDK D:/AndroidStudio/SDK和既有离线Gradle缓存；不改变全局Java设置。

## 3. HTML、Design System和用户确认

状态：**已确认**。工程绝对目录 **F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/design_preview/**，入口index.html，Design System为DESIGN_SYSTEM.md，字体唯一源typography.css；共享care-select.js/ui-refinements.css负责圆角选择菜单。用户已明确“我已确认当前网页原型可行，请你把这些调整迁移到APK”，该授权覆盖此前暂不迁移的停止点。

已确认鼠尾草绿/白卡/圆角/字体阶梯、中英界面/Mock助手、顶部桌面16px/手机12px留白、四个操作图标及复位原路径实心、柔和菜单、删除三句指定成人/首页文案，儿童教学说明保留。Flutter已用CareTokens、Pressable、CareSelect和离线NotoSansSC/NotoSerif落地。

电脑 **1440×900**、手机 **390×844**：12月15日HTMLv1.4定向中英首页/健康8组通过，复位与儿童说明检查通过（docs/verification/stage6_v1.4/summary.json）；更早v1.3专项49+回归197覆盖菜单/助手/17页、多尺寸。Stage6原生实际Flutter Web19项包括1440×900/390×844及360–430、短屏/横屏，模型与成员/语言隔离通过；17路由×5尺寸的Flutter组件测试通过。**这些是对应日期的开发证据，本轮没有重新进行视觉或浏览器功能验收。**

Stage1A-2逐页开发复核在docs/ui_visual_review.md，13组涵盖17路由：欢迎登录、首页、健康/牙位、档案趋势、设备、刷牙检测结果、助手、个人家庭设置、报告。原记录有320/320等历史断言；当前已获整体网页/Design System确认，但没有本轮17页逐一用户签收表，不将历史开发通过冒称当前逐页/真机签收。待确认：新APK手机视觉、键盘/触控/读屏、覆盖升级与性能及系统打印分享。

## 4. Stage0–7真实状态

| 阶段 | 真实完成状态与边界 |
| --- | --- |
| Stage0 | Android/Web Flutter骨架、路由、Riverpod、gen-l10n已有，已构建开发APK。 |
| Stage1A-1 | 17页HTML及桌面/手机/并排预览完成；当前原型已获用户确认。 |
| Stage1A-2 | Design System、排版/动效与后续图标/菜单修订完成；用户已整体确认当前网页并授权原生迁移。历史逐页开发复核保留，未取得独立17页逐项用户签字，也未取得真机视觉签收。 |
| Stage1B | 17条原生路由、组件/Mock仓储和局部模型组件已实现；当前APK0.6.0+20。 |
| Stage2 | 固定三成员、模拟设备/连接和表单入口已有；成员完整CRUD、分配/真实绑定未完成。 |
| Stage3A–3D | 原模型/API/许可与局部Bridge、真实牙刷GLB/底座、合批/兼容、成人32恒牙与独立20乳牙、重载/截图/记录隔离已开发验证；真机性能矩阵待验收。 |
| Stage4 | 原生与HTML计时→六步Mock→结果草稿→显式保存→档案闭环完成开发验证，无真实采集或识别。 |
| Stage5 | 档案/7、30、90天趋势、Dart pdf+printing和三视角报告完成，手机系统打印/分享待验收。 |
| Stage6 | HTMLstage6_v1.4已确认；独立Dart异步Mock助手、821对正式gen-l10n、语言偏好/字体及UI反馈已迁移并交付。真实AI未接入。 |
| Stage7 | 历史stage7_v1.0整合回归/私有仓库备份与冻结Demo附件已交付；当时原生仍Stage5，不含当前Stage6。未重做当前版本全量Stage7、生产发布/完整真机矩阵/临床验收。 |

Stage1A-1/1A-2原型与Design System已完成实现且当前已获用户确认，因此既有迁移有明确授权；此事实不授权后续新的业务阶段。

## 5. 页面、路由与关键文件

实际17路由：/welcome、/login、/home、/health、/record/:id、/archive、/trends、/report、/devices、/device、/profile、/family、/language、/brushing、/scan、/result、/assistant。/为重定向，牙位详情是弹层，不计额外页面。入口lib/main.dart、lib/app/app.dart、lib/app/app_router.dart、lib/ui/app_shell.dart；welcome/login→auth/auth_pages.dart；home→home/home_page.dart；health/record→health/health_page.dart；archive/trends→archive/archive_pages.dart；report→archive/report_page.dart、report_pdf.dart、report_model_views.dart；设备/我的/家庭/语言→settings/settings_pages.dart；刷牙/检测/结果→flows/flow_pages.dart；assistant→assistant/assistant_page.dart（路径均相对lib/features/）。

最近原生关键改动：assistant_service.dart/assistant_controller.dart独立异步服务和成员会话；data/locale_preferences.dart独立偏好；l10n/app_zh.arb/app_en.arb及生成类、care_localizations.dart/localized_text.dart/phrase_catalog.dart；ui/care_select.dart/language_toggle.dart/member_switch.dart及app_theme.dart；assets/web/dental/care-bridge.js增加已有英文牙名透传。tools/generate-l10n-catalog.cjs验证语义资源，正式gen-l10n已执行。原始两牙齿HTML、GLB/SVG路径保留；只模型区域由ModelSurface/DentalModelWebView承载，不用整网页包装原生UI。

## 6. 数据模型与状态关系

lib/data/models.dart：Dentition{permanent,primary}、ObservationState{unobserved,observed}、DemoPlaqueBand{unknown,none,low,medium,high}；分档wire为unknown/none/mild/moderate/severe，0零值、(0,12]低、(12,24]中、>24高均仅演示。FamilyMember含id/name/role/age/dentition/done/weekly；modelDentition按age<12乳牙、>=12恒牙教学展示，历史牙列不改。DetectionRecord含id/memberId/time/dentition?/deviceId?/mode?/isDemo/Map<int,double?> teeth，派生observation、coverageRate、severity、inventory/toothStates等JSON字段。业务0–100，桥接边界仅除100一次；null/缺失为未观测，不入均值，已观测0有效且入均值。未知牙列旧记录不按当前年龄补写。

CareRepository.load/save→MockCareRepository→DemoStore；写schema3，兼容读1/2/3。Native私有stage1b_demo_records.json，Flutter Web键stage1b_demo_records，保存串行/同ID幂等，坏数据不覆盖。repositoryProvider→recordsProvider→memberRecordsProvider；memberIdProvider→memberProvider。connected/brushMode/archiveRange/clock独立；scanDraftProvider/DemoScanSession锁定成员，切成员或重启取消旧回调，只有显式保存入档。RecordAnalysis共用档案/趋势/报告，本地日历7/30/90天、未来排除、缺测不补零/不连线，阳性频率只按有效观测分母。

languageProvider独立LanguageController，键stage6_language_v1；异步读有revision防覆盖、串行写，失败提示，不重建Repository/成员/设备/模式/检测草稿。assistantProvider为常驻控制器，按memberId隔离内存会话/草稿、取消+generation拒绝迟到结果、错误原上下文重试、最多80消息；模板key/args随语言重绘，用户原文不变，App进程结束不保留。成人/儿童语言阈值<18与模型<12用途不同。原旧同步ChatController已移除。

HTML仓储另为tooth_elf_stage4_demo_records_v1/schema1，语言tooth_elf_language_v1，不与Flutter Web/Native互导。HTML模型截图会话最多12份，刷新清除；Native DentalCaptureRepository私有stage3c_dental_captures保存memberId/dentition/recordId/detectedAt/capturedAt/png/demo最多12份。报告三图为临时产物，不写检测或截图仓库。

## 7. 真实/Mock/预留接口

真实运行：本地网格/WebGL/GLB交互、计时、本地JSON保存与PNG/PDF生成。固定三位演示成员林沐22/悠悠6/陈宇28，前两位各6条初始记录、陈宇空；原历史日期2026-12-03不挪到今天。登录、连接/电量86%、刷头天数、六步采集/分析动画、菌斑参数、全部助手回复为Demo，无真实账户/BLE/相机/识别/云/LLM。AssistantService.reply与CareRepository/ModelController是可替换边界，不代表服务已接通；Mock为本地延时/模板，无实时AI推理。症状/用药只给边界，常驻“仅供参考，不替代专业牙医检查”。

报告客观列演示记录/范围/时间/设备或未记录/均值/趋势/FDI/未知，非诊断。Dart pdf生成、printing提供预览/系统入口；HTML使用浏览器打印。三图按范围最新记录自身牙列和值、正前0°及模型左右±60°、960×720、ready/匹配后同步capture；空记录/未知牙列不伪造图，教学插图不能替代可操作3D或个体扫描。

## 8. 资源绝对路径、维护、Bridge与限制

牙齿资源根已提供：**F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/**。原成人主入口 **F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/牙齿牙龈_精简交互预览.html**；Flutter资产副本 **F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/assets/web/dental/牙齿牙龈_精简交互预览.html**。独立乳牙入口同目录牙齿乳牙_精简交互预览.html及对应assets副本。本轮实际可读检查结果：16/16，逐项结果见evidence.json；失败路径无，不是猜测路径。

DentalVista源码维护根 **F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/DentalVista/**，lite.js/lite.html/lite.css与vite.lite.config.js维护成人；lite-child.js/html/css及独立构建配置维护儿童。本轮不修改原目录、不构建上游。后续改功能需先复制受控维护副本并冻结，Vite构建dist-lite/或儿童产物，再按实际script/link引用内联；当前无已验证自动内联流水线，不直接压缩单文件当主要维护源码。运行不依赖其node_modules/完整版dist/线上站点。

插件为webview_flutter4.8.0、Android3.16.4、platform_interface2.10.0；Bridge维护assets/web/dental/care-bridge.js及lib/features/models/model_bridge.dart，Native JS channel CareBridge。必须等window.__lite.ready===true再写值/安装事件，支持已开发验证的FDI选牙/英文名、plaque.setFDI/getFDI/clearAll、区域/张口、精确复位、同步PNG capture、成员/记录恢复与resize；自有适配层保存unknown快照，不能把默认颜色当观测0。完整调用契约见源码与历史3D报告，浏览器结果不等于Android系统WebView实机通过。

成人单文件32恒牙，乳牙隐藏；儿童使用另一份独立20乳牙教学模型，不能把“乳牙隐藏”扩张为全项目无乳牙。仅按年龄教学策略，无混合牙列或个体扫描。菌斑Shader视觉模拟，不是实测牙面面积/疾病，模型本体不持久化业务数据；记录由Repository管理，加载后重放。可选原生引擎备选DentalVista/blender/dentalvista.glb历史解析10,475,180bytes/174节点/138mesh、32恒牙/0乳牙，需过滤其他结构；缺Shader/区域/张口/UI交互，不等价替代当前WebView，未实施原生引擎迁移。

DentalVista MIT全文与Copyright(c)2026 FreedomAI 自由动脉 / FreedomIntelligence及教学/非临床限制保留，assets/licenses/DentalVista-LICENSE.txt与third_party_licenses/副本保留；Three.js与NotoSansSC/NotoSerif OFL打包，main.dart LicenseRegistry注册。原单文件历史缺可检索内联版权与“完整配套许可已随包”分别记录，不声称新增了内联声明。

牙刷原始来源 **E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/**，本轮核对index.html、viewer.html、source/model.js、docs/Three.js-LICENSE.txt、models/assembled.glb可读性。原GLB及assets/models/toothbrush/assembled.glb为80,987,496bytes；运行副本assembled-runtime.glb为52,069,388bytes，历史验证57primitives/1,538,360三角形，并非原件同字节。本轮源/副本哈希比对见evidence.json：牙齿牙龈_精简交互预览.html=一致；牙齿乳牙_精简交互预览.html=一致；牙刷原GLB=一致；MIT=一致。首页/设备是真实牙刷GLB，健康/结果是真实牙齿WebGL，不以图/视频伪装3D。牙刷公开分发授权仍待核实，DentalVista MIT不覆盖牙刷。

## 9. 3D、测试命令与证据日期

12月15日原生迁移实际结果（不是12月17日重新测试）：57项Flutter通过；最后复位颜色/按钮字号微调后3项定向通过；Dart analyze无问题；实际Flutter Web19项（真实牙刷57批次、儿童20/成人32、各自记录/null/0、语言与成员隔离、多尺寸）通过；五份DartPDF6/6/5/56/2页共75页，全页渲染/字体/文本/三图/边界/分页通过，英文界面中文残留0；最终Web/Release构建成功，18APK资产SHA/双字体登记/v1-v2签名/旧证书一致。

当时命令：本地dart.exe配flutter_tools.snapshot --suppress-analytics --no-version-check gen-l10n、test、build web --web-renderer html --no-pub；dart analyze lib test；Playwright CLI run-code --filename tools/verify-stage6-native-browser.js；JDK17下android/gradlew.bat --offline --no-daemon -I ../output/stage3C_v1.2/local-maven.gradle -Ptarget=lib/main.dart -Ptarget-platform=android-arm,android-arm64,android-x64 assembleRelease；tools/verify-stage6-native-apk.ps1；MinerU本地Python执行output/stage6_v2.0/verify-pdf.py。具体最终日志analyze-delivery.log、test-acceptance.log、toolbar-test.log、browser-acceptance.json、pdf-final.log、build-release-final.log、apk-integrity.json均在output/stage6_v2.0，正式摘要docs/verification/stage6_v2.0/summary.json。PDF用了此前真实模型PNG测试夹具，不冒称本轮手机新采集。

12月17日访问修复实际已执行：检查并恢复本机Node4222静态服务，新增工作区打开护牙精灵.cmd及local-access-20261217/open-preview.ps1（隐藏启动Node、探测服务、打开浏览器）；用Node http实际GET网页和APK，均200，APK哈希与冻结包相同，证据../local-access-20261217/access-check.json。本轮交接执行Get-Content/rg、dart.exe --version、读取pubspec.lock/SDK、fs.stat/readFile源文件可读性、SHA比对、完整archive复制回读、增量写入及历史字节检查。最初查找router.dart/care_record.dart/dental_repository.dart未找到，已核对实际app_router.dart/models.dart/mock_repository.dart；这些查找错误不是项目资源丢失。

本轮未执行新Flutter test/analyze/build/gen-l10n、浏览器GPU/布局/截图、PDF生成/逐页复审、adb查询/安装/覆盖升级、手机系统打印/分享/实体打印、iOS/Safari/读屏/性能或临床测试。12月15日adb无设备仅当时结果，不能称今天已查询。

## 10. 交付、已知问题和下一步条件

本地冻结APK **F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/deliveries/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk**，53,871,664bytes，SHA256 **17fe18830f5b3b4be274e655bbf552845f5a7208ce2e73e29792d9c30cd80e78**；同包名/旧开发证书，versionCode20。Release模式开发验收包，非生产商店签名；真机安装/保数据升级未验证。

预览http://127.0.0.1:4222/design_preview/index.html?rev=stage6_v1.4#health ，下载http://127.0.0.1:4222/deliveries/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk 。仅本机地址，服务停止会不可访问；双击 **F:/GPTworkplace/re_develop_app/打开护牙精灵.cmd** 可恢复，不依赖聊天会话中的旧进程。不能给另一台手机直接使用127.0.0.1；可复制本地APK到手机。远端私有Stage7附件保持旧快照，本轮未提交/推送/发布。

待解决：Mate70/HarmonyOS目标机加载/切页/手势/字体/性能与读屏；Android系统WebView重建、真实输入法、打印/分享；真实成员设备CRUD/硬件/摄像/识别/AI/云同步均未实现；牙刷分发权待核实；SDK/Pub位于output缓存，清理后需恢复。历史NDK/CupertinoIcons构建提示未阻止已生成包，原Three.js弃用警告不等于修复。原路径当前可读性以evidence.json逐项为准，不承诺外置盘永久可用。

建议下一步优先在目标手机验证当前APK安装/覆盖升级及原数据、双语和成员隔离、真实3D/键盘、打印分享/性能，再按真实反馈修正。**HTML原型与Design System已由用户确认**，不需要重复索要已获授权；新的业务/硬件/AI集成或新阶段仍需明确范围。当前仅完成交接并停止，不自动进入下一阶段。


---

# 当前交接 · stage6_v2.0 / App 0.6.0+20 · 已确认网页原型的原生迁移

更新时间：2026-12-15 19:28:35 +08:00。用户明确“我已确认当前网页原型可行，请你把这些调整迁移到APK”，本轮覆盖此前“暂不迁移/待HTML确认”的停止点。已将 **HTML stage6_v1.4 / Design System** 的 Stage6 Mock 助手、全站中英、字体和近期UI调整迁入原生 Flutter，并冻结新APK；不进入其他阶段，不自动提交/推送/发布。

- 新包：**ai_tooth_protection_elf/deliveries/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk**（工程内省略前缀），**53,871,664 bytes**；App **0.6.0+20**，业务 **stage6_v2.0**，网页基线 **stage6_v1.4**。SHA256：**17FE18830F5B3B4BE274E655BBF552845F5A7208CE2E73E29792D9C30CD80E78**。与stage5_v2.3同包名/同证书，版本码19→20；未执行手机覆盖安装。
- 修改前首次archive/project_v1.16/492份因.gitignore未锚定archive/而漏掉lib/features/archive/四份源码；发现后暂停后续改动，从project_v1.10恢复并与独立Stage7快照及本轮确定性转换逐字节核验，建立独立完整 **archive/project_v1.17/496份**，SHA回读一致。旧不完整档保留；.gitignore现为/archive/，报告源码已纳入可版本化范围。恢复证据见docs/verification/stage6_v2.0/archive-recovery.json。
- 独立Dart AssistantService/Mock服务、可取消异步请求、成员会话与草稿、成人/儿童话术、加载/失败重试/清空确认、最多80条；原始输入保留，模板回复按语义key随语言重绘。未连接真实AI。语言风格<18，教学模型牙列<12，两者用途不同。
- 正式gen-l10n **821对**中英资源绑定17条原生路由、表单/提醒/菜单/助手及Dart PDF；语言独立持久化stage6_language_v1，不重建Repository/成员/设备，不改变记录或未保存检测草稿。报告可单独选择语言。
- 沿用CareTokens/Pressable/CareSelect：顶部桌面16/手机12留白；助手成员卡窄屏两列；四枚操作图标及复位原路径实心；圆角白色弹层/浅绿选中/44px选项/键盘与返回关闭。移除三句指定成人/首页文案，儿童说明保留。NotoSansSC正文与离线NotoSerif英文标题，字阶/辅助灰/1.5px线性导航迁移完成。新字体及许可登记在assets/licenses/THIRD_PARTY.md。
- 原始牙齿HTML与GLB未改。只在自有care-bridge.js透传已有name.en；页面/导航/状态/PDF为原生，WebView仅模型区域。旧记录schema与null/0含义、历史日期、旧APK/Release不改。
- 本轮 **57项Flutter测试**、末次图标/字号后 **3项定向测试**、Dart analyze无问题；实际Flutter Web **19项**含真实57批次GLB、20乳牙/32恒牙、成员记录/unknown/0与多尺寸；五份真实Dart PDF **75页**全页渲染/字体/三图/边界/分页通过，英文无界面中文残留；最终Release构建成功，18资产SHA及字体登记/签名/旧证书一致。完整范围与日志见docs/STAGE6_NATIVE.md及docs/verification/stage6_v2.0/summary.json。不得叠加历史测试数冒称本轮。

当前adb无设备；**真机安装/覆盖升级、Android系统WebView与键盘/读屏、Mate70性能、系统打印分享仍待验收**。此为沿用开发证书的Release模式开发验收包，非商店生产签名。Mock/模拟菌斑不构成诊断，助手仅供参考。HTML工作台下载入口更新为本轮包（本机4222）；远端Stage7 ZIP/APK仍旧冻结快照，本轮未推送。交接后停止；下一次改前先完整冻结当前stage6_v2.0到新目录并核验，不覆盖project_v1.17或本次交付。

---

# 当前交接 · project_v1.16 / HTML stage6_v1.4 · 实心复位与文案精简

更新时间：2026-12-15 17:11:51 +08:00。用户要求截图中的牙齿复位图标也改成实心，并去掉“成人恒牙 32 颗 · Demo”“恒牙示意 · 按年龄自动展示”“连接、电量与护理记录均为 Demo / 演示数据”三句页面文案。

本轮仅HTML：typography.css把.dental-reset svg/path从通用线性规则排除，复用原SVG路径实心填充；app.js移除首页hero-foot说明，并在成人牙列时不生成指定的年龄展示标签及模型底部说明节点。儿童原有说明保留。index.html版本/资源缓存更新为 **stage6_v1.4**。不改模型、复位事件、业务数据或翻译资源；旧词条保留但页面不再引用对应成人/首页文案。

修改前完整存档 **archive/project_v1.15/**，**474份**完整源码/配置/模型/许可/正式文档/冻结交付/近期验证与截图、工作区交接及Git元数据，逐项复制回读SHA256一致，清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。下一次编辑前冻结包含本节的当前 **project_v1.16** 到新目录，不复用旧标签。

本轮定向浏览器检查：首页/牙齿健康×中英×1440×900/390×844共 **8组**，三句及其英文不再显示、无空成人说明节点、无横向溢出；复位SVG实际fill为深绿/stroke为none，点击后模型仍ready，儿童20乳牙教学说明仍显示。已查看中文手机健康页与电脑首页截图。无未捕获页面错误；JS语法/diff及最终文件完整性见 **docs/verification/stage6_v1.4/summary.json**。原始新证据output/stage6_v1.4/，截图output/playwright/stage6_v1.4/；没有重复跑上一版246项全回归，也没有Flutter/gen-l10n/PDF/APK/真机新验证。

本机预览 **http://127.0.0.1:4222/design_preview/index.html?rev=stage6_v1.4#health**，首页改#home，独立App页加&app=1；刷新旧页即可载入新资源。只监听本机，不是公网地址。Flutter/APK仍 **stage5_v2.3 / 0.5.3+19**；冻结Stage7 ZIP/APK与远端Release未更新，未提交/推送。当前HTML/Design System待视觉确认，用户“暂不迁移Flutter”继续有效，原生Stage6/真机验收仍未完成。交接更新后停止。

---

# 当前交接 · project_v1.15 / HTML stage6_v1.3 · 三处 UI 反馈

更新时间：2026-12-14 21:49:28 +08:00。用户三张截图要求修正助手成员卡与顶部栏粘连、模型操作图标实心、展开选择列表风格。本轮只修改 HTML 原型，不迁移 Flutter；当前 **HTML stage6_v1.3 / 文档 project_v1.15**，Flutter仍 **stage5_v2.3 / App0.5.3+19**。当前HTML/Design System待用户视觉确认，未进入下一阶段。

## 修改与追溯

- 修改前完整冻结 **archive/project_v1.14/**，**429份**完整源码/必要配置/模型/许可/正式文档/现有交付/上轮证据和截图、工作区交接及Git元数据，逐项复制回读SHA256一致；清单 ARCHIVE_MANIFEST.md / SHA256SUMS.txt。历史存档/交付及外部原资源不改。下一轮修改前冻结包含本节的当前 **project_v1.15** 到新目录，不复用project_v1.14。
- 顶部与滚动内容固定保留桌面16px/手机12px间隔；相应减少内容内边距，保留页面初始位置。桌面>1050px的助手成员卡在内容区内吸顶，完整保留卡片圆角并与顶部栏分开；窄屏仍为普通布局。间距规则限定screen，不改变打印页留白。
- typography.css排除四枚 dental-action-icon 的统一空心覆盖，恢复原SVG的 fill:currentColor / stroke:none；原路径、22px图形、44px按钮、点击/长列滚动与PNG会话行为保留。普通导航图标及顶部复位的线性规则保留。
- 新增共享 **care-select.js / ui-refinements.css**：日期、成员、模型范围、牙位、报告、弹窗、工作台等所有单选使用统一圆角白色菜单、柔影、浅绿选中底与勾选；标签和控件在窄屏整组换行。菜单支持上下翻转/滚动、44px行高、方向/Home/End/Enter/Esc/Tab/字符搜索、外点关闭、单菜单、禁用项与焦点恢复。保留隐藏原select的value/options/input/change契约，不新增业务数据或翻译词条；该组件脚本未加载时保留原生select。
- app.js仅更新弹窗Tab候选过滤，跳过隐藏原select。index.html登记新脚本/样式并递增缓存版本，typography.css仍最后加载。用户原三图原字节副本在docs/feedback/stage6_v1.3/。

## 本轮实际测试

专项浏览器 **49/49**，现有助手/全站中英回归 **197/197**，合计 **246项**通过，无未捕获页面错误或外部API请求。覆盖1440×900、390×844、360×740、430×932、390×560、844×390；中英菜单边界/选项触控、值与语言保持、键盘/关闭/单次change、32牙位长列表/搜索、真实模型控制、独立报告语言/范围、弹窗焦点、工作台双预览及实际宽高联动。已查看关键桌面/手机菜单、滚动助手卡片与实心图标截图。

源码JS语法与git diff --check通过。最终完整性另见 **docs/verification/stage6_v1.3/summary.json**；开发记录 **docs/STAGE6_UI_v1.3.md**；新原始证据 **output/stage6_v1.3/**，截图 **output/playwright/stage6_v1.3/**。197项回归中的牙位选择改为实际操作新菜单，未强制操作隐藏select。

调试记录保留：前两次夹具使用Upper jaw旧预期/未完整重载导致初始90天而非30天；随后定位真实的自动滚入视口后菜单被scroll事件提前关闭问题，已改为跟随锚点定位，仅当控件离开可视区域才关闭。最终以ui-final2.json和assistant-regression.json为准，不引用中途通过数冒称完成。Three.js原弃用警告保留。

## 预览、限制与停止点

本机预览 **http://127.0.0.1:4222/design_preview/index.html?rev=stage6_v1.3#assistant**；档案菜单改#archive，独立App页加&app=1。原v1.2页面需刷新或使用新链接。服务仅监听本机127.0.0.1，非公网/另一台手机网址；重启PREVIEW_PORT=4222后运行node design_preview/serve.cjs，默认端口仍4173。

本轮未重新gen-l10n、生成PDF、构建APK或执行Flutter测试；550项资源与此前PDF数字为历史证据，不能当本轮新测。Flutter/原生模型资产/业务仓储/依赖与冻结APK/ZIP保持基线；未推送或更新Release。真机/系统键盘/WebView/打印分享/无障碍读屏实机尚未验收。Stage6原生助手和全站gen-l10n迁移仍待当前HTML/Design System明确确认及授权。全部检测与助手仍Demo、未知不等于0、模拟菌斑非诊断，助手仅供参考，不替代专业牙医检查。更新交接后停止。

---

# 当前交接 · project_v1.14 · Stage 6 HTML 复核 / stage6_v1.2

更新时间：2026-12-14 21:18:15 +08:00。用户本轮重新指定 Stage 6 助手与国际化，并明确选择“先复核 HTML，暂不迁移 Flutter”。本轮已完成现有 HTML 开发侧复核与一处通知可读性修正；**HTML / Design System 仍待用户明确确认，原生 Stage 6 尚未完成**。

当前工作区 HTML **stage6_v1.2**；Flutter **stage5_v2.3 / App 0.5.3+19**；交接文档 **project_v1.14**。冻结的 Stage7 ZIP 内仍为 stage6_v1.1，APK/Release 未更新；本轮未提交、推送或重新发布。

修改前完整存档 **archive/project_v1.13/**：376 份完整源码/配置/模型/许可/正式文档/当前交付/关联测试输入、工作区交接及 Git 元数据，逐项复制回读 SHA256 一致。清单 ARCHIVE_MANIFEST.md / SHA256SUMS.txt。旧存档、交付、原资源未改；下次编辑前先冻结包含本节的当前 **project_v1.14** 到未占用目录，不复用 project_v1.13。

## 本轮变更与验证

- 截图发现深绿色语言切换/通知提示条被辅助灰字规则覆盖。仅将 typography.css 的 .toast 绑定已有 --text-on-dark 白字令牌，并更新 index.html 的 revision/资源缓存标签为 stage6_v1.2；未改字号、布局、聊天业务、词条、模型或依赖。
- 本轮新执行：Mock 服务 **12/12**；主浏览器 **197/197**（17 页中英、1440×900 / 390×844 / 360×740 / 430×932，助手另含短屏/横屏）；补充流程 **14/14**；HTML 报告 **12/12**。覆盖加载、空输入、取消/重试、成人/儿童话术、常驻免责声明、成员隔离、原输入/草稿/设备/历史随语言保留、弹窗及检测流程；未见未捕获页面异常或外部 API 请求。
- 通知修正后另查中英×电脑/手机 **4 组**实际白字及横向适配，补拍稳定后的成人界面、儿童英文 Mock 回复；已查看关键手机/电脑/通知/报告截图。不是用户视觉签收或全部页面人工逐项签收。
- **550** 对 ARB 的 key/占位符一致；在独立 output/stage6-review-20261214/l10n_contract/ 实际执行 gen-l10n，生成 zh/en 三份 Dart 类，untranslated={}。正式 lib/l10n 仍为旧 4 项，未接原生全站国际化。
- 本轮实际中英浏览器 PDF 各 **5 页**；中文 630894 bytes，英文 615900 bytes，含三张解码后的真实模型 PNG；报告单独选语言不改界面或历史。未进行全 PDF 逐页字体/边界审计，不是 Flutter pdf/printing 新验证或手机系统打印/分享验收。

原始行为回归在 v1.1 上完成，其后只改通知字色与入口缓存标签；修正后仅执行相关视觉核验，未把旧日志重命名成新测试。完整新证据 **output/stage6-review-20261214/**，截图 **output/playwright/stage6-review-20261214/**，可移植摘要 **docs/verification/stage6_v1.2/summary.json**；当前说明 **docs/STAGE6.md**。

## 预览与停止点

本机服务已启动并返回 HTTP 200：**http://127.0.0.1:4222/design_preview/index.html?rev=stage6_v1.2#assistant**。独立 App 页加 &app=1；工作台支持电脑/手机/并排。服务只监听本机，不是公网或另一台手机可访问的网址；重启可设置 PREVIEW_PORT=4222 后运行 node design_preview/serve.cjs。默认未设置端口时仍为4173。

初次浏览器在沙盒内因 crashpad 启动失败；获准后使用隔离本机 Chrome 与同环境静态服务。初次 gen-l10n 受 AppData 遥测写入权限限制，改用本轮目录内进程级 APPDATA 并抑制分析后成功，未改系统设置。原有 Three.js 弃用警告保留。

本轮不迁移 Flutter、不构建新 APK、不进入下一阶段。原生待办仍为独立 Dart AssistantService、异步成员会话与成人/儿童模板、全站 gen-l10n（页面/弹窗/通知/助手/Dart PDF）和保留状态的语言切换；只有用户明确确认当前 HTML 与 Design System 并授权后才能开展。真机 WebView/键盘/触控/性能/覆盖安装/系统打印分享仍未验收。全部助手与检测为 Demo；未知不等于0，模拟菌斑不是诊断，助手仅供参考、不替代专业牙医检查。当前资源路径可读取，原资源保持只读。更新交接后停止。

---

# 当前交接 · project_v1.13 · 首页两个下载直链

更新时间：2026-12-14 20:45:04 +08:00。用户要求将GitHub首页HTML原型下载与APK下载分成明显入口，并反馈点击README本机地址无法打开。本轮仅调整下载说明/链接，不修改产品、模型、依赖或冻结Release。

README顶部增加两个独立三级标题直链：HTML原型完整ZIP（约198MB，含HTML/必要模型/Flutter源码/测试证据）与Android Debug APK（约122MB，App0.5.3+19）；快速体验区也改为实际可点击附件链接。明确下载ZIP不是在线网页，解压后进入ai_tooth_protection_elf目录再启动Node。本机127.0.0.1地址改为代码文字，注明仅启动本机服务后可复制访问；不再伪装成在线演示入口。未部署网站、未更改私有权限。

修改前完整冻结archive/project_v1.12/，374份Git源文件/配置/资源/文档/截图、当前五份交付、三份回归关联脚本、工作区上下文及Git配置/索引逐项SHA256回读一致。清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt只读。新增本轮诊断与验证记录仅在output/github/project_v1.13/。

实时核对GitHub Release：APK和ZIP均uploaded，字节数/远端SHA与既有冻结记录一致；核对ZIP包含stage6_v1.1 HTML与两份牙列单文件、Bridge、牙刷运行GLB和预览服务，无缺失运行资源。文档检查覆盖两个标题直链/关键本地说明/本地链接/历史保留及产品字节；不重跑Flutter或业务回归。

版本仍HTML stage6_v1.1 / Flutter stage5_v2.3 / App0.5.3+19。Stage6原生/最新视觉/真机验收限制不变；当前为私有仓库，协作者需登录并获授权。源码main同步后停止，不因链接调整自动公开或新增HTML在线部署。下轮修改前完整冻结当前project_v1.13，不复用project_v1.12存档。

---

# 当前交接 · project_v1.12 · 面向协作者的GitHub首页

更新时间：2026-12-14 15:16:53 +08:00。用户要求编写便于其他人了解功能、查看与修改平台的GitHub主页README。本轮仅文档/说明图更新；HTML stage6_v1.1、Flutter stage5_v2.3 / App0.5.3+19及Stage7 Release均不变，未推进新业务或原生迁移。

README已重写为平台介绍、功能对照、三张HTML截图/Flutter Web截图链接、私有访问与Release下载、克隆/Node预览/Flutter运行、架构目录、可点击修改入口、数据/模型约定、验证与FAQ、许可说明。默认HTML端口4173来自serve.cjs的实际默认值；旧Stage7运行说明中的4231是可选环境覆盖，均仅供本机。明确区分HTML新版Mock助手/全站双语与尚未迁移的Flutter部分，不以截图冒称真机。旧README完整原文移到docs/history/README_before_project_v1.12.md，历史相对链接按当时仓库根解释。

修改前完整冻结archive/project_v1.11/，369份文件逐项回读SHA256一致：全部358份Git源文件/配置/模型/文档、五份当前交付、三份回归关联脚本、工作区上下文及Git配置/索引。存档清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt只读保留。新增docs/images/readme/四份真实Stage7截图原字节副本；没有修改源截图或产品。

本轮检查README本地链接/图片、目录与源码定位、代码围栏和版本/限制表述；仅文档变更，不重跑Flutter/浏览器业务测试。README引用的46/560/14/75页结果属于Stage7历史同基线，不是本轮新测。GitHub继续使用Akeeeh/ai-tooth-protection-elf私有仓库main；同名Stage7 Release与五份附件冻结不变。

当前原生Stage6新助手/全站中英/字体、最新HTML与Design System确认、目标手机/系统打印分享仍待完成；不因README完善而改变验收结论。README文档版本project_v1.12；同步并核验GitHub main后停止。下一轮编辑前完整冻结当前project_v1.12，不能复用project_v1.11存档。

---

# 当前交接 · project_v1.11 · GitHub私有备份

更新时间：2026-12-14 14:26:54 +08:00。用户明确要求上传项目，并选择新建ai-tooth-protection-elf私有仓库。本轮完成GitHub备份；网页仍stage6_v1.1，Flutter仍stage5_v2.3 / App0.5.3+19，不是业务升级或Stage6原生迁移。

## GitHub结果与本机Git

- 私有源码仓库：https://github.com/Akeeeh/ai-tooth-protection-elf，账号Akeeeh、默认分支main。保持私有，未公开分发模型。
- Stage7 Demo预发布Release：https://github.com/Akeeeh/ai-tooth-protection-elf/releases/tag/stage7_v1.0。五份附件（APK/源码证据ZIP/两份SHA256/PACKAGE_VERIFICATION.json）全部uploaded，GitHub返回SHA256与本机逐项一致。APK121992308 bytes，ZIP198457238 bytes；冻结文件未改。
- 首次源码导入commit：6d7390b281fa34a3acf272cb5d3af840c223d8aa，保留原Stage0历史；该导入共357文件，Git blob与本机文件字节逐项一致。main随后加入本轮交接文档。远程origin=https://github.com/Akeeeh/ai-tooth-protection-elf.git；本地master保留并跟踪origin/main，未强制推送或覆盖已有远程内容。
- 完整上传证据：docs/verification/github-project_v1.11.json；额外操作日志仅在output/github/project_v1.11/本机保留，不入Git。

## 存档与修改

修改前archive/stage7_v1.0/完整冻结541份源代码/必要配置/模型许可/正式文档/APK/Stage7证据及工作区上下文、修改前Git配置/索引，逐项SHA256回读一致；从已核验的Stage7交付ZIP恢复完整版本，保留相对结构。旧archive和deliveries只读保留。下一轮修改前先冻结含本节的当前project_v1.11，不能复用stage7_v1.0存档。

本轮仅配置.gitignore/.gitattributes、增加GitHub入口/验证证据并更新README/AGENTS/CHANGELOG/两份PROJECT_CONTEXT。忽略archive/output/SDK与依赖构建缓存、机器local.properties、交付APK/ZIP、环境/签名凭据；.gitattributes禁用自动换行转换，保持源文件/内联模型哈希。源码清单检查无超100MiB文件、无高置信度密钥匹配。原牙刷GLB约77MiB触发GitHub大文件建议提示，但上传成功，未擅自删减模型或改用外部资源。

## 当前实现与测试边界

本轮业务/模型/依赖字节未改，没有重跑产品测试。Stage7的46 Flutter、560 HTML、14 Flutter Web和75页Dart PDF属于之前同一基线的新测试，详见docs/STAGE7.md与docs/verification/stage7_v1.0/。ZIP保留完整原始证据，源码Git中保留精简JSON。GitHub中历史文档的deliveries/output本地链接不作为远程附件入口，统一用Release下载；127.0.0.1只用于本机运行。

Stage6原生新助手/全站中英/当前字体仍未迁移，最新HTML与Design System仍待确认，真机WebView/性能/升级/打印分享未验收。全部登录/连接/检测/助手为Demo，儿童教学规则不代表真实牙列，未知不等于0；牙刷公开分发许可仍待核实。当前备份完成后停止，不自动开源、发布生产版或推进新功能。

---

# 当前交接 · stage7_v1.0 · 现有版本回归与本地最终交付

更新时间：2026-12-14 13:26:30 +08:00。工程根F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf。当前交付stage7_v1.0；HTML仍stage6_v1.1；Flutter业务仍stage5_v2.3 / App0.5.3+19。用户本轮明确指定Stage7回归、设计检查、工程检查及最终交付，不要求大规模重写。

本轮开发侧回归/交付完成，**整套原生功能与真机验收尚未全部完成**：Stage6新AssistantService/全站中英/最新字体仍未迁移，最新HTML与Design System仍待用户确认；原生英文仅选中状态、助手仍旧固定话术。本轮不把Stage7指令当作Stage6视觉签收，不擅自迁移。

## 存档、变更与真实测试

修改前archive/project_v1.10/ **450份**完整文件复制/回读SHA256一致，结束再次450份核验无变化，ARCHIVE_MANIFEST.md/SHA256SUMS.txt只读保留。仅3份测试改为TEST_ARTIFACT_DIR隔离输出，新增tools/stage7与交付/状态/运行/手机验收文档，更新README/AGENTS/CHANGELOG/资产清单和两份上下文。lib/assets/design_preview/pubspec+lock **138份字节未改**，5组原资源副本SHA一致；外部资源只读。

本轮新执行：pub get --offline通过；analyze无问题；Flutter测试**46**通过；HTML浏览器**560**通过（136组中英视口）；Bridge/数据/助手Node **26**通过；当前Flutter Web真实模型/六尺寸/重载/隔离 **14**通过；五份新Dart PDF共**75页**全部渲染/文字/字体/图片/边界通过（复用既有PNG fixtures）；HTML中英新PDF各5页。本轮实际生成Debug APK、16项包内资源与签名核验通过。详细分项/失败过程/实际命令在docs/STAGE7.md和output/stage7_v1.0/summary.json，不沿用旧测试数字。

首次flutter build apk --debug因Studio JDK25失败，后用JDK17+已有官方离线Maven缓存在android执行assembleDebug成功；未改全局JDK配置。当前Web亦本轮构建成功。沙盒浏览器/ADB失败后在获准环境完成查询/测试；ADB无设备、AVD为空。Android真机/Mate70性能、系统WebView/触控/键盘/覆盖更新/打印分享及iOS/Safari未执行，桌面结果不替代。

## 交付与入口

- 新Debug：deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-debug.apk，**121992308 bytes**，SHA256 **9f73e53ffce050fa1e86ee557aef437ba05bfe85ba0f9247830e8b01b1084c1b**；0.5.3+19、minSdk21/target34、三ABI、与旧包同验收证书；无安装/升级验收，不是生产发布。
- 源码/原型/APK/证据ZIP：deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-source-and-evidence.zip；包内逐文件SHA，外附.sha256及PACKAGE_VERIFICATION.json。SDK/Pub/Gradle缓存和历史archive不打包，新机器需准备依赖。
- 旧Release仍deliveries/stage5_v2.3/AI-Tooth-Elf-stage5_v2.3-release.apk，52504934 bytes，SHA4186b1a041a261d1d7849b15d56112fe8cb717b19ae1b3e342f366e764ad5334，未覆盖。
- HTML当前本机服务http://127.0.0.1:4231/design_preview/index.html?rev=stage6_v1.1；独立手机加&app=1#home。Flutter Web验证服务http://127.0.0.1:4181。均本机只读预览，不是公网/另一台手机网址；重启见docs/STAGE7_RUN.md。
- 19项/已实现/部分实现/仅演示/未实现：docs/STAGE7_FUNCTIONS.md；待手机验收：docs/STAGE7_DEVICE_ACCEPTANCE.md；总报告docs/STAGE7.md。

## 设计、数据与模型边界

已查1440×900/390×844及360/430、短屏/横屏，查看本轮HTML首页/英文助手与Flutter首页/儿童健康截图；未宣称最新17页人工逐页或用户视觉签收。颜色/圆角/卡片沿用历史基线，但Flutter字号/字重/行高/图标未同步stage6_v1.1，设计一致性仅部分满足。

原生局部DentalModelWebView/CareBridge等待__lite.ready；只有模型区域WebView，业务/导航/仓储归Flutter。成人32恒牙、另有独立20乳牙文件；<12/≥12是教学展示规则，不支持混合牙列/个体扫描，不改历史记录。业务0–100仅边界除100，null未观测与0有效观测分开；模型Shader颜色不能反推数值。schema3兼容1/2、HTML/Web/Native仓储独立。登录/连接/86%/刷头固定例子/检测/AI均Demo，助手仅供参考，不替代专业牙医检查。

家庭/设备完整CRUD、BLE/真实相机/识别/后端/云同步/真实AI及生产签名未实现，见功能清单。DentalVista MIT/Three.js/OFL保留，牙刷公开分发授权未确认，本轮只做用户本地交付。历史日期仍2026-12-03，范围内无记录显示空态。

本轮停止于Stage7交接，不自动进行Stage6原生迁移、上线或新功能。下一轮任何源码/正式文档编辑前，先将含本节的当前完整成果冻结到未占用archive/stage7_v1.0/并核验，不复用project_v1.10。以下历史全文保留，当前结论以本节为准。

---

# 项目统一交接 · project_v1.10（仅文档增量）

最后更新时间：**2026-12-14 00:53:03 +08:00（Asia/Shanghai）**。工程根目录 **F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf**；工作区根目录 **F:/GPTworkplace/re_develop_app**。相对路径默认以工程根为准。本节完整覆盖14项交接，增量加在两份上下文前，旧原文全部保留；当前结论以本节为准。

## 1. 项目目标与当前阶段

AI护牙精灵是智能牙刷护理App演示项目：真实本地牙刷3D展示、按成员隔离的牙位观测记录、牙齿局部菌斑教学可视化、刷牙/检测Mock、健康档案/趋势/PDF与口腔助手。流程为HTML先行 → 用户明确确认对应HTML及Design System → Flutter迁移，每轮仅做授权阶段。

当前有效网页 **stage6_v1.1**（Stage6 Mock助手/中英原型 + 最新全站字体修订），Flutter/可下载APK仍 **stage5_v2.3 / App0.5.3+19**。Stage6仅完成HTML开发与检查、独立gen-l10n资源准备；原生新AssistantService、异步聊天/全站l10n和本轮字体未迁移，不能把Stage6整阶段写成已完成。真实AI服务不属于本阶段Mock任务的必交项，也没有接入。

本轮仅完成交接 **project_v1.10**：读取真实源码/配置/资源/保存的证据并更新文档，不修改页面、业务、模型、依赖或冻结APK，不重跑产品测试、构建或PDF生成，不推进下一阶段。

## 2. 最后更新时间、版本、存档与交付追溯

更新时间见页首。修改文档前完整冻结 **archive/stage6_v1.1/**，**442份文件**保留原目录结构并逐项SHA256回读一致，含源码/必要配置/关联模型/许可/正式文档、当前APK、Stage5/6近期证据、实际Dart及浏览器PDF。工作区旧交接另存WORKSPACE_PROJECT_CONTEXT.md，清单为ARCHIVE_MANIFEST.md/SHA256SUMS.txt。旧存档/重复历史交付与SDK/Pub/构建缓存不重复复制，外部原资源只读。字体修订前的archive/stage6_v1.0/374份及更早存档继续保留，不能混称为本轮442份。

本轮只修改工程与工作区PROJECT_CONTEXT.md、工程CHANGELOG.md；新增output/handoff/project_v1.10/审计、交接增量及验证证据。HTML/Flutter/App版本不递增。下一次编辑前先冻结含本节的当前基线到未占用的 **archive/project_v1.10/** 或合理新标签；不得复用stage6_v1.1存档或覆写冻结交付。

当前APK：**deliveries/stage5_v2.3/AI-Tooth-Elf-stage5_v2.3-release.apk**，**52,504,934 bytes**，versionName0.5.3 / code19。SHA256 **4186b1a041a261d1d7849b15d56112fe8cb717b19ae1b3e342f366e764ad5334**，本轮重新读文件与既有记录一致。包名com.example.ai_tooth_protection_elf；历史包检查为minSdk21/targetSdk34，ARM32/ARM64/x86_64，同签名本地验收包，非商店生产签名。本轮未重新运行签名工具、下载安装或系统打印分享；同签名和版本递增不能代替覆盖安装与历史数据保持验收。

## 3. Flutter / Dart与实际依赖版本

本轮读取工程SDK元数据并实际运行dart.exe --version：**Flutter3.24.5 stable / Dart3.5.4 stable / windows_x64**。SDK：output/toolchain/flutter-sdk-3.24.5/flutter；PUB_CACHE：output/pub-cache。pubspec中的Dart >=3.5.0 <4.0.0是约束，App0.5.3+19不是SDK版本。

本轮实读pubspec.lock **66项解析依赖**，下表列出全部名称/版本/类型/来源，机器可读清单另存output/handoff/project_v1.10/evidence.json；未用pubspec范围代替锁定结果：

| 依赖 | 实际版本 | 类型 | 来源 |
| --- | --- | --- | --- |
| archive | 3.6.1 | transitive | hosted |
| async | 2.11.0 | transitive | hosted |
| barcode | 2.2.9 | transitive | hosted |
| bidi | 2.0.13 | transitive | hosted |
| boolean_selector | 2.1.1 | transitive | hosted |
| characters | 1.3.0 | transitive | hosted |
| clock | 1.1.1 | transitive | hosted |
| collection | 1.18.0 | transitive | hosted |
| crypto | 3.0.8 | transitive | hosted |
| equatable | 2.1.0 | transitive | hosted |
| fake_async | 1.3.1 | transitive | hosted |
| ffi | 2.1.3 | transitive | hosted |
| fl_chart | 0.69.2 | direct main | hosted |
| flutter | 0.0.0 | direct main | sdk |
| flutter_lints | 4.0.0 | direct dev | hosted |
| flutter_localizations | 0.0.0 | direct main | sdk |
| flutter_riverpod | 2.6.1 | direct main | hosted |
| flutter_test | 0.0.0 | direct dev | sdk |
| flutter_web_plugins | 0.0.0 | transitive | sdk |
| go_router | 14.8.1 | direct main | hosted |
| http | 1.7.0 | transitive | hosted |
| http_parser | 4.0.2 | transitive | hosted |
| image | 4.3.0 | transitive | hosted |
| intl | 0.19.0 | direct main | hosted |
| leak_tracker | 10.0.5 | transitive | hosted |
| leak_tracker_flutter_testing | 3.0.5 | transitive | hosted |
| leak_tracker_testing | 3.0.1 | transitive | hosted |
| lints | 4.0.0 | transitive | hosted |
| logging | 1.3.0 | transitive | hosted |
| matcher | 0.12.16+1 | transitive | hosted |
| material_color_utilities | 0.11.1 | transitive | hosted |
| meta | 1.15.0 | transitive | hosted |
| path | 1.9.0 | transitive | hosted |
| path_parsing | 1.1.0 | transitive | hosted |
| path_provider | 2.1.3 | direct main | hosted |
| path_provider_android | 2.2.1 | direct main | hosted |
| path_provider_foundation | 2.4.1 | transitive | hosted |
| path_provider_linux | 2.2.1 | transitive | hosted |
| path_provider_platform_interface | 2.1.2 | transitive | hosted |
| path_provider_windows | 2.3.0 | transitive | hosted |
| pdf | 3.11.1 | direct main | hosted |
| pdf_widget_wrapper | 1.0.4 | transitive | hosted |
| petitparser | 6.0.2 | transitive | hosted |
| platform | 3.1.5 | transitive | hosted |
| plugin_platform_interface | 2.1.8 | transitive | hosted |
| printing | 5.13.4 | direct main | hosted |
| qr | 3.0.3 | transitive | hosted |
| riverpod | 2.6.1 | transitive | hosted |
| sky_engine | 0.0.99 | transitive | sdk |
| source_span | 1.10.0 | transitive | hosted |
| stack_trace | 1.11.1 | transitive | hosted |
| state_notifier | 1.0.0 | transitive | hosted |
| stream_channel | 2.1.2 | transitive | hosted |
| string_scanner | 1.2.0 | transitive | hosted |
| term_glyph | 1.2.1 | transitive | hosted |
| test_api | 0.7.2 | transitive | hosted |
| typed_data | 1.4.0 | transitive | hosted |
| vector_math | 2.1.4 | transitive | hosted |
| vm_service | 14.2.5 | transitive | hosted |
| web | 1.1.1 | transitive | hosted |
| webview_flutter | 4.8.0 | direct main | hosted |
| webview_flutter_android | 3.16.4 | direct main | hosted |
| webview_flutter_platform_interface | 2.10.0 | direct main | hosted |
| webview_flutter_wkwebview | 3.13.1 | transitive | hosted |
| xdg_directories | 1.1.0 | transitive | hosted |
| xml | 6.5.0 | transitive | hosted |

SDK依赖的0.0.0是锁文件占位，对应上述本地Flutter SDK。原生报告使用fl_chart0.69.2、pdf3.11.1、printing5.13.4；Noto Sans SC离线TTF及SIL OFL随包，报告不联网取字体。现有构建记录使用JDK17/Gradle8.2.1/AGP8.2.1及工程内SDK；本轮未重新构建确认整个工具链。机器local.properties与缓存路径不作为业务资源绝对路径使用。

## 4. HTML原型状态、路径与双端检查

**当前状态：待用户确认**，对象为本轮stage6_v1.1字体与Stage6新助手/双语及其Design System；已开发并通过开发侧检查。历史已确认基线继续有效，不把它扩展成对所有新内容的确认。用户打开预览、请求改样式或本轮请求交接均不等于最新视觉签收。

- 原型目录：**design_preview/**，当前入口index.html，HTML/CSS/原生JavaScript；app.js管理17页哈希路由，正式Flutter在lib/分目录管理。
- 工作台：**http://127.0.0.1:4221/design_preview/index.html?rev=stage6_v1.1#assistant**；独立自适应页加 **?app=1&rev=stage6_v1.1#assistant**。保留电脑/手机/并排、手机宽高/横屏选择。
- 最近stage6_v1.1实测：17页×中英×1440×900/390×844/360×740/430×932共**136组视口样本**，固定字号/字体族/字重/标题层级及页面宽度检查通过；292项字体/流程 + 4项颜色/换行 = **296项开发检查通过**。
- 工作台iframe内部实际1440×900、390×844及语言同步检查通过；Stage6 v1.0补充还测360/430内部宽度。CSS缩放只改变工作台展示，不伪报内部视口。截图在output/playwright/stage6_v1.1/，已查看首页/健康/助手中英电脑手机及报告打印首屏，未宣称最新17页逐页用户验收。
- 服务仅本机127.0.0.1:4221；不是公网或另一台手机可直接访问的局域网地址。重启方式为工程根设置PREVIEW_PORT=4221后node design_preview/serve.cjs。本轮文档任务未新测HTTP在线状态/下载；旧离线单HTML/ZIP未重出，不能作为最新Stage6交付。

## 5. 已确认设计决策与待确认事项

历史确认记录：**2026-12-04用户确认stage1A-2_v1.5与Design System；2026-12-11确认当时stage5_v1.3当前网页并明确要求迁移APK**。Stage1A-1/1A-2已形成可用成果并有历史确认；已有原生实现来自此前授权，不应倒写成“Flutter从未开始”或撤销历史授权。

沿用鼠尾草绿#3f7d58/深绿#2c5e40、浅绿至白背景、圆角/浅边框/柔影、留白和既有磨砂玻璃样式；首页上展示真实牙刷模型、下方操作统计；牙刷和牙齿资源用途分开，Flutter负责页面/导航/状态，仅模型区域使用WebView。

用户2026-12-14明确要求统一字体、1.5px线性图标且不改文案/结构/功能，已按该要求实施：typography.css最后加载并集中令牌；中文/普通英文/数字采用PingFang SC / Microsoft YaHei / Noto Sans SC无衬线栈，英文品牌与主标题Georgia / Noto Serif。主标题桌面48/窄屏24、数字36/700、区块18/500、正文/导航14、按钮/辅助12、说明13、底栏11；主标题400/1.15、正文400/1.6。浅卡正文#333、辅助#5f6b63，操作图标保留路径并轮廓描边1.5px；品牌标志/插图/图表线不当作操作图标改画。

**修改请求不代替成品签收。最新字体/按钮整体视觉、Stage6成人儿童语气/英文文案与Design System、当前APK目标手机/打印分享/性能均待确认或真机验收。** 英文极窄屏长标题可自然超过两行，因“不改文案/结构”没有截断文字；若用户要求严格最多两行，需另轮确认排版取舍。报告正文旧版本字样按不改文案保留，当前交付版本以meta/交接为准。

## 6. Stage0、1A-1、1A-2、1B、2–7真实状态

| 阶段 | 实际完成状态与边界 |
| --- | --- |
| Stage0 | Flutter Android/Web骨架、Riverpod/GoRouter/gen-l10n基础已有；历史构建不等于本轮重测。 |
| Stage1A-1 | 全17页HTML初稿、电脑/手机/并排预览完成。 |
| Stage1A-2 | Polished UI/Design System/动效排版已实现，历史v1.5已确认，后续Stage5网页有明确迁移授权；最新Stage6与字体修订待本轮确认。 |
| Stage1B | 历史授权后完成17原生路由、Mock仓储及局部模型组件；有验收APK，不等于全部业务或生产发布完成。 |
| Stage2 | 固定三成员、模拟设备/选择入口已有；正式成员CRUD、设备分配/真实绑定未完成，演示表单不是实际新增保存。 |
| Stage3A | 模型/许可/API开发检查及局部适配已有；原模型reset问题用适配层精确复位，不声称已修改原始资源根治。 |
| Stage3B | 首页真实牙刷GLB旋转/缩放/复位与底座锚点已有；目标手机性能仍待验收。 |
| Stage3C | 模型局部WebView/Bridge/ready、记录重放/截图/隔离、牙刷合批与兼容修复已有；未完成完整真机矩阵。 |
| Stage3D | 已有独立32恒牙/20乳牙、年龄教学展示、离线资源/许可与牙刷canvas兼容修复；不支持混合牙列/个体扫描，原手机复验待完成。 |
| Stage4 | HTML及原生计时→六步Mock→草稿3D→显式保存→档案刷新闭环已有开发回归；无真实采集/筛帧/识别。 |
| Stage5 | 原生档案、7/30/90天fl_chart趋势、pdf+printing与三视角报告及五钮修订已实现/构建；目标手机与系统打印/分享/覆盖更新未全部验收。 |
| Stage6 | HTML异步Mock AssistantService、成员上下文/隔离、成人儿童双语、全站HTML资源与字体完成开发检查；550项ARB在独立目录实际gen-l10n验证。正式Flutter仍旧固定话术/语言选择，新的Dart服务、全站l10n与字体未迁移；不把Mock当真实AI。 |
| Stage7 | 未开展生产发布/完整真机矩阵/临床验证；验收APK不是商店上线。 |

## 7. 页面、路由、组件、文件变更与Stage1A-2视觉验收

本轮实读HTML与Flutter均17路由，牙位详情是弹层，不是第18页：

| 页面 | HTML / Flutter | Flutter主要文件 |
| --- | --- | --- |
| 欢迎 / 演示登录 | #welcome、#login / /welcome、/login | lib/features/auth/auth_pages.dart |
| 首页 | #home / /home | lib/features/home/home_page.dart |
| 牙齿健康 / 单次详情 | #health、#record / /health、/record/:id | lib/features/health/health_page.dart |
| 档案 / 趋势 | #archive、#trends / /archive、/trends | lib/features/archive/archive_pages.dart |
| 报告 | #report / /report | lib/features/archive/report_page.dart |
| 设备列表 / 详情 | #devices、#device / /devices、/device | lib/features/settings/settings_pages.dart |
| 我的 / 家庭 / 语言 | #profile、#family、#language / /profile、/family、/language | lib/features/settings/settings_pages.dart |
| 刷牙 / 检测 / 结果 | #brushing、#scan、#result / /brushing、/scan、/result | lib/features/flows/flow_pages.dart |
| 助手 | #assistant / /assistant | lib/features/assistant/assistant_page.dart |

Flutter入口lib/main.dart、app/app.dart、app_router.dart，ui/app_shell.dart负责壳/滚动；HTML#record依赖会话recordId，Flutter按路径ID并校验成员。只有局部3D由ModelSurface/DentalModelWebView承载，不是整套网页包装为Flutter。

Stage6网页新增/改动：assistant-service.js、assistant-view.js、stage6-messages.js、stage6-report-messages.js、stage6-i18n.js、stage6.css、l10n双ARB、app.js/index.html/stage5-view.js。最新字体修订将8份组件CSS共403处声明改为令牌，typography.css统一值；index.html最后加载规范、历史stage3c.html同步字体入口，app.js仅一处内联字重替换。详见docs/STAGE6.md、docs/TYPOGRAPHY.md、CHANGELOG。**本轮project_v1.10只改两份上下文/CHANGELOG及新增交接证据，不修改上述产品文件。**

Design System：design_preview/DESIGN_SYSTEM.md、typography.css及组件CSS；原生为CareTokens/ThemeExtension、Pressable、components与page_transition。本轮新字体只在HTML，不冒称原生已同步。

docs/ui_visual_review.md保留13组/17路由的历史逐页开发复核与320/320等旧双端证据，属于对应版本开发检查。其“Stage1B未开始、儿童二维、指定单文件缺失”等旧状态已由现有原生/独立乳牙HTML替代。最新字体17页中英136视口为开发渲染/规则检查，已看截图仅相应样本；**不是最新全17页用户逐页视觉签收**。历史已确认与最新待确认按第5节区分。

## 8. 数据模型、字段、枚举、Repository与状态关系

Flutter lib/data/models.dart：Dentition{permanent,primary}，ObservationState{unobserved,observed}，DemoPlaqueBand{unknown,none,low,medium,high}；wire分档unknown/none/mild/moderate/severe。覆盖率业务单位**0–100**，模型边界仅除100一次；null/缺失表示未观测，**已观测0是有效零值，参与均值**。演示分档为0零值、(0,12]轻、(12,24]中、>24高，未知不分档，均非临床严重程度。

FamilyMember：id/name/role/age/dentition/done/weekly；modelDentition按年龄<12乳牙、>=12恒牙，仅教学策略，不改历史牙列。DetectionRecord：id/memberId/time/dentition?/deviceId?/mode?/isDemo/Map<int,double?> teeth；JSON含recordId、detectionTime、inventory、coverageRate、severity、observedStatus及toothStates.observation/coverageRate/severity/demoBand/observedAt等。average以有效值计算，展示coverageRate舍入一位小数；无法明确牙列的旧记录保留未知，不按当前年龄重写FDI或推造全口未知数量。

CareRepository.load/save → MockCareRepository → DemoStore。**写schema3，读schema1/2/3**；Native由demo_store_io.dart写应用私有stage1b_demo_records.json，FlutterWeb由demo_store_web.dart用localStorage键stage1b_demo_records。保存串行、同ID幂等且身份不变；坏JSON/非法值拒写不覆盖原数据，缺失历史设备信息保留未记录，不套用当前设备。

repositoryProvider → recordsProvider → memberRecordsProvider按成员过滤/时间倒序；memberIdProvider → memberProvider。connected/brushMode/language/archiveRange独立；clockProvider提供当前时间。scanDraftProvider依赖成员，切成员清旧草稿；DemoScanSession锁定启动时成员/模式，重新开始/取消停止旧回调，仅结果页显式保存才写仓储并刷新recordsProvider，草稿不自动持久化。

RecordAnalysis供档案/趋势/报告共用：本地日历7/30/90天首日零时至当前，排除未来；每日点等权平均当日有效记录均值，缺日/全未知不补零、不跨缺口连线；残留频率按牙列+FDI分开，阳性次数/有效观测次数，未知不入分母。历史日期保持2026-12-03基准，不自动挪到今天。

HTML Stage4Demo为独立schema1，键tooth_elf_stage4_demo_records_v1，记录含id=recordId/memberId/deviceId/detectionTime/date/time/dentition/inventory/values/toothStates/coverageRate/severity/observedStatus/mode/isDemo/demo，Stage5Data统一统计。HTML、FlutterWeb、Native仓储不互导、不云同步。

截图：HTML DentalViewer.captures按成员/牙列/记录在会话内保留最多12份，刷新清除、可下载PNG；原生DentalCaptureRepository为独立stage3c_dental_captures私有JSON，保存memberId/dentition/recordId/detectedAt/capturedAt/png/demo，最近12份并验证PNG签名/大小，不是系统相册。报告三图是独立临时模型产物，不写截图或检测仓库。

HTML AssistantSession按memberId保存内存消息/草稿，刷新清空；切成员abort + generation拒绝旧回复，最多80条，失败可重试且不重复用户消息。消息以模板key/args存储，换语言重显，用户原输入不改；上下文仅当前成员**已保存演示记录**，不读取别人成员或未保存检测草稿。成人儿童话术阈值<18，与模型<12阈值用途不同。HTML语言键tooth_elf_language_v1不重建成员、设备或历史。

原生ChatController仍同步固定关键词，chatProvider随成员重建，并非新的HTML会话服务。正式lib/l10n实读仅**4项资源**及基础delegate，MaterialApp未把languageProvider接为全站locale；不能把独立验证目录的**550项ARB**说成已经全站原生绑定。原生PDF已有独立中英生成参数，与尚待实施的全站gen-l10n迁移分开解释。

## 9. Mock、真实数据、报告与预留接口边界

真实存在的是本地模型网格、WebGL交互、计时、页面、私有JSON/浏览器保存及生成的PNG/PDF文件；检测数值均模拟。固定成员林沐22/悠悠6/陈宇28；初始前两位各6条，陈宇空。历史基准2026-12-03，新Mock模板[null,0,8,18,36,0,12,24]按牙列生成，不来自照片；登录/连接/86%电量、采集/筛帧/分析动画和助手回复均Demo。

无真实账号、业务后端、BLE、摄像头、传感器、识别/大模型API。CareRepository、ModelController/Bridge、HTML AssistantService.reply(request,{signal})是替换边界，不是服务已接通；当前MockAssistantService只用本地650ms计时和模板，重复intent也不是多轮推理。症状/用药问题只给能力边界，免责声明“仅供参考，不替代专业牙医检查”常驻。

菌斑覆盖率不诊断龋齿或牙周炎，未观测不是零菌斑或健康；模型颜色不反推检测值。原生报告由Dart pdf生成、printing提供预览/系统入口；HTML报告使用原生JS/SVG与浏览器打印，两者不可混称。报告只列客观演示数据/范围/时间/设备或未记录/均值/趋势/牙位分布/未知及Demo声明，不生成医学建议或诊断。

报告三视角来自所选范围最新记录自身牙列/参数：正前0°、模型自身左前+60°、右前−60°，同距离/高度、zoom1.45、960×720，ready/匹配后同步capture；三图匹配才可导出，错误重试，切成员/范围取消旧任务。空记录或未知牙列不伪造图，默认牙色不能区分未知与0，应看数值表。图仅教学插图，不是个人扫描/真实采集原图，也不替代可操作3D。

## 10. 牙齿/牙刷资源、维护、WebView、API、限制与许可

### 10.1 实际绝对路径、单文件与资产副本

牙齿资源包根：**F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/**。本轮直接访问所列路径，原始文件/源码可读，未猜测或改写来源路径。

| 对象 | 实际原始位置 | Flutter资产副本 |
| --- | --- | --- |
| 成人主入口 | F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/牙齿牙龈_精简交互预览.html | F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/assets/web/dental/牙齿牙龈_精简交互预览.html |
| 独立乳牙入口 | F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/牙齿乳牙_精简交互预览.html | F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/assets/web/dental/牙齿乳牙_精简交互预览.html |

本轮原件/副本SHA分别一致，成人756,034 bytes、乳牙756,591 bytes；pubspec登记assets/web/dental/。App只用工程内相对路径，外部绝对路径用于开发溯源，不硬编码为运行资源。主文件CSS/JS/Three.js/几何内联，不依赖线上Demo或外部服务器；HTML宿主通过局部srcdoc、本机Flutter经rootBundle读入。

### 10.2 DentalVista源码维护

维护根 **F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/DentalVista/**；本轮检查lite.js、lite.html、lite.css、vite.lite.config.js及LICENSE均可读，独立乳牙lite-child.js/html/css也存在。不得直接修改原目录。需要功能改动时先复制源码到工程维护副本并存档，优先编辑lite.js及相关源码，npm install后npx vite build --config vite.lite.config.js，产物dist-lite/。本轮所读vite.lite.config.js未配置内联插件，按现有交接流程重新制作主交付需手动内联script/link；本轮不执行构建。不以压缩主交付作为主要编辑源码，运行不需要node_modules/完整版dist/截图视频目录。

### 10.3 局部WebView、JS Bridge、ready与已验证API

Flutter DentalModelWebView位于lib/features/health/health_page.dart，ModelSurface按Native/Web导出；model_bridge.dart/ModelController和assets/web/dental/care-bridge.js负责命令/快照/选中/截图。Native webview_flutter4.8.0、Android实现3.16.4，通过**CareBridge** JS channel；牙齿rootBundle读取单文件后loadHtmlString并注入适配，Web为局部同源srcdoc iframe。页面其余布局/导航/状态/数据属于Flutter。Native牙刷因file fetch限制用随机127.0.0.1只读白名单资产宿主，不是业务后端。

页面加载不代表模型可用：必须 **window.__lite?.ready === true** 后才调用。桥接约30秒轮询、外层35秒超时；channel/generation/memberId/dentition/snapshotId隔离旧回调，dispose释放监听/观察器/轮询/GPU。WebView需WebGL/Canvas、内联module、Pointer Events；兼容探针不得在展示canvas提前getContext抢占渲染上下文。

已有对应历史开发测试覆盖、当前源码仍在用的API：

- setRegion('all'|'upper'|'lower'|'anterior'|'posterior')；model.setJawOpen(0–1)。
- plaque.setFDI/getFDI，范围0–1；clearAll；业务0–100仅在边界除100，未知保留null，先清当前显示再写有效值。
- viewer.resize；viewer.capture同步返回PNG data URL，立即取回，不异步延迟读画布。
- interact.addEventListener('select',handler)，读取ev.detail.entry的FDI/名称等；适配层__careReset精确复位、重载后重放、成员/牙列/记录隔离。

模型自身不持久化菌斑；Flutter/HTML仓储保存业务记录，每次重建重新写入。模型clear后getFDI或正常牙色不能作为“已观测0”的业务证据，未知/0由业务快照与数值表保留。本轮只读源码/历史证据核对，未重新执行这些动态API测试。

### 10.4 成人/乳牙限制、Shader与GLB备选

**成人主文件只显示32恒牙**，FDI11–18/21–28/31–38/41–48和上下牙龈，内部乳牙默认隐藏、UI不开放乳牙选择/菌斑，不把该文件说成儿童真实牙列。项目另外已有经历史开发检查的**约3岁完整20乳牙独立文件**，不等于成人资源支持乳牙或混合牙列。年龄<12自动乳牙、>=12恒牙仅教学展示，不判断实际牙列、不重写历史，不支持混合/个体扫描。

紫红 **#a32178** 是牙冠局部Shader模拟斑块，不是整颗换色；100%仍可留白牙尖，不等于真实像素面积/临床覆盖率。牙齿牙龈为程序化教学示意，不能临床诊断/治疗，不从颜色反推检测数值。

可选原生引擎备选：**DentalVista/blender/dentalvista.glb**，本轮解析10,475,180 bytes、174节点/138 mesh，**32恒牙节点、0乳牙节点**，含gum_upper/gum_lower；不按旧提示词假定t51…t85存在。它是多结构导出，需自己过滤，缺菌斑Shader/区域筛选/张口/UI状态与交互。DentalVista/tools/export-glb.mjs可读；未选择Unity/Unreal等路线，当前首选仍单文件局部WebView，不重复导入GLB或重写模型。

### 10.5 许可与牙刷原始来源

原DentalVista/LICENSE为 **MIT License**，**Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence**及教学/非临床限制保留。assets/licenses/DentalVista-LICENSE.txt、third_party_licenses/DentalVista_LICENSE.txt与原件SHA一致；Three.js原许可与assets/licenses/Threejs-LICENSE.txt一致。lib/main.dart的LicenseRegistry登记DentalVista/Three.js/Noto Sans SC，Noto SIL OFL随包。原单文件是否内联完整版权与配套完整许可是两件事，不能声称本轮修改了单文件内联声明；现有配套许可保留，署名不是来源方背书。

牙刷原始来源：**E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/**。本轮实际检查index.html、viewer.html、source/model.js、docs/Three.js-LICENSE.txt、models/assembled.glb可读。原GLB与assets/models/toothbrush/assembled.glb均80,987,496 bytes且SHA一致；运行合批副本assets/models/toothbrush/assembled-runtime.glb为52,069,388 bytes、**57 primitives / 1,538,360三角形**，不是同一个字节文件。

首页/设备使用真实牙刷GLB，健康/结果使用牙齿模型，网页model-viewer.js与Flutter assets/web/toothbrush/运行本地资源；没有用图片/视频冒充3D。原始来源只读。**牙刷公开分发授权仍待核实，DentalVista MIT不覆盖牙刷**。本轮6组原件/工程副本SHA匹配，所列必需路径可访问，未新增缺失资源。

## 11. 牙刷与牙齿3D验证结果

| 证据版本 | 已有真实开发结果 | 不能扩张为 |
| --- | --- | --- |
| stage3D_v1.1 | 旧牙刷canvas冲突复现2/2，修复后实际Native适配脚本浏览器探针7/7、WebGL1非空画面/57批次/Pointer旋转；HTML及离线24/24、Flutter浏览器14/14等 | 已在原Mate70完成冷启动/持续性能/系统WebView验收 |
| Stage4 HTML | 数据8/8、浏览器主流27/27、边界5/5；其原生闭环后来在Stage5迁移补齐 | 真实图像采集/质量筛帧/AI检测 |
| stage5_v2.0 | 报告实际模型采集11/11、两牙列六PNG/角度/尺寸/记录匹配；Dart五份PDF共75页的既有验证 | 当前本轮新执行了75页或物理打印/个人口腔扫描 |
| stage5_v2.3 | 最新Native保存证据Flutter45、Chrome17、analyze/Release成功；五钮/PNG查看与成员隔离、clear/restore/resize及资产签名下载校验 | 当前手机已安装验收、系统打印分享/真实硬件成功 |
| stage6_v1.0 | HTML服务12、主浏览器197、补充14、报告12；涵盖独立乳牙/牙位/截图弹窗、三张真实模型图；独立gen-l10n550项缺译0 | 已迁移原生Stage6或真实LLM |
| stage6_v1.1 | 字体/流程292、颜色换行4，136组中英视口/真实模型页面与报告生成；中英浏览器PDF各5页 | 最新全部17页已获用户签收或全套3D专项/手机GPU被重测 |
| 本轮project_v1.10 | 实际读取原路径/源码、6组副本SHA、GLB结构、当前APK/PDF/测试文件与442份存档完整性 | 本轮新运行上述产品/模型/性能测试 |

历史文件各自存在并已读入本轮evidence.json；原始Three.js时钟/阴影弃用警告保留。桌面开发检查不能替代目标手机帧率/内存、iOS/Safari、原生打印/分享或临床验证。

## 12. 实际命令、测试结果与未执行项目

**当前阶段已经执行的产品命令/证据，按原日期保留，不改成本文档日期重测：**

- Stage6 v1.0（2026-12-13）：node tools/verify-stage6-service.cjs；本机已缓存Playwright CLI的run-code --filename tools/verify-stage6-browser.js与output/stage6_v1.0/verify-extra.js、verify-reports.js。最终12/197/14/12通过。tools/export-stage6-l10n.cjs、prepare-stage6-l10n.cjs；在output/stage6_v1.0/l10n_contract/实际执行本地dart.exe flutter_tools.snapshot --no-version-check --suppress-analytics gen-l10n，550项中英key/占位符匹配、untranslated.json为{}，生成类在generated/，正式lib/l10n仍4项基础资源。
- Stage6 v1.1（2026-12-14）：node tools/unify-stage6-typography.cjs、node --check相关JS，Playwright CLI run-code --filename output/stage6_v1.1/verify-typography.js（292）及verify-colors.js（4），node output/stage6_v1.1/verify-scope.cjs。403声明迁移、136组视口、弹窗/流程/打印/工作台与指定背景文字对比度约4.96–5.57通过；最新最终报告为typography-verification.json/color-verification.json，不把早期探索性type-audit.json当最终结果。
- 最近原生（2026-12-13，stage5_v2.3）：经本地Flutter工具执行test/analyze --no-pub、离线Gradle assembleRelease、APK资产/签名与HTTP下载工具；结果45测试、analyze无问题、Release成功，Chrome17。命令/日志在output/stage5_v2.3/，本轮未重跑。此前gen-l10n准备、浏览器PDF和Dart PDF来源区分。

**本轮project_v1.10实际执行**：Get-Content/rg读取交接、Design System/逐页复核、真实路由/数据/存储/模型/助手/locale源码；node output/handoff/project_v1.10/archive.cjs冻结442份；audit.cjs读取66锁依赖、17+17路由、SDK与dart.exe --version、指定F/E原资源和许可、GLB头/JSON、当前APK和9份现存PDF、保存的测试报告；update-context.cjs增量同步两份上下文/CHANGELOG并核验历史保留与修改范围。详见evidence.json和verification.json。

本轮只核对PDF文件头/大小/页对象及已有记录：最新HTML字体版中英各5页（629,931 / 614,693 bytes）；v1.0中英各5页；历史Dart五份6/6/5/56/2页合计75。没有重新生成、逐页阅图、字体/文字提取或打印这些文件。

**本轮未执行**新的Flutter test/analyze/build、gen-l10n、浏览器功能/GPU/截图/HTTP下载、PDF生成/渲染/系统预览分享、adb查询/安装、Android/iOS真机键盘/覆盖更新/性能、Safari或临床测试。预览页被打开不是这些项目完成的证据，先前adb无设备不当成本轮查询结论。

## 13. 已知问题、缺少资源、不可访问路径与风险

1. 最新Stage6/字体HTML与Design System、成人儿童语气/英文文案待用户确认；已有APK目标手机冷启动、持续切换/触控/原数据保持和系统打印/分享待验收。HTML字体尚未同步到APK。
2. 原生Stage6独立Mock服务/异步会话/全站gen-l10n与字体未实施；正式l10n只有4项基础key。HTML550项是集中资源与迁移合同验证，不能称已完成原生双语。真实AI/硬件/识别不在本轮授权范围。
3. Stage2正式成员CRUD/设备分配/真实绑定未完成；固定样例不是账户系统。HTML/FlutterWeb/Native记录和截图持久化边界不同，无跨端同步/云备份。
4. null未知不补零、历史日期不挪今天；当前7天可能没有旧样例。未知牙列保留原数据，正常牙色不可推断检测状态，Shader参数不是真实面积或疾病指标。
5. 仅教学32恒牙/独立20乳牙，年龄阈值不判断真实牙列，混合牙列/个人扫描/临床检测未支持；原牙刷运行GLB约49.7MiB/153万三角形，桌面合批结果不保证所有手机GPU流畅。
6. 本轮所列原路径/两入口/维护源码/GLB/许可均可访问，6组副本一致，没有新增必需资源缺失。牙刷公开分发授权、原单文件内联版权与配套许可的区别、目标设备字体回退/浏览器滤镜兼容性仍需如实保留；SDK/Pub在缓存目录，清理后不能承诺无需恢复工具链。
7. 极窄屏英文长标题可超过两行，未截断/改结构；报告正文旧版本标记按保留文案要求未改。旧单HTML/ZIP不是最新Stage6交付，本机回环URL不能代替可分享远程站点。现有签名为本地验收用途，不代表生产发布准备完成。

## 14. 下一阶段建议、进入条件与停止点

先由用户复核 **stage6_v1.1 HTML助手、成人/儿童话术、中英文、字体/图标和Design System**，并确认当前成品；本轮任务仅为交接，尚未收到该明确确认。历史Stage1A-1/1A-2已开发且有确认，Stage5网页亦有历史迁移授权，**最新Stage6与本轮字体仍待确认**，两者不能混淆。

确认后如用户授权迁移，下一轮先存档当前含project_v1.10交接的基线，再实现Dart AssistantService及Mock、成员隔离/取消/重试会话、gen-l10n绑定原生页面/导航/按钮/弹窗/通知/助手/Dart PDF，并同步已确认字体；验证切语言保留成员/设备/历史、成员与请求隔离、未知/0/牙列/报告一致。继续Flutter原生负责布局/导航/状态与仓储，局部模型WebView，不接真实后端/AI或擅改原模型。

原Stage5真机验收可独立进行：目标手机核对0.5.3+19覆盖安装、原记录、真实模型/成员隔离、Mock草稿不保存/保存闭环、趋势与报告三图、系统预览/保存/分享/打印，记录设备/WebView版本与实际结果。新问题另轮存档修订，不把未执行验证标完成。

**本轮project_v1.10交接更新完成后停止，等待用户下一步；不自动迁移Flutter，不进入Stage7或真实服务接入。**

---

以下为本轮更新前交接原文（完整保留，历史按各自版本/日期解释）：


# 当前修订 · stage6_v1.1 · 全站字体统一（仅HTML样式）

更新时间：**2026-12-14 00:36:04 +08:00（Asia/Shanghai）**。工程根 F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf。本节为当前有效增量，下方全部旧交接保留。

## 当前版本、范围与存档

用户2026-12-14要求固定字体族/字号阶梯/行高/字重、1.5px线性图标，不改页面文案、结构与功能。本轮当前HTML为 **stage6_v1.1**；Flutter及可下载APK仍 **stage5_v2.3 / App0.5.3+19**。仅做授权字体修订，不接新业务、不迁移Flutter、不进入下一阶段；本轮整体视觉与Stage6新内容仍待用户确认。

修改前完整存档 **archive/stage6_v1.0/**：**374份文件**保留目录结构，逐项复制并回读SHA256一致，含完整源码/配置/关联模型/许可/正式文档、当前APK及Stage6最新浏览器/gen-l10n/PDF证据；工作区旧上下文另存WORKSPACE_PROJECT_CONTEXT.md。ARCHIVE_MANIFEST.md/SHA256SUMS.txt可读取，完成时再次核验全部存档；不覆盖旧archive或旧交付，缓存/SDK/旧历史输出不重复复制。下轮修改前冻结当前stage6_v1.1。

## 字体规范与实际修改

唯一有效值在 **design_preview/typography.css**，在所有组件样式后加载。中文/普通英文/数字统一PingFang SC / Microsoft YaHei / Noto Sans SC系统无衬线栈；英文品牌与主标题Georgia / Noto Serif，中文标题仍无衬线。桌面主标题48、窄屏24，400/1.15；核心数字36/700；区块18/500；正文/导航14（导航选中700）；按钮12；说明13、辅助/表格/标签12；底部导航11（选中700）。正文1.6，控件/区块1.4；字号/字体族/字重/行高全部引用统一变量，不再使用散落值或打印pt字号。

主文字#333333，辅助灰#5f6b63；深色容器白色主文字/浅灰说明，白底输入保留深灰。每页仅h1使用主标题档位；产品/认证装饰/聊天/弹窗/报告内标题回到区块档位，打印时报告h2为唯一主标题。标题自然换行并完整保留，极窄屏长英文可能超过两行，不截断文字或改头部结构。

操作图标保留SVG路径，仅以CSS改为1.5px轮廓、圆端点/转角、non-scaling-stroke与基线光学校正；品牌标志、菌斑伙伴插图、图表线与真实3D资源不改。英文长标签允许自然换行，避免边缘超出；没有改卡片布局、导航结构、按钮事件或检测算法。

迁移403处旧字体声明，修改design_preview/{styles,mobile,polished,dental-controls,stage3c,stage4,stage5,stage6}.css及公共typography.css；index.html最后加载字体文件并更新非文案版本缓存，历史stage3c.html接同一字体CSS。app.js只将一处内联font-weight:500改为var(--fw-regular)，其余内容逐字一致。stage5-view.js及所有文案/助手/数据/模型模块SHA未变；报告正文原版本字样按用户“不改文案”要求保留，当前交付标签以meta/交接为准。

完整档位/元素映射、文件名与关键选择器见 **docs/TYPOGRAPHY.md**，Design System和预览README同步。主要定位：typography.css的:root、h1、.metric、p/li/dd、button/.btn、.nav-item、.bottom-nav、small/.small、.icon及screen/print媒体规则。新增工具tools/unify-stage6-typography.cjs已执行并有重复执行保护，不作为后续覆盖脚本。

## 验证、证据与边界

实际Chrome **292/292** 字体/流程检查，包含17页×中英×1440×900/390×844/360×740/430×932的136组视口样本：实际字号只有固定档位，标题400/1.15、数字36/700、选中加粗、唯一主标题、字体族/辅助灰、操作图标1.5px、页面无横向溢出；另含9类弹窗、聊天发送、六步检测/保存/结果、报告打印和双预览尺寸/语言同步。补充颜色与360px标签换行 **4/4**，指定白/浅绿辅助灰对比度约4.96–5.57，现有深色容器文字通过，合计 **296项开发检查**。

新生成的浏览器PDF：output/stage6_v1.1/report-zh.pdf **629,931 bytes/5页**，report-en.pdf **614,693 bytes/5页**；打印标题也采用48px统一阶梯，表格12px。已查看中英电脑/手机及打印首屏截图；PDF头/页对象已核对，不宣称逐页字体提取、物理打印或原生pdf/printing新验收。

静态范围证明：除公共字体文件外，其余CSS非字体/图标声明相同；app.js去除唯一字重变更后与存档逐字一致。全部374存档SHA仍一致，正式Flutter/Android/模型/许可/当前APK及配置 **138份SHA未变**。没有新APK、原生测试或新AI服务。Three.js弃用警告沿用原资源，未去改模型消除；最终292项无未捕获页面异常。

证据：output/stage6_v1.1/{archive-verification,type-migration,style-scope,typography-verification,color-verification}.json及对应CLI日志/两PDF；截图output/playwright/stage6_v1.1/。调试时修正英文导航选择器覆盖加粗、成员/模式操作与导航列表字号语义；补充颜色夹具误点隐藏侧栏后改用可见底部导航。未把夹具失败或桌面Chrome结果冒充手机性能/视觉签收。

## 入口与停止点

工作台：**http://127.0.0.1:4221/design_preview/index.html?rev=stage6_v1.1#assistant**；独立页加app=1。服务本机127.0.0.1，非公网/手机局域网地址；下载仍是上一版Stage5 APK。Stage6 Mock/双语/gen-l10n资源状态沿用v1.0，550资源与正式Flutter接入边界不变。

当前待用户视觉复核，本轮更新交接后停止。确认本轮HTML/Design System后，下一轮先存档再按新授权迁移Flutter；不擅自同步原生字体或构建新包。

---

以下为本轮更新前交接原文（完整保留）：

# 当前阶段交接 · stage6_v1.0 · HTML 口腔助手与国际化

更新时间：**2026-12-13 22:50:55 +08:00（Asia/Shanghai）**。工程根目录为 **F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf**。本节为本轮增量交接，下方历史完整保留；当前状态以本节及 docs/STAGE6.md 为准。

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

**550项双语ARB**（63新语义+487旧页面/报告）位于design_preview/l10n/；本地Flutter3.24.5/Dart3.5.4实际 **gen-l10n成功，缺译0**，生成类在output/stage6_v1.0/l10n_contract/generated/。这是独立迁移资源验证，尚未绑定正式lib/l10n与Flutter页面/PDF。正式Flutter源码/测试/Android/模型/许可/当前APK及pubspec/锁文件/l10n配置共138份与改前SHA一致；没有新原生构建或Flutter业务回归。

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

# 项目统一交接 · project_v1.9（仅文档增量）

最后更新时间：**2026-12-13 22:22:54 +08:00（Asia/Shanghai）**。当前工程根目录 **F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf**；工作区根目录 **F:/GPTworkplace/re_develop_app**。相对路径默认以工程根为准。本节是当前完整14项交接，两份上下文同步增加本节，各自全部旧原文保留。

## 1. 项目目标与当前阶段

AI护牙精灵为智能牙刷护理App原型：真实牙刷3D展示、按成员隔离的牙位记录、局部菌斑教学示意、刷牙/检测Demo、健康档案/趋势/客观PDF和口腔助手。流程是HTML→用户确认页面与Design System→原生Flutter迁移；每轮仅实施授权范围。

当前运行版本 **HTML/Flutter stage5_v2.3 / App0.5.3+19**。Stage5原生档案、fl_chart趋势、pdf+printing报告和三视角已经实现，含形成记录所需的Stage4六步Mock闭环；最近修订将截图/清除/恢复/适应尺寸/查看截图五按钮同排、柔和阴影与0.95按压反馈同步到HTML/Flutter。**开发实现完成不代表Stage5全部验收完成**：当前APK真机、原生系统打印/分享与手机性能待验证。

本轮为文档版本 **project_v1.9**，只核对文件/源码/历史测试证据并增量更新上下文与CHANGELOG，不修改业务、模型、依赖或冻结APK，不重新运行产品测试/构建，不进入下一阶段。

## 2. 更新时间、版本、存档与交付追溯

更新时间见页首。产品最近一次测试/构建与五按钮修订在2026-12-13；Stage5原生迁移/PDF样例主要证据为2026-12-11，不把其日期改写成本轮重测。

修改文档前已完整存档 **archive/stage5_v2.3/**，**356份文件**保留目录结构并逐项SHA256回读一致，包含源码/必要配置/工程模型/许可/正式文档、当前APK/最新日志截图、5份实际Dart PDF及验证报告；工作区旧上下文另存WORKSPACE_PROJECT_CONTEXT.md。清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。旧archive、其他历史output/交付、SDK/Pub/构建缓存及重复下载APK不重复复制，外部原始资源未动。

本轮仅修改工程与工作区PROJECT_CONTEXT.md、工程CHANGELOG.md；新增output/handoff/project_v1.9/审计与完整性文件。运行版本仍stage5_v2.3；下一轮编辑前先冻结含本节的基线到未占用的archive/project_v1.9/或合理新标签，**不要复用archive/stage5_v2.3/**。所有已存档目录/冻结交付禁止覆盖、重命名或删除。

当前APK：**deliveries/stage5_v2.3/AI-Tooth-Elf-stage5_v2.3-release.apk**，**52,504,934 bytes**；versionName0.5.3 / code19，包名com.example.ai_tooth_protection_elf，minSdk21/targetSdk34，ARM32/ARM64/x86_64。SHA256 **4186B1A041A261D1D7849B15D56112FE8CB717B19AE1B3E342F366E764AD5334**；本轮重新读文件与记录一致。签名与旧包相同，证书db698d0309619c257cd95068f4245e00d3b1c5ff483f4f78d0e862341b307263；沿用本地验收签名，并非商店生产发布。没有把同签名/递增版本号当成已验证手机覆盖安装及旧数据保持。

## 3. Flutter / Dart与实际依赖版本

实读SDK元数据及本轮执行dart.exe --version：**Flutter3.24.5 stable / Dart3.5.4 stable / windows_x64**。SDK仍output/toolchain/flutter-sdk-3.24.5/flutter，PUB_CACHE output/pub-cache；应用版本不是SDK版本，pubspec的Dart >=3.5.0 <4.0.0是约束。当前pubspec.lock实读**66项**，完整名字/版本/来源见output/handoff/project_v1.9/evidence.json，不用pubspec范围冒充解析版本。

| 依赖 | 实际版本 | 类型/来源 |
| --- | --- | --- |
| fl_chart | 0.69.2 | direct main / hosted |
| flutter | 0.0.0 | direct main / sdk |
| flutter_lints | 4.0.0 | direct dev / hosted |
| flutter_localizations | 0.0.0 | direct main / sdk |
| flutter_riverpod | 2.6.1 | direct main / hosted |
| flutter_test | 0.0.0 | direct dev / sdk |
| go_router | 14.8.1 | direct main / hosted |
| intl | 0.19.0 | direct main / hosted |
| path_provider | 2.1.3 | direct main / hosted |
| path_provider_android | 2.2.1 | direct main / hosted |
| path_provider_foundation | 2.4.1 | transitive / hosted |
| path_provider_platform_interface | 2.1.2 | transitive / hosted |
| pdf | 3.11.1 | direct main / hosted |
| printing | 5.13.4 | direct main / hosted |
| riverpod | 2.6.1 | transitive / hosted |
| webview_flutter | 4.8.0 | direct main / hosted |
| webview_flutter_android | 3.16.4 | direct main / hosted |
| webview_flutter_platform_interface | 2.10.0 | direct main / hosted |
| webview_flutter_wkwebview | 3.13.1 | transitive / hosted |

SDK条目flutter/flutter_localizations/flutter_test等0.0.0为锁文件占位，来自上列SDK。实际采用fl_chart0.69.2、pdf3.11.1、printing5.13.4，未引入运行时SVG插件。Noto Sans SC离线TTF用于PDF，原官方可变字体静态实例化wght400，SIL OFL完整随包并登记；不联网取报告字体。生成配置android/local.properties使用本机D:/AndroidStudio/SDK与工程内Flutter SDK；JDK17/Gradle8.2.1/AGP8.2.1。此类机器配置不同于App运行资源，业务资源均项目相对路径。

## 4. HTML原型状态、路径与电脑/手机检查

当前状态：**待用户确认（指stage5_v2.3最新五按钮视觉复核）**；已确认历史基线保持有效，不撤销此前迁移授权。2026-12-04用户明确确认stage1A-2_v1.5及Design System，2026-12-11用户确认当时stage5_v1.3当前网页并要求迁移APK。随后SVG、文字、五按钮布局/阴影/按压均为用户明确修改要求，不能把请求或浏览器打开页面自动算最新成品签收。

HTML/CSS/原生JavaScript，路径**design_preview/**，入口index.html；app.js管理17页哈希路由/会话。工作台**http://127.0.0.1:4221/design_preview/index.html?rev=stage5_v2.3**，保留电脑/手机/并排与尺寸切换；独立页加?app=1&rev=stage5_v2.3#health，档案/趋势/报告为#archive/#trends/#report。

最近stage5_v2.3真实Chrome **17/17项专项断言**，独立健康页在**1440×900、390×844**以及360×740、430×932、390×560短屏、844×390横屏五按钮同排/不裁切/44px触控、阴影/缩放/减少动效、真实PNG查看/成员隔离、clear/restore/resize通过。对应截图output/playwright/stage5_v2.3/toolbar-1440.png、toolbar-390.png。**17项断言不是17页逐页验收**，本轮文档任务也没有重跑它。

工作台iframe内容尺寸1440×900/390×844的最近明确测量证据在output/stage5_v2.1/download-check.json，stage5_v2.3未单独重测全部工作台iframe/17页。Flutter最新45回归含全部17路由在360×740/390×844/430×932/1440×900/844×390布局。当前HTTP下载200、52,504,934 bytes、正确MIME/附件名与SHA，archive403；服务只绑定127.0.0.1，链接仅电脑本机，不是可让另一台手机访问的公网/局域网地址。需重启时在工程设PREVIEW_PORT=4221后node design_preview/serve.cjs；本轮未重测在线状态。旧离线HTML/ZIP未重出，不能冒充最新stage5_v2.3交付。

## 5. 用户已确认设计与待确认事项

沿用确认基线的鼠尾草绿#3f7d58/深绿#2c5e40、浅绿#e8f5ea至#f8fbf8、白卡、圆角/浅边框/轻阴影与留白；首页上方真实牙刷3D、下方操作与统计。牙刷和牙齿用途分开；Flutter负责页面/导航/状态，只有局部模型WebView。既有Flutter卡片默认不透明浅色，避免旧合成重影；页面轻量单页过渡支持减少动效。

用户已指定截图/清除/恢复/适应尺寸SVG及“查看截图”名称，并要求五钮同排/柔影/按压、网页APK同步。现为四个44px圆钮/22px图标+文字圆角钮，4/8px间距；0.95/160ms按压，减少动效不缩放；极窄或极大文字保持一排并允许横向滚动，不压小触控尺寸。没有新增震动/音效。

用户附手机截图是旧界面布局反馈，不证明当前0.5.3+19已安装或全功能真机验收。**最新HTML五按钮整体视觉、当前APK目标手机布局/冷启动/操作/性能与系统预览/保存/打印/分享均待复核**。不得据开发检查擅自标为用户已确认。

## 6. Stage0、1A-1、1A-2、1B、2–7真实状态

| 阶段 | 实际完成情况与未完成边界 |
| --- | --- |
| Stage0 | Flutter Android/Web骨架、目录、Riverpod/GoRouter/gen-l10n基础已建立；历史构建不算本轮测试。 |
| Stage1A-1 | 17页HTML初稿、桌面/手机/并排预览已实现。 |
| Stage1A-2 | Design System/Polished UI/排版/动效已实现，v1.5历史获确认，12-11当前网页迁移获确认；后续最新视觉待复核，非未开始。 |
| Stage1B | 历史授权后完成17原生路由、Mock仓储与局部模型；已有APK，但并非全产品正式业务完成。 |
| Stage2 | 固定三成员/模拟设备已有；正式成员CRUD、设备分配/真实绑定未完成，演示表单不算真实保存。 |
| Stage3A | 资源/许可/API开发检查已有；原模型reset曾有问题，后续适配层精确reset，未修改原始资源宣称根治。 |
| Stage3B | 首页真实牙刷旋转/缩放/复位、底座锚点已实现；原目标手机性能待验收。 |
| Stage3C | 局部WebView/Bridge/ready、截图/记录重放与隔离、牙刷合批/动效/复位已开发验证；完整真机矩阵未完成。 |
| Stage3D | 独立20乳牙/32恒牙、年龄教学策略、离线许可/牙刷canvas兼容修复已有；不是混合牙列或临床扫描，原手机复验待完成。 |
| Stage4 | HTML及原生计时→六步Mock→草稿3D→显式保存→档案刷新闭环已实现/回归；没有真实采集/筛帧/AI。 |
| Stage5 | 原生档案/7、30、90天fl_chart趋势、残留牙位/分档、pdf+printing三图报告及五钮修订已开发并构建；开发侧完成、整体验收未全部完成。 |
| Stage6 | 固定关键词助手/语言选择演示；未正式完成真实AI、多轮服务或全站双语。 |
| Stage7 | 未开展生产发布/完整设备矩阵/临床验证；验收APK不算商店发布。 |

## 7. 关键页面、路由、组件与Stage1A-2视觉验收

Flutter入口lib/main.dart/app/app.dart，路由app/app_router.dart，壳与滚动ui/app_shell.dart。17路由实读如下：

| 页面 | HTML / Flutter | Flutter主要文件 |
| --- | --- | --- |
| 欢迎/启动 | #welcome / /welcome | features/auth/auth_pages.dart |
| 演示登录 | #login / /login | features/auth/auth_pages.dart |
| 首页 | #home / /home | features/home/home_page.dart |
| 牙齿健康 | #health / /health | features/health/health_page.dart |
| 单次详情 | #record / /record/:id | features/health/health_page.dart |
| 健康档案 | #archive / /archive | features/archive/archive_pages.dart |
| 趋势 | #trends / /trends | features/archive/archive_pages.dart |
| 报告 | #report / /report | features/archive/report_page.dart |
| 设备列表/详情 | #devices、#device / /devices、/device | features/settings/settings_pages.dart |
| 我的/家庭/语言 | #profile、#family、#language / /profile、/family、/language | features/settings/settings_pages.dart |
| 刷牙/检测/结果 | #brushing、#scan、#result / /brushing、/scan、/result | features/flows/flow_pages.dart |
| 助手 | #assistant / /assistant | features/assistant/assistant_page.dart |

表格合并同文件路由，实际总数17；牙位详情是弹层不是第18页。HTML#record依赖会话recordId，不是带ID的永久深链；Flutter按/record/:id定位且成员隔离。

Design System为design_preview/DESIGN_SYSTEM.md及styles/mobile/polished/glass/typography/dental-controls/interaction-motion/stage5等CSS；Flutter用CareTokens/ThemeExtension、Pressable、components、page_transition。docs/ui_visual_review.md保留13组/17路由（欢迎登录、首页、健康/牙位、档案趋势、设备、刷牙检测结果、助手、个人家庭设置、报告等）的历史开发复核、320/320双端断言及截图。它的“Stage1B未开始/成人GLB/儿童二维/指定HTML缺失”等为当时状态，现已由当前局部单文件/真实儿童资源与已有原生实现替代；历史开发复核不等于当前逐页用户签收。当前最新17页没有重新全部逐页视觉验收。

近期实现：data/record_analysis.dart与scan_session.dart，ui/record_charts.dart，archive/{report_page,report_pdf,report_model_views}.dart，assets/web/dental/report-capture.js；修改models/mock_repository、flow/health/home/model_bridge/main/build_info与依赖。UI修订在ui/dental_action_icon.dart、dental_action_button.dart、health_page.dart与网页app.js/dental-viewer.js/dental-controls.css；index/发布元数据/下载白名单同步。每版变更见CHANGELOG与docs/STAGE5_NATIVE*、STAGE5_v2.3.md；本轮文档不新增页面。

## 8. 数据模型、字段、枚举、Repository与状态管理

Flutter models.dart：Dentition{permanent,primary}、ObservationState{unobserved,observed}、DemoPlaqueBand{unknown,none,low,medium,high}；wire分档名unknown/none/mild/moderate/severe。分档统一HTML：null未知、0为none、(0,12]轻、(12,24]中、>24高，仅演示分类不是临床严重程度。

FamilyMember含id/name/role/age/dentition/done/weekly，modelDentition按年龄<12乳牙、>=12恒牙是教学展示策略，不判断真实牙列。DetectionRecord核心id/memberId/time/dentition?/Map<int,double?> teeth，补deviceId?/mode?/isDemo；JSON含recordId、detectionTime、inventory、coverageRate（有效均值一位小数）、severity、observedStatus及toothStates.observation/observedStatus/coverageRate/severity/demoBand/observedAt。业务单位**0–100**；未知null不入分母，已观测0入分母，不能把未观测写成0。average保留计算精度，展示/统一统计再舍入。

CareRepository.load/save→MockCareRepository→DemoStore；**写schema3，读schema1/2/3**，Native应用私有stage1b_demo_records.json、FlutterWeb localStorage同名键。串行保存、同ID幂等/身份不变、坏JSON拒写而不覆盖；缺失设备元数据保留历史未记录，不按当前设备回填。旧记录按FDI可识别牙列则保留识别，无法明确者保留待核实；详情仍展示原数值/未知与0，不向模板写其值、不推算完整未观测数量或按当前年龄改号。

repositoryProvider→recordsProvider→memberRecordsProvider按成员过滤/时间倒序；memberIdProvider→memberProvider，connected/brushMode/language/archiveRange独立状态，clockProvider提供当前时间函数，ChatController随成员重建。scanDraftProvider为暂存且依赖全局memberId，任何页面切成员清旧草稿，切回不复活；DemoScanSession锁定启动时成员/年龄/模式。重新开始/取消会清草稿与旧动画回调；只有结果页显式保存才入仓储并invalidate(recordsProvider)，草稿刷新不持久化。

RecordAnalysis供档案/趋势/报告共用：本地日历7/30/90天首日零时至当前时刻，排除未来，记录倒序；每日点为当日有效记录均值等权平均，缺日/全未知断点，两个有效日期才绘变化；高频残留按牙列+FDI隔离，阳性次数/有效观测次数（未知不计分母），分档按观测计数。此前固定日期/20–50分档差异已在原生迁移修正，不再是现有问题。

HTML app.js统一页面/成员/范围/会话状态，Stage4Demo schema1键tooth_elf_stage4_demo_records_v1；记录含id=recordId/memberId/deviceId/detectionTime/date/time/dentition(permanent或primary)/inventory/values/toothStates/coverageRate/severity/observedStatus/mode/isDemo/demo。Stage5Data summarize/select/analyze共用口径。**HTML、FlutterWeb、Native仓储没有跨端导入或同步服务**。

截图分清三类：HTML原型DentalViewer.captures是内存Map，按成员/牙列/记录隔离、最多12份、刷新清除，可下载PNG；Flutter DentalCaptureRepository是stage3c_dental_captures独立持久化仓储，按成员/牙列/记录、detectedAt/capturedAt/png/demo保存最近12份，PNG签名和长度限制校验，不是系统相册；报告三视角是独立临时模型生成，不写截图/检测记录仓库，切报告全局成员会重置手动选择与旧任务。

## 9. Mock、真实数据、报告与预留接口边界

真实存在的是本地模型几何、WebGL画面、Flutter/HTML交互、本地JSON/存储与生成的PNG/PDF文件；不是临床数据。固定成员林沐22/悠悠6/陈宇28；初始林沐、悠悠各6条历史，陈宇空，固定基准2026-12-03不挪到今天。新检测用固定pattern[null,0,8,18,36,0,12,24]按牙列生成，不来自照片。登录、连接、电量、采集/筛帧/分析动画、覆盖参数、助手回复均Demo；不把计时等同于真实刷牙质量评分。

没有真实账号、后端、BLE、摄像头、传感器、图像识别或AI服务。CareRepository、ModelController/Bridge是替换边界，不等于接口接通。覆盖率不是龋齿/牙周炎诊断；助手明确“仅供参考，不替代专业牙医检查”。未观测不是无菌斑或健康。

当前原生报告由Dart pdf生成、printing提供预览/系统分享保存/打印入口，HTML报告仍原生JS/SVG与浏览器打印，两者不可混称。报告仅基本信息、范围/时区/设备或未记录、次数、有效覆盖参数、牙位分布/分档、趋势、未观测与Demo说明，无护理建议或诊断。三图取所选范围最新记录自身牙列/参数：正前0°、模型自身左前+60°、右前−60°，同距离/高度、zoom1.45、960×720，ready/数据匹配后同步capture；三图全部匹配才能导出，错误可重试，切成员/范围取消旧结果并释放模型。无记录/牙列不明不伪造图；白色不能区分未知/0，以数值表为准。图是教学模型插图，不是个人扫描/检测原图，也不拿它替代可操作3D。

实际Dart PDF样例在output/stage5_v2.0/：native-report-zh6页、native-report-en6页、native-child-zh5页、native-pagination-50为50记录/56页、native-empty-en2页，共**75页**；前四各3张真实模型PNG，空报告0。原生后续45测试包含PDF实际内存生成，未重新导出/逐页审核这75页；样例/生成器未改，当前文件SHA核对一致。output/stage5_v1.1/早先24页是Chromium打印历史文件，不算Flutter成果。预览/分享方法的测试替身不等于手机系统对话框或实体打印机验收。

## 10. 牙齿/牙刷资源、维护、WebView、API、限制与许可

### 10.1 原始路径与资产副本

牙齿资源根实际绝对路径：**F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/**。本轮直接检查指定目录，所需文件可读，无路径改写/猜测。

| 原始位置（相对上述根目录） | Flutter副本（工程相对路径） | 本轮文件核对 |
| --- | --- | --- |
| 牙齿牙龈_精简交互预览.html | assets/web/dental/牙齿牙龈_精简交互预览.html | 756,034 bytes，SHA一致 |
| 牙齿乳牙_精简交互预览.html | assets/web/dental/牙齿乳牙_精简交互预览.html | 756,591 bytes，SHA一致 |

成人主入口完整原始位置 **F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/牙齿牙龈_精简交互预览.html**；对应完整资产位置 **F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/assets/web/dental/牙齿牙龈_精简交互预览.html**。两份都在pubspec的assets/web/dental/内。

维护目录为原根DentalVista/：lite.js、lite.html、lite.css、vite.lite.config.js；独立儿童lite-child.js/html/css。需要改功能时复制源码到可写工程位置，先存档；原资源目录只读。单文件CSS/JS/Three.js/几何内联，适合运行但不作主要编辑源码；npm install后npx vite build --config vite.lite.config.js，结果dist-lite/（儿童独立配置），需手动把外部script/link内联回交付HTML，当前没有自动内联工具。不依赖线上DentalVista Demo，node_modules/完整版dist/截图视频不是App运行依赖。

### 10.2 局部集成、JS Bridge与已验证API

DentalModelWebView在lib/features/health/health_page.dart；ModelSurface按Native/Web条件导出，ModelController/model_bridge.dart及assets/web/dental/care-bridge.js负责命令/数据/截图。Native webview_flutter4.8.0/Android3.16.4，CareBridge JS channel；rootBundle读取单文件并注入适配。Web为局部同源srcdoc iframe，周围仍Flutter。Native牙刷有127.0.0.1随机端口只读资产白名单宿主，不是业务后端。

页面load不代表模型ready，必须**window.__lite.ready===true**；桥接约30秒轮询/外层35秒超时，generation/channel/memberId/dentition/snapshotId防旧回调，dispose清监听/观察器/轮询并释放GPU。历史及近期集成证据覆盖setRegion(all/upper/lower/anterior/posterior)、model.setJawOpen0–1、plaque.setFDI/getFDI/clearAll、viewer.resize、viewer.capture同步PNG、interact select读取ev.detail.entry，以及适配层reset/重载重放/成员牙列隔离。0–100业务值只在边界除100一次；未知留null，加载先clearAll再写有效值。模型不持久化检测状态，仓储保存后每次重建重放。

### 10.3 模型限制与GLB备选

成人文件仅32恒牙（11–18/21–28/31–38/41–48）与上下牙龈，内部乳牙隐藏；不得称该文件支持真实儿童/混合牙列。项目另有验证过的独立约3岁完整20乳牙文件，这不改变成人文件的限制。年龄<12乳牙、>=12恒牙仅教学展示策略，不判断实际牙列、不改历史牙位、不支持混合牙列。

紫红#a32178 Shader为牙冠局部模拟斑块，不是整颗换色，100%仍可留白牙尖；参数不等于实测像素面积/临床覆盖率，不可从模型颜色反推业务检测值。牙齿牙龈为程序化教学示意，非个人扫描，不能用于诊断/治疗。

GLB仅备选：DentalVista/blender/dentalvista.glb，10,475,180 bytes；本轮解析174节点/138mesh，**32恒牙节点、0乳牙节点**，gum_upper/gum_lower存在。旧交接列举t51…t85不能当成本文件现有节点。它是全结构导出，需过滤其他结构，不含当前菌斑Shader、区域筛选、张口控制/UI状态与交互；原生引擎路线需重做。tools/export-glb.mjs存在，当前未改走原生引擎，仍局部单文件WebView。

### 10.4 许可、版权与牙刷来源

原DentalVista/LICENSE **MIT**，**Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence**及教学/非临床限制保留。工程third_party_licenses/DentalVista_LICENSE.txt与assets/licenses/DentalVista-LICENSE.txt本轮与原件SHA一致；Three.js原node_modules/three/LICENSE与assets/licenses/Threejs-LICENSE.txt一致，2010–2026作者声明保留。main.dart LicenseRegistry登记，完整许可可离线查看；字体Noto SIL OFL也随包登记，最新16项APK资产检查含三类许可。原单文件历史缺可检索内联版权的问题不冒称已改，其配套完整许可已随包保留。来源不是官方背书。

牙刷实际原始目录：**E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/**。本轮检查index.html、viewer.html（2,364,014 bytes）、source/model.js、docs/Three.js-LICENSE.txt、models/assembled.glb。原GLB与工程assets/models/toothbrush/assembled.glb **80,987,496 bytes、SHA一致**；运行合批副本assembled-runtime.glb **52,069,388 bytes / 57 primitives / 1,538,360三角形**，与原GLB不称同一字节文件。

网页design_preview/model-viewer.js、Flutter assets/web/toothbrush/使用真实GLB；首页/设备用牙刷，健康/结果用牙齿，不混用，不用静态图/视频冒充3D。外部原资源本轮只读。**牙刷公开分发授权仍待核实，DentalVista MIT不覆盖牙刷**。所有路径可访问状态、源文件大小/SHA、6组副本匹配在evidence.json，不虚构缺失路径已补齐。

## 11. 牙刷3D与牙齿3D验证结果

| 对象/证据版本 | 已有真实结果 | 不能扩张为 |
| --- | --- | --- |
| stage3D_v1.1牙刷canvas | 旧GLB问题复现2/2，修复后实际Native适配探针7/7，WebGL1非空像素/57批次/Pointer旋转；两牙列HTML24/24、FlutterWeb14/14等历史报告存在 | 原Mate70已完整采样根因或当前手机FPS/内存验收 |
| Stage4 HTML | 数据8/8、主流27/27、边界5/5，原生迁移后来补齐六步/草稿/保存 | 真实采集/图像质量评价/AI |
| stage5_v2.0原生迁移 | APK相同相机脚本浏览器实际执行11/11，两牙列六PNG，0/+60/−60/960×720/记录与相机参数；Dart5PDF75页/字体/文字/图表/分页/图数/页边/阅图通过 | 物理打印/真实个体扫描/新版本手机已验收 |
| 最新stage5_v2.3 | Flutter45、Chrome17、analyze与Release成功；五钮六视口、按压/减少动效/真实PNG查看及隔离/clear/restore/resize；16包内资产SHA/签名/版本/HTTP下载一致 | 最新全部HTML17页已逐页签收、手机系统打印分享或性能结论 |
| 本轮project_v1.9 | 356快照、66依赖/17路由、6源副本/GLB/当前APK及5PDF文件哈希核对 | 本轮重新执行上述产品测试 |

网页toolbar-390/1440已阅图；native-toolbar.png为Flutter测试绘制的四图标图，不是整排五钮的手机截图，五钮Native同排由布局矩形断言验证。没有将测试替身或桌面渲染描述为目标手机性能。

## 12. 实际命令、测试证据和未执行项目

最新stage5_v2.3实际产品命令保留于源码/日志：prepare.cjs，dart format；通过dart.exe flutter_tools.snapshot --no-version-check执行test --no-pub --reporter expanded --name '^(?!export actual native checks for real canvas regression).*'和analyze --no-pub；android/内gradlew --offline --no-daemon -I ../output/stage3C_v1.2/local-maven.gradle -Ptarget=lib/main.dart -Ptarget-platform=android-arm,android-arm64,android-x64 assembleRelease；Playwright独立five-actions run-code verify-browser.js；verify-stage5-v2.3-apk.ps1、publish-stage5-v2.3-preview.cjs、verify-download.cjs。PUB_CACHE与APPDATA/TEMP使用工程output目录，测试本机回环限制曾在本地受控环境处理。

结果：**45项通过**，仅排除会覆盖旧导出证据的历史fixture；analyze无问题；Release **1m28s / 161 tasks（29执行132缓存）**；Chrome17/17；16包内资产/版本/同签名/printing Provider/实际HTTP SHA一致。output/stage5_v2.3/的flutter-tests.log、flutter-analyze.log、android-build.log、browser.json/browser-pass.log、apk-integrity/apk-badging/apk-signature、download-check、verification/summary、native-toolbar.png是直接证据。旧KGP/NDK推荐版本/strip等警告保留，不称无警告。

失败过程不隐藏：网页减少动效被active:not(:disabled)优先级覆盖已修正；夹具未强制重载沿用儿童成员却断言成人FDI14，确认成员后强制重载，最终17通过，没有改模型业务降低断言。更早SDK临时目录/回环、srcdoc夹具targetOrigin和透明阴影边界调试保留于各版日志。PDF边界检查针对不透明牙体几何而非低透明地面阴影，不能冒称阴影平面不存在。

**本轮文档任务实际执行**：Get-Content/rg读取交接/源码/配置/路由/设计/确认记录与日志；读取指定F/E原资源，SHA/GLB头与JSON解析；dart.exe --version；node output/handoff/project_v1.9/archive.cjs、audit.cjs、update-context.cjs及文档保留/修改范围验证，生成evidence.json/verification.json。本轮**未执行**新的flutter test/analyze/build、浏览器功能/GPU/截图/下载、PDF生成/渲染/打印、服务在线状态或adb查询；未连接/安装手机或测Android/iOS系统对话框/覆盖更新/FPS/内存/冷启动/长时释放/Safari/实体打印机。先前adb无设备不等于本轮重新查询，用户附图也不等于当前APK验收。

## 13. 已知问题、缺少资源、不可访问路径与风险

1. 最新2.3视觉复核/原目标手机系统WebView、冷启动/触控/持续切换/性能与打印分享保存待验收；历史牙刷兼容修复及签名/版本递增不证明手机安装与原数据保持已验证。
2. 原生开发/网页功能已有，仍是Mock；Stage2正式成员设备与Stage6真实AI/全站翻译、生产发布未完成。网页原型会话截图与Native持久化不同、电脑与手机检测仓储不互通，不能承诺跨端同步或云备份。
3. 固定样例以2026-12-03为基准，当前7天可能无记录；保持真实存储日期，可看30/90天或保存新Demo，不补为今天、不将未知补零。无法明确牙列的记录保留数值但不向模型写，不推算全口数。
4. 教学年龄阈值/独立20乳牙不代表实际牙列，混合/个体扫描/真实检测不支持；模拟斑块不可反推临床面积/疾病。牙刷运行GLB约49.7MiB/153万三角形，桌面合批结果不能保证所有移动GPU流畅。
5. 本轮指定原路径、两主入口、维护源码、GLB/许可都可访问，6组SHA一致，没有新增必需资源缺失。历史“交接文件(2).md未找到”等不宣称本轮找回；旧SDK路径失效已由工程output SDK恢复，若清缓存仍需重新恢复工具链。字体/系统回退跨平台效果、源码原单文件内联版权历史边界、牙刷公开分发授权均如实保留。
6. 当前仅新APK/网页活动文件；旧离线整站/单HTML/ZIP未重出，127.0.0.1不作公网交付。完整许可不替代其他模型授权；当前签名仍本地验收用途。用户未确认的最新视觉及未执行测试不得用“已完成”遮盖。

## 14. 下一阶段建议、进入条件与停止点

先由用户复核当前stage5_v2.3电脑/手机网页的五钮布局，并在原目标手机覆盖安装0.5.3+19，核对原记录、冷启动/真实模型、成员/记录隔离、六步演示不保存/保存、趋势/报告切成员与三图、系统预览/分享保存/打印，记录WebView版本与复现路径。新问题按单轮存档/修订，不自动开发新阶段。

**确认结论：Stage1A-1/1A-2已开发，stage1A-2_v1.5及其Design System有明确历史确认，stage5_v1.3网页在12-11获确认并授权迁移；最新stage5_v2.3五钮视觉与当前APK真机最终验收尚待确认。** 新页面/业务仍先对应HTML与Design System确认、再明确阶段授权；Stage6/真实硬件/后端/真实检测或AI/生产发布均需用户下一步指令与相应资源，不因文档更新自动启动。本轮project_v1.9完成交接后停止。


---

以下为本轮更新前交接原文（完整保留，历史按各自日期/标签解释）：

# 当前修订 · stage5_v2.3 / App0.5.3+19

更新时间：2026-12-13 22:12:49 +08:00（Asia/Shanghai）。本轮响应用户提供的手机截图：五个操作按钮同排、柔和阴影、轻微按压缩放，HTML网页与APK同步；不进入下一阶段。

- 修改前完整存档**archive/stage5_v2.2/**，**337份文件**逐项SHA256回读一致，含完整源码/配置/工程模型/许可/文档/当前APK与最近证据，原目录结构；见ARCHIVE_MANIFEST.md和SHA256SUMS.txt。旧存档和旧交付不覆盖，下轮修改前冻结当前stage5_v2.3。
- 五按钮顺序：截图预览、清除当前显示、恢复记录、适应尺寸、查看截图。Flutter共用DentalActionRow替代两段Wrap，四图标44px按钮/22px图形，查看截图为文字圆角钮；窄容器间距4px、其他8px。标准360–430手机和桌面同排不裁切；极大文字/极窄容器允许横向滚动，不压缩触控尺寸。五按钮统一白底浅边框和0x142c5e40、blur12、offset(0,3)柔影。共用Pressable按下缩放0.95/160ms，松开恢复，系统减少动效时不缩放。没有新增震动或音效。
- HTML原型同步五按钮和相同阴影/缩放，fit使用既有用户SVG原路径；新增适应尺寸调用viewer.resize。查看截图查看当前成员+牙列+记录的最近网页截图，最多12份、仅本次页面会话内缓存，刷新清除，空状态与弹窗如实说明；可下载PNG。网页缓存不是业务检测记录，不与APK私有截图仓库互通，未声称浏览器永久保存。APK查看截图仍使用原有本地持久化仓库，相关逻辑未变。
- 关键文件：lib/ui/dental_action_button.dart、health_page.dart；design_preview/app.js、dental-viewer.js、dental-controls.css、index.html；版本/pubspec/local配置、两份release-info、发布下载白名单、原有布局/按钮测试及新验收/交接工具。图标路径、3D几何、检测/档案/报告数据模型与仓储、依赖均未改。SDK仍Flutter3.24.5/Dart3.5.4，66锁定依赖，局部WebView与ready门槛保持，原始资源不动。
- HTML新修订stage5_v2.3，入口**http://127.0.0.1:4221/design_preview/index.html?rev=stage5_v2.3**；原Design System/HTML确认授权继续有效，本次界面按明确修改请求实施，最新视觉可由用户复核。APK **deliveries/stage5_v2.3/AI-Tooth-Elf-stage5_v2.3-release.apk**，App0.5.3/code19，52504934 bytes，SHA256 **4186B1A041A261D1D7849B15D56112FE8CB717B19AE1B3E342F366E764AD5334**。与0.5.2+18同包名/签名；仍验收签名非商店正式发布。
- 实际验证：Flutter **45项回归通过**（新增按压/减少动效，五尺寸17路由健康页五按钮同排/边界检查）、analyze无问题；真实Chrome **17/17**，覆盖1440×900、390×844、360×740、430×932、390×560、844×390同排/44px触控/不裁切、五阴影、缩放与减少动效、真实PNG截图及查看/成员隔离、清除恢复/resize功能。网页390/1440截图和原生图标绘制PNG已阅图。AndroidRelease成功1m28s，16资产SHA/版本/同签名及实际HTTP下载SHA/MIME/附件名通过；archive请求403。
- 保留调试过程：首次网页减少动效规则优先级低于active:not(:disabled)，已修正；重跑夹具未强制重载导致沿用儿童成员却检查成人FDI14，强制重载后17/17通过，未为此改模型业务。既有KGP/NDK/strip等构建警告保留。本轮没有新的真机安装/原生系统对话框/手机性能测试，既有75页PDF和旧3D验收没有谎称本轮重跑；所有检测/登录/连接/助手仍Demo。
- 主要命令：prepare.cjs、dart format、flutter test/analyze --no-pub、Playwright独立five-actions会话run-code、离线Gradle assembleRelease、verify-stage5-v2.3-apk.ps1、publish-stage5-v2.3-preview.cjs、本机HTTP下载/完整性检查。证据output/stage5_v2.3/和output/playwright/stage5_v2.3/。两份PROJECT_CONTEXT及CHANGELOG/AGENTS/README已增量更新，旧原文保留。完成后停止，等待用户下一步，不推进新阶段。

下方完整阶段/模型/API/字段/风险与历史交接继续保留；当前版本与本轮修改以上文为准。


---

以下为此前交接原文（完整保留）：

# 当前修订 · stage5_v2.2 / App0.5.2+18

更新时间：2026-12-13 21:43:04 +08:00（Asia/Shanghai）。本轮只完成用户2026-12-13要求的牙齿展示控件修订，不进入新阶段。

- “适应尺寸”由文字按钮改为用户提供的**E:/浏览器/适应尺寸.svg**图标，精确SVG路径转换为原生填充Path；22px图形居中于44px圆钮，保留Tooltip/语义名称“适应尺寸”、加载禁用和原controller.resize()操作。“查看已保存截图”改成**“查看截图”**，读取当前成员/记录截图的逻辑不变。
- 原始SVG不修改，完整副本assets/icons/dental/fit.svg、design_preview/assets/icons/dental/fit.svg；SHA256 73e0d882958151ee708fe364286eff9169f50d1ce571907012350bf672a33d46。不新增SVG运行插件；原有三个图标不改。共用组件覆盖Flutter Android/Web的健康/记录/结果展示。HTML原型此前无额外“适应尺寸/已保存截图”控件，本轮不新增原型持久化功能；其工作台下载、资源副本与版本元数据已同步。
- 修改前完整快照**archive/stage5_v2.1/**，**336份完整文件**（源码、配置、模型、许可、交接、当前APK/报告副本与最近证据），逐项SHA256回读一致，清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。旧目录/旧APK不覆盖。下轮改前先冻结当前stage5_v2.2。
- 最终APK **deliveries/stage5_v2.2/AI-Tooth-Elf-stage5_v2.2-release.apk**，0.5.2/code18，52505973 bytes，SHA256 **9F2055DCAA554FB23C9C394DF0EFFEFA07CCC9783BCEF495C2465B0424D11F5A**；与0.5.1+17同包名/签名。沿用本地验收签名，非商店正式发布。
- 本轮44项Flutter回归通过，含四个图标44/22尺寸、居中/点击，以及17路由360/390/430/1440/横屏布局与新按钮文案检查；native-toolbar.png已实际阅图。analyze无问题，Release成功；16项包内资产SHA/版本/签名检查及实际HTTP下载SHA通过。没有把此前3D/75页PDF或手机验收写成本轮重跑；本轮未连接手机安装、验证系统对话框或性能。既有构建警告保留。
- 关键变更：lib/ui/dental_action_icon.dart、dental_action_button.dart、health_page.dart；pubspec/AppBuildInfo/local版本、两端release-info、app.js/serve.cjs下载白名单；新fit.svg、版本验证/发布工具、现有按钮/布局回归用例与交接。依赖/数据结构/仓储/检测/报告/模型几何未改，SDK仍Flutter3.24.5/Dart3.5.4，依赖仍66项；原始牙齿/牙刷资源不动。HTML/Design System既有确认有效，APK真机最终验收仍待完成，所有检测数据仍Demo。
- 本轮命令：prepare.cjs（复用现有SVG路径转换器的纯解析部分）、dart format、flutter test/analyze --no-pub、离线Gradle assembleRelease、verify-stage5-v2.2-apk.ps1、publish-stage5-v2.2-preview.cjs、本机下载/完整性核对。详细证据output/stage5_v2.2/。完成交接后停止。

下方完整14项技术交接和历史记录保留；当前版本/修改范围以本节为准。


---

以下为此前版本原文（完整保留）：

# 当前有效交接 · stage5_v2.1 / App0.5.1+17

最后更新时间：**2026-12-11 19:43:06 +08:00（Asia/Shanghai）**。本节覆盖版本与新增边界状态；下方stage5_v2.0完整14项技术交接及更早原文保留。

## 1. 项目目标与阶段

将用户2026-12-11明确确认的**当前stage5_v1.3 HTML及Design System**迁移到原生Flutter APK。本轮Stage5迁移（含所需Stage4演示记录闭环）已完成开发与构建，最终交付**stage5_v2.1 / 0.5.1+17**；Stage6/7未进入，连接/检测/覆盖率/AI均未真实接入。APK目标手机最终验收待完成。

## 2. 存档、版本与APK

初始修改前archive/project_v1.8/320文件SHA核验；首个可用迁移版stage5_v2.0/0.5.0+16已完整冻结至**archive/stage5_v2.0/，441文件逐项回读SHA一致**，包括源码/模型/配置/字体许可/旧APK/PDF/测试与交接。随后只在工作副本做三个边界补丁；两个旧存档和旧APK不覆盖。

最终APK：**deliveries/stage5_v2.1/AI-Tooth-Elf-stage5_v2.1-release.apk**，**52,501,641 bytes**，versionName0.5.1/code17，包名com.example.ai_tooth_protection_elf，minSdk21/targetSdk34，三ABI。SHA256 **0F8CE5D8BC9A036DD26F7A4BD88881638E09E05D1D28003311AF7E0636DCC3A0**。同原0.4.2+15/0.5.0+16证书db698d0309619c257cd95068f4245e00d3b1c5ff483f4f78d0e862341b307263，使用既有本地验收签名，不是商店生产签名。下轮修改前先冻结当前stage5_v2.1，不得覆盖任何冻结目录。

## 3. SDK与实际依赖

Flutter3.24.5/Dart3.5.4，SDK output/toolchain/flutter-sdk-3.24.5/flutter，PUB_CACHE output/pub-cache。当前锁文件66项（见output/stage5_v2.0/dependencies.json，补丁未改依赖）。fl_chart0.69.2、pdf3.11.1、printing5.13.4，Riverpod2.6.1、GoRouter14.8.1、intl0.19.0、path_provider2.1.3/Android2.2.1、WebView4.8.0/Android3.16.4/platform_interface2.10.0，flutter_lints4.0.0。离线Noto Sans SC静态400字体/OFL随包，PDF无需联网取字体。

## 4. HTML状态与预览结果

**已确认**，design_preview/index.html；设计/页面业务仍为确认的stage5_v1.3。本轮网页只更新确认状态、APK下载与共享版本元数据。http://127.0.0.1:4221/design_preview/index.html?rev=stage5_v1.3 的入口已更新0.5.1+17；电脑1440×900/手机390×844 iframe内部尺寸实测正确，真实点击下载200/MIME/文件名/字节数/SHA正确，archive403。服务仅本机，下载后可传手机；未重出最新离线单HTML/ZIP。

## 5. 已确认设计与待验收

用户本轮授权迁移当前HTML/Design System；历史v1.5确认不再是唯一授权。品牌色/白卡/圆角/留白/三SVG22px居中44px钮保持；Flutter布局导航数据由原生负责，只模型局部WebView。当前网页可行已确认，**原生手机视觉/覆盖安装/打印分享与性能未验收**。

## 6. Stage0–7真实状态

Stage0骨架、Stage1A-1全17页、Stage1A-2设计、Stage1B原生路由与仓储已有；当前网页已确认。Stage2仍固定成员和模拟连接，正式CRUD/设备绑定未完成。Stage3A–3D既有真实牙刷/两牙列/桥接/兼容代码与历史回归保留，原手机复验待完成。Stage4六步Mock/草稿/显式保存/成员隔离与Stage5原生档案/趋势/PDF三视角本轮已实现与开发验证。Stage6固定话术/语言演示未升级真实AI或全站翻译，Stage7未生产发布。

## 7. 页面、组件、Design System与补丁

17路由不变，完整表见下方stage5_v2.0及lib/app/app_router.dart。Design System design_preview/DESIGN_SYSTEM.md，历史逐页复核docs/ui_visual_review.md不冒充手机验收；本轮Flutter17路由在360×740/390×844/430×932/1440×900/844×390回归通过。新增原生记录分析、fl_chart、PDF/报告三图文件见docs/STAGE5_NATIVE.md。

本补丁修改scan_session.dart：草稿全局依赖memberId，不论当前哪个路由，切成员都丢弃旧草稿，切回不复活；report_page.dart：全局切成员重置手动报告选择/旧截图及异步任务；health_page.dart：牙列不明确的历史记录保留原覆盖率、有效观测、FDI数值和未知/0区别，模板保持未观测，不推算完整牙列或向模型写这些值。新增stage5_state_boundaries_test.dart三项边界回归。

## 8. 数据/Repository/状态

schema3写入，兼容schema1/2读取，原stage1b_demo_records私有存储键不变；JSON包含recordId/detectionTime/deviceId/mode/isDemo、coverageRate/severity/observedStatus/inventory及逐牙位状态，缺失设备元数据保留未记录。百分数0–100、null未观测、0已观测零；统一HTML12/24分档，Native low/medium/high枚举名兼容wire mild/moderate/severe。CareRepository→MockCareRepository→DemoStore；records/memberRecords按成员过滤倒序，保存串行幂等，损坏原数据不覆盖。草稿不是已保存记录。

共享RecordAnalysis按当前本地日历7/30/90天至当前时刻、排除未来；每日有效记录均值，缺口断开，两有效日期才绘变化；高频残留分牙列+FDI，阳性/有效观测，未观测不计分母。固定旧样例不挪日期，网页localStorage不自动导入手机。旧截图仓储独立，报告截图不持久化为检测记录。

## 9. Mock/真实边界与PDF

检测六步和固定pattern[null,0,8,18,36,0,12,24]均Demo，未调用真实硬件/摄像头/后端/AI。报告由Dart pdf原生生成，printing提供预览/系统分享保存/打印入口；只客观数据，无护理建议或诊断。三图用所选范围最新记录自身牙列/覆盖参数，0/+60/−60度、960×720，ready后同步PNG，三图身份匹配才导出，可重试并释放模型；无记录/牙列不明不造图。

本轮output/stage5_v2.0/五份实际PDF共75页（中文6、英文6、儿童5、50记录压力56、空报告2），表格/中文英文/字体嵌入/每份3图（空报告0）/全部页渲染和页边检查通过。补丁未改生成器、字体或相机脚本，SHA与冻结2.0一致，沿用这些证据；最终44测试仍实际生成PDF于内存，不把旧样例谎称补丁手机打印。新交付另附demo-report-zh/en/child样例。

## 10. 模型资源与许可

原牙齿根**F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/**；原成人牙齿牙龈_精简交互预览.html与独立牙齿乳牙_精简交互预览.html，Flutter副本assets/web/dental/同名。源码DentalVista/lite.js/lite.html/lite.css及vite.lite.config.js、儿童lite-child.*；维护原始路径只读，源码副本构建后手动内联，不改压缩产物。原文件/两个单文件副本和许可证未变。

局部WebView/CareBridge必须window.__lite.ready===true；setRegion/setJawOpen/plaque setFDI/getFDI/clearAll/resize/同步capture/select API与加载后重放、成员牙列记录隔离保留。成人32恒牙/乳牙隐藏，另有约3岁独立20乳牙，非混合/个体扫描；#a32178 Shader仅局部视觉模拟，参数非临床面积、模型不持久化。可选DentalVista/blender/dentalvista.glb实查32恒牙/0乳牙，缺菌斑Shader/区域/张口/UI功能，仍非当前首选。MIT/版权/教学声明、Three.js及Noto SIL OFL均保留/登记。

牙刷原路径**E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/**，原assembled.glb80,987,496 bytes；运行合批assembled-runtime.glb52,069,388 bytes/57 primitives/1,538,360三角形，首页/设备使用，不与牙齿模型混用。原资源已检查可访问、工程模型/查看器未改。牙刷公开分发许可仍待核实。

## 11. 3D验证与验收边界

本轮在浏览器实际执行APK相同report-capture.js，两牙列六张真实PNG、视角/分辨率/身份/相机参数11/11通过；脚本补丁未变。Flutter验证三图不全禁导出、拒旧记录图、生成真实PDF字节交printing分享接口；系统方法用明确测试替身。既有牙刷canvas7/7等历史证据保持；不是手机GPU、物理打印或系统分享对话框实测。

## 12. 本轮命令、测试与未执行项

最终flutter test --no-pub --reporter expanded --name排除一个会覆盖旧导出证据的历史fixture：**44项通过**；analyze --no-pub无问题；Android gradlew --offline --no-daemon -I本地Maven assembleRelease成功，详见本目录日志与summary。verify-stage5-v2.1-apk.ps1核对版本17/同证书/printing Provider与15资源SHA；Playwright实际下载与1440/390预览检查通过。初始320和补丁前441文件存档均回读SHA；最终完整性审计见verification.json。

补丁三项测试初次有夹具断言错误（把全局/报告两个下拉框混选、把全null教学映射错当空Map），修正断言后44通过，未以改产品来迎合错误断言。初轮环境/模板调试失败与已有KGP/NDK/manifest namespace/strip/Three弃用警告均保留。adb devices -l无设备，本轮未覆盖安装手机、未测系统预览/保存/打印/分享、实体打印机、Mate70帧率/内存/冷启动与长时切换。未新发布FlutterWeb或重测全部HTML17页。

## 13. 已知风险

APK真机最终验收仍待完成；同签名/升版本/schema兼容测试不等于实际验证旧数据保留。旧样例2026-12-03使7天可能无记录，可看30/90天或保存新Demo，不补成今天。浏览器与手机库独立。混合牙列/个人扫描/临床检测不支持；大牙刷GLB手机性能与公开授权待核实。Stage2正式成员设备、Stage6真实AI/全站翻译、生产签名均不在本轮范围。

## 14. 下一步与停止

本轮原生迁移及边界补丁交付完成后停止。用户在目标手机覆盖安装0.5.1+17，核对原档案、六步检测→显式保存→趋势→切成员/语言→三图→PDF预览/保存/打印，并记录WebView版本与问题。网页及Design System已确认；APK真机验收待完成，不自动进入下一阶段。


---

以下为此前版本原文，完整保留；当前状态以上文为准：

# 当前交接 · stage5_v2.0 · 已确认网页的原生APK迁移

最后更新时间：**2026-12-11 19:30:28 +08:00（Asia/Shanghai）**。本节为当前有效状态，以下旧交接按各自时间解释；完整历史保留。

## 1. 目标、授权与当前阶段

AI护牙精灵采用HTML先行、确认后Flutter迁移。本轮用户于**2026-12-11明确确认“当前网页版本可行”并要求完成APK更新**，确认对象是当前stage5_v1.3网页与其Design System。已完成本轮Stage5原生迁移，包含形成档案数据所必需的Stage4六步演示/草稿/显式保存前置闭环；没有自动开发Stage6/7或真实设备业务。所有连接、检测、覆盖参数、助手仍为Demo。

当前 **Flutter stage5_v2.0 / App0.5.0+16 / 已确认HTML设计基线stage5_v1.3**。最新APK已构建、校验并可从网页工作台下载；原生真机视觉、安装、打印/分享和性能尚待目标设备验收。不能把HTML确认等同于APK真机验收。

## 2. 版本、修改前存档与交付

修改前完整冻结**archive/project_v1.8/**，320份源码/配置/模型/许可/正式文档/旧APK与最近证据，保留目录结构并逐项SHA256回读一致，清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。原archive/stage5_v1.3等历史目录未改。新交付只写deliveries/stage5_v2.0/，禁止覆盖冻结APK。下轮编辑前先冻结当前stage5_v2.0到未占用的新存档目录。

APK：**deliveries/stage5_v2.0/AI-Tooth-Elf-stage5_v2.0-release.apk**，**52,501,003 bytes**，versionName0.5.0 / code16，包名com.example.ai_tooth_protection_elf，minSdk21/targetSdk34，ARM32/ARM64/x86_64。SHA256 **1B071F45C054FE7C7B35DC0955304C90A4BDDD315A956225A3B42C09C05C08CE**。与0.4.2+15相同证书：db698d0309619c257cd95068f4245e00d3b1c5ff483f4f78d0e862341b307263。沿用本地验收签名，并非商店生产发布；未执行手机覆盖安装。

## 3. SDK与实际依赖

Flutter **3.24.5 stable** / Dart **3.5.4**；SDK仍output/toolchain/flutter-sdk-3.24.5/flutter，PUB_CACHE=output/pub-cache。新增锁定**fl_chart0.69.2、pdf3.11.1、printing5.13.4**；原flutter_riverpod2.6.1、riverpod2.6.1、go_router14.8.1、intl0.19.0、path_provider2.1.3/Android2.2.1、webview_flutter4.8.0/Android3.16.4/platform_interface2.10.0保持。当前pubspec.lock共**66项**，完整解析版本见output/stage5_v2.0/dependencies.json，SDK占位0.0.0不等于Flutter版本。没有升级Flutter SDK或擅自修改Pub缓存插件源码。

构建：现有JDK17、AndroidSDK D:/AndroidStudio/SDK、Gradle8.2.1/AGP8.2.1，本机路径仅生成配置/工具使用，App运行资源全部相对路径。离线中文字体assets/fonts/NotoSansSC-Regular.ttf由官方Noto Sans SC可变TTF静态实例化wght400，完整SIL OFL随包，PDF不联网取字体。来源与SHA见STAGE5_NATIVE.md和完整校验。

## 4. HTML状态与双端预览

状态：**已确认（2026-12-11用户明确确认当前网页）**。入口design_preview/index.html；设计基线仍stage5_v1.3，本轮仅改APK下载链接、共享发布信息与确认文案，未改已确认页面业务/样式。工作台http://127.0.0.1:4221/design_preview/index.html?rev=stage5_v1.3；静态服务仅127.0.0.1，不是手机可远程访问的公网/局域网地址。

本轮实际检查iframe内部**电脑1440×900、手机390×844**正确；真实点击下载200、正确MIME/附件名、下载SHA与APK一致，archive路径403。Flutter17路由在360×740、390×844、430×932、1440×900、844×390均通过布局回归。网页更全的360–430/短屏等历史报告仍在旧证据中，本轮未重新逐页签收全部HTML。旧离线单HTML/ZIP未重出，不能当作本轮新包。

## 5. 设计决策与验收状态

继承当前确认的鼠尾草绿#3f7d58、浅绿/白卡、圆角/留白、统一组件及原三枚22px图标/44px圆钮；牙刷与牙齿仍为真实3D，Flutter负责页面/导航/仓储，仅局部模型WebView。原Design System在design_preview/DESIGN_SYSTEM.md，旧逐页13组/17路由记录在docs/ui_visual_review.md；历史v1.5的确认与本次v1.3当前整体确认均有记录，不把旧开发复核误当真机签收。新APK最终视觉及Mate70/HarmonyOS4.3.0性能仍待用户现场验收。

## 6. 阶段真实状态

| 阶段 | 当前事实 |
| --- | --- |
| Stage0 | 骨架/路由/状态基础已有。 |
| Stage1A-1 | 17页初稿与双端预览已有。 |
| Stage1A-2 | Polished UI/Design System已实现；v1.5历史确认，当前stage5_v1.3网页本轮确认。 |
| Stage1B | 已有原生17路由与本地模型、Mock仓储。 |
| Stage2 | 固定成员/演示连接；正式CRUD/分配/绑定仍未实现。 |
| Stage3A–3D | 既有资源/桥接/两牙列/牙刷canvas兼容代码与历史回归保留；原手机复验仍待完成。 |
| Stage4 | 本轮补齐原生计时后进入检测、六步Mock、成员锁定、草稿3D、显式保存/刷新档案，开发测试通过；无真实检测。 |
| Stage5 | 原生倒序档案/7、30、90日趋势/高频残留/演示分档、pdf+printing报告/三视角已实现，APK已交付；系统对话框与手机性能未实测。 |
| Stage6 | 固定话术/语言选择仍是既有演示，无真实AI或全站翻译新开发。 |
| Stage7 | 未开展生产发布或完整真机矩阵/临床验证。 |

## 7. 页面、组件与文件变更

17个路由保持：/welcome、/login、/home、/health、/archive、/record/:id、/trends、/devices、/device、/profile、/family、/language、/brushing、/scan、/result、/assistant、/report；牙位详情仍弹窗。新增lib/data/{record_analysis,scan_session}.dart、lib/ui/record_charts.dart、features/archive/{report_page,report_pdf,report_model_views}.dart及局部assets/web/dental/report-capture.js。修改models/mock_repository、flow_pages、health_page、home_page、model_bridge、main、build_info与依赖/生成插件配置。原archive_pages.dart负责档案/趋势并导出原生ReportPage；没有整站WebView。

首页摘要显示记录真实存储日期，不把12.03固定文案放在新记录上；历史详情按记录自身牙列显示，健康首页仍年龄自动教学展示。网页app.js/serve.cjs只更新已校验APK下载与确认状态；两端SVG及原两个单文件模型不改。

## 8. 数据模型、Repository与状态

DetectionRecord保留id/memberId/time/dentition?/teeth(Map<int,double?>)，补deviceId?/mode?/isDemo及recordId/detectionTime/inventory/coverageRate/severity/observedStatus与逐牙位字段的序列化别名。coverageRate为0–100或null；未观测null不计均值，已观测0计入；分档统一HTML：0为none、(0,12] mild、(12,24] moderate、>24 severe，unknown另列。原DemoPlaqueBand枚举unknown/none/low/medium/high保留兼容名字，wireName按上述映射。

CareRepository→MockCareRepository→DemoStore；**写schema3，读schema1/2/3**，仍使用应用私有stage1b_demo_records.json/Web同名键，不换库或清空旧数据。deviceId未知保留历史未记录，不按当前设备回填。保留串行保存、身份保护、损坏数据拒写；重复草稿ID保存幂等。未观测与0、成员/牙列/记录隔离测试通过。

scanDraftProvider是暂存草稿，DemoScanSession锁定开始时成员/年龄/模式，固定pattern[null,0,8,18,36,0,12,24]生成；六步不调用摄像头/AI，只有结果页显式保存才入仓储，成功后invalidate(recordsProvider)。切成员/取消/重启取消旧回调；结果页拒用其他成员草稿。原有memberId/memberRecords/connected/brushMode/language等Riverpod关系保持；clockProvider提供可测试当前时刻。DentalCaptureRepository原独立12条截图存储不变，报告三图不写入该仓储。

RecordAnalysis由档案/趋势/报告共用：当前本地日历N天至当前时刻，排除未来；按记录日期倒序；日点是当日有效记录均值的等权平均，缺日/全未观测断开，两个有效日期才绘变化图。高频残留=阳性/有效观测，按牙列+FDI隔离；每日分档按观测次数统计。已修复原Flutter固定2026-12-04筛选/固定报告日期与20/50分档差异。网页localStorage与原生私有库仍独立，**没有导入电脑浏览器历史到手机**。

## 9. PDF、Mock与真实接口边界

报告是原生Dart pdf生成，printing负责原生预览/系统分享保存/打印入口，不再是占位页或浏览器打印冒充。只列基本信息、范围/时区、设备/历史未记录、检测次数/覆盖参数、牙位分布/演示分档、趋势、逐次未观测与Demo边界，无护理建议/诊断。包含所选范围最新记录的正前0°/模型左前+60°/右前−60°三图，960×720、zoom1.45、同半径/高度；等待ready和记录写入，三图全部匹配后才允许导出，失败可重试，切范围/成员销毁旧模型。无记录/牙列不明不伪造模型，未知/0默认白色仍以表格区分。

样例output/stage5_v2.0/：native-report-zh6页、native-report-en6页、native-child-zh5页、native-pagination-5056页（50条）、native-empty-en2页，共**75页**；前四各3张真实教学模型PNG，空报告0图。图片来自实际模型渲染并保存为回归fixture，App运行每次从本地模型/记录实时生成，不用这些静态图替代3D。PDF仅Demo客观数据；没有真实账号/后端/蓝牙/摄像头/检测/AI接入，助手仅供参考不替代牙医。

## 10. 模型来源、API、维护与许可

牙齿原资源根：**F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/**；原成人主入口根目录/牙齿牙龈_精简交互预览.html，原儿童独立牙齿乳牙_精简交互预览.html；Flutter副本assets/web/dental/同名。DentalVista/lite.js、lite.html、lite.css、vite.lite.config.js为成人维护源码，儿童lite-child.*独立；原始目录不改。重新构建在源码副本npm install、npx vite build --config vite.lite.config.js，再手动内联dist-lite脚本/样式，原交付没有自动内联工具。当前原单文件与必要资产哈希保持，本轮未重建几何。

WebView4.8.0/Android3.16.4、CareBridge、ModelSurface/ModelController；load不等于**window.__lite.ready===true**。原setRegion五区域、setJawOpen0–1、plaque setFDI/getFDI/clearAll、viewer resize/capture同步PNG、select.detail.entry接口保留，桥接30秒/外层35秒与generation/成员/牙列/记录隔离保持。业务0–100在边界除100一次，每次加载清除/重放；模型不持久化，业务由Flutter仓储负责。报告新增局部相机适配脚本，不修改压缩单文件或官方源码。

成人单文件32恒牙及牙龈、内部乳牙隐藏；现有独立儿童文件约3岁20乳牙，不支持混合牙列/个人扫描。#a32178 Shader是局部视觉模拟，100%仍可留白，不等于真实面积，不用于诊断治疗。可选DentalVista/blender/dentalvista.glb仍仅原生引擎备选，当前实查32恒牙/0乳牙；不含菌斑Shader/区域/张口/UI交互，未切换GLB路线。DentalVista MIT版权/教学声明及Three.js完整许可资产保留，LicenseRegistry继续登记；新增Noto Sans SC SIL OFL并登记。

牙刷原来源仍**E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/**，原models/assembled.glb与工程原副本80,987,496 bytes；运行assembled-runtime.glb52,069,388 bytes/57 primitives/1,538,360三角形。两牙刷查看器逻辑与原资源不改；牙刷用于首页/设备，牙齿用于健康/报告，两者不混用。指定牙齿入口/源码和牙刷原GLB本轮可访问。牙刷公开分发授权仍待核实，不能用DentalVista MIT代替。

## 11. 3D与页面验证结论

本轮真实执行APK所用report-capture.js于浏览器WebGL，两牙列六张PNG、相机角度/半径/高度、960×720及记录身份**11/11**通过；阅图显示牙齿/牙龈完整。原场景带低透明地面阴影；图像边界检查按不透明几何判断，不把阴影平面误报为牙体截断。Flutter UI回归验证三图不全时禁止导出、旧记录截图不接受，实际PDF字节传入printing分享接口（系统方法明确用测试替身）。这些不等于手机WebView/GPU或系统对话框实测。原Stage3B–3D牙刷/两牙列API历史验证保持，不以本轮重新建模/新手机性能测试宣传。

## 12. 本轮命令、测试与未执行项

Flutter工具通过dart.exe flutter_tools.snapshot --no-version-check运行；PUB_CACHE/APPDATA/TEMP指向工程output工作目录，Flutter测试因本机回环限制在受控本地环境执行。实际命令：pub get；test --no-pub --reporter expanded --name '^(?!export actual native checks for real canvas regression).*'；test test/stage5_pdf_test.dart --dart-define=STAGE5_EXPORT_PDF=true；analyze --no-pub；android/内gradlew --offline --no-daemon -I ../output/stage3C_v1.2/local-maven.gradle -Ptarget=lib/main.dart -Ptarget-platform=android-arm,android-arm64,android-x64 assembleRelease；Playwright CLI独立stage5-native会话run-code两脚本；python tools/verify-stage5-native-pdf.py；tools/verify-stage5-native-apk.ps1；adb devices -l。

最终**41项Flutter测试通过**（含17路由5尺寸），静态分析无问题；排除一个会改写旧导出证据的历史fixture，其余执行。两轮AndroidRelease成功，最终**3m12s/161 tasks**；15项包内资产SHA、printing Provider/注册、版本/签名通过，浏览器下载SHA一致。PDF6项生成测试、5份75页提取/嵌入字体/三图/逐页渲染/页边检查通过。主要证据在output/stage5_v2.0/及output/playwright/stage5_v2.0/，summary.json汇总。

保留失败过程：最初受限临时目录OS650、回环套接字10057导致测试未启动，调整本地环境后通过；最初浏览器srcdoc测试夹具使用null targetOrigin导致超时，修正夹具后11/11；初次透明阴影边界误判经原场景源码/alpha与阅图核实；格式lint已修复。既有KGP/NDK推荐版本、printing manifest namespace与libapp.so strip/Three.js弃用警告保留，不称无警告。

**未执行**：adb当前无连接设备；未安装/覆盖更新手机，未实测Android/iOS系统预览、打印、分享/文件保存对话框、实体打印机、Mate70冷启动/手势/FPS/内存与持续切换。未做新的FlutterWeb发布、离线单HTML/ZIP重出、完整17页HTML逐页复测或生产发布。样例PDF不是手机插件对话框的验收证据。

## 13. 剩余问题与风险

原生新UI及原手机需验收；同签名/版本递增/仓储schema兼容测试支持升级，但不冒称已验证覆盖安装后数据保留。旧样例日期仍2026-12-03，7天可能无记录，不自动挪日期；可查看30/90天或保存新Demo。网页和手机历史不互通。Stage2正式成员/设备与Stage6全站语言/真实AI仍未实现。模型教学与年龄阈值不能代表真实牙列；牙刷大GLB性能/公开授权边界保留；缓存SDK不可当正式源码归档清理后还可无条件构建。

## 14. 下一步与停止条件

本轮APK迁移交付完成后停止，不自动开发下一阶段。用户可在原手机覆盖安装新包，检查原记录是否保留，完成六步检测→不保存/保存→刷新档案→7/30/90趋势→报告切成员/语言/三图→PDF预览/保存/打印；保留系统WebView版本与复现信息。当前网页/Design System已确认；**APK真机最终验收待完成**。任何下一阶段业务另按用户指令执行。


---

以下为此前交接原文，完整保留供版本追溯；当前状态以上文为准：

# 项目统一交接 · project_v1.8（仅文档增量）

最后更新时间：**2026-12-10 20:31:17 GMT+8（Asia/Shanghai）**。以下14节为当前统一状态；旧交接原文完整保留，仅作对应日期的历史记录。工程根目录 **F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf**，工作区根目录 **F:/GPTworkplace/re_develop_app**。下文相对路径默认以工程根目录为准，两份PROJECT_CONTEXT.md同步追加本节。

## 1. 项目目标与当前阶段

AI护牙精灵是智能牙刷护理App原型：真实3D产品展示、按家庭成员查看牙位记录、局部菌斑教学示意、刷牙/检测演示、健康档案/趋势/客观报告与口腔助手。采用“HTML原型→明确确认HTML与Design System→Flutter实现”，每轮只实施用户授权阶段。

当前运行成果为 **HTML/UI补丁stage5_v1.3 / App0.4.2+15**；Stage5网页档案、趋势、报告与三视角截图已实现，最新三枚模型操作按钮已按用户明确要求同步至Flutter并生成APK。**Stage5整体未完成，Stage4/5网页业务未整体迁入Flutter**；App这些业务仍沿用stage3D_v1.1时的固定样例/四步检测/报告占位，不能因同名UI补丁标签而称全功能一致。

本轮只完成统一交接核对，文档版本 **project_v1.8**。不修改运行源码、模型、依赖或发布APK，不运行新产品功能测试/构建，不进入下一阶段。

## 2. 更新时间、版本、存档与交付追溯

时间见页首；日志中的UTC应换算为Asia/Shanghai后解释。最新图标功能与构建在2026-12-09完成，APK浏览器下载/交接在12-10完成，本轮12-10只是重新核对文件与文档。

修改前已冻结 **archive/stage5_v1.3/**：**317份文件**，含完整工程源码/必要配置/工程模型/许可/正式文档、stage5_v1.3日志与截图、当前APK/校验文件/验收说明及WORKSPACE_PROJECT_CONTEXT.md，逐一回读SHA一致。ARCHIVE_MANIFEST.md与SHA256SUMS.txt列明范围。旧archive/archives、其他阶段output/旧交付、SDK/Pub/构建缓存不重复复制；browser-downloaded.apk是同一APK的下载副本，不重复存入，正式APK已保存。历史存档、旧交付只读。

本轮仅增量修改两份PROJECT_CONTEXT.md与CHANGELOG.md，新增output/handoff/project_v1.8/审计脚本/evidence.json/verification.json。当前运行版本不变。下一轮修改前冻结含本节的基线至未占用的archive/project_v1.8/或递增标签，**不可重用已占用的archive/stage5_v1.3/**。

当前APK：deliveries/stage5_v1.3/AI-Tooth-Elf-stage5_v1.3-release.apk，**43,292,311 bytes**，versionName0.4.2/code15，包名com.example.ai_tooth_protection_elf，minSdk21/targetSdk34。SHA256 **BF44AD938A93B4C5C1AD52B13DD1369FC4F62A8DEE15EB89147C9015D98C32FE**；与旧0.4.1+14证书一致，属于沿用项目本地验收签名的Release包，未做商店发布或真机覆盖安装。

## 3. Flutter / Dart与实际依赖版本

本轮实读SDK元数据并执行dart.exe --version：**Flutter3.24.5 stable / Dart3.5.4 stable / windows_x64**，framework revision dec2ee5c1f98f8e84a7d5380c05eb8a3d0a81668，engine a18df97ca57a249df5d8d68cd0820600223ce262。App0.4.2+15是应用版本，pubspec中的Dart >=3.5.0 <4.0.0是约束，均不等于SDK版本。

实际SDK位置：output/toolchain/flutter-sdk-3.24.5/flutter；PUB_CACHE：output/pub-cache。旧F:/GPTworkplace/smart_toothbrash/output/flutter-tools/flutter及旧Pub缓存在上次构建时不可用，已恢复同版本官方SDK并校验ZIP官方SHA。android/local.properties与.flutter-plugins*是当前机器生成配置；业务运行不访问原Windows资源绝对路径。下表实读当前pubspec.lock，不用pubspec约束冒充解析版本：

| 依赖 | 实际版本 | 类型 |
| --- | --- | --- |
| flutter_lints | 4.0.0 | direct dev |
| flutter_riverpod | 2.6.1 | direct main |
| go_router | 14.8.1 | direct main |
| intl | 0.19.0 | direct main |
| path_provider | 2.1.3 | direct main |
| path_provider_android | 2.2.1 | direct main |
| path_provider_foundation | 2.4.1 | transitive |
| path_provider_platform_interface | 2.1.2 | transitive |
| riverpod | 2.6.1 | transitive |
| webview_flutter | 4.8.0 | direct main |
| webview_flutter_android | 3.16.4 | direct main |
| webview_flutter_platform_interface | 2.10.0 | direct main |
| webview_flutter_wkwebview | 3.13.1 | transitive |

完整**48项**解析条目（43 hosted、5 SDK）在output/handoff/project_v1.8/evidence.json的dependencies；锁定定义仍以pubspec.lock为准。flutter/flutter_localizations/flutter_test等SDK条目的0.0.0是占位，来自上列Flutter SDK。上次恢复仅给4个旧条目补SHA，未升级包版本。**fl_chart、pdf、printing尚未加入当前Flutter依赖**；HTML图表为原生JS/SVG，PDF样例由浏览器打印生成。

## 4. HTML原型状态、路径与双尺寸检查

当前状态枚举：**待用户确认**。入口design_preview/index.html，app.js管理17页/哈希路由和会话；HTML/CSS/原生JavaScript，不用UI框架，不把整套HTML包进WebView。

- 工作台：http://127.0.0.1:4221/design_preview/index.html?rev=stage5_v1.3 。保留电脑/手机/并排切换、页面选择和APK下载。
- 独立自适应健康页：http://127.0.0.1:4221/design_preview/index.html?app=1&rev=stage5_v1.3#health 。档案/趋势/报告分别#archive/#trends/#report。
- 上次实际结果：stage5_v1.3的20/20检查覆盖健康页 **1440×900与390×844**，另有360×740、430×932、390×560短屏、844×390横屏；结果页1440/390/360宽通过。stage5_v1.1报告/三图34/34与工作台5/5证明iframe内容真实1440×900/390×844。Stage5_v1.0三页面六视口与工作台40/40通过。
- 这些是对应版本开发侧浏览器检查；最新图标轮未重新逐页检查全部17个HTML页面，也不是用户视觉签收/真机验收。本轮只读取其报告与截图文件，没有重新执行这些测试。
- 重启：工程目录PowerShell设置PREVIEW_PORT=4221，再node design_preview/serve.cjs。服务只绑定127.0.0.1，不能当另一台手机可直接访问的局域网/公网链接；APK可下载到电脑后传手机。

工作台只开放新APK的指定路径，下载响应类型为application/vnd.android.package-archive并带附件名；上次真实点击下载200、43,292,311 bytes、SHA与发布包一致，旧archive访问403。本轮没有新离线单HTML/ZIP，deliveries下旧stage3D_v1.1离线文件仍是历史交付，不能标为最新网页包。

## 5. 用户已确认的设计决策与待确认事项

docs/STAGE1B.md明确记录：**2026-12-04用户确认stage1A-2_v1.5 HTML与Design System并授权Stage1B**。这支持已有Flutter迁移，不等于确认其后所有页面或业务。当前用户明确指定的新截图SVG、图标缩至22px/圆钮44px、三图居中和本次按钮网页/APK同步已实现；原模型交互与顶部复位保留。

沿用鼠尾草绿#3f7d58/深绿#2c5e40、浅绿#e8f5ea至#f8fbf8、白卡/大圆角/浅边框/柔影与留白。首页上展示真实牙刷3D、下操作。HTML保留既有玻璃样式，Flutter沿用不透明浅色卡片，避免旧合成重影。动效为单页水平切换并支持减少动效。按年龄<12乳牙、>=12恒牙是已记录的教学展示策略，不判断真实牙列，不改历史记录。

**最新完整HTML与Design System、Stage4闭环、Stage5报告及三视角、stage5_v1.3图标在原手机上的最终视觉与性能均待用户确认。** 修改请求/截图素材/开发检查不自动算视觉签收。Mate70/HarmonyOS4.3.0的牙刷修复、手机触控、冷启动、持续切换及截图仍待现场验收。

## 6. 各阶段真实完成状态

| 阶段 | 实际完成情况与边界 |
| --- | --- |
| Stage0 | Android/Web Flutter骨架、Riverpod/GoRouter/gen-l10n与项目结构已建立；历史构建不是本轮新测试。 |
| Stage1A-1 | 17页HTML初稿及双端预览已实现；历史初稿/旧资源方案不覆盖当前实现。 |
| Stage1A-2 | Design System、Polished UI、玻璃/排版/动效已开发；v1.5获用户确认，后续增量与当前整体验收仍待确认。 |
| Stage1B | 历史授权后完成17个原生Flutter路由、Mock状态/本地存储和局部模型；当前有0.4.2+15 APK，不表示全部正式业务已完成。 |
| Stage2 | 未完成独立正式成员CRUD/设备分配/真实绑定与验收；固定三成员和模拟连接不算完成Stage2。 |
| Stage3A | 资源/API/许可盘点及开发验证已有证据；原始模型复位曾失败，后续适配层提供精确reset，不冒称原始源码已修复。 |
| Stage3B | 首页真实牙刷、旋转/缩放/复位/底座锚点对齐已实现；目标手机性能待验收。 |
| Stage3C | 局部WebView/Bridge/ready门槛、PNG截图/记录重放与隔离、过渡、牙刷合批和SVG复位已实现；原生真机矩阵未完成。 |
| Stage3D | 独立20乳牙/32恒牙资源、年龄自动展示/历史隔离、离线许可、牙刷canvas兼容探针修复已实现；Mate70效果待验证。 |
| Stage4 | HTML v1.0计时→六步Mock→草稿/3D→显式保存→刷新档案闭环已实现并开发验证；Flutter仍旧四步预置流程，不产生Stage4新检测记录。 |
| Stage5 | HTML档案/7、30、90日趋势/高频残留/演示分档/中英文客观PDF样例及三视角已开发；最新按钮两端同步。**Flutter fl_chart/pdf/printing、正式导出打印分享及完整业务迁移尚未实现，Stage5整体未完成。** |
| Stage6 | 未正式完成；已有固定关键词助手和语言选择演示，不是真实AI、多轮推理或全站双语。 |
| Stage7 | 未正式启动生产验收/发布；没有完整真机矩阵、商店发布或临床检测验收。 |

## 7. 页面、路由、关键组件与Design System/逐页验收

Flutter入口lib/main.dart、lib/app/app.dart，路由lib/app/app_router.dart，布局lib/ui/app_shell.dart。HTML的#record依靠会话recordId定位，Flutter用/record/:id，不能把HTML哈希当带记录ID的永久深链。

| 页面 | HTML / Flutter路由 | Flutter主要文件 |
| --- | --- | --- |
| 启动/语言欢迎 | #welcome / /welcome | lib/features/auth/auth_pages.dart |
| 演示登录 | #login / /login | lib/features/auth/auth_pages.dart |
| 首页 | #home / /home | lib/features/home/home_page.dart |
| 牙齿健康 | #health / /health | lib/features/health/health_page.dart |
| 健康档案 | #archive / /archive | lib/features/archive/archive_pages.dart |
| 单次详情 | #record / /record/:id | lib/features/health/health_page.dart |
| 趋势 | #trends / /trends | lib/features/archive/archive_pages.dart |
| 设备列表 | #devices / /devices | lib/features/settings/settings_pages.dart |
| 设备详情 | #device / /device | lib/features/settings/settings_pages.dart |
| 我的 | #profile / /profile | lib/features/settings/settings_pages.dart |
| 家庭成员 | #family / /family | lib/features/settings/settings_pages.dart |
| 语言设置 | #language / /language | lib/features/settings/settings_pages.dart |
| 刷牙演示 | #brushing / /brushing | lib/features/flows/flow_pages.dart |
| 检测演示 | #scan / /scan | lib/features/flows/flow_pages.dart |
| 结果 | #result / /result | lib/features/flows/flow_pages.dart |
| 口腔助手 | #assistant / /assistant | lib/features/assistant/assistant_page.dart |
| 报告预览 | #report / /report | lib/features/archive/archive_pages.dart |

牙位详情为弹层，不是第18路由。Design System在design_preview/DESIGN_SYSTEM.md及styles/mobile/polished/glass/typography/dental-controls/interaction-motion/stage5.css；Flutter用CareTokens/ThemeExtension、Pressable、components.dart、page_transition.dart。

Stage1A-2逐页/页面组开发复核见docs/ui_visual_review.md：启动/登录/首页、健康/牙位详情、档案/趋势、设备、刷牙/检测/结果、助手、我的/家庭/设置、报告等13类/17路由均有历史开发复核；320/320双端布局等是旧版本对应报告结果，用户视觉仍待签收。该文档当时的“成人GLB/儿童二维/指定HTML缺失/Stage1B未开始”只是历史；当前为局部两份单文件模型和已有Flutter。**最新17页整体没有重新逐页用户签收，不能把历史开发复核写成当前用户确认。**

关键增量：Stage4的stage4-data.js/stage4.css与app.js闭环；Stage5的stage5-data.js统一计算、stage5-view.js三页、stage5.css打印版式、report-dental-snapshots.js独立临时模型三图；stage5_v1.3新增lib/ui/dental_action_icon.dart、dental_action_button.dart及两端assets/icons/dental，更新health_page/app_theme/build_info、app.js/index/dental-controls/serve与pubspec。SVG路径/边界中心由tools/import-dental-action-vectors.cjs生成，22px图标居中于44px圆钮，保留tooltip/语义/键盘/加载禁用。Flutter额外适应尺寸/已保存截图仍有入口，恢复通过重载回放；HTML恢复直接重放参数，两者不是同一内部实现。

## 8. 数据模型、字段、枚举、Repository与状态管理

**HTML**：固定成员lin/you/chen；app.js统一state管理memberId、route、range/archiveRange、reportMember/reportRange/reportLanguage、计时/连接/模式、session/draft/scanBusy等。Stage4Demo.create/load/save/metrics/band集中生成/校验/持久化，localStorage键tooth_elf_stage4_demo_records_v1，schema1。新记录字段：

| 字段 | 语义 |
| --- | --- |
| id / recordId | 相同demo-UUID，重复保存同ID不重复新增 |
| memberId / deviceId | 成员lin/you/chen，演示设备v6-demo |
| detectionTime / date / time | ISO检测时间及本地显示字段 |
| dentition / inventory | permanent或primary及完整对应FDI集合；不是permanent32/primary20枚举字符串 |
| values / toothStates | 覆盖率数组与逐FDI状态，同一数据；coverageRate为0–100或null |
| coverageRate / severity | 单次有效牙位均值；unknown/none/mild/moderate/severe演示分档 |
| observedStatus | unobserved/partial/observed；逐牙位observed/unobserved |
| mode / isDemo / demo | 会话演示模式；两标记均true |

未观测null不参与均值，观测0保留；整体均值保留一位小数，HTML正值分档(0,12]轻、(12,24]中、(24,100]高，0为none，null为unknown。session锁定检测成员/年龄/模式；切成员或离开取消旧回调，未保存草稿刷新丢失，保存错误不覆盖坏数据并允许重试。HTML/Flutter仓储互不导入，不共享origin存储。

Stage5Data.summarize/select/analyze被档案/趋势/报告共用；本地日历7/30/90日从首日零时至当前时刻，排除未来，按检测时间倒序；每日点为当日有效检测均值的等权平均，缺日/全未观测留断点，至少两个有效日期才绘变化图。高频残留按阳性次数/有效观测次数排序，未观测不计分母；乳牙/恒牙分开统计。分档柱表示每日牙位观测比例，重复检测分别计数，不是疾病风险。

**Flutter**：models.dart有Dentition{permanent,primary}、ObservationState{unobserved,observed}、DemoPlaqueBand{unknown,none,low,medium,high}。FamilyMember含id/name/role/age/dentition/done/weekly，modelDentition按年龄决定展示，记录牙列不改。DetectionRecord含id/memberId/time/dentition?/Map<int,double?> teeth；序列化含toothStates.observation/demoBand/observedAt，无Stage4全部deviceId/detectionTime/isDemo等字段。旧不明确牙列可为null，不能按年龄补号。

CareRepository.load/save→MockCareRepository→DemoStore，schema2兼容schema1；Native应用私有目录stage1b_demo_records.json，Web键stage1b_demo_records。首次林沐/悠悠各6条固定历史、陈宇空；save串行/校验身份和牙列，本轮旧Flutter检测流程没有调用它生成新记录。repositoryProvider→recordsProvider→memberRecordsProvider按memberId过滤/时间倒序，memberIdProvider→memberProvider；connected/brushMode/language/archiveRange独立StateProvider；ChatController随成员变化重建。

DentalCaptureRepository按memberId/dentition/recordId隔离，含detectedAt/capturedAt/png/demo，独立stage3c_dental_captures存储，最多12条，校验PNG签名与data URL长度，不写系统相册。**Flutter正值分档仍<=20 low、<=50 medium、>50 high，与HTML12/24不一致**，未迁移统一。FlutterwithinDays仍用DateTime(2026,12,4)固定参考日且只判断差值<days，未显式排除未来；不能称为当前真实日期范围过滤。

## 9. Mock、真实数据、报告与预留接口边界

真实存在的是本地模型几何/WebGL渲染、UI交互、本地JSON/localStorage与PNG/PDF文件。固定成员林沐22、悠悠6、陈宇28；旧样例日期以2026-12-03为基准，不能伪装成今日检测。新HTML记录用固定pattern [null,0,8,18,36,0,12,24]生成，不来自图片或个体。登录、连接、电量、计时进度/采集/筛帧/分析、覆盖参数/趋势、助手回复均Demo。

没有真实账号/后端/蓝牙/摄像头/图像识别/传感器/真实AI服务。CareRepository、ModelController与Bridge是预留替换边界，不代表这些接口已接通。覆盖率不是龋齿/牙周炎诊断；未观测不等于零；助手必须“仅供参考，不替代专业牙医检查”。

HTML报告只列客观数据/口径/边界，不生成护理建议或诊断。包含成员/年龄、范围/时区/设备或历史未记录说明、检测/有效次数、均值、趋势、历史/逐FDI分布/分档和逐次未观测清单/Demo。三图取所选范围**最新一条记录**的原牙列与参数，正前/模型左前+60°/右前−60°（左右按模型自身方向），同距离/俯仰、zoom1.45、960×720。独立临时模型ready后同步capture，PNG解码后启用打印；切换取消旧生成并释放WebGL，最多缓存4组。无记录不伪造图；默认牙色无法区别未观测/已观测0%，以表格为准。截图不是个人扫描或检测原始图像。

PDF样例仍在output/stage5_v1.1/：demo-report-zh/en各5页，child-report-zh4页，50条pagination-stress10页，共24页，四份各含三张模型PNG。由Chromium打印生成，**不是Flutter pdf/printing生成**；Flutter报告仍明确“PDF导出尚未实现”。样例写入过隔离验收浏览器，不自动注入用户日常浏览器。

## 10. 牙齿/牙刷资源、维护、WebView、API、限制与许可

### 10.1 实际来源与副本

牙齿资源根目录：**F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/**。本轮直接读取该指定路径，所有本轮所需文件可访问，没有猜测替代目录。

| 原始文件 | Flutter资产副本 | 本轮核对 |
| --- | --- | --- |
| 根目录/牙齿牙龈_精简交互预览.html | assets/web/dental/牙齿牙龈_精简交互预览.html | 756,034 bytes，SHA一致 |
| 根目录/牙齿乳牙_精简交互预览.html | assets/web/dental/牙齿乳牙_精简交互预览.html | 756,591 bytes，SHA一致 |

成人主入口完整位置 **F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/牙齿牙龈_精简交互预览.html**。源码目录为同根/DentalVista/；维护lite.js/lite.html/lite.css，构建vite.lite.config.js；儿童是独立lite-child.js/html/css和vite.lite-child.config.js。各文件本轮已实读/哈希，细表见evidence.json。pubspec登记assets/web/dental/，业务布局不包进整套HTML。

单文件CSS/JS/Three.js/几何已内联，模型自身运行无需线上Demo或外部服务器。要改功能先复制源码，原始目录只读；在工程副本DentalVista/执行npm install和npx vite build --config vite.lite.config.js，儿童用其配置；构建后读取dist-lite/实际script/link并内联再更新单文件。**目前没有自动内联脚本，不应直接改压缩产物或猜hash文件名。** node_modules/dist完整站/截图视频不是App运行依赖。

### 10.2 局部WebView与已验证API

DentalModelWebView定义在lib/features/health/health_page.dart；ModelSurface分Native与Web实现，ModelController/model_bridge.dart负责命令/快照。Native用webview_flutter4.8.0/Android3.16.4，CareBridge JavaScript channel；rootBundle读单文件并注入care-bridge.js，页面load不是初始化完成。必须等待 **window.__lite.ready===true**，30秒桥接轮询/35秒外层超时，加载generation/channel/snapshotId拒绝旧回调，dispose清监听/轮询/观察器/GPU。Web是同源局部srcdoc iframe。Native牙刷另有127.0.0.1随机端口的只读资产白名单宿主，不是业务后端。

历史Stage3C/3D及后续业务联调已验证：setRegion(all/upper/lower/anterior/posterior)、model.setJawOpen(0–1)、plaque.setFDI/getFDI/clearAll、viewer.resize、viewer.capture同步PNG、interact.addEventListener('select')读ev.detail.entry；以及适配层精确reset、选牙、重载恢复与成员/牙列隔离。业务百分数0–100只在模型边界除100一次；未知留null。每次加载先clearAll再写有效值，模型不持久化检测状态，必须由Flutter/HTML仓储保存并重放。本轮不重新跑全部底层API；本轮读取既有真实报告。

### 10.3 成人/儿童、模拟限制与GLB备选

成人主单文件只显示32恒牙（11–18、21–28、31–38、41–48）与上下牙龈，内部乳牙入口隐藏，不提供乳牙UI。当前项目另有**独立约3岁完整20乳牙单文件**，因此“成人文件乳牙隐藏”不等于“当前App没有儿童资源”。年龄<12自动乳牙/>=12恒牙仅教学展示策略，不支持混合牙列，不代表每个儿童真实牙列，也不按当前年龄重写旧记录。

紫红色#a32178 Shader生成牙冠局部模拟斑块；100%参数也可留白牙尖，参数不是实测像素面积或临床覆盖率。牙齿/牙龈是程序化教学模型，不是个人扫描，不用于临床诊断/治疗；不从颜色反推检测数值。

可选GLB：同根DentalVista/blender/dentalvista.glb，10,475,180 bytes、GLB2、174节点/138mesh；本轮解析实际发现**32恒牙节点、0乳牙节点**，gum_upper/gum_lower存在。不能把交接曾提到t51…t85当成本文件现有内容。它是全结构导出，需过滤其他结构；不含当前菌斑Shader、区域筛选、张口控制或UI/交互状态，原生引擎路线需自行重做。tools/export-glb.mjs可用于导出；当前仍优先局部单文件WebView，未切换引擎。

### 10.4 许可与牙刷原始来源

DentalVista/LICENSE全文MIT及 **Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence** 保留，并附教学/非临床边界；工程third_party_licenses/DentalVista_LICENSE.txt和assets/licenses/DentalVista-LICENSE.txt本轮与原件一致。Three.js原node_modules/three/LICENSE与assets/licenses/Threejs-LICENSE.txt一致，版权2010–2026 three.js authors。两许可由main.dart LicenseRegistry登记，来源/完整许可可离线查看，APK内SHA已验证。来源署名不是官方背书；原单文件缺少可检索内联版权的历史事实不伪称已修复，随包附完整许可。

牙刷原始来源：**E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/**。本轮检查index.html、viewer.html（2,364,014 bytes）、source/model.js、docs/Three.js-LICENSE.txt和models/assembled.glb。原GLB与assets/models/toothbrush/assembled.glb一致（80,987,496 bytes）。实际运行用合批副本assets/models/toothbrush/assembled-runtime.glb，**52,069,388 bytes、57 primitives、1,538,360三角形**，SHA49506860d11f39094ee5ee0049e5dddbff03392afe8f1828e81d7f83a47cf36e；不能把原GLB和合批副本说成同一字节文件。

网页design_preview/model-viewer.js与Flutter局部assets/web/toothbrush/运行真实GLB；牙刷用于首页/设备，牙齿用于牙齿健康/结果，报告PNG是教学模型插图，不替代可操作3D。原始资源均未改/移动。**牙刷对外公开分发授权仍待核实**，DentalVista MIT不自动覆盖牙刷。

## 11. 牙刷3D与牙齿3D的真实验证结论

| 对象/证据时期 | 已有结果 | 不能扩张为 |
| --- | --- | --- |
| Stage3D_v1.1牙刷canvas | 旧问题真实GLB复现2/2；修复后的实际Native探针7/7，WebGL1非空像素/57绘制批次/Pointer旋转 | 原Mate70现场根因已完整采集、原手机已验证修复或手机FPS保证 |
| Stage3C/3D模型集成 | 两牙列、ready/API、重载/记录隔离/许可；Stage3D HTML/离线24/24、FlutterWeb14/14、独立包5/5、ZIP29/29、离线工作台5/5 | 所有Android/iOS WebView或移动GPU通过 |
| Stage4 HTML | 8/8数据、27/27主流程、5/5边界，草稿→3D→保存/刷新重放及六视口 | Flutter已迁移六步或真实识别 |
| Stage5网页报告 | 12/12数据、40/40基础浏览器；三图34/34、工作台5/5，四PDF24页/每份3图 | 原生Flutter PDF功能完成或个体扫描 |
| 最新stage5_v1.3 | HTML20/20，Flutter28测试/分析/Release成功，APK12项资产SHA、版本/签名及浏览器下载SHA一致 | 已在手机安装/覆盖安装、原生手势/长期释放/冷启动/性能验收 |
| 本轮文档审计 | 317份快照/六组原件副本SHA、GLB结构、SDK/48依赖、当前发布APK/PDF文件核对 | 本轮重新执行上述产品测试 |

## 12. 实际命令、结果、证据与未执行项目

最近一次运行实现stage5_v1.3已实际执行（原日志保留，本轮不重跑）：

```powershell
# 工程根目录；这些是上次实际产品检查命令
$taskSdk='output/toolchain/flutter-sdk-3.24.5/flutter'
$env:PUB_CACHE=(Join-Path (Get-Location) 'output/pub-cache')
$env:ANDROID_HOME='D:/AndroidStudio/SDK'
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" --no-version-check analyze --no-pub
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" --no-version-check test --no-pub --reporter expanded --name '^(?!export actual native checks for real canvas regression).*'
# android/内，JDK17：
./gradlew.bat --offline --no-daemon -I ../output/stage3C_v1.2/local-maven.gradle '-Ptarget=lib/main.dart' '-Ptarget-platform=android-arm,android-arm64,android-x64' assembleRelease
```

结果：analyze无问题；**28测试通过**，含原生22/44尺寸/居中/点击/语义及17路由多尺寸；为保护旧证据，仅排除一个旧导出fixture用例，其余测试执行。新语义测试初次句柄释放时序错误已修正后全程通过，不把首轮失败隐去。AndroidRelease成功2m14s；既有KGP/NDK推荐版本、libapp.so strip和Three.js弃用警告保留，不称零警告。

HTML通过缓存Playwright CLI的run-code --filename output/stage5_v1.3/verify-browser.js实际执行；APK用tools/verify-stage5-v1.3-apk.ps1验证后冻结，**不要再次运行它覆盖同名交付**。证据output/stage5_v1.3/：browser.json/browser.log、flutter-analyze.log、flutter-test-final.log、android-build-release.log、apk-integrity.json/apk-signature.txt/apk-badging.txt、download-check.json、native-toolbar.png、vector-import.json。下载验证日期2026-12-10；原签名匹配与资产校验日期2026-12-09，UTC日期见JSON，不与本轮日期混写。

Stage5 PDF历史验证脚本tools/verify-stage5-v1.1-pdf.py与pdf-verification.json；PDFium部分Type3字形返回非页面坐标，因此记录坐标异常，以全文提取、字体/ToUnicode、实际渲染墨迹边距和阅图检查，不谎称所有字形坐标都通过。

**本轮实际执行**：Get-Content/rg读取上述源码、路由、Design System、视觉确认记录与测试日志；Get-Item/Node fs读取指定原资源；SDK元数据与dart.exe --version；Node SHA校验快照/原件副本/发布文件、读取GLB头和JSON；node output/handoff/project_v1.8/audit.cjs生成evidence.json，随后文档保留/范围/14节覆盖检查生成verification.json。完整48依赖、17路由、资源路径/字节/SHA/可访问状态均在evidence.json。

**本轮未执行**：没有新Flutter测试/analyze/build、浏览器GPU/功能/截图/PDF导出或APK构建；没有重测服务在线状态、adb连接、Android/iOS真机、Safari、实体打印机、原生打印分享、覆盖安装、FPS/内存或长时间资源释放。上次adb为空不等于本轮重新查询。不可将只读审计写成产品验收。

## 13. 已知问题、缺少资源、不可访问路径和风险

1. **阶段与同步差异**：Stage2正式业务未完成；Stage4/5最新HTML待确认，APK只同步本次三按钮，检测仍旧预置四步，Flutter报告无正式PDF/打印分享。fl_chart/pdf/printing未接入。
2. **数据/统计差异**：HTML12/24分档与Flutter20/50不一致；记录元数据/仓储独立，无跨端导入。Flutter档案/报告使用固定日期且未来排除条件不足，后续迁移应统一并验证，不能将当前固定样例图宣称真实改善。
3. **模型边界**：独立20乳牙只是约3岁教学列，年龄阈值不是临床牙列分类；无混合牙列/个体扫描。模拟斑块参数不能反推面积，默认白色不区分未知/0%。原始成人查看器复位曾有阻尼问题，当前适配层reset有历史回归，不扩大为原件已修复。
4. **设备验收**：用户原Mate70/HarmonyOS4.3.0反馈的重影/牙刷卡顿/加载问题已有代码侧修复与浏览器证据，但当前APK未在原手机安装；系统WebView版本/现场日志/冷启动/触控/持续切换/性能仍待采集。牙刷运行GLB约49.7MiB、153万三角形，合批减少drawcall不保证所有移动GPU流畅。
5. **资源与许可**：本轮所有指定原路径、两主单文件、源码、GLB与许可证均可读取，六组SHA一致，无新增必要资源缺失。旧SDK路径失效已在上次恢复处理；当前SDK/Pub在output下，若清理缓存需重建。历史“交接文件(2).md未找到”等不冒称已补齐，既有用户授权依实际交接文件/源码继续的记录保留。牙刷公开分发授权未核实；MIT与Three.js全文保留不替代牙刷授权。
6. **交付与验证限制**：当前只有新APK，没有同步重出最新离线整站HTML/ZIP；4221只本机。签名相同及版本更高只是覆盖更新的部分条件，未实装验证数据保持。字体受平台回退影响；PDF是浏览器报告，非原生插件完成。旧警告和历史测试时点不能从记录中抹去。

## 14. 下一步建议、进入条件与停止点

先由用户在目标手机安装0.4.2+15，验收牙刷加载/旋转、两牙列、三图标居中与截图/清除/恢复、成员/记录隔离及离线冷启动，保留具体错误、WebView版本与复现路径。再确认**当前完整HTML与Design System及Stage4/5关键页面**；只有用户明确确认并给出单阶段实施范围后，才迁移相应Flutter新页面/业务。

可供用户下一轮选择的是Stage4 Flutter闭环，或在明确前置数据与范围后实施Stage5 Flutter档案/趋势/pdf+printing（含离线中文字体、数据/分档兼容、客观报告与三图），不能自动二者一起推进。Stage2、真实设备、后端/检测/AI、生产发布各需对应授权与资源，未因本轮文档更新变成完成。

**确认结论：历史stage1A-2_v1.5 HTML/Design System已确认；最新整体仍待用户确认。** 本轮完成project_v1.8文档增量与核对后停止，不修改运行成果，不自动进入下一阶段。


---

以下为本轮修改前交接原文（完整保留，历史版本以各自日期/标签为准）：

# 当前交接 · stage5_v1.3 · 网页/APK操作按钮同步

交接完成：2026-12-10（Asia/Shanghai）。用户本轮要求：截图改用screenshot-fill.svg、三枚图标缩小并居中、网页与可下载APK同步更新。当前HTML与本次UI补丁标签均为**stage5_v1.3**，App **0.4.2+15**；报告内容/PDF样例仍stage5_v1.1。同步范围为三枚牙齿模型操作按钮；App其余业务仍沿用stage3D_v1.1基线，先前Stage4/5网页新增流程未整体迁入Flutter，不能称全功能两端一致。

## 完成的修改

- 网页截图按钮改为用户E:/浏览器/screenshot-fill.svg的原始填充路径；清除/恢复仍是原两SVG。三枚图标由28px缩为**22px**，圆形按钮**44px**，保持深绿/白底/浅边框及悬停/读屏/键盘操作。按每枚实际图形边界中心补偿SVG留白，浏览器实际几何中心偏差<0.02px。
- Flutter新增DentalActionVectorIcon与DentalActionButton，使用同一组SVG路径生成Dart Path/CustomPaint，不新增SVG依赖。三按钮同样22px/44px并居中、带Tooltip/Semantics，加载未ready禁用；截图/清除/恢复沿用原控制器（Flutter恢复仍会重载模型后恢复记录）。适应尺寸/查看已保存截图保留在下一行。顶部复位不改。
- 原始三个SVG均复制到design_preview/assets/icons/dental/与assets/icons/dental/，相机源文件替换已归档的旧相机。两端release-info.json保存同一版本/尺寸/图形中心/源文件SHA。pubspec.yaml为0.4.2+15并登记icons目录，BuildInfo对应stage5_v1.3。
- 工作台有“下载Android APK · 0.4.2+15”；serve.cjs只对白名单内这个新APK开放下载并设置正确类型/附件文件名，archive仍403。仍只绑定127.0.0.1，本机HTTP入口不等于手机局域网托管。

## 入口与下载交付

- 双端工作台：http://127.0.0.1:4221/design_preview/index.html?rev=stage5_v1.3 。独立健康页添加app=1并使用#health；工作台可直接下载新版APK。
- APK：deliveries/stage5_v1.3/AI-Tooth-Elf-stage5_v1.3-release.apk，**43,292,311 bytes**，versionName0.4.2/code15，包名com.example.ai_tooth_protection_elf，minSdk21/targetSdk34。
- SHA256：**BF44AD938A93B4C5C1AD52B13DD1369FC4F62A8DEE15EB89147C9015D98C32FE**；同目录.apk.sha256，安装/范围说明见验收说明.md。APK已冻结，禁止覆盖。其签名证书与旧0.4.1+14相同，满足版本与签名方面的覆盖更新条件；未在手机实装验证。
- 重启服务：在工程目录PowerShell设置PREVIEW_PORT=4221，再执行node design_preview/serve.cjs。只有本机预览/下载；用户可将APK传给手机安装。

## 修改前存档

**archive/stage5_v1.2/** 共**281份文件**，修改前先复制后逐一SHA回读，包括工作源码/配置/模型/许可/正式文档、v1.2网页证据、工作区上下文和上一可下载APK（0.4.1+14）。清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。旧报告v1.1和其他旧交付原处保留；依赖/构建缓存不在快照内。所有旧存档/旧APK不覆盖。

## 工具恢复、构建与验证证据

原android/local.properties及package_config指向F:/GPTworkplace/smart_toothbrash/output下已缺失的SDK/Pub缓存。本轮恢复官方**Flutter3.24.5/Dart3.5.4**到output/toolchain/flutter-sdk-3.24.5/flutter；官方ZIP的SHA256为b8a7485acd3c6fb23a76b7ac09f89e8d93d62fbff7147c6f5f8c5686d949eeac，已逐分段恢复并校验整包。43个hosted包按原锁定版本恢复至output/pub-cache；4个旧lock条目没有hash，从对应pub.dev版本补齐SHA，**无依赖版本升级**。机器生成的.flutter-plugins*与android/local.properties更新为新缓存路径；业务源码不依赖外部绝对路径。缓存/下载分段是可再生工具材料，不是运行资源或新阶段成果。

实际结果（构建与功能检查在2026-12-09，下载及交接于12-10续完）：

- HTML **20/20**（output/stage5_v1.3/browser.json/browser.log）：原始SVG路径、22px图框与实际可见中心、点击/键盘/截图、数据不变、成人/儿童/详情/结果、1440×900/390×844/360×740/430×932/短屏/横屏通过。
- Flutter analyze无问题（flutter-analyze.log）；**28个测试通过**（flutter-test-final.log），含新原生尺寸/居中/语义与原有17路由多尺寸回归。为避免写回旧证据，仅排除旧“export actual native checks for real canvas regression”导出用例，其余测试运行。新增语义测试初次有句柄释放时序错误，修正测试后全程通过，产品无障碍要求未降低。
- 原生实际绘图证据native-toolbar.png；网页工具栏图在output/playwright/stage5_v1.3/。Dart Paint与HTML使用相同SVG路径/边界中心，vector-import.json可追溯。
- Android Release **BUILD SUCCESSFUL（2m14s）**，JDK17/AGP8.2.1/Gradle8.2.1，命令及日志android-build-release.log。使用项目现有离线Maven缓存；保留已有KGP/NDK推荐版本和libapp.so符号strip警告，不能写成零警告。
- APK版本/签名及**12项**包内SHA通过（apk-integrity.json、apk-signature.txt、apk-badging.txt）；含三SVG、共同release-info、牙刷/两牙列模型、Bridge与许可。签名与旧包相同。
- 工作台真实点击下载成功，HTTP200、长度43,292,311、正确APK类型/附件名；下载副本SHA与冻结APK一致，历史archive访问403（download-check.json/download-check.log）。
- 初次最终下载验证被自动审批额度限制中断，没有执行；用户于12-10要求继续后原动作通过审批并完成。本轮没有绕过审批。adb devices为空，未做真机安装/覆盖安装、原生手势/性能/打印或完整平台矩阵，不把构建/测试当手机验收。

## 源码与下一步

网页：app.js、index.html、dental-controls.css、serve.cjs、图标与release-info；Flutter：app_theme/build_info、health_page、新ui/dental_action_{icon,button}.dart、pubspec和机器配置。tools/import-dental-action-vectors.cjs生成同路径，tools/verify-stage5-v1.3-apk.ps1为本轮APK封存工具，不可重复覆盖交付。测试test/dental_action_button_test.dart；最终变更边界scope-verification.json。

交接已更新，停止在本轮图标同步与APK交付。下一次修改前冻结当前stage5_v1.3，不覆盖旧档/交付。下一步由用户在目标手机安装新版验收；Stage4/5其余Flutter迁移仍按原阶段与HTML确认规则另行授权。


---

以下为历史记录；当前状态以上文为准。

# 当前交接 · stage5_v1.2 · 牙齿模型操作图标

更新：2026-12-09（Asia/Shanghai）。HTML当前stage5_v1.2；报告内容/三视角模块及PDF交付仍为stage5_v1.1；Flutter保持stage3D_v1.1/0.4.1+14。本轮仅按用户图示替换网页牙齿模型下方三个文字按钮。

- 截图预览：按用户图1 PNG相机轮廓重绘SVG；清除当前显示：用户清空.svg；恢复记录：用户快速找回复原.svg。后两份SVG原始路径保留，工程资产副本位于design_preview/assets/icons/dental/{capture,clear,restore}.svg，图1参考副本与说明位于docs/sources/stage5_v1.2/。运行时内联SVG，不使用PNG冒充矢量，也不读取外部绝对路径。
- 三个按钮只显示图标，保留aria-label/title、键盘及原事件属性。44×44px按钮、28px图形、统一深绿；健康页/详情/结果共用，成人儿童一致。清除仅清当前显示，恢复重放原记录，截图仍取真实模型PNG。顶部复位按钮不改。
- 改前完整存档archive/stage5_v1.1/，**316文件**回读SHA一致，含工程源码/模型/文档/工具、v1.1四PDF及24页渲染/浏览器证据和工作区上下文；清单ARCHIVE_MANIFEST.md/SHA256SUMS.txt。旧档与原模型/报告/用户资源只读保留。
- 实际浏览器**18/18**：图标子节点点击、键盘恢复、PNG预览、保存记录不变；健康页1440×900/390×844/360×740/430×932/390×560/844×390无横向溢出；详情/儿童及结果页1440/390/360px布局通过，按钮至少44px；未捕获JS异常0，既有Three.js警告保留。证据output/stage5_v1.2/{browser.log,browser.json,scope-verification.json}及output/playwright/stage5_v1.2/。
- 运行改动只有design_preview/app.js、index.html、dental-controls.css及新图标资产；正式交接/Design System/资产清单同步。模型/Bridge、报告源码与既有PDF、Flutter及依赖未改，不生成新APK/PDF或进入后续阶段。本轮没有真机验收。

预览：http://127.0.0.1:4219/design_preview/index.html?app=1&rev=stage5_v1.2#health 。双端工作台去掉app=1和hash；工程目录设置PREVIEW_PORT=4219后执行node design_preview/serve.cjs可重启。本轮修改完成，交接更新后停止；后续修改前先冻结stage5_v1.2，HTML/Design System与Flutter迁移确认门槛仍有效。


---

以下为历史记录；当前状态以上文为准。

# 当前交接 · stage5_v1.1 · 报告三视角模型截图

更新：2026-12-09（Asia/Shanghai）。本节为当前状态，优先于下方历史。工程ai_tooth_protection_elf/，HTML **stage5_v1.1**；Flutter保持stage3D_v1.1 / App0.4.1+14。仅完成本轮授权的网页/报告修改，不迁移Flutter或进入下一阶段。

## 修改前存档

按用户要求先存档网页、模型、报告，再编辑。完整基线 **archive/stage5_v1.0/** 共**305份文件**，包含工作源码/必要配置、工程模型与许可、正式文档、tools、output/stage5_v1.0的三份PDF/JSON/日志、output/playwright/stage5_v1.0截图和20页渲染图、WORKSPACE_PROJECT_CONTEXT.md。全部回读SHA-256一致；ARCHIVE_MANIFEST.md与SHA256SUMS.txt可追溯。lib/features/archive包含在内；只在根级排除旧archive/archives/其他阶段output/旧交付和可重建缓存。历史目录及原始模型未改，不写新版本回旧存档。

## 本轮功能与口径

报告在基本信息之后新增三张真实模型渲染PNG：**正前、左前60°、右前60°**。用所选成员/时间范围内**最新一条检测记录**的历史牙列与牙位数据，而不是当前健康页相机或另一个成员的模型。模块标出检测时间、记录ID、牙列及有效观测数；没有记录时只显示未生成占位，不伪造截图。

report-dental-snapshots.js复用现有DentalViewer与离线牙齿单文件/Bridge，等待__lite.ready及业务参数写入后截图；只对报告的独立临时模型设置all、张口0.25和固定相机。左右遵循模型自身方向（+X为模型左侧），相机绕目标竖轴yaw依次0/+60/-60度；三图距离与俯仰相同，zoom1.45，输出960×720、pixelRatio1。调用viewer.step(0)，同步capture()立即取得PNG；图像解码完成才启用打印。

切成员/范围/离开页面取消旧生成并释放临时WebGL；成功释放渲染器，最多缓存4组、键含版本/成员/记录/牙列/牙位数据；语言切换复用同一组图片。加载失败显示重试并阻止页面打印按钮导出不完整报告。普通预览与PDF均有三图，手机单列、桌面/打印三列；打印不拆三图模块。

PNG是教学模型截图，不是个人扫描/采集照片；紫红色是模拟菌斑。未观测和0%虽然都可能显示默认牙色，业务仍区分null/0，说明文字明确要求以表格为准。统计/检测历史/设备/分档规则未改。已有成人/乳牙资源沿用，未新增混合牙列或改原始资源/GLB/许可。Flutter业务/依赖未改。

## 入口、输出与实际验证

工作台：http://127.0.0.1:4218/design_preview/index.html?rev=stage5_v1.1 ，选择报告页。独立报告：http://127.0.0.1:4218/design_preview/index.html?app=1&rev=stage5_v1.1#report 。PowerShell在工程目录设置PREVIEW_PORT=4218再执行node design_preview/serve.cjs可重启。

新版 output/stage5_v1.1/：demo-report-zh.pdf、demo-report-en.pdf各**5页**；child-report-zh.pdf **4页**；50条pagination-stress.pdf **10页**。四份报告均验证恰有**3张960×720模型图**、对应视角标题与完整历史/未观测清单。总**24页**实际渲染并阅图检查中文/英文、表格/图表/图像与分页。实际PDF字体嵌入与Type3坐标局限仍按旧交接说明，不以错误字形坐标冒充裁切结果。

新增浏览器测试**34/34**（browser.json/browser.log），含真实相机角度、同源记录/模型、null/0、成人/儿童隔离、取消旧生成、失败重试、6视口、打印与历史/趋势回归；工作台**5/5**（workbench.json/workbench.log），双iframe内部1440×900和390×844，均有三图并释放临时渲染器。正常路径未捕获JS错误0，未请求外部业务服务；既有Three.js弃用警告保留。失败用例故意阻断局部模型资源，重试恢复；不能把故障注入的请求失败视为正常路径无错误证据。

证据：tools/verify-stage5-v1.1-{browser.js,workbench.js,pdf.py,scope.cjs}；output/stage5_v1.1/pdf-verification.json、scope-verification.json、demo-records.json；output/playwright/stage5_v1.1/含截图与24页渲染图。原Stage5_v1.0 PDF/证据与所有旧存档保持。

修改：design_preview/app.js、index.html、stage5-view.js、stage5.css；新增report-dental-snapshots.js。CHANGELOG/AGENTS/Design System/README/资产清单和docs/STAGE5.md同步更新，旧记录保留。

## 边界与停止点

本轮仍是HTML/PDF预览，未用Flutter fl_chart/pdf/printing，未改App版本/模型资产，未生成APK或新版离线整包。未测真实手机/原生打印分享/实体打印机或iOS/Safari。本轮用户请求已实现，Stage5整体与HTML视觉仍待用户确认；交接后停止，不自动迁移Flutter。


---

以下为历史记录；当前状态以上文为准。

# 当前交接 · stage5_v1.0（HTML，待用户确认）

更新：2026-12-09（Asia/Shanghai）。本节优先于下方历史记录。工程仍在 ai_tooth_protection_elf/；本文件与工作区 PROJECT_CONTEXT.md 同步。详细本轮交接：docs/STAGE5.md（工作区路径为 ai_tooth_protection_elf/docs/STAGE5.md）。

## 当前阶段与授权边界

用户已明确要求Stage5，且继续要求新功能先HTML、确认HTML与Design System后才新增Flutter业务。本轮完成Stage5 HTML开发检查，**仍待用户视觉确认；Stage5整体未完成**。没有以本轮任务代替HTML确认。Stage4 HTML仍有历史待确认项，Stage4 Flutter闭环未迁移。

当前运行：HTML **stage5_v1.0**；Flutter **stage3D_v1.1 / App0.4.1+14**。未改Flutter源码/依赖/模型，不存在Stage5 APK，不进入Stage6或真实服务。

## 已实现

- 健康档案：按时间倒序；成员与7/30/90日范围；时间、覆盖率均值、有效/总牙位、严重程度演示分档与数量、最高数值牙位、详情。Stage4保存的本地Mock记录与旧固定历史共用同一records数组，详情调用既有局部3D按记录重放。
- 趋势：每日覆盖率、缺测断点、固定0–100%轴；高频残留按阳性/有效观测分母排序；每日牙位演示分档占比。无记录/全未观测不补0，至少两个有效日期才显示覆盖率变化图。仍是原生JS/SVG HTML，**尚未使用fl_chart**。
- 报告：中/英文、独立成员/范围；个人信息、时间范围/时区、设备或历史未记录说明、检测/有效次数、覆盖率、趋势、完整历史、逐FDI分布与分档、逐次未观测区域、Demo标记与客观口径。不生成护理建议/诊断。通过浏览器打印/另存PDF，**尚未使用Flutter pdf/printing或实现其分享**。
- Stage5Data集中summarize/select/analyze，Stage5View统一三页；新增design_preview/stage5-data.js、stage5-view.js、stage5.css；app.js接入，index.html标记版本。沿用既有鼠尾草色、排版、圆角与玻璃设计；design_preview/DESIGN_SYSTEM.md补充本阶段待确认规则。

统计：单次均值只算有效观测百分数，0保留，null不算；报告均值对有效检测等权。日均值为当日有效检测均值的平均。分档与Stage4 HTML统一：0 none；(0,12] mild；(12,24] moderate；(24,100] severe；null unknown，**不代表医学严重程度**。Flutter原有20/50分档未修改，尚未统一。历史牙列/FDI不按当前年龄改写，乳牙与恒牙分别统计，不支持混合牙列。

## 预览、PDF与证据

双端工作台：http://127.0.0.1:4217/design_preview/index.html?rev=stage5_v1.0 。页面选择器进入档案/趋势/报告。独立档案：http://127.0.0.1:4217/design_preview/index.html?app=1&rev=stage5_v1.0#archive ，趋势/报告为#trends/#report。PowerShell在工程目录设置PREVIEW_PORT=4217后执行node design_preview/serve.cjs即可重启；只供本机。

正式本轮PDF样例在 output/stage5_v1.0/：demo-report-zh.pdf与demo-report-en.pdf各**5页**；pagination-stress.pdf为**50条记录/10页**。由当前HTML的Chromium print版式生成，不能声称Flutter生成。主样例为林沐30天8次（7次有效），新4条与原固定4条；8条新增测试记录（成人/儿童各4条）见demo-records.json，只有隔离验收浏览器写入样例，不自动写用户日常浏览器。正常预览仍显示真实原日期的固定演示历史；7天有效日期不足会显示提示，切30/90天可查看旧样例趋势。

本轮实际结果：数据**12/12**（data.json）、浏览器**40/40**（browser.json及browser.log）；档案/趋势/报告各测1440×900、390×844、360×740、430×932、390×560、844×390无横向溢出；双预览内部1440×900/390×844和窄屏切换通过；成员/范围继承、未知与0%、保存记录详情模型重放通过；未捕获JS异常0，无外部业务请求。既有Three.js弃用警告保留于console.log，不称零警告。

三PDF共**20页**均以PDFium渲染并目视检查：中文/英文可读，表格、图表、分页/重复表头、完整记录与未观测清单通过；字体/Type3字形与Unicode映射嵌入，实际页面墨迹未碰边。PDFium部分Type3字形坐标异常另记录，不能声称所有字形坐标检查通过。证据pdf-verification.json、对应.txt及output/playwright/stage5_v1.0/pdf/。最终浏览器执行UTC 2026-12-09T12:08:57.995Z，即本地20:08:57；以各JSON实际时间为准。

未做Flutter测试/构建、实体打印机、Android/iOS原生打印分享、Safari、Mate70真机验收。本轮没有新离线HTML/ZIP/APK。原模型/资源/许可与既有风险沿用下方历史交接；本轮直接检查用户指定两原目录可访问，不改原件。

## 修改前存档与版本追溯

所有本次修改旧文件都先在 archive/project_v1.6/ 冻结并回读校验。终检发现递归排除archive时漏收**未修改**的lib/features/archive/archive_pages.dart；原档只读保留，另建完整基线 **archive/project_v1.7/**，复制原已冻结字节并补入此未修改文件。307工程文件+WORKSPACE_PROJECT_CONTEXT.md校验通过，含ARCHIVE_MANIFEST.md/SHA256SUMS.txt。project_v1.7仅是补全冻结标签，运行基线仍为project_v1.6文档/HTMLstage4_v1.0/Flutterstage3D_v1.1。恢复优先用project_v1.7，不把Stage5文件写回旧目录。此次修改前存档也包含本次更新的正式文档。

新成果标签stage5_v1.0；CHANGELOG、AGENTS、Design System、预览README、资产清单与docs/STAGE5.md已同步。scope-verification.json核对变更边界，Flutter/模型/依赖保持基线。

## 下一步与停止点

**交接更新后停止，等待用户确认Stage5 HTML与Design System。** 尚需fl_chart趋势、pdf+printing离线中文PDF生成/预览/打印/分享，以及Flutter记录元数据/分档对齐和兼容迁移。Stage4 Flutter闭环仍单独待授权，不自动顺带实现。没有后端、真实账号/蓝牙/摄像头/识别/AI，覆盖参数不是疾病诊断或模型像素面积。


---

以下为历史记录；当前状态以上文为准。

# 项目完整交接补充 · project_v1.6（仅文档）

最后更新时间：**2026-12-09 01:57:54 GMT+8（Asia/Shanghai）**。本节为当前统一状态；以下旧交接完整保留，历史“当前”“未开始”“仅成人”“儿童二维”等不覆盖本节。运行版本保持 **HTML stage4_v1.0 / Flutter stage3D_v1.1 / App 0.4.1+14**。

工程根目录：`F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf`；工作区根目录：`F:/GPTworkplace/re_develop_app`。以下源码和证据路径默认相对工程根目录。工程与工作区两份 PROJECT_CONTEXT.md 同步追加本节，后续先读本节即可接续。

## 1. 项目目标与当前阶段

AI护牙精灵是智能牙刷护理App原型：真实3D产品展示、家庭成员护理、局部牙位菌斑教学示意、刷牙/检测演示、档案/趋势/报告预览及口腔助手。坚持先HTML、经用户确认HTML与Design System后迁移Flutter，每轮只实施已授权阶段。

**当前为Stage4 HTML原型已实现并通过开发侧检查，状态“待用户确认”；Stage4 Flutter业务迁移尚未实施。** HTML已完成：首页→刷牙计时/模式/演示进度→六步检测（设备检查、采集演示、筛帧演示、本地分析动画、Mock加载、结果）→3D与牙位详情→显式保存→刷新后档案查看。未连接先模拟连接；提前结束或120秒到时可进入检测。新记录为Mock，不代表真实检测。

本轮请求仅为交接文档更新，标签 **project_v1.6**，未修改任何运行源码、模型、依赖、数据或旧交付，也未继续Flutter、Stage5或真实服务。上一轮Stage4实现与本轮文档核对的测试范围分开记录。

## 2. 更新时间、版本与修改前存档

文档更新时间见页首。Stage4最终数据/主流程/边界报告的UTC执行时间分别为 `2026-12-08T17:12:30.825Z`、`2026-12-08T17:17:10.602Z`、`2026-12-08T17:17:52.305Z`，换算均为2026-12-09（Asia/Shanghai），不将UTC的12月8日误写为本地测试日期。

本轮先冻结 **`archive/stage4_v1.0/`**：**273份工程文件+WORKSPACE_PROJECT_CONTEXT.md**，包含源码、必要配置、模型/许可、正式文档及Stage4 JSON/原始日志/截图。全部复制后回读SHA-256一致；清单为 ARCHIVE_MANIFEST.md、SHA256SUMS.txt。未纳入依赖/构建缓存和旧存档/交付；它们仍在原处，只读保留。上一轮Stage4实现前基线为 archive/project_v1.5/，也不得覆盖。

本轮只增量更新两个PROJECT_CONTEXT.md及工程CHANGELOG.md；新增 output/handoff/project_v1.6/ 核对脚本/证据。下一轮修改前应冻结含本轮文档的当前状态为尚未占用的 archive/project_v1.6/ 等标签，不能重用已存在的 archive/stage4_v1.0/。本轮不提升App或HTML运行版本。

## 3. Flutter / Dart 与实际依赖版本

本轮实读SDK缓存 flutter.version.json，并执行dart.exe --version：**Flutter 3.24.5 stable / Dart 3.5.4 stable / windows_x64**，Flutter revision `dec2ee5c1f98f8e84a7d5380c05eb8a3d0a81668`。SDK位置 `F:/GPTworkplace/smart_toothbrash/output/flutter-tools/flutter`。pubspec.yaml中的 >=3.5.0 <4.0.0 是约束，App0.4.1+14是应用版本，都不是SDK实际版本。

以下实读pubspec.lock的解析值：

| 依赖 | 实际版本 | 类型 |
| --- | --- | --- |
| flutter_riverpod | 2.6.1 | direct main |
| riverpod | 2.6.1 | transitive |
| go_router | 14.8.1 | direct main |
| webview_flutter | 4.8.0 | direct main |
| webview_flutter_android | 3.16.4 | direct main |
| webview_flutter_platform_interface | 2.10.0 | direct main |
| webview_flutter_wkwebview | 3.13.1 | transitive |
| path_provider | 2.1.3 | direct main |
| path_provider_android | 2.2.1 | direct main |
| path_provider_foundation | 2.4.1 | transitive |
| path_provider_platform_interface | 2.1.2 | transitive |
| intl | 0.19.0 | direct main |
| flutter_lints | 4.0.0 | direct dev |

flutter/flutter_localizations/flutter_test等来自同一Flutter SDK；lock中的0.0.0为SDK依赖占位，不等于SDK版本。全部48项解析条目见 output/handoff/project_v1.6/evidence.json 的 dependencies，完整定义仍以pubspec.lock为准。wkwebview作为传递依赖存在不表示iOS已验证。HTML仅HTML/CSS/原生JS，无新增UI框架；Node只提供本地静态预览/工具脚本。

## 4. HTML原型状态、路径与双尺寸检查

当前枚举：**待用户确认**。`design_preview/index.html` 为完整平台入口，`design_preview/app.js` 管理17页/哈希路由与会话；Stage4新增 stage4-data.js、stage4.css。旧stage3c.html只作历史专项页。

本机双端工作台：http://127.0.0.1:4215/design_preview/index.html?rev=stage4_v1.0 。独立自适应首页：http://127.0.0.1:4215/design_preview/index.html?app=1&rev=stage4_v1.0#home 。电脑/手机/并排切换保留，窄屏可切换；127.0.0.1仅供本机。停止服务后需按第12节重启。

Stage4报告明确通过 **1440×900电脑、390×844手机**；另测360×740、430×932、390×560短屏、844×390横屏无横向溢出。工作台实际iframe内部1440×900/390×844断言通过。最后模型控制区1440/390/360三宽按钮均未溢出，见final-view.log。截图包括 result-overview-1440.png、result-overview-390.png、result-overview-360.png、workbench.png、brushing-390.png、child-result-390.png，均在output/stage4_v1.0/。这些是开发浏览器证据，不是用户视觉签收或真机验收。

本轮没有新离线单HTML、ZIP或APK。deliveries下stage3D_v1.1文件是历史可追溯交付，不能标为Stage4。当前Stage4从源码预览运行，不依赖原Windows资源目录。

## 5. 已确认设计决策与待确认事项

docs/STAGE1B.md记载：用户在2026-12-04明确确认stage1A-2_v1.5 HTML与Design System并授权Stage1B。该历史确认支撑现有Flutter成果；**没有新的Stage4 HTML/Design System确认记录**，本轮更新文档也不是视觉确认或迁移授权。

沿用鼠尾草绿#3f7d58/深绿#2c5e40、浅绿/白背景、圆角、留白和柔影；首页上展示真实牙刷3D、下操作。HTML保留既有玻璃卡片，Flutter沿用不透明浅色卡片以避免既有合成问题。模型复位保持用户指定SVG填充路径、48px按钮/28px图形；HTML与Flutter均只将局部模型交给嵌入组件，页面布局/导航/业务不交给整套HTML。

当前既有模型展示策略为age<12乳牙、>=12恒牙，无手动牙列选择；这是教学展示规则，不能判断真实牙列或改写历史记录。待用户确认：Stage4刷牙/六步流程/结果/保存体验，最新整体HTML与Design System、17页视觉、手机触控和Mate70牙刷加载/性能。自动检查与旧页面组开发复核均不等于最新逐页用户确认。

## 6. 各阶段真实状态

| 阶段 | 实际状态与边界 |
| --- | --- |
| Stage0 | Flutter Android/Web、Riverpod/GoRouter/gen-l10n骨架已建立，现已演进为完整App；历史构建测试不作本轮新测试。 |
| Stage1A-1 | 全页面HTML初稿、17页和双端工作台已实现；迁移前v1.5基线有历史确认。 |
| Stage1A-2 | Polished UI/Design System/玻璃/排版/动效已开发，v1.5有用户确认；后续新增视觉仍待确认。 |
| Stage1B | 已在历史授权下实现17个原生Flutter路由、Mock状态/本地存储及局部模型；不等于全平台/真机验收完成。 |
| Stage2 | 未完成独立正式业务阶段/验收。固定成员与演示设备选择不等于成员CRUD、分配、真实绑定/蓝牙。 |
| Stage3A | 资源/API/许可盘点与模型验证已有历史证据；原始查看器旋转后复位失败曾记录，适配层后续处理。 |
| Stage3B | 首页真实牙刷、旋转/缩放/复位与底座中心对齐已实现；目标手机性能仍待验收。 |
| Stage3C | 局部单文件/WebView/Bridge、截图/重放、过渡、牙刷合批与SVG复位已实现并有历史开发证据；不等于Mate70通过。 |
| Stage3D | 20乳牙/32恒牙资源与年龄自动展示、隔离、离线许可和画布冲突修复已实现，当前Flutter为v1.1；目标设备复验/最新视觉待确认。 |
| Stage4 | HTML v1.0刷牙→六步Mock检测→结果/3D→保存→刷新后档案闭环已实现并开发验证通过，待用户确认；Flutter仍旧4步预置样例，不生成Stage4新记录。 |
| Stage5 | 未正式完成；已有Mock档案/趋势/HTML打印预览，Flutter无正式PDF生成/打印/分享。 |
| Stage6 | 未正式完成；本地固定关键词助手/语言选中演示，不是真实AI、多轮推理或完整国际化。 |
| Stage7 | 未启动正式验收/生产发布，无完整真机矩阵或商店发布交付。 |

## 7. 页面、路由、组件、变更及视觉验收

Flutter入口 lib/main.dart、路由 lib/app/app_router.dart、布局 lib/ui/app_shell.dart、主题 lib/app/app_theme.dart。HTML由design_preview/app.js的renderers统一渲染，Stage4只改HTML，不声称两端功能已同步。表中哈希为HTML路由，斜线为Flutter路由（/record/:id在HTML对应#record+会话recordId）：

| 页面 | HTML / Flutter路由 | Flutter源码 | 开发检查 / 最新用户视觉 |
| --- | --- | --- | --- |
| 启动/语言欢迎 | `#welcome / /welcome` | `lib/features/auth/auth_pages.dart` | Stage1A-2页面组开发复核通过；语言仍为演示 / 待用户确认 |
| Demo登录 | `#login / /login` | `lib/features/auth/auth_pages.dart` | 历史通过；没有真实账号 / 待用户确认 |
| 首页 | `#home / /home` | `lib/features/home/home_page.dart` | 历史通过；Stage4首页真实牙刷ready及刷牙入口通过 / 待用户确认 |
| 牙齿健康 | `#health / /health` | `lib/features/health/health_page.dart` | 历史通过；旧GLB/儿童二维已被局部双单文件取代 / 待用户确认 |
| 健康档案 | `#archive / /archive` | `lib/features/archive/archive_pages.dart` | 历史通过；Stage4保存/刷新/按成员查看通过 / 待用户确认 |
| 单次检测详情 | `#record / /record/:id` | `lib/features/health/health_page.dart` | 历史通过；Stage4新记录模型重放通过 / 待用户确认 |
| 趋势 | `#trends / /trends` | `lib/features/archive/archive_pages.dart` | 历史通过；本次未重测趋势全功能 / 待用户确认 |
| 设备列表 | `#devices / /devices` | `lib/features/settings/settings_pages.dart` | 历史通过；连接为Demo / 待用户确认 |
| 设备详情 | `#device / /device` | `lib/features/settings/settings_pages.dart` | 历史通过；Stage4模拟连接门禁通过 / 待用户确认 |
| 我的 | `#profile / /profile` | `lib/features/settings/settings_pages.dart` | 历史通过 / 待用户确认 |
| 家庭成员 | `#family / /family` | `lib/features/settings/settings_pages.dart` | 历史通过；固定成员，未实现CRUD / 待用户确认 |
| 语言设置 | `#language / /language` | `lib/features/settings/settings_pages.dart` | 历史通过；选择不等于全站翻译 / 待用户确认 |
| 刷牙演示 | `#brushing / /brushing` | `lib/features/flows/flow_pages.dart` | 历史通过；Stage4开始/暂停/提前结束/到时进入检测通过 / 待用户确认 |
| 检测演示 | `#scan / /scan` | `lib/features/flows/flow_pages.dart` | 历史通过；Stage4六步/分析取消/重启通过 / 待用户确认 |
| 结果 | `#result / /result` | `lib/features/flows/flow_pages.dart` | 历史通过；Stage4草稿/3D/牙位/保存/失败重试通过 / 待用户确认 |
| 口腔助手 | `#assistant / /assistant` | `lib/features/assistant/assistant_page.dart` | 历史通过；固定关键词话术 / 待用户确认 |
| 报告预览 | `#report / /report` | `lib/features/archive/archive_pages.dart` | 历史通过；Flutter无PDF导出/打印/分享 / 待用户确认 |

牙位详情为弹层，不是第18个独立路由。历史逐页/页面组复核见docs/ui_visual_review.md；其中早期成人GLB/儿童二维只是当时方案，不代表当前模型。Stage4重点页及闭环被本轮前一轮测试覆盖，**没有重新对全17页逐一做用户视觉签收**。

Design System维护于design_preview/DESIGN_SYSTEM.md及styles/mobile/polished/glass/typography/dental-controls/product-stage/interaction-motion.css；Flutter对应CareTokens/ThemeExtension、lib/ui/components.dart、reset_icon.dart、page_transition.dart。Stage4新增CSS只补进度、六步与结果牙位网格/模型操作排版，没有新引入框架；本轮不改token或页面。

Stage4运行改动：design_preview/app.js（计时→六步→草稿/结果/保存、档案日期排序/模型activeRecord）、index.html（加载次序/版本）、新增stage4-data.js（生成/校验/本地仓储）、stage4.css（布局）。测试工具 tools/verify-stage4-{data.cjs,browser.js,edges.js,final-view.js}。上一轮tools/implement-stage4.cjs和finalize-stage4-docs.cjs为一次性变更工具，不应盲目重跑覆盖现状。

## 8. 数据模型、枚举、Repository与状态

**HTML Stage4**：window.Stage4Demo统一create/load/save/metrics/band；localStorage键 `tooth_elf_stage4_demo_records_v1`，schema1。记录包含：

| 字段 | 类型/语义 |
| --- | --- |
| recordId / id | 相同demo-UUID；重复保存同ID不重复新增 |
| memberId / deviceId | lin/you/chen；固定v6-demo |
| detectionTime | ISO时间；date/time为本地显示字段 |
| coverageRate | 0–100或null；仅已观测牙位的算术平均，不是全口面积 |
| severity | unknown/none/mild/moderate/severe，整体均值的演示分档 |
| observedStatus | unobserved/partial/observed，按非空值数量计算 |
| isDemo / demo | 均为true |
| dentition / inventory | permanent32或primary20，固定FDI集合 |
| values / toothStates | 同一数据的数组与逐牙位结构；牙位状态observed/unobserved，coverageRate=null与0分开，含severity |
| mode | 会话开始检测时的演示模式 |

HTML正值分档(0,12] mild、(12,24] moderate、(24,100] severe；0=none，null=unknown。原固定模板pattern为[null,0,8,18,36,0,12,24]循环，不来自图片。session锁定成员/年龄/模式，draft为待保存结果；fixtures组合旧样例与加载的本地记录；memberId筛选，recordId定位详情，scanTimer与刷牙timer由会话清理。切换成员取消旧分析回调并清草稿；保存失败可重试，旧JSON损坏时报告错误且不覆盖。不同origin/端口不共享存储；同origin双预览的会话独立、已保存记录在另一视图刷新后可读取。刷新不会恢复未保存草稿。

**现有Flutter**：lib/data/models.dart：Dentition {permanent,primary}，FamilyMember含id/name/role/age/dentition/done/weekly，modelDentition按年龄计算但不改旧记录。DetectionRecord含id/memberId/time/dentition?/Map<int,double?> teeth；ObservationState {unobserved,observed}，DemoPlaqueBand {unknown,none,low,medium,high}；当前Flutter正值阈值为<=20 low、<=50 medium、>50 high，**与Stage4 HTML的12/24及命名不一致，迁移时需统一并验证，不能宣称已经统一**。Flutter记录尚未具有Stage4全部deviceId/detectionTime/isDemo等字段。

CareRepository.load/save→MockCareRepository→DemoStore，schema2并兼容schema1；Android应用私有stage1b_demo_records.json，Web为stage1b_demo_records键，与HTML Stage4存储独立。repositoryProvider→recordsProvider，memberIdProvider→memberProvider/memberRecordsProvider（按成员过滤和时间倒序）；连接/模式/语言/档案范围独立StateProvider，ChatController随成员变化重建。页面和业务不由模型保存。

DentalCaptureRepository另存stage3c_dental_captures：memberId/dentition/recordId/detectedAt/capturedAt/png/demo，匹配成员+牙列+记录，最多12张，PNG签名及8MiB上限校验；不写系统相册。HTML截图是模型预览/下载，不等于自动持久化到Flutter仓储。旧不明牙列记录保留null待核实，不能按当前年龄改号。

## 9. Mock、真实数据与预留接口边界

固定演示成员林沐22、悠悠6、陈宇28；前两人原各6条固定日期样例，陈宇初始无记录。Stage4允许所有演示成员另生成各自Mock记录；每次有新ID/时间，不表示观察数据真实或个性化。原日期不能伪装成新检测日期，未观测不能补0。

真实存在的是GLB/模型几何和GPU渲染、UI操作、本地JSON/localStorage、PNG截图；模拟登录/连接/电量/刷牙进度/采集/筛帧/分析/覆盖率/趋势/助手均为Demo。无后端、真实账号、蓝牙、摄像头、传感器、识别或AI调用；Stage4网络监测无外部服务请求。牙菌斑参数不是龋齿/牙周炎诊断；助手“仅供参考，不替代专业牙医检查”。CareRepository、Bridge与Mock模块是可替换边界，不表示真实接口已实现。跨HTML与Flutter的数据导入/格式迁移未实施。

## 10. 牙齿与牙刷资源、维护、Bridge、许可

### 10.1 牙齿原资源与资产副本

实际可访问根目录：**`F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/`**，不是猜测。成人主入口原始完整位置 `F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/牙齿牙龈_精简交互预览.html`；源码维护目录 `F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集/DentalVista/`。

| 原资源包内文件 | Flutter资产副本 | bytes | SHA-256（本轮原件/副本一致） |
| --- | --- | ---: | --- |
| `牙齿牙龈_精简交互预览.html` | `assets/web/dental/牙齿牙龈_精简交互预览.html` | 756034 | `d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1` |
| `牙齿乳牙_精简交互预览.html` | `assets/web/dental/牙齿乳牙_精简交互预览.html` | 756591 | `37d8ce11b402e1b575bd6cac8c29f923f6c9c9eb1961775d2b48d5dcf03f7644` |

pubspec.yaml登记assets/web/dental/目录；原单文件CSS/JS/Three.js/模型已内联，运行无需DentalVista线上站点或外部本地服务器。成人维护文件为上述DentalVista/lite.js、lite.html、lite.css、vite.lite.config.js，儿童为lite-child.js/html/css与vite.lite-child.config.js，本轮均读取/哈希。原始目录只读，需修改时先复制源码并存档，分别构建/内联，再更新工程副本；本轮没有重建。维护构建可用npm install、npx vite build --config vite.lite.config.js（儿童用对应config）；当前无自动单文件内联脚本，必须读取dist-lite/实际script/link并内联，不能硬编码hash文件名或只改压缩产物。

### 10.2 局部WebView与稳定接口

DentalModelWebView实际定义于 **lib/features/health/health_page.dart**，通过ModelSurface（model_surface_native.dart/Web版）和ModelController/model_bridge.dart接入；Native使用webview_flutter4.8.0/Android3.16.4、CareBridge JavaScript channel，rootBundle加载单文件；Web为同源局部srcdoc iframe。等待 `window.__lite.ready === true`，页面load不是ready。Bridge轮询30秒/外层35秒超时、重试、加载channel/snapshotId拒绝旧回调，dispose清理监听/轮询/观察器/GPU。

既有验证覆盖：setRegion(all/upper/lower/anterior/posterior)、model.setJawOpen(0–1)、plaque.setFDI/getFDI/clearAll、viewer.resize、viewer.capture同步PNG、interact.addEventListener('select')的ev.detail.entry，以及适配层精确reset；成人与儿童FDI校验、重载恢复、成员/牙列隔离见Stage3C/3D历史报告。本轮Stage4新增验证明确为新草稿→模型快照→档案详情重放；不是重新跑全部底层API。

业务0–100在模型边界只除100一次；Stage4实际API回读FDI14=0.36、17=0，18经clearAll亦回0，但业务快照18为null（未观测）。**原模型getFDI值不能代替业务observedStatus**，白色或清零不证明已观测。capture需调用当时同步取回，不能延迟截图。模型不持久化记录，App/HTML仓储保存后每次重建重放。

### 10.3 牙列与医学边界、GLB备选

成人单文件显示32恒牙（FDI11–18/21–28/31–38/41–48）与上下牙龈，内部乳牙入口隐藏；不能把这份成人文件说成儿童牙列。当前工程另有Stage3D已接入的独立20乳牙单文件，为约3岁完整乳牙教学示意；不是在成人模型里显示乳牙，不支持混合牙列，也不是个体口腔扫描。年龄阈值只为展示策略。

紫红#a32178 Shader生成牙冠局部斑块，不是整牙换色，100%也可保留白色牙尖；coverage参数不是实测牙面像素面积或临床验证覆盖率，不能从颜色反推检测值。模型仅教学，不用于临床诊断/治疗。

可选原生引擎备选：原目录DentalVista/blender/dentalvista.glb；本轮验证GLB2格式，10,475,180 bytes、174节点/138mesh，实际仅有32个成人t11…t48牙节点及gum_upper/gum_lower等节点，未发现t51…t85乳牙节点；用户交接对乳牙节点的预期不能当作此文件已有能力（工程的独立20乳牙HTML是另一资源）。也可经tools/export-glb.mjs导出。它是全结构导出，需自己隐藏非牙齿牙龈；不含当前菌斑Shader、区域筛选、张口控制或UI/交互状态，改原生引擎需重做这些功能。当前仍以单文件+局部WebView为首选，本轮未改GLB路线。

### 10.4 许可与牙刷资源

DentalVista/LICENSE含MIT全文、Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence及教学示意限制。assets/licenses/DentalVista-LICENSE.txt、third_party_licenses/DentalVista_LICENSE.txt与原文SHA一致；Threejs-LICENSE.txt亦与原Three.js全文一致。THIRD_PARTY.md、Flutter LicenseRegistry和离线许可弹层保留。两个原始模型HTML缺少可搜索内联许可头，工程保留其字节并随附完整许可；不虚构已在原HTML内补写。

牙刷原目录 **`E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/`** 本轮可访问；实际检查index.html、viewer.html、source/model.js、docs/Three.js-LICENSE.txt、models/assembled.glb。原assembled.glb与assets/models/toothbrush/assembled.glb逐字节一致（80,987,496 bytes）。运行使用项目相对路径assets/models/toothbrush/assembled-runtime.glb（52,069,388 bytes，57节点/57mesh/57 primitives，SHA `49506860d11f39094ee5ee0049e5dddbff03392afe8f1828e81d7f83a47cf36e`），为既有合批版本，不能与原文件混称同一哈希。HTML design_preview/model-viewer.js和Flutter局部assets/web/toothbrush/运行它；牙刷用于首页/设备，牙齿用于健康/结果，不混用。PNG仅为辅助原资源，不当3D替代。

牙刷公开分发授权仍待核实；DentalVista MIT不自动覆盖牙刷。原件均未改、未移动，运行页面无硬编码Windows资源路径。本轮六对原件/副本（模型、许可、原GLB）SHA一致，详见evidence.json。

## 11. 牙刷3D与牙齿3D验证结果

Stage4现有浏览器报告：真实牙刷ready、开始刷牙入口通过；牙齿结果真实模型ready，草稿快照的成员/牙列/recordId及null/0/百分比转换一致，刷新后档案详情重放同记录，儿童20乳牙及成员隔离通过；model-readback.log记录实际API0.36/0回读。没有用图片或截图代替实时3D。上述为2026-12-09 Stage4既有测试，本轮文档核对不重新启动浏览器或测GPU。

历史Stage3D_v1.1证据保留：画布冲突复现2/2，修复探针7/7（真实非空像素/57批/Pointer），HTML24/24、Flutter浏览器14/14、独立包5/5、ZIP29/29、离线工作台5/5、APK资源8/8；Flutter27测试、analyze、Web/Android构建当时通过（output/stage3D_v1.1/summary.json）。不将这些历史结果写成本轮新测试，不据此承诺Mate70帧率/内存。

## 12. 已执行命令、测试证据及未执行项

Stage4实现时实际执行：

```powershell
# 从工程根目录执行，本轮文档更新没有重跑以下产品测试
node --check design_preview/app.js
node --check design_preview/stage4-data.js
node tools/verify-stage4-data.cjs
$env:PREVIEW_PORT='4215'
node design_preview/serve.cjs
# 已安装的本地CLI（初次npx --offline未命中缓存，随后使用该CLI，无新下载）
$taskCli='C:/Users/keeehli/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/playwright-core/lib/tools/cli-client/cli.js'
node $taskCli -s=stage4 open 'http://127.0.0.1:4215/design_preview/index.html?app=1#home'
node $taskCli -s=stage4 run-code --filename tools/verify-stage4-browser.js
node $taskCli -s=stage4 run-code --filename tools/verify-stage4-edges.js
node $taskCli -s=stage4 run-code --filename tools/verify-stage4-final-view.js
```

当时Chrome在沙盒内崩溃，之后使用获准的本机隔离Chrome与仅监听127.0.0.1的服务进行测试，不使用用户日常登录浏览器。测试脚本首轮因会话初始化/重复切换失败，修正测试后最终通过；失败日志保留，不掩盖为首次全过。120秒到时用Playwright虚拟时钟；存储失败为隔离测试页注入，不改生产运行代码/用户记录。

最终 **数据8/8、浏览器主流程27/27、边界5/5，共40项**，另最终控制区三宽检查通过；报告/原始log/截图均在output/stage4_v1.0/。最终报告无未捕获JS异常、无外部服务请求；Three.Clock及PCFSoftShadowMap弃用警告存在，不能称零警告。

本轮文档实际执行：Get-Content/rg读源码、路由、Design System和历史确认；读取SDK版本并运行dart.exe --version；Get-Item/目录枚举确认两个指定原资源根；Get-FileHash/Node SHA-256校验273份快照、根上下文及六对原件/副本；GLB2头/JSON结构检查；读取并核验40项最终报告与哈希；node output/handoff/project_v1.6/audit.cjs生成evidence.json，后续文档保留/范围验证生成verification.json。本轮不以只读文件核对冒充产品测试。

未执行：本轮未重跑浏览器/Flutter测试、analyze、Web/APK构建或离线打包；Stage4也未做Android/iOS安装、WebView/触控/相机/硬件、Safari/移动GPU、离线冷启动或持续性能矩阵。没有Stage4 Flutter和APK完成结论。上一轮静态预览服务是否仍存活应以现场为准，存在URL不代表当前服务可用。

## 13. 已知问题、缺少资源、不可访问路径与风险

- Stage4 HTML/Design System及最新17页用户视觉确认尚无记录；Flutter只保留旧检测演示，字段、分档阈值和持久化尚未迁移/统一。不能将HTML开发通过描述为Flutter Stage4完成。
- Stage2成员CRUD/设备业务前置未正式完成；本次闭环基于固定3成员/单演示牙刷，不代表这些业务已补齐。
- Mate70/HarmonyOS4.3.0目标设备牙刷修复、加载、触控、截图、GPU与内存仍待复验；本轮没有读取adb设备状态，不能把旧“无连接设备”当当前新结论。大GLB和约153万三角形的历史规模仍可能影响手机首次加载/流畅度，未给FPS承诺。
- 模型是教学示意、不支持混合牙列；未观测在模型clearAll后可能呈正常齿色/原API0，必须依靠业务null/状态显示。所有分档与覆盖率均为Mock，无临床有效性结论。
- localStorage仅当前origin，换端口/清缓存后记录可见性不同，无法与Flutter私有JSON自动共享；无云同步、真实健康数据库或跨端迁移。保存容量/权限失败有提示，异常JSON不覆盖，但无独立用户数据恢复UI。
- Three.js原有弃用警告未修；新Stage4未导出单文件HTML/ZIP/APK。历史包能打开不表示含Stage4。
- 牙刷对外分发授权未核实。两套指定资源本轮可访问，所列模型/源码/许可都实际存在；没有把沙盒限制说成文件缺失。Stage3D旧“交接文件(2).md”未取得的历史事实仍保留，已依现有交接/源码实施的旧决策不等于找到该文件。
- 现有静态页面个别旧文案仍描述固定样例/初始无记录（如家庭页说明）；本轮只如实登记，未借交接请求修改页面。

## 14. 下一步建议、进入条件与停止点

先由用户检查Stage4双端HTML：刷牙→六步→结果/3D/牙位→保存→刷新档案、切换成员及失败提示；明确确认**本轮HTML与Design System**。历史stage1A-2_v1.5确认继续有效，但不是本轮新视觉签收。

确认并获得下一步实施指令后，再在新存档基线上把Stage4同一数据/状态迁入原生Flutter：先统一字段与演示阈值、建立会话/Mock检测结果、由CareRepository保存并让档案/局部模型重放；补做Flutter测试及目标Android/WebView验收。真实后端、真实登录/蓝牙/相机/检测/AI及Stage5仍需各自明确授权。

**本轮停止在project_v1.6文档交接；运行成果仍stage4_v1.0 HTML / stage3D_v1.1 Flutter。不自动进入下一阶段。**


---
以下为修改前交接原文（完整保留，历史状态以各自版本为准）：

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


---
以下为历史记录，当前状态以上文为准。

# 项目完整交接补充 · project_v1.5（仅文档）

最后更新：2026-12-06 17:43:17 GMT+8（Asia/Shanghai）。本节是当前统一状态，以下旧交接全部保留；旧文中的“当前”“未开始”“儿童二维”“手动牙列选择”等只代表对应历史版本，不能覆盖本节。

实际工程根目录：`F:\GPTworkplace\re_develop_app\ai_tooth_protection_elf`。工作区根目录：`F:\GPTworkplace\re_develop_app`。下文`lib/`、`docs/`、`assets/`、`design_preview/`、`output/`、`archive/`等均相对实际工程根目录。工作区和工程两个`PROJECT_CONTEXT.md`同步增加本节，后续无需回读聊天即可接续。

## 1. 项目目标、当前阶段与本轮范围

目标：构建AI护牙精灵智能牙刷护理App原型，展示牙刷产品3D、家庭成员护理摘要、牙位菌斑演示记录、刷牙/检测流程、档案/趋势/报告预览和口腔助手。流程为HTML先行，明确确认HTML与Design System后迁移已确认内容到Flutter，每轮仅实施已授权阶段。

当前有效运行版本为 **stage3D_v1.1 / App 0.4.1+14 / HTML stage3D_v1.1**。Stage3D开发侧实现和交付检查完成，最新用户视觉和目标Android设备验收待完成；Stage4未开始。本轮仅增量整理14项交接、核对源文件/依赖/历史报告/资源与交付哈希，文档标签 **project_v1.5**；没有改变页面、数据、模型、依赖或运行产物，没有重新运行产品测试或构建，不能将本次文档请求当成新功能授权。

Stage3D_v1.1已实现：修复Native兼容检查提前在牙刷canvas创建WebGL2、阻断异步GLB加载后WebGL1渲染器的问题；检查只查询JS/WebGL类型，不创建显示画布上下文，真实renderer和ready/error确认初始化。按用户最新要求 **年龄<12自动乳牙、年龄>=12自动恒牙，健康页不提供手动牙列选择**。这只是教学模型展示规则，旧记录的牙列/FDI不按年龄改写。历史展示偏好数据保留，但当前健康页不读取。

## 2. 更新时间、版本追溯与修改前存档

本节更新时间见页首。运行实现及测试报告日期为2026-12-06；`output/stage3D_v1.1/summary.json`及各JSON的`executedAt`为UTC执行时间，不等于本轮文档更新时间。

本轮修改前完整冻结到 **archive/stage3D_v1.1/**：238份源文件、必要配置（含Android生成版本）、关联模型/许可、正式文档及父目录导航，全部复制后回读/SHA-256核对，清单为`ARCHIVE_MANIFEST.md`和`SHA256SUMS.txt`。父导航保存在`WORKSPACE_PROJECT_CONTEXT.md`。历史交付/存档只读保留；依赖、构建和可再生成测试缓存未纳入快照，旧交付仍在原位置。

本轮只更新两个`PROJECT_CONTEXT.md`、工程`CHANGELOG.md`，新增`output/handoff/project_v1.5/`文档核对证据；App标签/0.4.1+14/三份交付哈希不变。下轮不得覆盖已存在的`archive/stage3D_v1.1/`；可先将含本轮文档的当前状态冻结为`archive/project_v1.5/`等尚未占用标签，再按新授权范围递增运行版本。

## 3. Flutter/Dart与实际依赖版本

本轮读取现用SDK缓存版本并实际执行`dart.exe --version`：**Flutter 3.24.5 stable / Dart 3.5.4 stable（windows_x64）**。SDK：`F:/GPTworkplace/smart_toothbrash/output/flutter-tools/flutter`；Flutter revision `dec2ee5c1f98f8e84a7d5380c05eb8a3d0a81668`。`pubspec.yaml`的Dart约束是`>=3.5.0 <4.0.0`，不是实际SDK版本；App包版本0.4.1+14也不是Flutter SDK版本。

以下为`pubspec.lock`的实际解析值，不以pubspec的允许范围代替：

| 包 | 锁定版本 |
| --- | --- |
| flutter_riverpod / riverpod | 2.6.1 / 2.6.1 |
| go_router | 14.8.1 |
| webview_flutter | 4.8.0 |
| webview_flutter_android | 3.16.4 |
| webview_flutter_platform_interface | 2.10.0 |
| webview_flutter_wkwebview | 3.13.1（传递依赖，不等于已验证iOS） |
| path_provider / path_provider_android | 2.1.3 / 2.2.1 |
| path_provider_foundation / platform_interface | 2.4.1 / 2.1.2 |
| intl / flutter_lints | 0.19.0 / 4.0.0 |

Flutter、flutter_localizations、flutter_test来自同一SDK；其余传递依赖见完整`pubspec.lock`。Android沿用JDK17：`D:/AndroidStudio/build-tools/jdk-17.0.21.1+2`；SDK：`D:/AndroidStudio/SDK`；AGP8.2.1。最近APK实查minSDK21/target34，三ABI。旧NDK/KGP检测和Web字体提示未在本轮处理，不声称工具链已全面升级。

## 4. HTML原型状态、路径与双尺寸结果

**当前枚举状态：待用户确认。** 已有完整HTML成果，不是“未开始”。历史stage1A-2_v1.5基线已记载确认并授权Stage1B；后续stage3D_v1.1的全部视觉、交互和真机表现尚无最终用户验收记录，不能由开发侧通过自动改为“已确认”。

- 原型：`design_preview/`，HTML/CSS/原生JavaScript，当前入口`index.html`；`stage3c.html`是旧专项页，不是当前完整平台入口。
- 双端工作台：`http://127.0.0.1:4211/design_preview/index.html?rev=stage3D_v1.1`；顶部可选电脑/手机/并排，独立健康页为`?app=1&rev=stage3D_v1.1#health`。127.0.0.1只供本机。
- 电脑**1440×900**与手机**390×844**：Stage3D_v1.1浏览器检查通过；工作台实际iframe内部尺寸另有断言通过。360×740、430×932、390×560短屏、844×390横屏也已检查；不是只改外框标签。
- 证据：`html-auto.json`24/24、`flutter-auto.json`14/14、`offline-workbench.json`5/5；均位于`output/stage3D_v1.1/`。`auto-html-1440x900.png`、`auto-html-390x844.png`、对应`auto-flutter-*.png`、`dual-preview.png`、`offline-dual.png`保留。Flutter浏览器通过与HTML通过分开记录。
- 正式离线HTML：`deliveries/AI-Tooth-Elf-stage3D_v1.1-offline.html`，71,307,329 bytes，SHA-256 `037de4efc8fbb481826f336cd82ac4a7c32a985baac83e28c646f1f62cea560b`。电脑直接打开，默认并排；`#offline-app`为独立布局。断网两端牙刷、恒牙、手机侧自动乳牙、成员隔离和完整许可均已验收。
- 完整网页ZIP：`deliveries/AI-Tooth-Elf-stage3D_v1.1.zip`，21,890,152 bytes，SHA-256 `330bd91d5654d72955e4644c2fcb8fbc1749aefa985b5f4b868a6025e752dff6`。解压运行启动器，仅需Node；29/29清单哈希、5/5独立交付目录浏览器检查通过，不依赖开发服务器或原Windows模型目录。

## 5. 用户确认的决策与仍待确认事项

确认/授权依据：`docs/STAGE1B.md`和`CHANGELOG.md`明确记载2026-12-04用户确认stage1A-2_v1.5 HTML/Design System并授权Stage1B。当前会话明确授权Stage3D接入及v1.1反馈修复，最新年龄展示规则覆盖旧的手动偏好规则。上述依据支持保留现有已授权Flutter成果，不要求清空工程或重做Stage0–3C。

沿用设计：鼠尾草绿`#3f7d58`/深绿`#2c5e40`、浅绿/白背景、低饱和圆角卡片/留白/柔影；首页“上展示、下操作”；牙刷在首页、牙齿在健康页，真实3D不以静态图/视频替代。HTML保留已要求的玻璃质感，Flutter为避免合成问题默认关闭卡片背景模糊，保留浅色表面。复位沿用用户SVG同一填充路径，48px圆按钮、28px图形、模型框上/右12px；过渡尊重减少动效。

待确认：v1.1最新HTML/Design System变化、17页整体审美/交互、手机布局和触控、Mate70首页牙刷加载修复效果与性能。**没有找到最新17页逐一用户签收表**；不能将旧视觉评审的“开发复核通过”当作全部页面用户已确认。

## 6. Stage0、1A-1、1A-2、1B、2–7真实状态

本表仅指当前`re_develop_app/ai_tooth_protection_elf`工程，不将其他旧工程的阶段交付移植为本项目已完成。

| 阶段 | 真实实现与验收状态 |
| --- | --- |
| Stage0 | Flutter Android/Web基础、Riverpod/GoRouter/gen-l10n骨架已建立，仍有StageZeroPage源码；当前入口已演进为完整App。历史分析/冒烟/APK结果不作本轮新测试。 |
| Stage1A-1 | 全页面HTML初稿、17路由和双端预览已实现；后续v1.5确认覆盖迁移前置基线。 |
| Stage1A-2 | Polished UI/Design System/玻璃/排版/工具区/后续动效已开发，v1.5曾确认；最新整站视觉仍待用户确认。 |
| Stage1B | 在历史明确授权下完成17个原生Flutter页面/路由、Mock状态/存储与局部模型组件。现已含Stage3后续修改；不描述成仅Stage0骨架，不宣称全部原生设备验收完成。 |
| Stage2 | 未完成独立正式业务阶段/验收；固定家庭/设备UI与选择演示不等于成员CRUD、设备分配、真实绑定/解绑或蓝牙业务完成。 |
| Stage3A | 指定原始资源、主HTML、API/许可/备选GLB已盘点；早期复位等缺陷保留历史，后续适配层已处理。见资产清单与Stage3A证据。 |
| Stage3B | 首页真实牙刷交互/底座中心对齐已实现，后续Stage3C合批优化保留；原生手机性能与用户视觉仍待复验。 |
| Stage3C | 牙齿单文件/WebView与Bridge、原生页面过渡/牙刷合批/指定SVG复位已实现并有开发侧证据；Mate70性能不等于已验收。 |
| Stage3D | 当前v1.1：20乳牙接入、来源/完整离线许可、记录/截图隔离、年龄自动选择和画布冲突修复；开发侧交付检查通过，原手机复验待完成。 |
| Stage4 | 未正式完成/进入；已有120秒本地Demo计时/暂停/结束，不控制硬件、不测姿态/压力、不生成真实刷牙评分或传感记录。 |
| Stage5 | 未正式完成；已有Mock档案/趋势/报告UI。Flutter ReportPage明确未实现PDF生成、打印或分享，不能把HTML打印预览算作原生PDF完成。 |
| Stage6 | 未正式完成；助手是本地固定关键词话术，无真实AI服务/多轮推理/诊断；语言选择不等于全站国际化完成。 |
| Stage7 | 未正式启动/验收；无生产发布、完整真机矩阵/全链路验收或正式商店签名交付。 |

## 7. 页面、路由、组件、Design System与逐页视觉状态

入口`lib/main.dart`；路由`lib/app/app_router.dart`，布局`lib/ui/app_shell.dart`，主题`lib/app/app_theme.dart`。Flutter负责页面、导航、业务、记录和保存，只有局部模型区域使用WebView；没有整HTML App冒充Flutter。HTML页面与状态在`design_preview/app.js`，完整平台入口为`index.html`。

以下将`docs/ui_visual_review.md`的历史Stage1A-2页面组开发复核映射到17路由；**不是本轮新逐页测试**，每行最新用户视觉确认均待完成：

| 页面 | Flutter路由 | 页面源码 | Stage1A-2历史开发复核 / 最新用户验收 |
| --- | --- | --- | --- |
| 启动/语言欢迎 | `/welcome` | `features/auth/auth_pages.dart` | 页面组通过 / 待确认 |
| Demo登录 | `/login` | 同上 | 页面组通过 / 待确认 |
| 首页 | `/home` | `features/home/home_page.dart` | 通过 / 待确认 |
| 牙齿健康 | `/health` | `features/health/health_page.dart` | 历史通过；成人GLB/儿童二维已被当前双单文件方案替代 / 待确认 |
| 健康档案 | `/archive` | `features/archive/archive_pages.dart` | 通过 / 待确认 |
| 单次检测详情 | `/record/:id` | HealthPage(recordId) | 页面组通过 / 待确认 |
| 趋势 | `/trends` | ArchivePage(trends:true) | 通过 / 待确认 |
| 设备列表 | `/devices` | `features/settings/settings_pages.dart` | 页面组通过 / 待确认 |
| 设备详情 | `/device` | DevicesPage(detail:true) | 页面组通过 / 待确认 |
| 我的 | `/profile` | settings_pages.dart | 页面组通过 / 待确认 |
| 家庭成员 | `/family` | settings_pages.dart | 页面组通过 / 待确认 |
| 语言设置 | `/language` | settings_pages.dart | 页面组通过 / 待确认 |
| 刷牙演示 | `/brushing` | `features/flows/flow_pages.dart` | 通过，仅本地演示 / 待确认 |
| 检测流程 | `/scan` | flow_pages.dart | 页面组通过，无采集识别 / 待确认 |
| 检测样例结果 | `/result` | flow_pages.dart | 页面组通过，固定样例 / 待确认 |
| 口腔助手 | `/assistant` | `features/assistant/assistant_page.dart` | 通过，固定话术 / 待确认 |
| 报告预览 | `/report` | archive_pages.dart | 通过，预览UI / 待确认 |

上述`features/`源码均在`lib/`。牙位详情为既有弹层，不是额外独立路由；历史复核通过，当前模型select可回传FDI/名称，用户审美签收待完成。

Design System：`design_preview/DESIGN_SYSTEM.md`与CSS层（styles、polished、glass、typography、dental-controls、product-stage、interaction-motion）；Flutter对应CareTokens/ThemeExtension、`components.dart`、`reset_icon.dart`与`page_transition.dart`。历史v1.5基线确认不等于stage3C/v1.1后续修改已经全部确认。

当前关键变更位置：`lib/data/models.dart`的modelDentition、`health_page.dart`自动模型；`model_bridge.dart`的modelCompatibilityScript、snapshotScript、ModelController；`model_surface_native.dart`/`model_surface_web.dart`的局部宿主和加载批次；`assets/web/dental/care-bridge.js`的ready/校验/清理；`model_attribution.dart`与`main.dart`的离线许可；`BuildInfo`、pubspec/Android生成版本；HTML app/dental-viewer与两种导出工具。详细源码修改及回归见`docs/STAGE3D_v1.1.md`。

## 8. 数据模型、字段、枚举、Repository与状态关系

- `models.dart`：`Dentition { permanent, primary }`；FDI永久牙32位、乳牙20位常量；`DentitionModel`统一inventory/asset/label。`FamilyMember`含id/name/role/age/dentition/done/weekly。`dentition`表示既有演示数据来源；`modelDentition`按age<12计算教学显示，二者不能混为历史数据迁移规则。
- `DetectionRecord`：id/memberId/time/dentition?/`Map<int,double?> teeth`。业务coverage为0–100，必须有限且在范围；模型边界只转换一次为0–1。`ObservationState { unobserved, observed }`；`DemoPlaqueBand { unknown, none, low, medium, high }`只是演示分档。null/缺失为未观测，0为已观测零；均值只按非空值计算，全部未知返回null而非0。JSON含toothStates的observation/demoBand/observedAt。
- `CareRepository.load/save`为当前记录接口；`MockCareRepository`通过`DemoStore`保存schema2/demo:true/records，兼容schema1。缺失牙列仅按可信FDI集合推断，空/混合集合保留null待核实，不按年龄批量改写；记录身份的成员/牙列/时间不许悄悄改变。未知成员或不匹配FDI校验拒绝。
- Riverpod：repositoryProvider→recordsProvider；memberIdProvider→memberProvider；memberRecordsProvider结合记录与memberId筛选/按时间排序；健康页再按当前模型牙列/recordId过滤。连接/模式/语言/档案范围用独立状态，ChatController在成员变化后重建。GoRouter负责导航，不把业务数据放在HTML局部canvas中保存。
- `DemoStore`：Android应用私有目录`stage1b_demo_records.json`，Web对应localStorage键；这是Demo JSON存储，不是正式健康数据库。语言选择和模拟连接不因此成为真实持久化配置服务。
- `DentalCapture`：memberId/dentition/recordId/detectedAt/capturedAt/png/demo。`DentalCaptureRepository`使用`stage3c_dental_captures`私有存储，按成员+牙列+记录匹配，最多12张，校验PNG签名与8MiB上限；不写相册。旧截图因历史功能只支持成人而迁移permanent，不按年龄推断。
- `ModelController`/`ModelSurface`将当前成员、牙列、快照和coverage安全JSON序列化；实例加载channel及snapshotId拒绝旧回调。切换/重载清理旧场景，只恢复匹配记录；WebView不负责业务持久化。

## 9. Mock、真实数据与预留接口边界

初始fixture是3个固定演示成员（林沐22、悠悠6、陈宇28）；固定演示日期2026-12-03，前两人各有6条样例、陈宇无记录。首次生成后存入本地Demo存储，检测流程只打开既有样例，不生成真实检测结果。阶段测试的部分记录只注入隔离浏览器，不改正式fixture或真实用户数据。

真实存在的是3D几何/WebGL渲染、页面交互、App私有文件读写及PNG截图；这些不等于真实健康观测。登录、设备连接/电量、检测、趋势数值和AI回复均为Demo。未接真实后端、账号、蓝牙/摄像头/传感器、图像识别或AI。添加家庭成员仍是表单反馈演示，不是可保存的成员CRUD。

CareRepository、模型Bridge与截图仓储是现有可扩展接口，不代表其背后已实现真实采集/服务器。未来接真实服务必须另行授权并明确来源、错误/权限/存储/隐私边界。菌斑参数不是龋齿或牙周炎诊断，助手“仅供参考，不替代专业牙医检查”；不从模型颜色反推真实覆盖率。

## 10. 牙齿与牙刷资源、插件/API、许可和限制

### 10.1 牙齿原目录及工程副本

本轮再次实际读取的资源包根目录为 **`F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集`**，并非猜测路径或聊天附件位置。原件只读，运行代码仅用项目相对路径。

| 项目 | 原始位置 | Flutter副本/作用 |
| --- | --- | --- |
| 成人主入口 | 资源根目录`\牙齿牙龈_精简交互预览.html` | `assets/web/dental/牙齿牙龈_精简交互预览.html`；756,034 bytes；SHA `d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1` |
| 乳牙主入口 | 资源根目录`\牙齿乳牙_精简交互预览.html` | `assets/web/dental/牙齿乳牙_精简交互预览.html`；756,591 bytes；SHA `37d8ce11b402e1b575bd6cac8c29f923f6c9c9eb1961775d2b48d5dcf03f7644` |
| 可维护源码目录 | 资源根目录`\DentalVista\` | 成人lite.js / lite.html / lite.css；儿童lite-child.js / lite-child.html / lite-child.css |
| 构建 | 同目录vite.lite.config.js / vite.lite-child.config.js | 分别输出dist-lite/、dist-lite-child/；verify_child.mjs是儿童源验证脚本 |

两份App HTML与原件字节一致，pubspec目录登记实际打包；JS/CSS/Three.js/模型几何均已内联。运行不依赖node_modules、完整源码树、线上DentalVista或牙齿本地服务。维护须先复制源码并存档，分别用Vite配置构建后从生成HTML读取真实script/link引用再内联，不写死hash文件名。修改共享src时必须成人/儿童一起重建验证；本轮未改原源码或重建模型。

### 10.2 局部WebView与已验证API

真实插件版本见第3节。`DentalModelWebView`→`ModelSurface`：Native rootBundle读取完整单文件→loadHtmlString，CareBridge JS channel；Web为同源局部srcdoc iframe。等待 **`window.__lite.ready === true`**，模型轮询30秒上限可取消，外层35秒超时/重试，页面load事件不是ready。乳牙额外验证dentition=primary、age=3与恰好20个唯一primaryFDI；成人不要求有新增dentition字段。

已验证接口（对应stage3D_v1.0 API/生命周期报告及v1.1年龄/加载回归，不表示本轮重新运行）：

- `setRegion(all/upper/lower/anterior/posterior)`，`model.setJawOpen(0–1)`；Pointer旋转、缩放及适配层精确复位。
- `plaque.setFDI/getFDI/clearAll`：成人26→0.45、乳牙51→0.8及回读/邻牙隔离有证据；非法牙列/FDI/范围在Dart和JS被拒绝。getFDI返回null是模型不存在，不能当0或把空操作当成功。
- `viewer.resize()`；`viewer.capture()`在调用时同步获取PNG data URL，立即通过Bridge回传当前成员/牙列/记录保存。
- `interact.addEventListener('select', handler)`读取ev.detail.entry的FDI、中文名、Universal/Palmer；真实Pointer选牙HTML证据与Flutter消息联调分别记录。
- 切换/重载重放当前快照，旧监听/轮询/ResizeObserver/动画/GPU资源清理；不能据此宣称Android长期内存释放已验收。

成人入口显示 **32恒牙、乳牙隐藏**；当前另有儿童入口显示 **20乳牙、恒牙隐藏**，两者均保留上下牙龈。自动年龄显示不能把20乳牙说成所有12岁以下儿童实际牙列，混合牙列未支持。`#a32178`紫红为牙冠局部Shader模拟，100%仍可留白色牙尖，不是整牙换色、不等于真实像素面积/临床测量。模型不持久化菌斑，默认白牙不等于已检测0%。

### 10.3 GLB仅为备选、来源与完整许可

备选：`F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\DentalVista\blender\dentalvista.glb`，10,475,180 bytes；本轮只读解析为174节点/138网格、32个t11…t48牙节点，未发现t51…t85牙节点。全结构导出还含非牙齿/牙龈，不能凭入口描述宣称此具体GLB已有乳牙。它缺失当前菌斑Shader、区域/张口/UI状态与完整交互，不能替换HTML获得同样功能；原生引擎方案须用户另行决定并重做验证。

来源DentalVista / FreedomAI 自由动脉 / FreedomIntelligence，仓库`https://github.com/FreedomIntelligence/DentalVista`。原始许可为资源根目录`\DentalVista\LICENSE`；本轮实际读取MIT全文及附加“平均尺寸教学示意、不是个体扫描、不得用于临床诊断或治疗”限制，三份原文/副本一致：

- 正式交付副本`third_party_licenses/DentalVista_LICENSE.txt`。
- 实际打包副本`assets/licenses/DentalVista-LICENSE.txt`，完整保留`Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence`。
- Three.js完整许可`assets/licenses/Threejs-LICENSE.txt`来自原资源DentalVista/node_modules/three/LICENSE。

两份许可在main.dart的LicenseRegistry登记；模型卡片“模型来源与许可”、我的→关于→来源/第三方许可可离线查看。原始HTML两份没有可检索的内联版权/@license标记：保留原件字节并附全文许可，不把原始缺失伪称为已存在。许可与来源不表示官方合作/背书；没有虚构本地衍生修改作者。

### 10.4 牙刷原始来源与已检查文件

原始来源目录 **`E:\工作 temp\teeth\AI护牙精灵-模型离线网站\AI护牙精灵-V6离线网站`**，本轮可读取`viewer.html`（2,364,014 bytes）和`models\assembled.glb`（80,987,496 bytes）。工程保留原GLB：`assets/models/toothbrush/assembled.glb`，与原件字节一致。

当前运行使用合批副本`assets/models/toothbrush/assembled-runtime.glb`，52,069,388 bytes，SHA `49506860d11f39094ee5ee0049e5dddbff03392afe8f1828e81d7f83a47cf36e`，不是静态图或视频。历史优化保持1,538,360三角形，绘制批次483→57。查看器为`design_preview/model-viewer.js`和`assets/web/toothbrush/viewer.js`；Native只读127.0.0.1随机端口白名单提供三个打包文件，离开时关闭，非业务后端。

v1.1修复Native检查抢占显示canvas的WebGL类型冲突，不改GLB/几何/外观。牙刷与牙齿资源用途分离，DentalVista MIT不被用于宣称牙刷获得相同许可；牙刷对外公开分发授权仍待核实。

## 11. 牙刷3D和牙齿3D的验证结论

| 对象 | 最近/历史实际证据 | 不得扩张为 |
| --- | --- | --- |
| 牙刷加载冲突 | v1.1旧探针+真实GLB复现2/2；新实际Dart探针不占canvas、WebGL1真实非空GPU像素/57批次/Pointer旋转7/7；Flutter首页真实模型另有联调通过 | 原Mate70现场根因已完整采集或手机修复效果已获验收 |
| 牙刷其余交互 | Stage3B/3C旋转/双指/缩放/复位/底座对齐有历史报告，v1.1未改资源并保留行为 | 本轮重新测量手机FPS/峰值内存或所有原生手势通过 |
| 牙齿32/20及API | Stage3D_v1.0的HTML38/38、Flutter联调23/23、Bridge生命周期6/6；v1.1当前双模型/年龄边界/记录恢复、离线许可继续通过 | 临床牙面面积、真实儿童混合牙列或真实检测 |
| 最新网页/离线 | v1.1 HTML/离线24/24；默认离线并排5/5；独立包5/5；Flutter Web14/14；六视口 | iOS/Safari、Android原生WebView和真机性能通过 |
| 当前APK载荷 | v1.1版本/签名及牙刷HTML/JS/GLB、两牙列、Bridge、两许可共8项包内SHA通过，证书与v1.0一致 | 已在手机安装/覆盖安装/离线冷启动通过 |

## 12. 实际命令、结果、证据与未执行项目

**运行阶段最近实际执行（2026-12-06 stage3D_v1.1，非本轮重跑）**：

```powershell
$taskSdk='F:/GPTworkplace/smart_toothbrash/output/flutter-tools/flutter'
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" test --no-pub
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" analyze --no-pub
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" build web --web-renderer html --no-pub
# 在android/，使用JDK17、ANDROID_HOME=D:/AndroidStudio/SDK：
./gradlew.bat --offline --no-daemon -I ../output/stage3C_v1.2/local-maven.gradle '-Ptarget=lib/main.dart' '-Ptarget-platform=android-arm,android-arm64,android-x64' assembleRelease
```

结果：**Flutter27测试通过、analyze无问题、Web构建成功、Android Release成功**。原始日志`output/stage3D_v1.1/{flutter-test,flutter-analyze,flutter-build-web,android-build-release}.log`。

浏览器使用已安装的Playwright CLI隔离实例，以`run-code --filename`执行`tools/verify-brush-context-regression.js`、Dart导出实际探针生成的`output/stage3D_v1.1/verify-brush-fix.js`、`tools/verify-stage3d-auto-html.js`、`verify-stage3d-auto-flutter.js`、`verify-stage3d-package.js`、`verify-stage3d-offline-workbench.js`；各结果见同目录JSON/原始log。发布工具实际运行`node tools/package-preview.cjs`、`node tools/export-stage3c-single.cjs offline`、`tools/verify-stage3d-apk.ps1`，ZIP另以.NET ZipFile创建/逐清单SHA验证。冻结交付工具拒绝覆盖同名文件，下轮不盲目重跑旧版本打包脚本。

APK：`deliveries/stage3D_v1.1/AI-Tooth-Elf-stage3D_v1.1-release.apk`，43,265,945 bytes，SHA `81ce27c528e0e2da274c6384a29935486301c9d4482e92fa7dd7c174cc4633dd`，versionName0.4.1/code14。本轮重新核对APK/ZIP/HTML与原记录SHA均一致，没有生成新包。

**本轮文档核对实际执行**：Get-Content/rg读取源码/正式文档/报告，读取SDK版本和pubspec.lock，执行Dart版本查询；Get-Item检查用户指定两套原资源；Get-FileHash/Node SHA逐项核对完整快照、原件/副本/许可证与三份冻结交付；解析备选GLB JSON结构；只读执行`adb devices -l`与`emulator -list-avds`，当前设备/AVD均为空。文档覆盖/历史保留/不改代码检查见`output/handoff/project_v1.5/verification.json`，不称产品功能测试。

**未执行**：本轮不重新运行Flutter测试/浏览器/GPU/构建；未在Android模拟器/真机安装新版或测WebView、触控、截图、离线冷启动、持续切换释放、覆盖安装、FPS/内存；iOS/Safari/移动GPU矩阵未执行。旧画布冲突主动复现中的模型error、独立查看器favicon404和既有Three.js/字体/service-worker警告保留，不能混写为当前正常路径失败或零警告。

## 13. 已知问题、缺少资源、不可访问路径和风险

- 用户反馈设备为Mate70/HarmonyOS4.3.0。牙刷加载冲突在代码/真实浏览器模型中可复现且已修复，但未在原设备安装v1.1；系统WebView版本、完整现场日志、原生触控/截图/长期GPU资源和性能仍待采集。不能承诺手机FPS或“全部问题已解决”。
- 最新HTML/Design System/17页用户视觉签收未完成；历史v1.5确认只支撑当时迁移基线。真实业务Stage2与4–7未正式完成，不能以现有UI演示填满完成度。
- 当前模型不是个体扫描、无混合牙列/真实检测。12岁阈值只是用户指定的展示策略，不能推断真实牙列、将历史数据改号或将未观测补0。
- 牙刷运行GLB仍约49.7MiB且1,538,360三角形，合批减少CPU绘制批次不保证所有手机GPU吞吐/首次上传均流畅；后续优化必须先测量，不能用图片代替或虚构性能数据。
- 原始牙刷公开分发授权未核实；DentalVista与Three.js全文原样保留不能替代牙刷授权。原始两HTML缺少内联声明的事实已记录，打包完整许可实际存在。
- 本轮需要的资源字节和两个已确认根目录均可访问；没有把访问限制误报成不存在。`交接文件(2).md`在Stage3D初次接入时未找到，用户已同意以实际`交接文件.md`第15节/源码继续，副本在`docs/sources/stage3D_v1.0/`；不虚构已读取“(2)”版。
- 旧文档保留不同阶段资源/版本/验收状态，以本节、实际源码和对应报告优先。历史“儿童二维”“当前只有成人”“未开始Flutter”不代表当前工程；旧候选APK/HTML不能冒充v1.1正式交付。

## 14. 下一步建议、进入条件与停止点

先在原手机安装当前0.4.1+14 APK，验收首页牙刷加载/操作、成人/儿童按年龄自动模型、成员隔离、截图、离线冷启动与连续切换；记录具体报错、Android/WebView版本及复现路径。用户再确认当前HTML/Design System和各页面视觉；必要问题仅在新授权范围修复。

历史HTML/Design System v1.5已有确认记录，现有Flutter迁移有历史授权；**最新stage3D_v1.1状态仍为待用户确认**。对未完成/未确认的新HTML设计，不得以本轮文档为授权直接新增Flutter UI迁移或业务。后续计划阶段为Stage4，但须用户明确给出范围和进入指令，并先确认本阶段关键验收/阻塞项；不因文档更新自动推进Stage2或Stage4–7、真实后端、硬件、检测、AI或生产发布。

本轮停止在 **project_v1.5文档交接 / 运行成果stage3D_v1.1**。更新后停止，等待用户下一步。


---

以下为修改前交接原文（完整保留，历史版本以各自日期/标签为准）：

# AI 护牙精灵 · 当前交接 stage3D_v1.1

更新：2026-12-06（Asia/Shanghai）。Flutter **0.4.1+14**，HTML **stage3D_v1.1**。本轮按用户反馈修复APK牙刷加载冲突，并将牙列改为年龄自动展示；不进入Stage4。

## 本轮问题与修复

1. 旧Native兼容检查在真实模型画布上先调用getContext('webgl2')，而牙刷在异步GLB返回后调用getContext('webgl')。已在真实模型浏览器实验中复现：旧检查返回true，画布被WebGL2占用，随后牙刷报error。新检查仅检查JS/WebGL类型可用性，不创建任何画布上下文；由模型渲染器和ready/error Bridge确认实际GPU能力。刷牙GLB/渲染器/外观没有替换。
2. **用户新规则优先：年龄<12自动显示乳牙；年龄>=12自动显示恒牙。健康页不提供自主选择。** FamilyMember.modelDentition与HTML displayDentition使用相同阈值；旧展示偏好保留但不再读取。记录自身dentition和FDI不按年龄迁移，模型只恢复当前牙列匹配记录。约3岁完整20乳牙、混合牙列不支持和不代表真实牙列的说明保留。
3. 本轮更新离线导出器和分享清单，完整包含成人/乳牙、真实牙刷GLB、DentalVista与Three.js全文许可；三种网页交付分别验收。

## 当前可交付文件

- 工作区HTML：http://127.0.0.1:4211/design_preview/index.html?rev=stage3D_v1.1。独立健康页加&app=1#health；服务node design_preview/serve.cjs，PREVIEW_PORT=4211。
- **单文件HTML：deliveries/AI-Tooth-Elf-stage3D_v1.1-offline.html**，71307329bytes，SHA256 037de4efc8fbb481826f336cd82ac4a7c32a985baac83e28c646f1f62cea560b；电脑浏览器直接打开，默认电脑/手机并排。#offline-app为独立完整App视图；断网牙刷/双牙列/完整许可实际通过。
- **分享ZIP：deliveries/AI-Tooth-Elf-stage3D_v1.1.zip**，21890152bytes，SHA256 330BD91D5654D72955E4644C2FCB8FBC1749AEFA985B5F4B868A6025E752DFF6；解压后运行启动本地预览.cmd，仅需Node，无需npm install或Flutter。29文件校验通过，独立包5项浏览器检查通过。
- **APK：deliveries/stage3D_v1.1/AI-Tooth-Elf-stage3D_v1.1-release.apk**，43265945bytes，SHA256 81CE27C528E0E2DA274C6384A29935486301C9D4482E92FA7DD7C174CC4633DD；versionName0.4.1/code14，签名与v1.0一致，模型/许可8项包内SHA通过，非商店发布。
- 详细交接docs/STAGE3D_v1.1.md；真实测试output/stage3D_v1.1/summary.json。Stage3D_v1.0交付与历史失败候选均保留，只用以上新交付。

## 存档、测试与未完成

修改前完整冻结 **archive/stage3D_v1.0/**，230文件含源/配置/资源/许可/正式文档、Android生成配置与父导航，实际读取/SHA验证。不得覆盖或删除；下一轮先存档stage3D_v1.1，再按范围改工作副本。

本轮：Flutter27测试通过、analyze无问题、Web/Android Release构建成功；旧画布冲突复现2/2、新实际Native探针+真实GPU牙刷7/7、HTML及离线24/24、Flutter Web14/14、独立包5/5、ZIP29/29、APK8项资源通过。视口1440×900、390×844、360×740、430×932、390×560与844×390。首次favicon404是独立查看器无favicon，不是模型请求失败；既有Three.js/字体/隔离service worker警告保留。

**仍无Android设备/AVD**：未在Mate70安装此版、未测原生触控/WebGL/截图/离线冷启动、覆盖安装与连续切换内存/性能。浏览器代码复现不是原手机现场复现，不宣称手机问题已经用户验收。iOS未执行。所有业务仍Demo，模型不是个体扫描/医学诊断；12岁阈值仅展示规则，不代表实际牙列。

资源原路径、许可来源与维护链路继续见docs/3d_asset_inventory.md和下文Stage3D_v1.0记录；原始目录未改。Flutter继续只把模型区域交给WebView；插件/Bridge/存储架构不变。交接后停止，Stage4须新授权。

---
以下为Stage3D_v1.0历史交接，其手动牙列选择规则和“不按年龄展示”已由本轮用户新要求取代：

# AI 护牙精灵 · Stage 3D 接续交接

更新：2026-12-06（Asia/Shanghai）。当前工作版本 **stage3D_v1.0 / Flutter 0.4.0+13 / HTML stage3D_v1.0**。本轮仅实施 Stage 3D，完成交接后停止，下一阶段为 Stage 4，须另获用户确认。Stage 3A/3B/3C 不重做；Stage 3C v1.4 的目标 Mate70 真机与最新视觉验收仍待用户完成。

## 当前范围与恢复点

- 已复用原健康页 DentalModelWebView → ModelSurface，儿童改为本地20乳牙模型，成人32恒牙保留；模型区之外继续为 Flutter 原生布局和 Repository。
- 修改前完整快照 **archive/stage3C_v1.4/**，216份文件逐一读取/SHA-256核验，含工作区导航、源文件、配置、关联资源、许可和正式文档。机器生成 Android 版本配置另在 **archive/shared_v1.0/** 完整存档；仅将0.3.5+12改为0.4.0+13，SDK路径未变。两份存档只读保留。
- 资源根目录已实际读取：F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集。没有找到交接文件(2).md；用户明确同意按现有交接文件.md第15节和源码继续，副本在docs/sources/stage3D_v1.0/。
- 原目录只读，乳牙单文件复制至 assets/web/dental/牙齿乳牙_精简交互预览.html；成人沿用 assets/web/dental/牙齿牙龈_精简交互预览.html。pubspec 的 assets/web/dental/ 目录登记包含两文件。完整原路径、大小、SHA、源码/构建及许可见 docs/STAGE3D.md、docs/3d_asset_inventory.md 和 output/stage3D_v1.0/asset-audit.json。

## 当前界面、数据与Bridge

- 健康页模型卡片提供“乳牙示意 / 恒牙示意”，按成员保存展示偏好（dentition_preferences.dart）。默认沿用已有演示成员的牙列配置，绝不根据年龄推断实际牙列，也不修改记录。约3岁完整乳牙列及6–12岁混合牙列未支持的边界可见。
- primary=51–55、61–65、71–75、81–85；permanent=11–18、21–28、31–38、41–48。Dart统一配置及Bridge校验均覆盖牙列、FDI、有限coverage。业务百分数0–100只在模型边界除100；getFDI null不作为0；缺失/未观测不写成已观测零。
- DetectionRecord新增dentition字段，schema2兼容schema1：只依据已有FDI集合迁移已知牙列，混合/空集合保留null待核实。Repository允许同一成员保存不同牙列，成员+记录身份/时间/牙列不可偷偷改写。当前页面只恢复匹配成员、牙列、记录。截图也按成员+牙列+记录隔离，旧截图只因原功能限成人而迁移permanent。
- 实际插件未变：webview_flutter4.8.0/android3.16.4/platform_interface2.10.0，CareBridge channel；Web是局部srcdoc iframe。等待__lite.ready，上限30秒且可取消，外层35秒失败/重试。乳牙额外校验dentition=primary、age=3和20个唯一primaryFDI；成人不强求新字段。
- 加载批次channel+成员/牙列/快照拦截过期回调。组件按成员、牙列、记录重建；旧监听/轮询/ResizeObserver、动画循环、GPU资源在卸载时清理，重载前清理旧场景。Android设备上的长期内存释放仍待测，不用桌面断言替代。
- 保留五区域、张口、旋转/缩放、精确复位、选牙与同步PNG→现有私有存储。模型工具栏由适配层隐藏，无重复工具条。两份原始HTML字节未改，未改共享src/，本轮无需重建DentalVista产物。

## 来源、许可及交付

- 来源：DentalVista / FreedomAI 自由动脉 / FreedomIntelligence；https://github.com/FreedomIntelligence/DentalVista。本地README、LICENSE、儿童源码和交接已核对；未宣称获得上游额外背书/授权。
- 原LICENSE全文与附加教学限制：third_party_licenses/DentalVista_LICENSE.txt；实际打包副本assets/licenses/DentalVista-LICENSE.txt。Three.js全文为assets/licenses/Threejs-LICENSE.txt，源自资源随包three/LICENSE，两者在LicenseRegistry注册。
- 健康页“模型来源与许可”；我的→关于此演示→模型来源与许可/第三方许可。可查看完整许可、版权、修改说明和非临床限制。启动预读许可，支持Flutter Web运行后首次断网打开；Android从APK本地资源直接读取。
- 原始两个HTML没有可检索的版权行/@license注释，已如实记录；本轮未通过压缩或内联剥离内容，保留原件字节并随App提供两份完整许可，不把原始缺失说成已有。无临床测量/诊断宣称、无官方合作/认证措辞。
- 当前HTML：http://127.0.0.1:4210/design_preview/index.html?rev=stage3D_v1.0（本机服务）；独立页加&app=1#health。Flutter Web：http://127.0.0.1:4180/?stage3d=1#/health。HTML/Flutter各运行真实模型，非截图替代。
- 正式APK和最终验证请以 **docs/STAGE3D.md / output/stage3D_v1.0/summary.json** 为准。初始同目录-release.apk为候选，未含后来补充的Web许可预读，不是最终交付；保留不覆盖。最终文件名使用-release-verified.apk。
- 不新导出分享ZIP/整站离线单文件；历史stage3C交付保留原样。旧整站单文件导出器仍只内联成人资源，不可直接用于Stage3D双牙列，后续若另行授权导出需先扩展并分别验收。App内模型单文件断网运行已单独验证。

## 验证与真实停止状态

HTML真实模型38项通过，Bridge初始化/取消/超时/资源清理6项通过；Flutter分析无问题，23项单元/Widget测试通过，Web与Android Release构建成功。Flutter浏览器23/23通过，最终APK版本/签名与5项包内资源SHA通过，记录详见本轮报告，不沿用历史测试数字。视口覆盖1440×900、390×844、360×740、430×932、390×560与844×390。原资源Three.js Clock/PCFSoftShadowMap弃用提示保留在日志；Flutter Web既有字体提示、隔离测试阻止service worker的警告如实留存。

adb devices无连接，emulator -list-avds为空；**未执行Android真机/模拟器的WebGL、触控、截图、离线冷启动、连续切换内存与Mate70性能验收，iOS亦未执行**。当前为开发侧实现与验证，不能写成移动端验收通过。全部业务仍是Demo，不接真实硬件/检测/AI，混合牙列不支持。交接完成后停止，不进入Stage4。

---
以下为修改前 Stage 3C v1.4 历史记录，所述“当前/本轮”仅指历史版本；Stage 3D 以上文及docs/STAGE3D.md为准。

# AI护牙精灵 · 当前独立交接

更新：2026-12-06 15:26:46 GMT+8（Asia/Shanghai）。**后续Agent先读本文件即可掌握当前版本、授权边界、资源、构建及验收；无需重读聊天或历史上下文。** 旧版完整交接及源文件在archive/stage3C_v1.3/只读保留。

## 1. 当前阶段与停止点

当前 **stage3C_v1.4 / Flutter0.3.5+12 / HTMLstage3C_v1.4**。用户授权同步修复切页重影、首页牙刷转动卡顿、以指定SVG替换复位，并输出网页与安卓APK。本轮实现/开发侧检查完成，**Mate70真机复验及最新视觉待确认**；更新交接后停止，不自动推进下一功能阶段。早期HTML/Design System基础迁移已获授权，当前仍是本地Demo，不接真实后端/硬件/检测/AI。

## 2. 版本存档（每次修改前强制）

修改前 **archive/stage3C_v1.3/**：256份完整项目文件+工作区导航，复制/读取/SHA-256核验。清单ARCHIVE_MANIFEST.md、SHA256SUMS.txt。独立ZIP **archives/stage3C_v1.3-before-stage3C_v1.4.zip**，45,706,168bytes，SHA-256 **BCC6394BDA43FE1D128782E8A8F38610FD05B0A79524E41206D12F5AA9C2C999**。旧存档/交付只读保留，不能覆盖、删除或复用标签。下一轮先完整存档本版为archive/stage3C_v1.4/并核验，再改工作副本并递增v1.5；不能只存差异或截图。源码/配置/许可/正式文档/关联资源均须纳入，依赖与build缓存可排除。存档失败立即停改。

## 3. 当前正式交付（只使用本节文件）

- 双端工作台：**http://127.0.0.1:4196/design_preview/index.html?rev=stage3C_v1.4**；顶部可选电脑/手机/并排及页面。独立完整页：http://127.0.0.1:4196/design_preview/index.html?app=1&rev=stage3C_v1.4#home。
- APK：**deliveries/stage3C_v1.4/AI-Tooth-Elf-stage3C_v1.4-release.apk**，43,043,530bytes，SHA-256 **8B81F6DB98FCBC90942AC291B008EA8B74C6506EC0C94ACB2D66C0FAEEECC389**；旁附.sha256和验收说明.md。包名com.example.ai_tooth_protection_elf，versionName0.3.5/code12，minSDK21/target34，armeabi-v7a/arm64-v8a/x86_64，Release/AOT与本地测试签名，v1/v2有效、证书与前包一致。实际覆盖安装待测，不是商店签名。
- 分享包：**deliveries/AI-Tooth-Elf-stage3C_v1.4.zip**，21,685,330bytes，SHA-256 **1b1c7def64a6ccf5dd0bd6b7ae566afb8d5521f25d5c7c060470ae6828728e8e**。完整解压后用包内启动器启动，仅需Node，不需Flutter。
- 正式离线单文件：**deliveries/AI-Tooth-Elf-stage3C_v1.4-offline.html**，70,522,392bytes，SHA-256 **ef30ca3ed640694e655c5877d581d37bc20d960bf92c9651e74bb902b1a442a9**。现代桌面浏览器直接file://运行。**本版-single.html是未通过验收的初次候选，不要使用。**
- 本机127.0.0.1网址不供另一台手机访问；手机安装APK。当前不是公网部署。

## 4. 本轮修改与方案

本轮实现：所有Flutter路由（含Shell/登录）改为不透明底色遮挡旧页、220ms左右滑入/180ms返回，不混合页面文字透明度；尊重减少动效。HTML改为单页面DOM左右滑入、无页面淡入。Flutter卡片默认关闭BackdropFilter模糊，保留浅色表面、圆角和轻阴影。

牙刷采用项目内原GLB生成的静态合批运行副本，保留1,538,360个三角形、材质和透明绘制顺序；运行顶点2,213,344→1,398,406，绘制批次483→57。新增VAO复用、转动时暂停倒影复制/闲置120ms后更新，松手触发补绘；只首次检查GL错误，保留上下文丢失降级及按需绘制，不增加持续渲染场景。资源只读localhost宿主明确Content-Length/私有缓存；原始外部文件和工程原GLB未覆盖。

复位使用用户提供复位.svg的同一填充路径：网页内联SVG，Flutter由该路径生成原生Dart Path绘制，无新增图标字体/插件；28px图形居于48px按钮内，上/右12px。HTML深绿#2c5e40、Flutter主绿#3f7d58，均为既有品牌令牌。原牙齿HTML、care-bridge.js、紫红局部Shader和Demo业务记录未改。

## 5. 项目结构与架构

design_preview/是HTML/CSS/原生JS完整17页原型，index.html为当前入口；旧stage3c.html仅历史专项页。lib/是原生Flutter页面/导航/成员/业务状态，**只模型区域是WebView**，不得将整套平台HTML包进WebView冒充原生。入口lib/main.dart；路由lib/app/app_router.dart；过渡lib/ui/page_transition.dart；布局lib/ui/app_shell.dart；令牌lib/app/app_theme.dart；模型lib/features/models/；数据lib/data/。没有新增运行依赖。关键锁定依赖webview_flutter4.8.0/android3.16.4/platform_interface2.10.0、path_provider2.1.3；实际以pubspec.lock为准。

## 6. UI与响应式

沿用鼠尾草绿#3f7d58、深绿#2c5e40、浅绿/白背景、圆角/留白/轻阴影。所有布局按实际约束宽高，不按手机型号/平台分布局。必检1440×900、390×844及360–430px、短屏与横屏，真实iframe内部尺寸必须与标签一致。HTML与Flutter主导航为首页、牙齿健康、健康档案、我的。Flutter默认关闭卡片背景模糊以降低合成成本；本轮没有宣称网页与原生逐像素一致。

## 7. 页面与统一状态

17条页面：welcome、login、home、health、archive、record/:id、trends、devices、device、profile、family、language、brushing、scan、result、assistant、report。Flutter使用Riverpod+GoRouter，共用Repository，模型适配集中在model_bridge.dart和ModelSurface；勿在各Widget散落JS。HTML共用app.js状态/演示记录和同一模型适配层。最新/历史记录、成人/儿童、无记录成员必须隔离。

## 8. 数据、存储与医学边界

固定演示日期2026-12-03。业务覆盖参数统一0–100，模型边界除100为0–1且校验；null未观测、已观测0%、模型不支持必须区分。业务数值来自记录，不从模型颜色反推。Flutter原生用应用私有存储、Web用localStorage；记录CareRepository/MockCareRepository，截图DentalCaptureRepository，平台存储demo_store_io.dart/web.dart。截图带成员/记录/检测时间，不写相册。全部登录/连接/检测/AI为Demo；菌斑不是疾病诊断；助手仅供参考，不替代专业牙医检查。

## 9. 牙齿模型与稳定接口

优先原件：F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\牙齿牙龈_精简交互预览.html；可编辑源码同目录DentalVista/。本轮确认路径可访问，原单文件与工程副本未改，SHA-256 d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1。运行资产assets/web/dental/牙齿牙龈_精简交互预览.html；共用care-bridge.js等待window.__lite.ready===true再写数据/注册事件。保留MIT与Copyright(c)2026 FreedomAI 自由动脉 / FreedomIntelligence。

只显示32成人恒牙（11–18、21–28、31–38、41–48）及上下牙龈；紫红#a32178局部Shader为教学模拟，不是整牙换色或真实面积。儿童使用20牙位2D，不虚构乳牙/混合牙列3D。稳定API：setRegion(all/upper/lower/anterior/posterior)、model.setJawOpen(0–1)、plaque.setFDI/getFDI/clearAll、viewer.resize、viewer.capture同步PNG、interact select完整FDI/中文名/Universal/Palmer。getFDI null表示找不到，不是0；每次重载由Dart重新下发记录。__careReset清除阻尼并恢复相机。每区域一个WebGL场景，容器变化resize；截图立即取回。

## 10. 牙刷模型与重建

原始收集目录记录：E:\工作 temp\teeth\AI护牙精灵-模型离线网站\AI护牙精灵-V6离线网站\。工程原GLB **assets/models/toothbrush/assembled.glb** 保留不改；运行副本 **assets/models/toothbrush/assembled-runtime.glb**，SHA-256 **49506860d11f39094ee5ee0049e5dddbff03392afe8f1828e81d7f83a47cf36e**。不是图片/视频替代3D，牙刷资源只用于首页。

重建工具node tools/build-brush-runtime.cjs（从工程原GLB生成静态合批，修改前仍须存档）。HTML查看器design_preview/model-viewer.js与Flutter局部assets/web/toothbrush/viewer.js仅fetch相对路径不同，修改须同步。保持原感应底座中心对齐光环、正面默认、0.8–1.15缩放、旋转/双指/双击复位。原生牙刷用只读本机loopback三文件宿主以规避file-fetch限制，非后端；牙齿是本地内联单文件，不使用此宿主。正式运行代码不得写用户Windows绝对资源路径，不得改原始外部目录。原牙刷对外分发授权此前未确认，保留原资源说明，不新增许可声明。

## 11. 复位SVG与复现证据

用户原SVG已复制docs/feedback/stage3C_v1.4/reset-source.svg；标准化资产assets/icons/reset.svg，生成原生lib/ui/reset_icon.dart。重建：node tools/import-reset-vector.cjs docs/feedback/stage3C_v1.4/reset-source.svg；不需新的Flutter SVG插件。用户3张截图同目录保留；原文件未改。网页与原生同一填充轮廓，避免原圆弧/箭头端点错位。按钮48px、图形28px、上/右12px；禁用与无障碍名称“复位视角”保留。

## 12. 本轮实测与证据

| 验证 | 本轮实际结果 |
| --- | --- |
| Flutter最终分析/测试 | 无问题 / 17项通过，含两方向路由替换中途像素遮挡 |
| Flutter Web构建 / 牙齿集成 | 成功 / 93项通过 |
| 牙刷真实GPU像素/旋转/双指/缩放/失败降级 | HTML56项、Flutter Web45项通过 |
| 网页SVG居中/颜色/水平过渡/减少动效 | 5项通过 |
| 活动网页、分享包、正式离线单文件 | 各320双端布局+83牙齿模型通过 |
| 正面/侧面外观像素对照 | 2项通过；正面完全一致，侧面平均通道差约0.000007/255 |
| 存档/分享完整性、正式单文件核验 | 594项、12项通过 |
| Release/AOT/R8/lintVital、APK签名/资源/DEX | 成功 / 538项通过 |

视口：1440×900、390×844、360×740、430×932、390×560短屏及844×390横屏。包含32恒牙、未知/0区分、五区域、张口/旋转/精确复位、真实选牙、PNG保存重读、重载恢复、成员/历史/儿童隔离。所有浏览器均为独立测试实例，非目标真机。

证据索引 **output/stage3C_v1.4/summary.json、README.md**；双端截图output/web-versions/stage3C_v1.4/；性能brush-before.json/brush-after.json；合批brush-asset.json；像素brush-pixels.json；最终日志analyze-acceptance.log、test-acceptance.log、build-web.log、build-release.log、flutter-browser-final.log、flutter-brush-acceptance.log、ui-final.log；APK实查apk-integrity.json/signature.txt/apk-badging.txt/dexdump.txt。下次不能把本轮测试数字当新测试。

## 13. 用户反馈、未完成与风险

用户设备：华为Mate70，HarmonyOS4.3.0（用户提供）；用户截图显示首页/档案、健康/档案文字叠加，并反馈牙刷转动严重卡顿、复位图标错位。已复制证据到docs/feedback/stage3C_v1.4/。Android API、系统WebView及具体点击顺序仍未采集。本机adb无连接设备，未安装/运行本版APK；原生WebView合成、触控、截图、离线冷启动、覆盖安装、持续FPS/内存和本次问题在Mate70上的改善程度均待复验，不可写成真机已修复或已验收。

性能数字来自相同桌面Chrome/Intel Iris Xe、相同358×260画布与60次旋转采样；CPU提交约2.51ms→0.37ms，转动期倒影复制60→0。它们不是GPU帧耗时或手机FPS，不能据此推断Mate70的帧率。几何三角形未删减，若目标机仍受GPU吞吐限制，再测量并考虑LOD；不盲目牺牲外观。

保留既有Android NDK23/插件要求25、KGP检测、Web字体及Three.js弃用提示。故障注入专项的ERR_FAILED属于主动阻断模型请求，不是正常运行失败。中途测试定位/异步截图/弃用回调问题已修正，最终以acceptance/final日志与JSON为准。双端脚本历史静态date未改，新JSON含真实executedAt。首次离线-single.html因旧文件名校验未通过，文件和元数据只读保留并旁附REJECTED.md；**正式交付为-offline.html**，已经实际回归。

详细状态见 **docs/ANDROID_PERFORMANCE_ISSUES.md**；用户安装检查见 **docs/ANDROID_ACCEPTANCE_stage3C_v1.4.md**。后续若用户仍报告卡顿，先采集目标机WebView/Android API、准确路径、冷/热加载、UI/raster与GPU数据，再决定进一步资源压缩或页面生命周期调整；不能直接改成静态图、虚构FPS或宣称通用解决。

## 14. 后续Agent最短接续与命令

先读本文件和AGENTS.md，只按本轮授权范围打开相关源码；无需重读长聊天。细节按任务读docs/ANDROID_PERFORMANCE_ISSUES.md或docs/3d_asset_inventory.md。编辑前冻结当前完整版本；交付时更新当前版本、CHANGELOG、清单和本文件，完成后停止。

工具现状：Flutter3.24.5/Dart3.5.4，SDK **F:/GPTworkplace/smart_toothbrash/output/flutter-tools/flutter**；JDK17 **D:/AndroidStudio/build-tools/jdk-17.0.21.1+2**，不要用Android Studio的JDK25；Android SDK **D:/AndroidStudio/SDK**，AGP8.2.1。Windows环境部分SDK/浏览器/Gradle缓存不在工作区，工具若被沙盒限制按实际需要申请执行权限，不改全局配置、不关闭TLS。

在工程根目录PowerShell运行：

```powershell
$taskSdk='F:/GPTworkplace/smart_toothbrash/output/flutter-tools/flutter'
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" analyze --no-pub
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" test --no-pub
& "$taskSdk/bin/cache/dart-sdk/bin/dart.exe" "$taskSdk/bin/cache/flutter_tools.snapshot" build web --web-renderer html --no-pub
$env:PREVIEW_PORT=4196
node design_preview/serve.cjs
```

Release在android/运行（本轮使用已验证官方离线Maven缓存，不需重新下载）：

```powershell
$env:JAVA_HOME='D:/AndroidStudio/build-tools/jdk-17.0.21.1+2'
$env:ANDROID_HOME='D:/AndroidStudio/SDK'
& ./gradlew.bat --offline --no-daemon -I ../output/stage3C_v1.2/local-maven.gradle '-Ptarget=lib/main.dart' '-Ptarget-platform=android-arm,android-arm64,android-x64' assembleRelease
```

浏览器使用已安装Playwright CLI，路径C:/Users/keeehli/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/@playwright/cli/playwright-cli.js；隔离配置output/stage3C_v1.4/browser.config.json，勿操作用户日常浏览器。先open本地页，再run-code --filename指定脚本；原始日志须保留。当前可直接复跑output/stage3C_v1.4/verify-dual.js、verify-dental.js、verify-brush.js、verify-flutter.js、verify-flutter-brush.js及tools/verify-performance-ui.js。Flutter Web服务node tools/serve-flutter.cjs（4180）；新的Go URL应带唯一查询参数，避免驻留在故障注入页。短屏必须滚动Flutter实际绘制区域，不能依靠DOM自动滚动。

版本化导出node tools/package-preview.cjs；正式离线node tools/export-stage3c-single.cjs offline。二者拒绝覆盖已冻结同名交付，先更新版本；不要重跑历史prepare/apply/finalize脚本来修改当前源码。当前校验工具verify-performance-platform.ps1、verify-performance-export.cjs、inspect-performance-apk.ps1；源码原始文件未改，仍须下轮重新验证。
