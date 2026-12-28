**2026-12-28 · Flutter 家庭版 0.8.0+22** 主工程迁移 20 个网页入口，增加独立模拟模式、牙位聚焦、检测待确认保存和成员对话依据。保留真实 U-Net、Qwen 与家庭库。ARM64 包已签名校验。首屏对照和桌面测试有记录，未完成像素、真机及实物验收。详见 [迁移与验证](docs/NATIVE_PARITY.md)。

**2026-12-28 · Flutter 家庭局域网版 0.7.0+21** 通过 ELF_CERT 选择联网入口，独立家庭库、配对、手选恒牙图像 U-Net 估算、手动计时、成员对话与本机 Qwen。原演示模式仍保留。详见 [家庭版部署和验证](docs/LAN_APP.md)。构建与本机 HTTPS 通过，未在安卓实机或真实牙刷上验证。

2026-12-27 · 独立离线预览 APK 1.0.0 基于 294cc0d。用户选择用独立应用保留网页，正式 Flutter 工程不变。见 [构建与实机检查](app-preview/README.md)。Android 8+，开发签名。APK v2/v3、对齐、资源逐项校验通过。解包后 Chrome 中英文各 20 路由、模拟启停与设备状态、模型与报告截图、刷牙记录重载通过。未做 Android 真机、硬件或真实推理验证。

**2026-12-27 · 白色悬浮球图标** 悬浮球牙齿和计时文字固定白色，运行时线框，非运行时实心，保留原渐变和计时逻辑。

**2026-12-27 · 网页排版** 网页 type1 统一字体、字号、字重、行高、文字颜色及 1.5px 线性界面图标。typography.css 在 profile.css 后加载。页面文案、DOM 结构和业务 JS 不变。

**2026-12-27 · 模拟设备状态** 静态工作台在“模拟刷牙”旁新增电量和连接选择，电脑与手机同步。未连接时电量未知，重新连接恢复原选择。切换状态不改变刷牙计时。

**2026-12-27 · 加深药丸阴影** 首页连接和电量药丸的阴影不透明度从 4% 调至 8%，保持无边框、原尺寸和底色。

**2026-12-27 · 首页药丸无边框** 首页连接与电量药丸去掉边框，保留原底色、尺寸及 0 8px 30px rgba(0,0,0,.04) 阴影。

**2026-12-27 · 首页药丸尺寸与配色** 首页双药丸各缩短 10px，在线底色 #f0faf6，离线浅灰。圆角外沿 1px 淡边框，阴影 0 8px 30px rgba(0,0,0,.04)，阴影绘制在模型区域上方。

**2026-12-27 · 首页状态并排** 首页连接在左、电量在右，靠左同排，间距 8px。两项等宽同高、底色和文字颜色一致，低电量仅圆环变红。

**2026-12-27 · 首页状态药丸** 首页电量和连接使用同高同圆角药丸。电量环桌面 18px、手机 16px，保留充电旋转，低电量药丸变红，断开后两项变灰。

**2026-12-27 · 简化首页牙刷状态** 首页电量环桌面 32px、手机 28px，保留进度、低电量红环、充电旋转和连接药丸。隐藏电量数字、帧号及振动档位。设备详情仍显示电量百分比，服务接口不变。

**2026-12-27 · 首页牙刷状态** 首页模型卡显示双语电量进度环与连接药丸。充电旋转，未充电低于 10% 变红，离线清空电量。设备详情和检测入口共用上报值。静态预览明确标注模拟设备，86% 仅为示例。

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

Pages 工作台只在停止时结算一次。满 30 秒计入当前成员的模拟记录，同步今日刷牙、早晚标记和周月日历。按开始时的本地日期归属，同一时段多次分别计数。两端若选择不同成员，以开始时最近切换成员的可见预览为准，中途换人不会转移记录。浏览器 localStorage 按成员分键保存模拟开始时间和时长，刷新保留，禁用存储时仅本次页面有效。模拟不请求硬件 API，不写入 SQLite。硬件版不加载模拟记录脚本。

# 2026-12-26 · 悬浮球侧边动效

悬浮球按拖动距离用 320–560 毫秒减速贴边，收起用 520 毫秒并淡出，展开用 560 毫秒轻微回弹。拖动可打断，尊重减少动态效果。停振 60 秒和外层统一启停不变。

# 2026-12-26 · 工作台统一模拟刷牙

Pages 工作台顶部的“模拟刷牙”按钮统一控制电脑和手机预览，再点“停止模拟”结束。两端共用起止时间，子页面重载可恢复，刷新整个工作台重置。悬浮球不控制启停，拖动松手自动贴近左右边，停止满 60 秒后缩至侧边。模拟不访问硬件服务或写入日历，硬件版只读。

# 2026-12-26 · 恢复悬浮球原配色

悬浮球恢复 8ad97d4 的冰蓝、薄荷绿和淡紫渐变，恢复减少动态效果设置，保留拖动与就近收边。

# 2026-12-26 · 可拖动绿蓝悬浮球

悬浮球改用薄荷绿和湖蓝渐变，支持鼠标或单指拖动。切页保留位置，刷新复位。停振 60 秒后就近收至左侧或右侧，留 12px 可点开。普通拖动不延迟收边。

# 2026-12-26 · 硬件刷牙计时与水波悬浮球

板卡或网关须在电机实际起振和停振时分别 POST /api/brush/start 和 /api/brush/end，网页按设备和成员读取 /api/brush/state，不跳页。120 秒水位升满后继续计时，停振 60 秒收边。低于 30 秒的原始事件不进入 /api/brush/calendar、今日刷牙和日历。移除手动启动和检测入口。

# 首页牙刷横向旋转 · 2026-12-26

首页 app.js 的 model(true) 启用 data-swipe-only。model-viewer.js 仅响应单指横滑或鼠标左右拖动，纵向滑动留给页面，忽略多指操作，固定模型缩放，不再响应双击复位或键盘操作。设备详情沿用 model() 原交互。

# 牙齿健康页定位光点 · 2026-12-26

网页健康页的 3D 牙模最多显示三个定位点。按覆盖率降序取已观测牙位，同值沿用牙列顺序。统一取前三。仅 1 颗超过 60% 时补 2 颗最高的 ≤60% 牙位。未聚焦时重叠光点适当错开。缺少候选时不补位，null 排除，0 有效。≤60% 使用浅蓝光点（不透明度 58%），同步中英文图例。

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

# 牙齿健康入口与覆盖率历史 · HTML stage6_v1.23 · 2026-12-22

- 移除牙齿健康主页“下一步，轻松一点”，新增进入本地助手的口腔助手卡及近 7 天覆盖率健康历史卡。
- 新增 #coverage：近 30 天覆盖率曲线、首末有效日期百分点差、最多 5 次近期检测与每日数值；复用现有详情入口。
- 保留成员/牙列隔离、0% 与未观测区别、缺测断点；单日显示点，原报告/趋势图表默认行为不变。新增双语、键盘入口与窄屏图表布局。
- 修改前 archive/stage6_v1.22-before-health-history-1797872072787/ 共 410 份逐项 SHA256 回读一致；基线 bcc773c，工作副本 health-history，分支 feat/health-history。更新维护索引与两份交接。
- 本轮 Chrome 独立/并排、桌面/手机/短屏/横屏、成员/双语/空记录/刷新/相邻入口及隔离演示数据验证通过；未见页面错误或 HTTP 失败，保留修改前已有的两类模型弃用警告。截图仅本机。未测真机、Flutter或打印/PDF；未合并、部署或构建 APK。Flutter stage6_v2.0 / 0.6.0+20 不变。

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

# HTML stage6_v1.9 五卡首页验收 · 2026-12-20

