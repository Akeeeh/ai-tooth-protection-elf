# Stage6 HTML UI调整 · stage6_v1.3

2026-12-14 21:49:28 +08:00。依据用户三张截图，仅调整网页原型。原图位于[docs/feedback/stage6_v1.3](feedback/stage6_v1.3/01-card-spacing.png)。修改前完整快照[archive/project_v1.14](../archive/project_v1.14/ARCHIVE_MANIFEST.md)，429份文件复制回读SHA256一致；旧交付/存档不覆盖。

## 页面变化

1. 顶部栏与滚动区固定留白：桌面16px、手机12px；内容内边距相应减少，保留进入页面时的位置。桌面助手成员卡在内容区吸顶并保留圆角；窄屏按原顺序滚动。间距仅作用screen。
2. 四个模型操作图标使用原SVG的实心填充，移除字体统一规则造成的双层描边。路径、图形/按钮尺寸、模型控制及截图契约不变；常规导航图标继续线性。
3. 单选列表使用共享组件：白色圆角面板、浅绿选中态/勾选、44px行高、自然换行、长列表滚动/上下定位。标签和选择框整组换行，避免标签单独留在上一行。覆盖日期/成员/报告/模型范围/牙位/弹窗/工作台。

新增care-select.js与ui-refinements.css；index登记并更新缓存版本。模块保留原select/options/value，只替换可见交互并发送原input/change事件，既有状态和翻译仍由原代码管理。MutationObserver同步重绘和语言变化；隐藏select从Tab和读屏候选中移除，新触发器提供combobox/listbox/option及选中语义。方向键、Home/End、Enter/空格、Esc、Tab及前缀字符搜索均可操作。app.js仅调整弹窗焦点候选过滤。未引入框架或网络服务。

## 本轮验证

| 检查 | 结果 |
| --- | --- |
| 新UI专项 | 49/49 |
| 现有17页中英/助手回归 | 197/197 |
| JS语法 / diff格式 | 通过 |

专项覆盖中英×1440×900/390×844/360×740/430×932/390×560/844×390的菜单边界、完整文字、44px选项；单次change/语言保持、键盘关闭/焦点、成员切换、长牙位搜索及既有详情、实际牙齿模型清除/恢复/适应、报告独立语言/范围、弹窗Esc层级/Tab顺序、工作台双iframe导航/实际尺寸。原回归保留原检查，仅把牙位selectOption改为真实可见菜单操作。无未捕获页面错误或外部API请求；Three.js旧弃用警告留在控制台证据。

最终日志：output/stage6_v1.3/ui-final2.json、assistant-regression.json。中途夹具初始值/选项名称问题以及真实的自动滚动关闭菜单问题均有原日志；后者已修复为跟随锚点定位。源码/存档/交付完整性摘要见[summary.json](verification/stage6_v1.3/summary.json)。用户反馈三图为原字节副本，未编辑原图。

截图：output/playwright/stage6_v1.3/assistant-scrolled-1440.png（滚动间距/上下文卡）、solid-icons-390.png（实心操作图标）、archive-menu-zh-1440.png和archive-menu-en-390x844.png（菜单）、workbench-menu-1440.png（双预览）。已查看上述关键截图。不是用户视觉签收或真实手机/读屏验收。

预览：http://127.0.0.1:4222/design_preview/index.html?rev=stage6_v1.3#assistant 。原页面刷新可载入新资源；日期菜单改#archive。仅本机静态服务，不是线上发布。Flutter/APK仍stage5_v2.3/0.5.3+19，未迁移原生/构建APK/推送/更新Release，本轮不重复gen-l10n或PDF生成。当前HTML与Design System待用户确认，交接后停止。
