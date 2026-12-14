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