- 从 main 的 stage6_v1.4 汇总五次首页迭代。将刷牙和检测操作放进主卡，保留今日刷牙、模式与刷头状态，新增重点护理区域。用墨绿区域名、成人或儿童牙弓和区域峰值替代编号提示。
- [PR #3](https://github.com/Akeeeh/ai-tooth-protection-elf/pull/3) 已创建，目标分支为 `main`。首页提交 [`6762fcc`](https://github.com/Akeeeh/ai-tooth-protection-elf/commit/6762fcce26945b672229133f8b1ec631f991e10c) 已推送并核对远端。
- 用户已验收当前网页。工作台和关于弹层已同步中英文状态，更新脚本缓存标识。开发索引和设计规范已对齐。
- 同步前快照 `archive/stage6_v1.9-before-github-handoff/` 共 408 份回读一致。Chrome 独立和并排、宽窄屏、双语、成员隔离、区域及相邻入口检查通过，详见[项目交接](PROJECT_CONTEXT.md)。Flutter、APK、Release 和线上部署不在此次范围内。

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

# stage6_v2.0 · 2026-12-15 · 原生迁移 / 0.6.0+20

用户确认HTML stage6_v1.4后，迁移原生Mock助手、全站中英/独立语言偏好与DartPDF、统一字体、顶部留白、实心图标、圆角选择菜单和指定文案精简。原生页面由Flutter实现，仅3D区域用WebView。完整基线project_v1.17/496份；修正archive/忽略规则漏报告源码问题，保留原不完整快照。新APK 53871664 bytes / SHA256 17FE18830F5B3B4BE274E655BBF552845F5A7208CE2E73E29792D9C30CD80E78，同证书版本码20。57测试、3定向、19实际Web、75页DartPDF、18APK资产校验通过；无真机验收、无远端推送，详见docs/STAGE6_NATIVE.md。

---

# stage6_v1.4 / project_v1.16 · 2026-12-15 · 实心复位图标与三句文案移除

- 修改前archive/project_v1.15/474份完整文件实际复制/回读SHA256一致。
- typography.css复位SVG/path恢复实心；app.js移除成人模型数量说明、成人按年龄展示标签、首页连接/电量/护理记录说明；相应英文随节点一起移除，儿童说明保留。index.html更新缓存版本；模型、复位事件、业务/资源不改。
- 更新两份PROJECT_CONTEXT、AGENTS、README、预览/Design System/字体/Stage6说明及验证摘要。当前HTMLstage6_v1.4；8组中英双端定向检查、复位点击/儿童说明通过，未重跑整站回归/Flutter/构建。Flutter/APK仍0.5.3+19；当前视觉待确认，交接后停止。

---

# stage6_v1.3 / project_v1.15 · 2026-12-14 · 顶部间距、实心图标、统一下拉列表

- 修改前archive/project_v1.14/429份完整文件实际复制/回读SHA256一致。
- 新增design_preview/care-select.js、ui-refinements.css；更新index.html缓存/加载、typography.css实心图标例外、app.js弹窗焦点过滤。固定桌面16px/手机12px顶部间隔，桌面助手成员卡吸顶；统一所有单选展开菜单并保留原select事件/值，补齐键盘/窄屏与自动滚动定位。
- 新增tools/verify-stage6-ui.js、docs/STAGE6_UI_v1.3.md、用户三图副本及验证摘要；更新README、Design System、字体/预览/Stage6说明、AGENTS和两份上下文。
- 本轮专项49/49、全站双语/助手197/197，JS语法及diff检查通过；桌面/手机/360–430/短屏/横屏实际浏览器验证。未重跑Flutter/gen-l10n/PDF，未构建或发布APK。
- 当前HTMLstage6_v1.3；Flutter/APK仍stage5_v2.3/0.5.3+19，最新视觉待确认，真机未验收。交接后停止。

---

# stage6_v1.2 / project_v1.14 · 2026-12-14 · HTML 复核与通知文字修正

- 用户明确先复核 HTML、暂不迁移 Flutter；修改前 archive/project_v1.13/376 文件完整复制与 SHA256 回读核验。
- design_preview/typography.css 使用既有 --text-on-dark 修复深绿通知条灰字；index.html 仅更新 revision/资源缓存标签。新增本轮验证摘要；更新两份 PROJECT_CONTEXT、AGENTS、README、Stage6/字体/Design System 与预览说明。
- 新执行服务12、主浏览器197、补充14、报告12项全通过；CSS修正后另查中英双端4组通知/布局并补拍儿童回复。550项 ARB 实际 gen-l10n 缺译0；中英浏览器PDF各5页。完整执行先后与局限见 docs/STAGE6.md。
- HTML stage6_v1.2；Flutter仍stage5_v2.3/App0.5.3+19。未迁移原生、构建APK、更新冻结Release或推送；HTML/Design System及真机待验收，更新交接后停止。

---

# project_v1.13 · 2026-12-14 · HTML原型/APK独立下载直链

用户反馈将本机预览链接当作GitHub在线页面。README顶部新增独立HTML ZIP和Android APK下载标题，体验区文件名改为可点直链；本机地址改为代码，补充下载解压/Node启动说明。docs/GITHUB.md同步两个直链，更新两份上下文和AGENTS。改前archive/project_v1.12/374文件SHA核验；远端两个附件均uploaded且SHA/字节与冻结记录一致，ZIP运行资源齐全。仅文档检查，不重跑产品测试；产品和五份Release附件不改，仓库保持私有。

---

# project_v1.12 · 2026-12-14 · GitHub首页介绍与修改导航

按用户要求重写README：功能矩阵/真实截图/预览运行/架构目录/可点击修改入口/数据模型约定/验证与FAQ/许可。旧README原文完整保存docs/history/README_before_project_v1.12.md，新增docs/images/readme/四张Stage7原始截图副本；更新AGENTS和两份PROJECT_CONTEXT。修改前archive/project_v1.11/369文件SHA核验。只检查文档链接、图像、源码路径及格式，不重跑产品测试；业务/模型/依赖与Stage7交付不变，原生Stage6/最新视觉/真机仍未验收。

---

# project_v1.11 · 2026-12-14 · GitHub私有备份

用户选择Akeeeh/ai-tooth-protection-elf私有仓库。改前archive/stage7_v1.0/541文件完整快照SHA回读一致。新增.gitignore缓存/凭据边界、.gitattributes字节保留、docs/GITHUB.md与精简验证JSON；更新README/AGENTS/两份上下文。源码357文件已推送main，保留原Stage0提交和本地master；五份Stage7 Release附件远端SHA256均匹配。本轮业务/模型/依赖未改，未重跑产品测试；原生Stage6及真机验收仍待完成。完整记录docs/verification/github-project_v1.11.json。

---

# stage7_v1.0 · 2026-12-14

修改前archive/project_v1.10/450文件SHA核验。3份测试仅隔离证据输出；新增tools/stage7与docs/STAGE7*.md，更新README/AGENTS/资产清单/两份上下文。产品138份字节未改；HTML560、Node26、Flutter46+浏览器14、PDF75页通过，JDK17离线Debug和Web构建成功，16项APK资产签名核验通过。全站原生英文/Stage6助手/当前字体未迁移，真机/打印分享未验收。交付deliveries/stage7_v1.0/；详见docs/STAGE7.md。

---

# project_v1.10 · 2026-12-14 · 完整14项交接（仅文档）

- 增量更新工作区及工程PROJECT_CONTEXT.md，保留各自全部旧原文；网页仍stage6_v1.1，Flutter/APK仍stage5_v2.3 / 0.5.3+19。
- 核实SDK/Dart、66项实际锁定依赖、HTML/Flutter各17路由、数据/仓储/状态、Stage0–7和历史/当前确认状态；明确正式Flutter l10n仅4项、HTML550项仅独立生成验证，Mock服务与字体未迁移原生。
- 改前archive/stage6_v1.1/442完整文件SHA回读一致；6组模型/许可原件副本一致、GLB32恒牙/0乳牙、运行牙刷57批次/1,538,360三角形、当前APK与9份现存PDF文件检查。
- 区分Stage6字体296项与此前12/197/14/12、Native45/Chrome17等保存证据；本轮不重新跑产品测试/构建/浏览器/PDF生成或真机验证。
- 仅修改两份PROJECT_CONTEXT和本CHANGELOG，新增output/handoff/project_v1.10/审计与完整性证据。HTML/Design System最新待确认，未解决问题与迁移进入条件如实保留，交接后停止。

---

以下为本轮更新前变更记录（完整保留）：

# stage6_v1.1 · 2026-12-14 · 全站字体与字号阶梯

- 统一系统无衬线与英文主标题/品牌衬线、48/24标题、36数据、18区块、14正文/导航、12按钮/辅助、13说明、11底部导航；行高/字重/颜色/1.5px图标全部令牌化。
- design_preview/typography.css集中定义并最后加载；styles/mobile/polished/dental-controls/stage3c/stage4/stage5/stage6.css迁移403处声明，移除打印独立pt字号。index.html/stage3c.html仅字体加载/缓存版本，app.js仅一处内联字重引用变量；文案/结构/业务/模型不变。
- docs/TYPOGRAPHY.md列出档位用途、全部改动文件与关键选择器；同步Design System、README、AGENTS和两份PROJECT_CONTEXT。
- 改前archive/stage6_v1.0/374份完整快照SHA一致；138份Native/模型/当前APK与配置SHA不变。
- Chrome292/292（136组中英双端视口、9类弹窗/流程/报告/工作台）及颜色换行4/4通过；中英实际浏览器PDF各5页。证据output/stage6_v1.1/，不是原生或真机验收。
- 当前网页stage6_v1.1，Flutter仍stage5_v2.3/0.5.3+19；视觉待复核。停止，不自动进入迁移或下一阶段。

---

# stage6_v1.0 · 2026-12-13 · HTML助手与中英国际化

- 新增独立Mock AssistantService/成员隔离异步会话、成人儿童模板、输入/加载/取消/重试/清空；恒显Demo和免责声明。
- 17页、导航、弹窗、提醒、检测全流程、牙位详情及HTML报告中英文；换语言保留成员、连接/模式、历史、草稿/原输入；工作台同步两预览。
- 改动design_preview/app.js/index.html/stage5-view.js，新增assistant-service/view、stage6资源/i18n/CSS、l10n双ARB；更新Design System、README、AGENTS、两份PROJECT_CONTEXT，新增docs/STAGE6.md及相关工具/证据。
- 改前完整存档archive/project_v1.9/，363文件SHA一致；正式Flutter/模型/当前APK138份与基线SHA一致。
- 验证：服务12/12，主浏览器197/197，补充14/14，报告12/12；550资源实际gen-l10n成功/缺译0。中英实际浏览器PDF各5页。工作台语言事件错误经修复和单次传播断言通过；证据output/stage6_v1.0/。
- 状态：本轮HTML/Design System待用户确认。Flutter仍stage5_v2.3/App0.5.3+19，未接原生Stage6或构建新APK；未做真机/系统打印分享。确认后另轮存档迁移，当前更新交接后停止。

---

# project_v1.9 · 2026-12-13 · 完整14项统一交接（仅文档）

- 增量更新工作区/工程PROJECT_CONTEXT.md，保留各自全部旧内容；运行仍HTML/Flutter stage5_v2.3 / App0.5.3+19。
- 实读SDK/Dart、66锁定依赖、17路由、当前数据/状态/仓储、两端截图不同持久化边界、模型/许可证与测试记录；区分历史设计确认、当前2.3待视觉复核、开发检查与真机未验收，纠正旧未迁移/固定日期等历史状态在当前的解释。
- 修改前archive/stage5_v2.3/356完整文件SHA回读；六源副本一致、可选GLB32恒牙/0乳牙、运行牙刷57批次/1,538,360三角形、当前APK与5PDF哈希匹配。
- 只读审计证据output/handoff/project_v1.9/evidence.json与verification.json；不重跑45Flutter/17浏览器/构建或75页PDF，不更改源码、模型、依赖或冻结交付。更新后停止。


---

以下为本轮更新前交接原文（完整保留，历史按各自日期/标签解释）：

# stage5_v2.3 · 2026-12-13 · 五按钮同排/柔影/按压 / App0.5.3+19

- Flutter合并DentalActionRow，五操作一行，四44px圆钮/22px图形+查看截图文字钮，4/8px间距，统一柔影和0.95按压，兼容减少动效。HTML同步五按钮，新增适应尺寸与按成员/牙列/记录隔离的会话截图查看，明确刷新清除，不冒称业务记录或永久保存。
- 修改UI/health、HTML/CSS/适配脚本、版本及发布白名单/元数据；扩充原有测试，原模型/检测/报告/依赖不改。
- 45Flutter、17浏览器检查通过，analyze无问题、Release成功，16资产/同签名/下载SHA通过；未真机测试。
- 修改前archive/stage5_v2.2/337完整文件SHA核验；最终deliveries/stage5_v2.3/，SHA256 4186B1A041A261D1D7849B15D56112FE8CB717B19AE1B3E342F366E764AD5334。更新交接后停止。


---

以下为此前交接原文（完整保留）：

# stage5_v2.2 · 2026-12-13 · 适应尺寸SVG与查看截图文案 / 0.5.2+18

- 使用用户指定fit.svg，22px居中/44px圆钮，保留适应尺寸Tooltip及resize功能；“查看已保存截图”改为“查看截图”。共享Flutter Android/Web展示组件，HTML工作台同步下载/资源元数据；无业务或模型改动。
- 更新UI/health/version/assets、现有按钮/布局回归、独立SVG导入/发布验证工具与交接。44测试通过、analyze无问题、Release成功、16资产/同签名/实际下载SHA通过；未真机测试。
- 修改前archive/stage5_v2.1/336文件SHA回读；最终deliveries/stage5_v2.2/只读，SHA256 9F2055DCAA554FB23C9C394DF0EFFEFA07CCC9783BCEF495C2465B0424D11F5A。旧包不覆盖。


---

以下为此前版本原文（完整保留）：

# stage5_v2.1 · 2026-12-11 · 成员与历史详情边界补丁 / App0.5.1+17

- 修改scan_session/report_page/health_page：任意页面切成员清旧草稿，报告手动选择跟随全局成员并作废旧任务；牙列不明详情保留原数值/未知与0，模型保持未观测。
- 新增3边界测试，最终44通过、静态分析无问题、Release成功；版本/同签名/15资产及网页实际下载验证通过。PDF/相机/字体未改，沿用本轮11采集与75页PDF证据，最终测试仍生成实际PDF。无连接设备，系统对话框与性能未实测。
- 修改版本/pubspec/local配置、共享发布JSON和网页下载白名单，新增独立补丁验收/发布/完整性工具；更新两上下文、AGENTS/README、迁移说明，原文保留。
- 修改前archive/stage5_v2.0/441完整文件SHA核验，初始baseline archive/project_v1.8/320；旧0.5.0 APK保留。最终deliveries/stage5_v2.1/，SHA256 0F8CE5D8BC9A036DD26F7A4BD88881638E09E05D1D28003311AF7E0636DCC3A0。本轮完成后停止。


---

以下为此前版本原文，完整保留；当前状态以上文为准：

# stage5_v2.0 · 2026-12-11 · 已确认网页迁移到Flutter APK0.5.0+16

- 用户明确确认stage5_v1.3 HTML/Design System并授权APK更新；本轮补齐检测六步/草稿/显式保存及原生档案、7/30/90日fl_chart趋势、残留牙位/演示分档。统一12/24阈值、当前日历窗口、元数据与schema3兼容旧记录；原模型不改。
- pdf3.11.1+printing5.13.4、离线中文字体/OFL、实时三视角/记录匹配/重试/资源释放，客观中英文报告、预览/分享保存/打印入口；不接真实硬件/检测/AI。
- 修改lib/data、flows/health/home/models/archive、record_charts/main/build_info、pubspec与生成插件配置；新增报告相机脚本/字体许可/回归fixture与测试、验证/发布工具。网页仅下载入口/确认状态/共享版本元数据同步。更新上下文/AGENTS/README/STAGE5与新增STAGE5_NATIVE。
- 41项Flutter测试通过、analyze无问题、最终Release3m12s；11/11模型采集、5PDF75页验证、15资产SHA、签名/版本、真实浏览器下载及双端尺寸通过。系统分享测试为明确替身；无连接设备，未实装或验证物理打印。
- 修改前archive/project_v1.8/320文件SHA回读；新交付deliveries/stage5_v2.0/不可覆盖，SHA256 1B071F45C054FE7C7B35DC0955304C90A4BDDD315A956225A3B42C09C05C08CE。证据output/stage5_v2.0/summary.json。本轮结束，不自动进入下一阶段。


---

以下为此前交接原文，完整保留供版本追溯；当前状态以上文为准：

# project_v1.8 · 2026-12-10 · 统一14项完整交接（仅文档）

- 增量更新工程与工作区PROJECT_CONTEXT.md，完整保留旧内容；运行仍HTML/UI stage5_v1.3、App0.4.2+15、报告v1.1。
- 实读源码/17路由/48依赖、SDK3.24.5/Dart3.5.4、Stage1A-2历史确认与视觉复核；分清Stage4/5 HTML完成与Flutter未迁移、最新视觉/真机待确认。
- 直接读取两指定原资源目录，六组单文件/模型/许可原件与副本SHA一致；解析可选GLB为32恒牙/0乳牙，运行牙刷57 primitives/1,538,360三角形，APK/PDF文件核对通过。
- 记录Flutter固定日期/未来筛选及20/50分档与HTML12/24差异，保留未知与0、Demo/真实功能、许可与手机性能边界，不修业务。
- 修改前archive/stage5_v1.3/317份文件SHA回读核验；新增output/handoff/project_v1.8/{audit.cjs,evidence.json,update-context.cjs,verification.json}。本轮只做只读审计和文档，不重新运行产品测试或构建；完成后停止。

---

# stage5_v1.3 · 2026-12-10交接（12-09实现/构建）· 网页/APK模型按钮同步

- 修改前archive/stage5_v1.2/281文件SHA核验，包含旧APK。旧交付保留。
- 新截图SVG替换旧相机；三图22px、圆钮44px，按实际边界居中。网页与Flutter使用相同SVG路径；Flutter新增CustomPaint/无障碍按钮，保留截图/清除/恢复动作。
- 网页app.js/index/dental-controls/serve更新及APK下载白名单；Flutterapp_theme/build_info/health_page、pubspec及SDK生成配置更新；新增assets/icons/dental、生成工具、APK封存脚本、尺寸/语义测试。
- HTML20/20，Flutter analyze无问题/28测试通过，Android Release成功。0.4.2+15 APK版本/原签名和12资源SHA校验通过；真实浏览器下载与冻结APK一致。
- 新交付deliveries/stage5_v1.3/AI-Tooth-Elf-stage5_v1.3-release.apk（43,292,311bytes）；对应网页stage5_v1.3，SHA BF44AD938A93B4C5C1AD52B13DD1369FC4F62A8DEE15EB89147C9015D98C32FE。本轮同步范围为三枚模型操作按钮，报告v1.1/Stage4–5其余Flutter业务仍按旧交接，未真机安装。
- 缺失工具链恢复到output/toolchain与output/pub-cache，SDK官方SHA通过；包版本未升，lock仅补四条hash。当前服务4221，工作台提供下载。证据output/stage5_v1.3/。

---

以下为历史记录；当前状态以上文为准。

# stage5_v1.2 · 2026-12-09 · 牙齿模型操作图标

- 修改前archive/stage5_v1.1/完整冻结316份文件并校验，含网页/模型/四份报告及验证材料。
- app.js将截图预览/清除当前显示/恢复记录换为相机/用户清空/用户恢复SVG；保留事件、aria-label/title和键盘操作。新增assets/icons/dental三SVG；相机按图1 PNG轮廓重绘，另外两SVG保留原始路径与源文件字节。
- dental-controls.css统一44px按钮/28px图形及窄屏换行；index.html更新网页版本。更新两份上下文、AGENTS、Design System/README、资产清单与阶段文档；图1参考和来源说明在docs/sources/stage5_v1.2/。
- 浏览器18/18通过，覆盖真实模型截图/清除/恢复与健康/详情/结果/成人儿童/六视口。证据output/stage5_v1.2/与output/playwright/stage5_v1.2/。
- 报告源码/既有PDF保持v1.1，模型/Bridge与Flutter/依赖未改，未构建APK或进入后续阶段。

---

以下为历史记录；当前状态以上文为准。

# stage5_v1.1 · 2026-12-09 · 报告三视角模型截图

- 先存档archive/stage5_v1.0/：网页/模型/报告/验证材料与工作区上下文共305文件，回读SHA一致。
- 报告新增正前、左前60°、右前60°三张模型PNG，使用所选范围最新记录的同一份数据；标记记录来源、教学示意与未观测边界。手机纵排、桌面/PDF三列。
- 新增design_preview/report-dental-snapshots.js；修改app.js/index.html/stage5-view.js/stage5.css。临时独立模型、精确相机、同步capture、PNG解码、加载/失败重试、成员切换取消、GPU释放与有限缓存。
- 新增tools/verify-stage5-v1.1-{browser.js,workbench.js,pdf.py,scope.cjs}；更新两份PROJECT_CONTEXT、AGENTS、Design System、README、资产清单和本阶段文档。
- 浏览器34/34、双端工作台5/5。中/英各5页、儿童4页、压力10页PDF均含3张960×720模型图；24页渲染复核。证据output/stage5_v1.1/及output/playwright/stage5_v1.1/。旧PDF/原模型/Flutter依赖与业务保持不变。
- 本轮停止在HTML报告修订，Flutter仍0.4.1+14，无新版APK或后续阶段。

---

以下为历史记录；当前状态以上文为准。

# stage5_v1.0 · 2026-12-09 · HTML健康档案、趋势与客观PDF样例

- 修改design_preview/app.js、index.html；新增stage5-data.js、stage5-view.js、stage5.css：倒序档案/有效观测/演示分档/重点牙位，7/30/90日断点趋势、高频残留分母与分档变化；中英文完整客观报告，成员/范围继承及浏览器打印。
- 新增tools/verify-stage5-{data.cjs,browser.js,pdf.py,scope.cjs}、docs/STAGE5.md；更新两份PROJECT_CONTEXT、AGENTS、Design System、预览README与资产清单。
- 数据12/12，浏览器40/40，三页六视口、真实双尺寸、成员隔离与记录3D重放通过。中英文PDF各5页，50条压力报告10页；全20页渲染/文本/字体/表格图表/跨页复核通过。证据output/stage5_v1.0/与output/playwright/stage5_v1.0/。
- 修改前原快照archive/project_v1.6/保留；终检补全遗漏的未修改Flutter档案目录，完整基线archive/project_v1.7/（307工程文件+工作区上下文）。详见其ARCHIVE_MANIFEST；新Stage5未写回旧档。
- 当前仅HTML待视觉确认；Flutter仍stage3D_v1.1/0.4.1+14，未用fl_chart/pdf/printing；未构建/真机测试或进入Stage6。Stage5整体未完成。

---

以下为历史记录；当前状态以上文为准。

# project_v1.6 · 2026-12-09 · 仅文档完整交接

- 增量补齐工作区与工程PROJECT_CONTEXT.md的14项当前交接，完整保留历史。运行版仍HTML stage4_v1.0 / Flutter stage3D_v1.1 / App0.4.1+14。
- 实查SDK/锁定依赖、路由/状态/仓储、资源与许可，六对原件/副本SHA一致，GLB结构可读；区分成人文件乳牙隐藏与当前独立20乳牙方案。
- 读取Stage4数据8/8、主流程27/27、边界5/5及双端布局证据，不重跑产品测试/构建。登记HTML12/24与Flutter20/50演示分档及记录字段差异、目标手机/新视觉待确认；实际可选GLB仅32恒牙节点，无乳牙节点。
- 修改前完整存档archive/stage4_v1.0/：273工程及证据文件+工作区上下文，回读SHA核验；本轮证据output/handoff/project_v1.6/{evidence,verification}.json。
- 本轮仅更新两份上下文和CHANGELOG、新增文档核对证据，不改业务/模型/依赖/旧交付；交接后停止。

---

# stage4_v1.0 · 2026-12-09 · HTML刷牙与检测演示闭环

- 修改 design_preview/app.js、index.html；新增stage4-data.js、stage4.css：刷牙计时/清洁进度、六步检测、Mock草稿、3D与牙位详情、显式保存、刷新后成员档案查看，失败重试与取消隔离。
- 新记录保留全部指定字段，区分null与0，分档与均值仅基于已观测数据。档案/报告日期范围使用实际当前日期，不改历史样例日期。
- 更新两份PROJECT_CONTEXT、AGENTS、design_preview/README、docs/3d_asset_inventory；新增docs/STAGE4、tools/verify-stage4-{data,browser,edges}及本轮实现/整理脚本。
- 数据8/8、浏览器27/27、边界5/5通过；六尺寸布局及双预览内部尺寸通过。未捕获JS错误0；既有Three.js弃用警告保留。原生/Flutter未测未构建。
- 修改前完整快照archive/project_v1.5/，242文件+根上下文SHA回读；当前stage4_v1.0仅HTML，待用户确认后迁移Flutter。

---
以下为历史记录，当前状态以上文为准。

# project_v1.5 · 2026-12-06 · 仅文档交接

- 增量补齐工作区及工程两份PROJECT_CONTEXT.md全部14项，保留历史原文；运行标签仍stage3D_v1.1/App0.4.1+14，HTML/APK/ZIP不重建。
- 核对Flutter3.24.5/Dart3.5.4及锁定依赖，区分历史stage1A-2_v1.5确认/Stage1B授权与最新待用户视觉验收。明确Stage2及4–7未正式完成，已有Demo UI不算真实业务。
- 记录17路由/逐页历史视觉复核、数据/仓储/状态、两套原资源绝对路径/副本/API/GLB备选/完整许可、Stage3D_v1.1实际命令及已有测试结果；本轮只文件/证据核对，不冒充新产品测试。
- 修改前完整存档archive/stage3D_v1.1/，238文件回读/SHA核验；本轮验证output/handoff/project_v1.5/{evidence,verification}.json。
- 当前两套原资源可读取、三份交付哈希一致；无连接设备/AVD，手机/iOS/最新视觉仍待验收。交接后停止，不进入下一阶段。

---

# stage3D_v1.1 · 2026-12-06 · Flutter0.4.1+14

- 修复APK牙刷加载：Native兼容探测不再抢占模型canvas为WebGL2，真实牙刷WebGL1渲染器在GLB加载后正常初始化；牙刷GLB及外观不改。额外为牙刷消息设置/校验加载channel，拒绝过期批次。
- 按用户新要求：<12岁自动乳牙、>=12岁自动恒牙，移除健康页选择控件，忽略旧偏好；历史记录/截图不按年龄改写，教学/混合牙列边界保留。
- HTML/Flutter同步。分享清单和离线导出器包含双牙列及完整许可。单文件HTML、ZIP、APK为本轮正式交付，见docs/STAGE3D_v1.1.md。
- 修改：lib/{data/models,features/models/model_bridge,features/models/model_surface_native,features/health/health_page,app/build_info}.dart、pubspec.yaml、android/local.properties、design_preview/{app,index,dental-viewer}、打包/导出/验证工具、回归测试和交接文档。
- 实测：Flutter27项/analyze通过，Web/Release成功；冲突复现2、新探针GPU7、HTML/离线24、Flutter Web14、独立包5、ZIP29、APK8项通过；移动设备/iOS未执行。
- 修改前存档archive/stage3D_v1.0/：230文件逐一读取/SHA验证。正式APK 43265945bytes，SHA256 81CE27C528E0E2DA274C6384A29935486301C9D4482E92FA7DD7C174CC4633DD，签名与前包一致；未进行设备覆盖安装。
- 停止：stage3D_v1.1开发侧交付，待用户手机/视觉复验，不进入Stage4。

---
# stage3D_v1.0 · 2026-12-06 · Flutter0.4.0+13

- 在既有HTML/Flutter健康页接入约3岁20乳牙与32恒牙，按成员保存展示偏好，明确不支持混合牙列，不按年龄推断。
- DetectionRecord增加牙列与审慎旧记录迁移；记录/快照/PNG按成员、牙列、记录隔离，保留未观测与0。复用CareBridge并校验primary元数据/FDI/coverage，取消超时与旧回调，释放场景。
- 保留原始模型字节；实际打包完整DentalVista/Three.js许可，在模型卡片与关于页离线查看，补齐Web启动预读及许可弹窗根导航回归。
- 修改文件：lib/data/{models,mock_repository,dental_capture_repository,dentition_preferences}.dart、lib/features/{health,models,settings}/相关组件、lib/main.dart、lib/ui/app_shell.dart、BuildInfo、pubspec.yaml、android/local.properties、assets/web/dental/care-bridge.js、新乳牙HTML与Three.js许可、design_preview/{app,dental-viewer,index,serve}、测试/核验工具与正式交接。完整变化清单见output/stage3D_v1.0/changed-baseline-files.json。
- 验证：analyze无问题，Flutter23测试通过，HTML38/38、Flutter Web23/23、Bridge生命周期6/6；Web/Android Release成功，APK版本/签名与5项资源SHA通过。保留Three.js/字体及隔离浏览器警告。原生设备与iOS未执行，Mate70/视觉待验收。
- 修改前存档：archive/stage3C_v1.4/（216份），生成Android配置另存archive/shared_v1.0/（1份），全部SHA核对。旧存档和交付不覆盖。
- 正式交付：deliveries/stage3D_v1.0/AI-Tooth-Elf-stage3D_v1.0-release-verified.apk，43271967bytes，SHA-256 B0554E83C4CEFF640DD52A1C445873ABFDC145FD808118461B67258632C764B7。同目录初始-release.apk仅为候选保留。交接完成后停止，Stage4未开始。

---
以下为历史变更记录：

# stage3C_v1.4 · 2026-12-06

- 修改前：archive/stage3C_v1.3/（256完整项目文件+导航，逐文件SHA及独立ZIP）。
- UI：lib/app/app_router.dart、lib/ui/page_transition.dart、components.dart改为不透明底色+左右滑入，默认关闭卡片模糊；HTML interaction-motion.js去页面opacity。
- 模型：新增tools/build-brush-runtime.cjs与assembled-runtime.glb；两份viewer.js、native资源宿主、pubspec资源路径同步，483→57批次、资源81→52MB；原GLB/外部目录不改。
- 图标：用户SVG副本/标准化SVG、import-reset-vector.cjs、reset_icon.dart、health_page.dart、app.js/dental-controls.css；同填充路径替换旧弧线，28px图形居中于48px按钮。
- 版本：BuildInfo/index.html/pubspec/android local.properties同步stage3C_v1.4/0.3.5+12。
- 交付工具：package-preview.cjs、export-stage3c-single.cjs及本轮验证/像素/基线工具；首次单文件旧文件名校验错误已修正，失败候选只读保留，正式为-offline.html。
- 文档：重整两级PROJECT_CONTEXT、AGENTS、README为独立接续；更新Stage3C、Design System、3D清单、工作流、性能问题与安卓验收，保留用户截图。
- 验证：最终分析无问题/17测试、Flutter Web93+牙刷45、HTML牙刷56+SVG/过渡5、三形式各320+83、像素2、完整性594/12与APK538，Web和Release构建通过。Mate70原生体验/性能未复验，不宣称问题已正式关闭。
- 正式交付哈希与证据：output/stage3C_v1.4/summary.json。本轮交接后停止。

---

# 模型按钮与手机反馈 · stage3C_v1.3 · 2026-12-06

修改文件：design_preview/app.js、index.html、dental-controls.css、DESIGN_SYSTEM.md；lib/features/health/health_page.dart、lib/app/app_theme.dart、build_info.dart；pubspec.yaml、android/local.properties；test/app_smoke_test.dart；新增单复位检查/交付工具，docs/ANDROID_PERFORMANCE_ISSUES.md、ANDROID_ACCEPTANCE_stage3C_v1.3.md；更新两级PROJECT_CONTEXT、资源清单、Stage3C/README/AGENTS及工作流。

删除牙齿左右/缩放按钮、复位移至框内右上角，统一HTML/Flutter与分享交付，版本0.3.4+11；记录Mate70/HarmonyOS4.3.0用户加载卡顿及切页重影，P1未解决，建议先处理基础问题。未改性能机制或原始资源。测试：15项、Web93、三种HTML各320+83、Release成功、完整性540/12及APK484；目标机本版未测。修改前archive/stage3C_v1.2/及archives/stage3C_v1.2-before-stage3C_v1.3.zip。新APK/ZIP/单文件详见output/stage3C_v1.3/summary.json。

---

# 安卓验收包 · stage3C_v1.2 · 2026-12-06

- 修改前archive/stage3C_v1.1/，217项目文件+工作区导航逐项核验，独立ZIP57,931,047bytes；旧目录/交付未覆盖。
- lib/features/health/health_page.dart对齐网页区域/相机工具→模型→张口/截图顺序及完整下拉牙位元数据；model_bridge.dart增加左右旋转/选牙及复位偏好；app_theme.dart/brand_mark.dart沿用令牌补尺寸与线性图标。原单文件/Shader/数据/许可不变。
- 新lib/app/build_info.dart统一stage3C_v1.2/0.3.3+10/HTML基线v1.1；pubspec、启动/登录、设置About、本机local.properties同步版本。新增视图偏好门控测试，保留17页回归。
- network_security_config.xml明确本地domain includeSubdomains=false，proguard-rules.pro保留JavascriptInterface方法；按真实DEX核对优化后入口。Release/AOT/R8/lintVital通过，未跳过检查或改插件缓存。补齐官方固定Maven构建缓存并记录来源/hash。
- 最终文件deliveries/stage3C_v1.2/AI-Tooth-Elf-stage3C_v1.2-release.apk，44,265,123bytes；签名v1/v2、旧包同证书、三ABI及所有模型/许可校验通过；15测试/浏览器83+专项11/460完整性。首次候选包保留，最终以release.apk为准。
- 更新两级交接、AGENTS、README、资源清单、STAGE3C和安卓验收清单。网页仍v1.1，本轮未改分享交付；真机待测，更新后停止。

---

# 完整平台 · stage3C_v1.1 · 2026-12-06

- 修改前archive/stage3C_v1.0/（211项目文件+工作区导航、清单/SHA及独立ZIP），已验证可读，历史未改。
- design_preview/dental-viewer.js改为加载原单文件+共用care-bridge.js及__lite；app.js同时接入牙齿健康/历史详情，元数据详情/截图弹窗、原5个圆按钮/区域/张口/复位保留；index版本统一v1.1，dental-controls.css补截图行。固定Demo与成人32/儿童2D不变，业务0–100边界转换及无记录null保留。
- 更新verify-dual.js针对真实__lite快照的版本/数据断言，新增tools/verify-platform-dental-lite.js；旧GLB专项保留为历史，不伪造兼容API。资源说明/平台阶段/旧GLB待接入文案同步。
- package-preview.cjs改为只带当前牙齿HTML/适配脚本/许可；build-single-html.cjs添加Stage3C分支并由export-stage3c-single.cjs生成新离线整个平台。新ZIP22,887,688bytes、单文件109,077,807bytes；不覆盖旧交付。新增导出/ZIP核验与本轮验证证据。
- 实际：活动/分享包/单文件各320/320，模型各73/73；完整性504/504、导出12/12、JS语法通过。Flutter/依赖/APK未改，本轮未运行Dart测试或设备验收。
- 同步两级交接、AGENTS、README、资源清单、STAGE3C及分享/版本工作流。视觉与实机仍待验收，更新交接后停止。

---

# Stage 3C · stage3C_v1.0 · 2026-12-06

- 修改前完整快照archive/project_v1.4/（159项目源文件+工作区导航、MANIFEST/SHA清单），独立ZIP archives/project_v1.4-before-stage3C_v1.0.zip；历史只读保留。
- 新增HTML专项stage3c.html/.css/.js与共用care-bridge.js，支持真实电脑/手机/并排预览；serve.cjs仅增加本地dental资产白名单。原始HTML与旧全站/分享交付不变。
- model_bridge.dart统一ready门控/区域张口恢复/单位校验/不支持牙位/完整选牙及截图身份；native/web surfaces注入共用适配层，原生使用真实插件手势API与重载恢复。health_page.dart保存/重读截图、显示牙名与编号、清除/重载入口及儿童全未知提示。
- models.dart增加严格覆盖校验、观测状态与模拟分档；mock_repository.dart新增串行保存与成员牙列校验；demo_store条件实现可命名；新增dental_capture_repository.dart按成员/记录/时间保存PNG。新增stage3c_data_test.dart并扩展FixtureRepository接口，保留既有测试。
- pubspec版本0.3.2+9，app_shell显示Stage3C；本机android/local.properties修正SDK/版本（被Git忽略）。更新两级交接、AGENTS、README、资源清单与Stage3C说明，新增验证/交付证据。无新依赖、真实业务服务或模型源码修改。
- 本轮验证：HTML36/36、Flutter分析通过/14测试、Web构建、浏览器83/83及专项7/7；JDK17离线APK编译成功/三ABI及资产/许可核验，完整性332/332。首次JDK25失败、测试定位/异步与预览边框问题及原始日志保留。
- 新交付deliveries/stage3C_v1.0/AI-Tooth-Elf-stage3C_v1.0-debug.apk，111,662,261 bytes。现代Android原生/真机/GPU/FPS/内存仍待验收；交接后停止。

---

# project_v1.4 · 2026-12-05 · 14项当前事实交接

- 本轮仅增量补齐PROJECT_CONTEXT.md的14项：目标/阶段、时间、SDK与实际依赖、最新HTML状态/双尺寸、确认与待确认、Stage0–7、17页路由/组件/Design System、数据/状态、Mock/真实边界、两套资源/许可/API、3D验证、实际命令/未执行、已知问题与下一步门槛；保留全部历史正文。
- 修改前archive/stage3B_v1.1/，360文件复制、读取与SHA-256一致；独立ZIP archives/stage3B_v1.1-before-project_v1.4.zip（169,995,527 bytes）及.sha256。旧存档只读。
- 既有文件只改项目交接/本CHANGELOG/上级工作区交接；新增output/handoff/project_v1.4/审计脚本、模板、JSON和核对说明。HTML仍stage3B_v1.1，Flutter仍0.3.1+8；运行代码/依赖/资产/数据/交付不改。
- 核对SDK Flutter3.24.5/Dart3.5.4、pubspec.lock、指定F盘牙齿/E盘牙刷原件与副本、GLB结构/19部件、当前三种交付哈希及各版本既有测试证据。v1.1的三份320/320、四形态51/51与Web构建属于已执行历史报告，本轮未重跑；本轮结果是文件/记录核验。
- 如实保留牙齿复位失败、现代Android原生/实机/最新视觉/分发许可未验收；记录Android旧生成版本值和儿童存在但全未知记录时最高参数可能显示0%的源码边界，后者未新增运行复现。本轮不修业务，不视为新阶段授权，交接完成后停止。

---

# stage3B_v1.1 · 2026-12-05 · 牙刷下移与底座中心对齐

- 修改前archive/stage3B_v1.0/，374文件复制/读取/SHA-256一致；独立ZIP archives/stage3B_v1.0-before-stage3B_v1.1.zip（170,441,853 bytes）及.sha256。历史交付不覆盖。
- design_preview/model-viewer.js与assets/web/toothbrush/viewer.js：以真实GLB“19_”感应底座几何边界中心锚定发光椭圆DOM中心，替代固定向上偏移；旋转/缩放/复位均保持对齐，倒影线同步。
- 入口及牙齿iframe资源revision升stage3B_v1.1，pubspec仅版本0.3.1+8；公开专项脚本版本同步，新增像素对齐检查及证据。更新README/Design System/Stage3B说明/AGENTS/两级交接；无Dart业务、模型几何、牙齿、Demo数据或依赖变更。
- 活动/分享包/离线HTML各320/320；活动/包/离线/Flutter Web对齐专项各51/51；Flutter Web构建成功。保留浏览器临时网络暂停/会话关闭的首次日志；未重跑Dart分析/Widget测试、未构建APK或验收真机。
- 新交付AI-Tooth-Elf-stage3B_v1.1.zip（29,780,389 bytes）与-single.html（122,284,446 bytes），详情output/stage3B_v1.1/README.md。交接后停Stage3B待用户查看。

---

# stage3B_v1.0 · 2026-12-05 · 首页牙刷3D集成

- 修改前存档archive/stage3A_v1.0/，424文件逐项复制/读取/SHA-256一致；独立ZIP archives/stage3A_v1.0-before-stage3B_v1.0.zip（177,711,456 bytes）及.sha256。含全部运行源代码/配置/模型/许可、当前清单/证据、上版分享交付，原始资源不动。
- 新增lib/features/home/toothbrush_hero_3d.dart独立组件；首页/既有设备展示接入，沿用原视觉与Demo信息。Flutter应用版本0.3.0+7，阶段标记Stage3B；没有新增业务或依赖。
- 同步design_preview/model-viewer.js和assets/web/toothbrush/viewer.js：滚轮/双指/加减号缩放0.8–1.15，双击/双点/Home完整复位，清理Pointer及新增监听，真实483图元和默认直立/光环/倒影保留。
- model_bridge.dart及时传递牙刷加载error；model_surface_web.dart为牙刷错误态添加同色占位，避免宿主与iframe文案叠加；共享消息门控保留。未修改牙齿模型、数据结构、Mock记录或原件。
- HTML入口及牙齿iframe缓存版本同步stage3B_v1.0，About/分享版本信息与单文件标题跟随新版本。新增tools/verify-toothbrush-hero.js及本轮证据/正式交付docs/STAGE3B.md，更新规范/README/资源清单后续状态/AGENTS/交接。
- 活动页、分享包、离线HTML各320/320；牙刷专项56/56、56/56、54/54；最终Flutter分析无问题、10/10测试、Web构建成功、牙刷专项45/45；动效39/39、JS统计32/32、ZIP29/29载荷一致。保留初次测试环境/定位失败日志及既有字体提示，详见证据README。
- 新交付deliveries/AI-Tooth-Elf-stage3B_v1.0.zip（29,780,107 bytes）及-single.html（122,282,883 bytes）。旧交付保留，未构建/安装APK、未公开发布。现代Android原生JS通道/真机GPU/触控/FPS、iOS及最终视觉待验收；交接后停止，不进入下一阶段。

---

# stage3A_v1.0 · 2026-12-05 · 3D资源盘点与现有接入验证

- 修改前存档：`archive/project_v1.3/`，155文件逐项复制、读取、SHA-256一致；保留原目录结构、运行资产、源码/配置/文档及工作区导航。旧存档与交付保持不动。
- 新增 `docs/3d_asset_inventory.md`、`third_party_licenses/DentalVista_LICENSE.txt` 和 `output/playwright/stage3A_v1.0/` 验证脚本/JSON/原始日志/截图；更新两个PROJECT_CONTEXT.md、AGENTS.md、assets/licenses/THIRD_PARTY.md和本CHANGELOG。
- 实际确认指定F盘牙齿资源及E盘牙刷资源可访问；牙齿756,034 bytes单文件/内联module/程序化几何，五组原件/副本哈希一致。pubspec已有声明，未重复覆盖相同资源或修改依赖。
- 本轮牙齿离线file://、WebGL、区域/张口/选牙/局部#a32178菌斑/同步PNG/画布尺寸等30/31通过；旋转后相机精确复位有阻尼残留，延时复核仍失败，保留两类Three.js弃用警告。原始资源与压缩产物未修改。
- Flutter既有Bridge测试2/2；当前源码Web构建成功（保留CupertinoIcons字体提示），Chrome集成8/8。牙刷17/17盘点断言：原工作台离线旋转/缩放/复位正常，App旋转/Home复位/四尺寸/失败降级正常，但App查看器未实现缩放，断言数不代表全部功能具备。
- 可选牙齿GLB结构174节点/138网格，实际仅32个成人牙节点，未发现t51…t85；继续作为备选，不替代单文件WebView主方案。保留MIT版权/教学非临床声明及原运行许可路径。
- 运行HTML仍stage1A-2_v1.10，Flutter仍stage1B_v1.4 / 0.2.4+6；未改运行页面、模型源码、Demo数据或真实服务。本轮未做现代Android原生Bridge/真机GPU/触摸、iOS、APK构建安装或17页HTML全回归；清单交付后停止，待用户确认，不进入下一阶段。

---

# project_v1.3 · 2026-12-05 · 14项统一交接更新

- 本次仅增量更新PROJECT_CONTEXT.md、CHANGELOG.md及工作区上一级交接，新增output/handoff/project_v1.3/底稿/文件核对脚本/JSON；保留所有历史正文。
- 修改前完整快照archive/stage1A-2_v1.10/，379文件逐项复制、读取与SHA-256通过，含当前交付/证据；独立ZIP archives/stage1A-2_v1.10-before-project_v1.3.zip及校验，旧存档不复用。
- 逐项记录目标/授权与阶段、更新时间、实际Flutter3.24.5/Dart3.5.4/锁依赖、17页两尺寸及视觉待验收、Design System/动效、JS/Dart模型与Mock/保存关系、两套3D资源/API/许可、真实证据与限制、下一步门槛。
- 原始牙齿单文件/源码与牙刷目录本次可读；5组源/副本哈希一致，递归确认19个牙刷部件GLB；兼容构建历史日志名核正为gradle-emulator-build.log。当前资源不存在旧记录所述的指定牙齿主入口缺失问题。
- HTML运行版仍stage1A-2_v1.10，Flutter仍stage1B_v1.4 / 0.2.4+6；本次未修改源码/资源/依赖/交付，未重跑浏览器/Flutter/设备测试。v1.10三种交付既有320/39/27/32及完整性489、历史Flutter64/8/10均为证据复核，不是本次新增运行结果。
- 当前原型/Design System和逐页视觉待用户确认；历史v1.5曾确认不等于最新动效获验收。文件/哈希复核见output/handoff/project_v1.3/verification.json，完成交接后停止，不推进阶段。

---

# stage1A-2_v1.10 · 2026-12-05 · 用户交互动效

- 先完整存档archive/stage1A-2_v1.9/，349文件逐项读取/SHA-256一致，含当前交付与证据；另有archives/stage1A-2_v1.9-before-motion.zip与哈希，旧历史不覆盖。
- 新增design_preview/interaction-motion.js/.css：列表200ms展开收起和中途反向、页面220ms方向轻滑、成员/趋势刷新、弹层入退场及焦点恢复、列表悬停/按压反馈。紧凑布局主页面支持左右轻扫，保护纵向滚动、模型与表单操作；修复与Chrome原生历史返回手势的冲突。支持运行时减少动效和无WAAPI降级。
- app.js接入动效；index.html及局部牙齿入口同步版本；两份导出工具纳入JS和第八层CSS。新增verify-motion.js；既有布局/文案专项在原断言前等待有限动画稳定。更新交接、AGENTS、两份README、Design System、视觉评审、分享说明和验证索引。
- 活动/独立包/离线file://单文件各自320/320双形态、39/39动效、27/27文案显示、32/32可空统计，全部failed=0。ZIP29条目一致，完整性489/489；证据见本版索引。保留初轮测试起点/初态问题和真实历史手势冲突诊断记录。
- 新交付deliveries/AI-Tooth-Elf-stage1A-2_v1.10.zip和-single.html及校验。固定Demo、原模型及七层原视觉CSS未改，Flutter未改/未运行；仍停Stage1A-2待视觉验收，真机/Safari/移动GPU未验收。

---

# stage1A-2_v1.9 · 2026-12-05 · 原型遗留修复

- 修改前完整快照archive/project_v1.2/（196文件逐项读取/SHA-256），另存archives/project_v1.2-before-stage1A-2_v1.9.zip及校验；保留活动v1.8视觉成果后递增v1.9，历史不覆盖。
- app.js修正About阶段/版本/待验收说明及助手旧斜线说法；有限0–100值才计入已测数量/均值，保留0与未知区别；同步档案两端计数、牙位详情/快照、儿童提示、结果/报告与趋势缺失点。固定Demo数据、CSS和模型不变。
- 修改design_preview/index.html及assets/dental/viewer/index.html版本；修正tools/package-preview.cjs、build-single-html.cjs生成的历史数字/七层CSS说明。新增tools/verify-prototype-stats.cjs和design_preview/verify-copy-stats.js。更新项目/工作区交接、AGENTS、两份README、分享说明、Design System/视觉评审及验证索引。
- 重建ZIP与离线单文件，各自和活动页重新通过320/320双形态、27/27浏览器文案/显示、32/32可空统计专项；ZIP27条目哈希一致，另有完整性320/320。详见output/web-versions/stage1A-2_v1.9/；包含实际日志/JSON/两端截图与工具环境及测试定位器首轮问题记录。
- 新交付deliveries/AI-Tooth-Elf-stage1A-2_v1.9.zip及-single.html，附哈希。86份Flutter/配置/测试/资产与修改前快照一致；本轮未运行Flutter或推进阶段。最新原型待用户视觉验收，真机/Safari/移动GPU未测。

---

# project_v1.2 · 2026-12-05 · 文档交接核对

- 修改前完整快照：archive/stage1B_v1.4/，221文件逐项复制、读取、SHA-256验证，历史存档不覆盖。
- 修改文件：项目PROJECT_CONTEXT.md、工作区../PROJECT_CONTEXT.md、CHANGELOG.md；新增output/handoff/project_v1.2/交接增量底稿与verification.json。保留原文，按14项补齐阶段、真实依赖、17页双形态/用户验收差别、数据模型与Mock边界、两种3D资源路径/哈希/接口和测试分层、问题/进入条件。
- 文档版本project_v1.2；运行版仍stage1B_v1.4 / 0.2.4+6，HTMLstage1A-2_v1.8，不修改代码、资源、依赖或APK。
- 本轮验证：SDK元数据/Dart版本、锁依赖、指定源文件与副本/许可哈希、历史日志/JSON、现有APK哈希与包内资源清单、221份存档及运行源码未变。既有结果64/64、320/320、牙齿历史8/8、v1.3测试10/10仅作证据复核；未重新运行分析/测试/浏览器/构建/设备安装。
- 当前基线已确认，最新视觉/现代Android模型仍待验收；只完成交接后停止。下次修改为project_v1.2建立新快照，不复用本次存档目录。

# stage1B_v1.4 / stage1A-2_v1.8 · 2026-12-05

按用户要求先存档，再将牙刷模型默认姿态调整为正面直立：yaw=0、tilt=0，移除额外Z轴倾斜；Home键及原reset处理复位到yaw=0。HTML与Flutter局部模型同步。光环、柔影、实时倒影、拖动和方向键交互保留，GLB原文件哈希未变。

- 修改前存档archive/stage1B_v1.3/（223文件核验）。
- 修改文件：design_preview/model-viewer.js、index.html、assets/dental/viewer/index.html；assets/web/toothbrush/viewer.js；pubspec.yaml/Android生成版本配置；lib/features/settings/settings_pages.dart；tools/verify-upright-stage.js；README/AGENTS/Design System/docs/STAGE1B/CHANGELOG/项目和工作区交接。
- 分析通过，Flutter Web HTML renderer构建成功；HTML全页双形态320/320，两端模型专项64/64（五尺寸居中/留白、光环、倒影、拖动、方向键与Home精确还原默认画面）通过。两份APK构建成功，aapt确认0.2.4+6，包内模型HTML/JS/GLB哈希与当前源码一致。本轮未重跑Widget或设备安装测试，未把历史测试当成本轮结果。
- 新交付deliveries/stage1B_v1.4/；不覆盖旧版。

# stage1B_v1.3 / stage1A-2_v1.7 · 2026-12-05

统一展示卡片/模型背景#f1f8f2，移除展示边界；模型居中留白，新增扁平绿色光环、柔影和随旋转更新的淡倒影。Flutter0.2.3+5，HTMLstage1A-2_v1.7。先存档archive/stage1B_v1.2/（218文件SHA-256核验）。分析通过、测试10/10、HTML320/320、模型专项62/62；两份APK构建及包内资源校验通过。真机未重测，仍停Stage1B。

- 修改文件：design_preview/product-stage.css、model-viewer.js、index.html、assets/dental/viewer/index.html；assets/web/toothbrush/index.html/viewer.js；lib/app/app_theme.dart、features/home/home_page.dart、features/settings/settings_pages.dart；pubspec.yaml/Android生成版本配置；tools/build-single-html.cjs、package-preview.cjs、verify-product-stage.js、finalize-showcase-v1.3.cjs；Design System、README、AGENTS、CHANGELOG、docs/STAGE1B与项目/工作区交接。
- 修正初轮脚本资源路径后重新构建并验证，最终APK载荷与源码一致。模型原资产未改，旧交付不覆盖。

# stage1B_v1.2 / stage1A-2_v1.6 · 2026-12-05

- 修改前存档archive/stage1B_v1.1/，358文件读取及SHA-256核验。
- 删除design_preview/app.js与assets/web/toothbrush/index.html中的牙刷模型可见提示；模型和旋转JS保持原哈希。
- 更新design_preview/index.html、assets/dental/viewer/index.html版本查询参数；pubspec.yaml/Android生成配置0.2.2+4，settings_pages.dart许可版本及交接/README/AGENTS/docs/STAGE1B同步。
- 分析及Web构建通过；HTML回归320/320，四宽度与旋转专项19/19，两份APK构建/版本/载荷检查通过。最终Web用HTML renderer避免隔离浏览器中文缺字。未重跑Widget或真机测试。
- 当前APK在deliveries/stage1B_v1.2/；历史HTML分享包v1.5未覆盖，新HTML请打开design_preview/。

# stage1B_v1.1 · 2026-12-04

- 修改前完整快照：archive/stage1B_v1.0/（349文件，复制后及交付前逐项SHA-256一致）。
- 对齐顶部圆形字头像/姓名/线性箭头、牙刷空心电池+86%、四个底部导航图标；侧栏和设备电量复用同一组件。原型SVG路径直接映射到Flutter Path，新增care_icon.dart/member_switch.dart，主题新增原型头像表面令牌；不增加依赖。
- 修改文件：lib/ui/care_icon.dart、member_switch.dart、app_shell.dart；lib/app/app_theme.dart；lib/features/home/home_page.dart、settings/settings_pages.dart；pubspec.yaml及Android自动生成版本配置；验证/交接工具、README/AGENTS/CHANGELOG/PROJECT_CONTEXT与docs/STAGE1B.md。
- 应用0.2.1+3；修正Android生成配置与许可页版本，aapt验证两份APK的versionName/versionCode。
- 分析通过，既有测试10/10，四宽度和成员/导航浏览器专项23/23。标准/兼容APK构建成功并另存deliveries/stage1B_v1.1/；旧交付不覆盖。
- 更新README/AGENTS/docs/STAGE1B与交接；HTML视觉基线、模型/数据/服务不变；本轮未重跑Android安装或模型GPU验收。

# stage1B_v1.0 · 2026-12-04

- 用户确认 stage1A-2_v1.5 HTML/Design System，开始 Stage1B；修改前存档 archive/project_v1.1/，317文件。
- 迁移 lib/app、main、pubspec/lock、android 配置、test，新增统一数据层、17路由页面、UI组件、局部模型桥接、资源/许可、验证工具与 docs/STAGE1B.md。HTML运行源码未改。
- 保留未测/0值区别、Mock本地保存和重载回写；所有真实服务均未接入；报告仅UI。
- 分析通过；测试10/10；Chrome8/8；双APK构建成功、模型载荷校验。Android旧模拟器已显示Flutter并导航；现代WebView模型联调与用户视觉验收待完成。
- 本地Gradle的JDK/TLS问题与精确恢复过的自动工具存档误改均在PROJECT_CONTEXT.md记载。交付目录deliveries/stage1B_v1.0/。

# CHANGELOG

## project_v1.1 · 2026-12-04（仅交接）

- 修改前完整快照archive/stage1A-2_v1.5/，228文件读取及SHA-256一致，含当前源码/模型/工具/依赖/证据/ZIP与单文件。
- 增量补齐PROJECT_CONTEXT.md全部14项：当前SDK依赖、三种v1.5交付及各320/320+21/21证据、设计确认、数据/Mock边界、模型资源/接口差异与风险。全部历史保留。
- 只改项目交接、CHANGELOG和工作区导航，网页仍stage1A-2_v1.5；未改代码/资源/产物，未重跑浏览器或Flutter。


## stage1A-2_v1.5 · 2026-12-04

- 修改前完整存档archive/stage1A-2_v1.4/（含tools与配置/模型/许可/文档），先校验再修改；旧deliveries不覆盖。
- 活动页及局部模型入口同步revision；桌面60px、手机56px圆形工具按钮CSS不变。
- 修复tools/package-preview.cjs：版本格式支持下划线/点，打包六层CSS与当前design_preview/assets/dental路径；单文件导出同步六层CSS及当前GLB/查看器路径。
- 新增deliveries/AI-Tooth-Elf-stage1A-2_v1.5.zip（含清单/校验）、同版本-single.html（含校验JSON）。
- 活动页、独立包、单文件各320/320双形态与21/21按钮验证；ZIP25载荷/两套内嵌模型/六层CSS完整一致。证据output/web-versions/stage1A-2_v1.5/。
- 更新根README、AGENTS阶段、分享说明、Design System/视觉评审和项目交接。未改Flutter、业务数据或模型，不代表指定__lite资源缺口已解决。


## stage1A-2_v1.4 · 2026-12-04

- 修改前快照archive/stage1A-2_v1.3/，51文件完整校验。
- 新增design_preview/dental-controls.css、verify-dental-controls.js；app.js仅替换五个牙齿工具按钮内容为SVG并补齐type/title；index.html追加样式与revision，局部模型入口仅同步版本。
- 60px桌面/56px手机正圆、1.5px线性图标、轻阴影和95%按压缩放；窄屏换行及reduced-motion兼容。
- 语法检查通过、双形态320/320、实际操作与样式专项21/21；更新Design System、README、视觉评审和项目交接。Stage1A-2仍待用户验收。


## stage1A-2_v1.3 · 2026-12-04

- 修改前存档archive/stage1A-2_v1.2/，51文件完整快照及哈希校验。
- app.js的model()删除三个按钮DOM；index.html和局部牙齿入口仅同步revision。模型渲染脚本、拖动和键盘行为未改。首页、设备管理与详情共用该组件，牙齿页控制保留。
- node --check通过，双形态320/320、三个入口双尺寸检查6/6；证据output/web-versions/stage1A-2_v1.3/。
- 更新README与交接；Stage1A-2待用户视觉验收。


## stage1A-2_v1.2 · 2026-12-04

- 修改前存档archive/project_v1.0/：网页stage1A-2_v1.1+交接project_v1.0，49文件完整快照与哈希校验。
- 新增design_preview/typography.css、verify-typography.js；index.html追加CSS与revision，局部模型HTML仅同步版本；app.js仅为英文/中文报告标题添加lang属性。
- 更新verify-dual.js执行日期元信息，将测试日与Demo记录日期分开；不改变断言或业务记录。
- 中文系统无衬线；英文主标题44–56px/400/1.15；中文主标题28–36px、正文14px、辅助12px。保留玻璃材质与演示功能。
- 验证：语法通过、双形态320/320、字体专项20/20；查看代表截图。未做Flutter、真机或全站英文翻译。
- 更新Design System、README、逐页评审和项目交接；仍待用户视觉验收。


## project_v1.0 · 2026-12-03（仅交接）

- 修改前存档 archive/stage1A-2_v1.1/，109文件完整快照与SHA-256校验通过。
- 增量补充PROJECT_CONTEXT.md的14项交接内容、实际SDK依赖、阶段状态、数据缺失值限制、源模型路径、两套JS接口差异、证据与进入条件；保留原历史正文。更新工作区导航，本轮未改产品或测试。
- 网页仍stage1A-2_v1.1；交接版本project_v1.0。只复核320/320与143/143 JSON证据，未重跑浏览器或Flutter；本轮文件核对通过。

## stage1A-2_v1.1 · 2026-12-03

- 修改前存档：archive/stage1A-2_v1.0/，47 文件完整快照与哈希已验证，不覆盖历史。
- 新增 design_preview/glass.css：全站承载卡片玻璃材质、柔和静态色斑、深浅参数和 @supports 兜底；嵌套块保留明度差，打印报告回白纸。
- 更新 design_preview/index.html：追加样式引用，revision 递增；design_preview/assets/dental/viewer/index.html 仅同步 revision。
- 新增 design_preview/verify-glass.js 与本版 output 验证证据；更新 README.md、DESIGN_SYSTEM.md、docs/ui_visual_review.md、PROJECT_CONTEXT.md 与工作区导航。
- 验证：逐页文案与几何 / 玻璃参数 / 模拟兜底 143/143；双形态功能回归 320/320；41 张当前版截图。
- 布局、文案、DOM 结构、功能、app.js 和模型源码保持不变；仍停在 Stage 1A-2 待用户视觉验收。

## stage1A-2_v1.0 · 2026-12-03

- 阶段：Stage 1A-2 Polished UI，待用户视觉验收；Stage 1B 未开始。
- 修改前存档：archive/stage1A-1_v1.0/（原 revision 20261203-dual-1，34 文件 SHA-256 一致，含完整源码、模型、许可与交接）。
- 修改文件：design_preview/index.html、styles.css、app.js、README.md、verify-dual.js；新增 polished.css、DESIGN_SYSTEM.md、verify-polished.js、assets/dental/（原项目模型和许可副本，viewer/index.html 仅更新版本标记）；新增 docs/ui_visual_review.md、本 CHANGELOG；更新 PROJECT_CONTEXT.md。测试输出 output/web-versions/stage1A-2_v1.0/。工作区根新增 PROJECT_CONTEXT.md 导航文件。
- 内容：17 路由统一视觉；首页中央真 GLB、椭圆底座和下方操作，卡片优先级重整；胶囊按钮、卡片、图表、输入、列表、弹层及动效统一；儿童保留紫红菌斑，新增同记录驱动的 SVG 提示伙伴；修复桌面滚动区域撑高，手机模型控件避让。
- 验证：node --check app.js 通过；双形态 320/320，儿童 / 未知数据 / 减少动效 25/25。保留截图和 JSON。真机及用户视觉验收未完成。
- 资源：牙刷源可访问且真 GLB 正常；牙齿源目录可访问，指定精简单文件未找到；原 GLB iframe 作为明确标注的过渡保留，不宣称已接入新交接 API。
- 未改 Flutter / 后端 / 原始资源；旧分享包未重建。
