# 护牙精灵预览 1.0.0

独立离线网页预览应用，包名 com.akeeeh.toothelf.preview。用户明确选择此交付方式。原 Flutter 正式工程仍使用局部模型 WebView。此应用与原应用、浏览器各自保存数据，卸载会清除本地数据。Android 8 以上，需支持现代 JavaScript、WebGL 2 的 Android System WebView 和 GPU。请保留已有牙刷模型授权说明，公开分发 APK 前需核实授权。

## 使用

首次选择语言后在顶部点模拟刷牙。点模拟设置可以调整电量和连接、跳页、进入完整双端工作台。切换工作台会重载，先完成当前刷牙并等待 2.5 秒结算。累计至少 30 秒写入模拟日历。离线模拟不接硬件、服务或真实推理，工作台外部旧版 APK 链接需要浏览器联网。

## 维护与验证

- 从仓库根目录执行 `python app-preview/build.py`。需要 Python 3、Node、JDK、Android SDK platform 34、build-tools 36.0.0 和用户目录中已有的标准 Android 调试证书。可用 JAVA_HOME 和 ANDROID_HOME 指定路径。保管原签名密钥以便后续升级。生成 output/android-preview/Tooth-Elf-Preview-1.0.apk 和 .sha256，内部测试签名，不自动发布。
- 源码沿用 design_preview、assets 和 tools/build-pages.cjs。仅在临时构建目录内插入 phone.js 和 phone.css，复用原模拟时钟与记录逻辑，保留运行版 GLB，跳过未使用的 assembled.glb。每次发布后需要重新生成 APK。应用内 HTTPS 路径由 Preview.java 的 Assets 在本机读取，无网络权限。PNG 保存和头像选择调用系统文件选择器，报告使用独立禁用脚本的打印视图。
- 安装 Playwright 并准备 Chrome 后运行 `node app-preview/check.cjs output/android-preview/<本次构建临时目录>`。读取 APK 解出的 verified/assets，在浏览器内拦截全部请求并按本地路径返回。覆盖双语页面、模拟状态、计时暂停恢复、记录持久化、模型加载、报告内容传递和工作台入口。浏览器测试无法确认原生系统接口。
- 实机待测项目包括断网冷启动、旋转与后台恢复、系统返回、GPU 模型性能、相册选择、保存 PNG、系统打印为 PDF、进程重启后读取数据。测试时先确认应用名为护牙精灵预览。
