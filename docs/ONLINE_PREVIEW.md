# HTML 在线原型

- [电脑 / 手机双端预览](https://akeeeh.github.io/ai-tooth-protection-elf/)

每次打开或刷新都从首页开始。工作台提供独立电脑和手机预览，分别使用 desktop.html 和 mobile.html 进入。切换页面后可继续正常浏览。旧版自适应链接仍可用。

无需安装 Node.js 或下载源码。站点展示 HTML 原型。v1.27 起页面不再反复标注 Demo，连接、检测与助手仍使用本地模拟逻辑，具体版本以成功部署的提交为准。Flutter Web 与 Android 需独立验收。首次访问需要下载 3D 资源，浏览器需支持 WebGL / WebGL2。页面记录保存在当前浏览器中，不上传到服务器；更换浏览器或清理站点存储后不会同步恢复。

## 模拟电量与连接

在双端预览顶部“模拟刷牙”旁选择“电量足”“充电中”或“需充电”。两个预览会同时显示进度环、旋转环或红色低电量环。选择“未连接”后，两个药丸变灰，显示“电量未知”，电量按钮暂时禁用。选择“已连接”恢复此前的电量状态。

这些选择不改变刷牙计时和日历，也不会发送给硬件。刷新整个工作台会恢复“已连接”和“电量足”。

## 模拟刷牙

Pages 工作台顶部的“模拟刷牙”按钮统一控制电脑和手机预览，点“暂停模拟”后可点“继续模拟”。停振不足 2.5 秒可续刷，暂停不计时。满 2.5 秒后累计达到 30 秒计一次。累计 120 秒自动完成，2.5 秒后同步今日和日历，期间重启另开一轮。两端共用起止时间，子页面重载可恢复，刷新整个工作台会重置正在进行的计时。悬浮球不控制启停，拖动松手自动贴近左右边，记录同步后立即缩至侧边，未计入的短按停满 60 秒收边。结算后计入开始时成员的模拟记录，同步今日刷牙、早晚标记和周月日历。按开始时的本地日期归属，同一时段多次分别计数。两端若选择不同成员，以开始时最近切换成员的可见预览为准，中途换人不会转移记录。浏览器 localStorage 按成员分键保存模拟开始时间和时长，刷新保留，禁用存储时仅本次页面有效。模拟不请求硬件 API，不写入 SQLite。硬件版不加载模拟记录脚本。普通 Node 源码预览不会注入该标记。

## 五卡首页验收版本

2026-12-20 验收的是分支中的 HTML `stage6_v1.9`。本地运行 `node design_preview/serve.cjs`，打开 `/design_preview/index.html#home` 或 `/design_preview/index.html?app=1#home`。提交 PR 不会更新线上页面。后续部署时核对工作流提交、`preview-revision`、`home.css` 请求和重点护理区域的墨绿标题。

## 发布与维护

GitHub Pages 使用 Actions 模式，工作流为 [.github/workflows/pages.yml](../.github/workflows/pages.yml)。推送 main 中的 design_preview/、assets/、构建脚本、入口或工作流变更时自动部署，也可在 Actions 中手动执行 Publish HTML prototype。

`node tools/build-pages.cjs` 将 design_preview/ 和 assets/ 复制到全新 output/github-pages-site/，添加根入口及 .nojekyll。构建不会把 Flutter 源码、archive/、历史交付、SDK 或本地输出放入网站。输出目录已存在时停止，避免覆盖之前的证据；重建应使用新的工作副本。

网站根地址跳转至 design_preview/index.html#home，默认使用双端工作台。公开工作台不提供 APK 下载入口，构建过程排除 APK/AAB 及其校验附件。Flutter 源码仍在仓库，在线网页演示不依赖 Android 安装包。

上线失败时，先查看仓库 Actions 中的部署日志，再核对 Settings → Pages 是否使用 GitHub Actions。不要用更新 README 链接代替实际部署验证。

## 验证范围与许可

2026-12-19 本地按项目子路径验证：自适应首页与牙刷 3D、390px 牙齿 3D 与横向布局、助手路由、双 iframe 工作台、Release 下载地址、页面异常与 HTTP 资源检查，共 7 项通过。正式在线结果须以上线后的浏览器检查为准。

既有字体及模型许可保留在 assets/ 中。牙刷 3D 模型公开分发授权仍待确认；此部署不新增授权或统一代码许可证，不代表临床验证。真机、硬件与真实 AI 接入状态仍以项目交接为准。



## 首次上线结果

2026-12-19 首次部署成功：[Actions 记录](https://github.com/Akeeeh/ai-tooth-protection-elf/actions/runs/50471853693)，部署源码提交 e8ac4c80a92b917b0f08aedf9308db2bb4e60f22。使用 Chrome 无头浏览器对真实 HTTPS 网址执行同一组 7 项检查，全部通过，无页面异常及 HTTP 资源失败。[线上结果](verification/pages_20261219/online-checks.json) · [本地结果](verification/pages_20261219/local-checks.json)。这是网页部署专项检查，不扩张为 Android 真机或真实识别效果验收。
