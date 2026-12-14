# 当前运行校验 · stage3C_v1.4

先读../PROJECT_CONTEXT.md。当前用output/stage3C_v1.4/verify-dual.js、verify-dental.js、verify-brush.js与tools/verify-performance-ui.js；Flutter对应verify-flutter.js、verify-flutter-brush.js。改完同时重建分享包和正式-offline.html并分别实际运行，不能只比较哈希。旧483批次断言仅适用原GLB；本版57批次，三角形未减。导出器fetch文件名必须匹配assembled-runtime.glb；本版初次候选失败已保留，不可冒充正式单文件。历史工具的硬编码版本不能直接重跑覆盖当前文件。

---

> stage3C_v1.3：当前使用tools/verify-platform-single-reset.js及tools/verify-flutter-single-reset.js，验证单复位叠层和真实模型手势；旧五按钮专项仅适用历史版本。继续逐交付运行verify-dual.js；当前三种形式各320双端+83模型，Flutter Web93。修改前archive/stage3C_v1.2/只读。

---

# 完整平台 · stage3C_v1.1 · 当前模型验证入口

完整平台已使用__lite单文件，不再使用旧__dentalEmbed/GLB。继续先存档、统一版本、执行design_preview/verify-dual.js（当前__careSnapshot/0–1断言）和tools/verify-platform-dental-lite.js（控制/选择/截图/成员/历史）。旧verify-dental.js针对历史GLB，不用其“无__lite”断言评价当前模型。生成分享包/单文件后分别复跑两套检查；新运行文件清单含assets/web/dental/与MIT许可。当前v1.1三份各320/320和73/73，后续修改先冻结当前版本。

---

# 网页本地存档与双形态更新流程

这是用户要求的持续开发约定。桌面和手机是同一网页版本的两种布局；阶段门槛仍按 `PROJECT_CONTEXT.md` 执行。

1. **冻结基线**：在改动运行文件前，将 `design_preview/`、`assets/models/`、许可、当前交接与验证摘要存入新的 `archives/<时间>-<版本>/`。保持项目相对结构，独立静态服务使用 4174 等端口。生成每个源文件的 SHA-256 清单，并生成 ZIP 及 ZIP 校验文件；不能覆盖旧存档。
2. **同步修改**：仅在活动项目中开发；以约束宽高自适应，手机与桌面的功能、数据和模型一致。手机选定尺寸的 iframe 保持真实 CSS viewport，窄工作台仅缩放画布。
3. **更新版本**：统一 `design_preview/index.html` 与 `assets/models/dental/viewer/index.html` 的 revision metadata 和 JS/CSS 查询参数。宿主 app 从 metadata 取得版本，传给预览和模型 iframe；新链接带 revision，避免旧页面驻留。
4. **验证双形态**：本地启动 `node design_preview/serve.cjs`，用现有 Playwright CLI 执行 `run-code --filename=design_preview/verify-dual.js`。验证脚本从当前页面读取版本，不依赖旧版本字符串。覆盖电脑 1440×900、手机 390×844、360×740、430×932、844×390 横屏与短视口；逐页布局 / 导航 / 滚动、关键交互与跨形态数据一致。
5. **专项回归**：模型变化时执行 `verify-dental.js`；牙色 / 光照变化时补 `verify-dental-light.js`。把当前日志、JSON、桌面和手机截图放在 `output/web-versions/<revision>/`。不要把旧目录的通过数直接复制为当前结果。
6. **交接**：记录存档路径、版本、修改、实际验证数量、未完成项和真机边界；更新交接后停止。双形态有一端失败时先修复，不作为完成版交付。

浏览器 viewport 检查不等于真机触控、系统键盘、刘海 / 手势安全区或移动 GPU 验收；这些未测必须明确标记。

执行验证前先创建当前版本的 `output/web-versions/<revision>/` 目录；亮度专项还需创建其 `lighting/` 子目录。使用已安装的 Playwright CLI 和隔离浏览器配置；保存 `run-code` 返回 JSON 为 `dual.json` / `lighting.json`，同时保留原始日志。布局测量必须等待字体加载和连续两帧重排完成；不能依靠固定延时或降低阈值掩盖失败。

首份完整存档为 `archives/20261203204611-20261203-enamel-2.zip`；第一轮执行本约定的活动版为 `20261203-dual-1`，检查索引在 `output/web-versions/20261203-dual-1/README.md`。
