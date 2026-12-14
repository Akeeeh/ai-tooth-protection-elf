> 2026-12-06 Stage3D增量：儿童模型/牙列隔离与许可见[STAGE3D.md](STAGE3D.md)。本文件下文为Stage3C历史，不覆盖历史证据。Mate70复验仍待完成。

# 当前实现 · stage3C_v1.4

最新独立接续入口为../PROJECT_CONTEXT.md。本轮实现：所有Flutter路由（含Shell/登录）改为不透明底色遮挡旧页、220ms左右滑入/180ms返回，不混合页面文字透明度；尊重减少动效。HTML改为单页面DOM左右滑入、无页面淡入。Flutter卡片默认关闭BackdropFilter模糊，保留浅色表面、圆角和轻阴影。

牙刷采用项目内原GLB生成的静态合批运行副本，保留1,538,360个三角形、材质和透明绘制顺序；运行顶点2,213,344→1,398,406，绘制批次483→57。新增VAO复用、转动时暂停倒影复制/闲置120ms后更新，松手触发补绘；只首次检查GL错误，保留上下文丢失降级及按需绘制，不增加持续渲染场景。资源只读localhost宿主明确Content-Length/私有缓存；原始外部文件和工程原GLB未覆盖。

复位使用用户提供复位.svg的同一填充路径：网页内联SVG，Flutter由该路径生成原生Dart Path绘制，无新增图标字体/插件；28px图形居于48px按钮内，上/右12px。HTML深绿#2c5e40、Flutter主绿#3f7d58，均为既有品牌令牌。原牙齿HTML、care-bridge.js、紫红局部Shader和Demo业务记录未改。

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

用户Mate70/HarmonyOS4.3.0待本版真机复验，见ANDROID_PERFORMANCE_ISSUES.md。修改前archive/stage3C_v1.3/，256份完整文件+导航及独立ZIP；正式APK/ZIP/-offline.html见交接，-single.html候选未通过。后续先存档当前版，交接后停止。

以下为历史阶段记录，不代表当前版本状态。

---

# 模型按钮与手机反馈 · stage3C_v1.3 · 2026-12-06

最后更新：2026-12-06 11:43:25 GMT+8（Asia/Shanghai）。按用户本轮要求完成牙齿模型相机按钮精简，并记录手机性能反馈和处理建议。当前完整HTML与Flutter同为 **stage3C_v1.3**，App **0.3.4+11**。本轮不进行性能架构改造、不推进后续功能阶段，交接完成后停止。

## 版本、存档与交付

- 修改前完整快照 **archive/stage3C_v1.2/**：229项目文件及工作区导航已复制/读取/SHA-256验证；ARCHIVE_MANIFEST.md、SHA256SUMS.txt可读取。独立ZIP **archives/stage3C_v1.2-before-stage3C_v1.3.zip**，52,956,478 bytes，SHA-256 **DF3A22AF64B6A3DC44893533AB61202E1C70FD35C969B8120AED1C23A17CA13B**。历史目录及原交付不改。
- 新APK **deliveries/stage3C_v1.3/AI-Tooth-Elf-stage3C_v1.3-release.apk**，44,254,486 bytes，SHA-256 **E303A70DAE164FD306F3262B36742D7756B7E45D8B0017D88DA6EEB6D46B3ED7**；三ABI Release/AOT、versionCode11、测试签名与前包一致。验收说明 **docs/ANDROID_ACCEPTANCE_stage3C_v1.3.md**，交付目录旁附说明与.sha256。
- 完整平台双端预览：**http://127.0.0.1:4189/design_preview/index.html?rev=stage3C_v1.3**，顶部选择牙齿健康；独立页加 **&app=1#health**。
- 同步新分享ZIP **deliveries/AI-Tooth-Elf-stage3C_v1.3.zip**，22,887,256 bytes，SHA-256 **4af197d7713d27afe39b91975a0fc71e805c3ba763c93b9e12a44500edfad689**；离线单文件 **deliveries/AI-Tooth-Elf-stage3C_v1.3-single.html**，109,074,843 bytes，SHA-256 **f1bc75445588e400adf20353e91835f1caffd8c417027f489a79fc1aeac16e59**。v1.0专项stage3c.html仍为历史联调页，当前完整平台入口为index.html。

## 本轮UI修改

- 去掉图示中的左右旋转、放大、缩小按钮，原五键相机工具区只保留一个复位键，移入模型展示框右上角。HTML健康/历史详情与Flutter DentalModelWebView同步；统一48px圆键，上/右各12px，轻边框与柔和阴影，就绪前禁用。
- 拖拽旋转、手势/滚轮缩放、区域筛选、张口、选牙、截图与保存记录恢复保留；复位恢复相机、全口与张口25%。没有改原始牙齿HTML、菌斑Shader、共用Bridge、牙刷资源、业务单位或依赖。
- Flutter仍负责17页布局、导航及Repository状态，模型局部WebView；儿童仍20牙位2D，成人32恒牙。未接真实后端、检测或AI。

## 手机反馈与建议（必须交接）

设备 **华为 Mate 70，HarmonyOS 4.3.0**，用户提供；用户认为网页更流畅，手机存在 **牙刷模型载入不够流畅**、**切页卡顿及前后文字重影**。两项均登记P1、**尚未解决**。具体切换路径、已安装版本、系统WebView版本、冷/热加载与性能数据待采集；不能把HarmonyOS版本当作Android API级别。Agent尚未在此机复现，不能宣称修复或通过手机性能验收。

详情及下一轮排查清单：**docs/ANDROID_PERFORMANCE_ISSUES.md**。源码确认牙刷GLB为80,987,496 bytes（约77.2MiB），模型加载涉及WebView/资产解析/GPU上传，且卡片有模糊/半透明表面、路由有默认过渡；这些只是排查线索，未证明根因。前APK已为Release/AOT，不能简单归因于Debug慢。

**建议现在优先解决切页重影，再处理模型首次加载/再次进入的卡顿，不等全部功能完成；后续功能开发保留回归，功能稳定后统一打磨动效与全链路性能。** 下一轮在目标手机profile采集UI/raster和加载分段数据，再以Release复验；分别对照过渡、模糊/透明合成及模型生命周期，避免盲目大改。

## 本轮实际验证

| 项目 | 结果 | 证据 |
| --- | --- | --- |
| Flutter分析 / 单元与Widget | 无问题 / 15项通过 | output/stage3C_v1.3/analyze.log、test-final.log |
| 五尺寸复位键准确布局 | 48px，上/右各12px | test/app_smoke_test.dart内RenderBox断言 |
| Flutter Web构建与模型回归 | 成功 / 93/93 | build-web.log、flutter-browser.json |
| 活动平台、分享包、离线单文件 | 各320/320双端、各83/83模型 | output/web-versions/stage3C_v1.3/、output/stage3C_v1.3/ |
| 分享包/存档完整性、单文件 | 540/540、12/12 | integrity.json、single-integrity.json |
| Release构建与APK核验 | 成功 / 484/484 | build-release.log、apk-integrity.json |

覆盖1440×900、390×844、360×740、430×932、短屏与横屏，模型拖拽/滚轮、复位、选牙、数据单位、清除/恢复、截图、成员/历史/儿童隔离均实测。电脑/手机截图已查看。短横屏最初手势测试落在可触区之外，已修正父滚动位置并复跑通过；Flutter精确边界用真实RenderBox核对，避免把滚动后HTML无障碍节点的偏移误作视觉位置。原始失败日志保留。

双端脚本保留历史静态date=2026-12-05不篡改，各新JSON另记录真实executedAt；本轮运行日为2026-12-06。分享服务初次4193不可访问，换隔离浏览器可访问的4194后完整通过，未降低测试要求。既有字体、Three.js弃用与Android NDK/KGP提示保留。

**本机adb仍无连接设备，没有安装新版APK。** 已收到上述用户手机反馈，不能再说完全无真机反馈；但本版原生WebView叠层触控、GPU、断网冷启动、覆盖安装、FPS/内存和性能修复仍待目标机验证。没有把功能自动检查当作Mate 70性能验收。

本轮已更新交接、CHANGELOG、Design System与3D清单，修改前存档可追溯；停止等待用户下一步。


---

# 安卓验收包 · stage3C_v1.2 · 2026-12-06

最后更新：2026-12-06 11:11:14 GMT+8（Asia/Shanghai）。用户要求当前平台可安装验收的Android APK，本轮已按现有原生Flutter架构同步牙齿工具区并构建Release/AOT包，**开发侧交付完成，真机安装及3D/性能验收待用户完成**。App **0.3.3+10 / stage3C_v1.2**；网页完整平台仍 **stage3C_v1.1**，没有修改已冻结的网页/ZIP/离线单文件，也不把整个平台包进WebView。本轮结束后停止，不推进后续阶段。

## 本轮版本追溯与交付

- 修改前 **archive/stage3C_v1.1/**：217项目文件及1份工作区导航已复制/读取/SHA-256核验。独立ZIP **archives/stage3C_v1.1-before-stage3C_v1.2.zip**，57,931,047 bytes；SHA-256 **A6029027CB4662752E914086B72A4213961DE178A5BCF51F420D85B9B55D0174**。历史目录未改。
- **最终安装文件：deliveries/stage3C_v1.2/AI-Tooth-Elf-stage3C_v1.2-release.apk**，44,265,123 bytes，SHA-256 **21FA4A84795BCA3C47D054616A4D4320C7CC7F226FCE475BDF70490C4133F42C**；同名.sha256旁附。验收说明：**docs/ANDROID_ACCEPTANCE_stage3C_v1.2.md** 及交付目录“验收说明.md”。初次acceptance候选包保留溯源，**用户只使用本节release.apk最终文件**。
- 包名com.example.ai_tooth_protection_elf，versionName0.3.3 / code10；minSDK21 / targetSDK34。三ABI：armeabi-v7a、arm64-v8a、x86_64，均有AOT libapp.so及libflutter.so，无debug kernel，application未设debuggable。
- 签名v1/v2通过，证书SHA-256 **db698d0309619c257cd95068f4245e00d3b1c5ff483f4f78d0e862341b307263**；沿用本地测试签名，与此前stage3C_v1.0 APK一致，具备包名/签名/版本升级条件；未做真实设备覆盖安装。不用于商店发布。apksigner保留v1的META-INF项提示，v2验证通过，不称工具零警告。

## 同步内容与架构

- Flutter牙齿区顺序改为“区域选择 + 左右旋转/放大/缩小/复位五个圆按钮 → 模型 → 张口/截图”，按现有网页布局同步；手机圆按钮56px，电脑局部宽度足够时60px，360宽度换行，画布310/370px。沿用CareTokens、Pressable、原17路由/导航与Demo数据，不新增UI库或新业务阶段。
- ModelController增加左右旋转/按FDI选牙，复位同时恢复全口、张口25%及相机，并重置可恢复的视图偏好。牙位下拉选择也经模型事件回传完整中文名/Universal/Palmer；加载失败仍可用业务数据查看详情。原0–100→0–1边界、null/0区分、成员/历史隔离、重载恢复和私有截图保留。
- 新BuildInfo统一应用版本/阶段/HTML基线，更新启动/登录与“关于此演示”的旧Stage1B字样。pubspec为0.3.3+10；本机android/local.properties同步Release版本，未修改全局Flutter/JDK配置。
- 原始牙齿单文件、care-bridge.js、牙刷GLB和MIT许可未改；APK内相应资源逐项解压流SHA-256与工程一致。牙齿仍本地单文件loadHtmlString，不依赖网络/服务器；首页牙刷沿用只读本机loopback资源宿主。儿童继续20牙位二维，非乳牙/混合牙列3D。
- Android Release检查发现旧network_security_config缺少includeSubdomains，现明确false，仅允许localhost/127.0.0.1，base仍禁止明文；未扩大到外部域名。新增app/proguard-rules.pro保留真实JavascriptInterface方法；最终APK的DEX已确认public postMessage及runtime JavascriptInterface注解，不只根据R8映射推测。

## 实际验证

| 项目 | 本轮结果 | 证据 |
| --- | --- | --- |
| Flutter最终分析 | No issues found | output/stage3C_v1.2/analyze-acceptance.log |
| 最终单元/Widget回归 | 15/15 | test-acceptance.log，含17路由五尺寸、模型单位/持久化/截图与视图偏好门控 |
| Flutter Web构建 | 成功 | build-web.log；保留既有CupertinoIcons字体提示 |
| Flutter Web模型集成 | 83/83 | flutter-browser.json / flutter-browser.log |
| 工具/牙位下拉/尺寸/版本专项 | 11/11 | controls.json / controls-delivery.log |
| 最终Release/AOT/R8/lintVital | 成功 | build-release-acceptance.log |
| 存档/ZIP/APK资产/ABI/签名/版本/权限/DEX | 460/460 | apk-integrity.json、signature.txt、apk-badging.txt、apk-permissions.txt、dexdump.txt |

浏览器覆盖1440×900、390×844、360×740、430×932、844×390；控制方向、区域数量、相机复位、选牙元数据、截图保存重读、断网缓存重载、未知成员/儿童/历史隔离和原首页牙刷均有实际检查。最终仅另改启动页阶段文字，最终15项测试及Release包使用最新源码；未把Chrome结果当原生WebView结果。

构建环境仍Flutter3.24.5/Dart3.5.4、JDK17、AGP8.2.1。首次Release离线缺少原版Maven依赖，已从Flutter/Google/Maven Central官方下载固定版本到output/stage3C_v1.2/maven，来源/字节/SHA-256见maven-downloads.json；未修改插件缓存源码、未禁用TLS/跳过lint。临时init script使用这些本地原版依赖，最终所有Release检查正常通过。保留NDK版本/KGP检测/不可strip库等非阻断构建警告，不宣称零警告。源码改写脚本中的模板转义错误已在编译前修正；中途静态分析/测试等待/依赖与lint失败日志保留为排查记录。

**本机adb无连接设备，未安装/运行最终APK。** 现代Android原生ready/JS channel/WebGL、真正触控/离线冷启动/截图文件/FPS/内存和覆盖安装尚未验收；唯一现有旧API28镜像不满足模型现代WebView条件，本轮未用其冒充验收。最终UI视觉需用户安装后确认；不宣称17页与HTML逐像素一致或生产业务完成。

本轮更新两级交接、CHANGELOG、资源清单、Stage3C说明及安卓验收清单后停止。

---

# 完整平台 · stage3C_v1.1 · 2026-12-06

最后更新：2026-12-06 10:40:10 GMT+8（Asia/Shanghai）。用户要求将当前牙齿模型置入完整平台网页，包含电脑/手机预览。本轮已完成 HTML 平台集成与独立分享交付，**停在 Stage3C，不推进下一阶段**；最新视觉与手机实机仍待用户验收。当前完整平台 HTML **stage3C_v1.1**；Flutter/APK仍为上轮 **0.3.2+9 / stage3C_v1.0**，本轮未修改 Dart、pubspec、Flutter资产或重建APK。

## 存档与当前入口

- 修改前 **archive/stage3C_v1.0/**：211 项目文件（完整源文件、资源、必要配置、许可及v1.0证据）和上级工作区导航已实际复制、读取、SHA-256核验；清单 ARCHIVE_MANIFEST.md / SHA256SUMS.txt。旧存档未修改。独立ZIP **archives/stage3C_v1.0-before-stage3C_v1.1.zip**，52,906,232 bytes，SHA-256 **B20B8AFAD5E8394E141F6BE2C6679BDDDF36ADC6FD50BEE742B53B7F0AB273FE**。
- 完整平台电脑/手机工作台：**http://127.0.0.1:4189/design_preview/index.html?rev=stage3C_v1.1**。顶部“页面”选择“牙齿健康”即可在同一工作台并排查看；也支持电脑/手机切换、手机宽高/横屏设置。
- 直接进入完整平台牙齿健康：**http://127.0.0.1:4189/design_preview/index.html?app=1&rev=stage3C_v1.1#health**。1440×900为电脑布局，390×844及360–430px为手机布局；导航、成员、档案和其它页面均可操作。
- 启动活动服务：设置 PREVIEW_PORT=4189 后 node design_preview/serve.cjs。原 stage3c.html 是v1.0专项联调页，**本轮完整平台入口是 index.html**，不再把专项页当全平台。

## 实际变化

- design_preview/dental-viewer.js 改用当前 **assets/web/dental/牙齿牙龈_精简交互预览.html** 和共用 care-bridge.js；从本地文件读取为局部srcdoc iframe，等待 __lite.ready 与适配层就绪，再清空并写入当前成员/记录全部有效牙位。没有重建模型、没有加载线上Demo、没有在默认路径继续使用旧GLB。
- app.js 的“牙齿健康”和“单次检测详情”同时接入；保持完整17页平台、首页牙刷、页内导航、成员切换和档案数据结构。0–100业务覆盖率只在模型边界除100；无记录保持32个null，已观测0单独保存。正常齿色不能代表已检测；模型斑块不能反推真实面积。
- 复用原单文件的32成人恒牙/上下牙龈与#a32178局部Shader，和上一轮Flutter/专项模型一致。支持五区域、拖动、左右旋转按钮、缩放、张口、精确复位、真实单牙点击；详情显示FDI、中文牙名、Universal、Palmer。新增“截图预览”，同步读取PNG后在平台弹窗显示，可由用户点击“保存PNG”；没有宣称HTML平台已实现正式健康数据库或自动保存截图到相册。
- 儿童继续20牙位二维模板、同一份业务演示数据，不虚构乳牙/混合牙列3D。原模型单文件与外部资源均未改，SHA-256仍为 **d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1**。MIT版权原文随新包和单文件保留。
- 沿用现有布局、绿色玻璃卡、桌面60px/手机56px圆形控件；截图操作放在单独一行，避免挤压五个圆按钮。清理旧“指定单文件尚待接入”与About中的旧GLB说明，页面版本及工作台阶段同步更新。每次离开牙齿页停止其渲染循环/释放renderer，不创建第二套场景。
- 更新package-preview.cjs和build-single-html.cjs的Stage3C分支（新export-stage3c-single.cjs）；新版分享运行文件只含当前牙齿单文件/适配脚本及许可，旧牙齿GLB与embed.js不再打入运行包。历史源码/交付仍只读保留。

## 本轮验证

| 交付形式 | 完整17页、六种视口及工作台 | 牙齿专项五尺寸 |
| --- | --- | --- |
| 活动平台 | **320/320** | **73/73** |
| 独立分享包 | **320/320** | **73/73** |
| file://离线单文件 | **320/320** | **73/73** |

双形态视口：1440×900、390×844、360×740、430×932、390×560短屏、844×390横屏；覆盖每页布局/导航/滚动末尾、弹层/输入、真实预览内部尺寸、相同内容与模型数据。专项覆盖当前__lite与32恒牙/单canvas、正确单位、五区域、张口、旋转/缩放/精确复位、真实表面点选、完整牙名编号回传、同步PNG、成人/儿童/未知成员/历史记录隔离与返回恢复。三个形式均无未捕获异常；双形态检查无外部运行请求。截图已查看电脑/手机健康及并排工作台。原Three.Clock/ShadowMap弃用提示保留，不作为失败或性能验收。

文件核验 **504/504**：冻结存档/独立ZIP、分享文件及22份源文件、分享ZIP载荷、原模型/默认包排除旧GLB。离线导出核验 **12/12**：模型HTML、牙刷字节、全部8层CSS、许可和整体哈希；不是只用源文件存在证明导出可运行。JS语法检查通过。原双形态脚本输出的date仍是历史静态2026-12-05，原日志保留不篡改；实际本轮运行于2026-12-06，各结果JSON另含executedAt，业务Demo日期仍2026-12-03。

本轮未运行Flutter/Dart测试/构建、未做现代Android原生/真机、移动GPU/触控/FPS/内存或另一实体电脑验收；不复用上轮14项Flutter测试当本轮结果。网页浏览器尺寸通过不等于手机实机通过。

## 新交付与证据

- 分享目录 **deliveries/AI-Tooth-Elf-stage3C_v1.1/**，22份运行/来源文件；新版ZIP **deliveries/AI-Tooth-Elf-stage3C_v1.1.zip**，**22,887,688 bytes**，SHA-256 **370B445B8668D70513364BF6C4E2D4C27A04224D177FC09CF945899D33BD8F91**。完整解压后用包内启动器启动，只需本机Node，不需要Flutter。
- 离线单文件 **deliveries/AI-Tooth-Elf-stage3C_v1.1-single.html**，**109,077,807 bytes**，SHA-256 **cd8d7ccb0c8be610a4b6fedfeba9bb0c60b252c3a42e910d146c48d70bf5cc54**。现代桌面Chrome直接file://打开，不需服务器；体积主要来自原牙刷GLB，牙齿单文件未膨胀为旧GLB。
- 证据：**output/stage3C_v1.1/**（dental.json、package/dental.json、single/dental.json、原始日志、截图、integrity.json、single-integrity.json）；**output/web-versions/stage3C_v1.1/**（dual.json、package/dual.json、single/dual.json及逐页截图）。
- 复跑：design_preview/verify-dual.js（按实际服务端口生成副本）、tools/verify-platform-dental-lite.js；导出文件核验tools/verify-stage3c-platform-integrity.ps1与tools/verify-stage3c-export.cjs。旧verify-dental.js针对历史GLB，不再用其“没有__lite”等旧断言评价当前模型。

已同步PROJECT_CONTEXT.md、资源清单、CHANGELOG和两种分享说明。历史未提交工作保留，未自动提交/推送。本轮交接后停止，等待用户查看完整平台两端预览。

---

# Stage 3C · stage3C_v1.0 · 2026-12-06

最后更新：2026-12-06 10:17:02 GMT+8（Asia/Shanghai）。本轮用户明确授权牙齿局部 WebView 集成与菌斑数据可视化；**开发实现已交付，现代 Android 原生设备验收和用户视觉确认待完成**。交接后停止，不推进下一阶段。Flutter **0.3.2+9**；新增专项 HTML 预览 **stage3C_v1.0**，既有全站 HTML / 分享包 / 离线单文件仍为 **stage3B_v1.1**，没有覆盖旧交付。

修改前快照 **archive/project_v1.4/**，159 项目文件及 1 份上级工作区导航已复制和读取核验；ARCHIVE_MANIFEST.md、SHA256SUMS.txt 均可读取。独立 ZIP **archives/project_v1.4-before-stage3C_v1.0.zip**（51,279,148 bytes），SHA-256 **2D1B66B4BFB59A3FBE626504A2C68F5D17817F3A47817DB59BA55F60631A7D0E**；旧目录未修改，完整性复核见 output/stage3C_v1.0/integrity.json。

## 本阶段实现与数据边界

- 先制作 design_preview/stage3c.html / .css / .js（HTML、CSS、原生 JS），使用同一原始单文件模型和项目新增 care-bridge.js 适配层；电脑真实内部 1440×900、手机 390×844，提供电脑/手机/并排切换，独立页兼容 360–430px、短横屏。旧 17 页原型未改，旧 320/320 不是本轮结果。专项原型有自己的最小本地演示记录与截图键，不冒充完整 Repository 或 Flutter App。
- Flutter 页面布局、成员切换、导航、数据与保存仍由 Dart/Riverpod 负责；仅 DentalModelWebView→ModelSurface 为局部模型区域。Android 沿用 webview_flutter **4.8.0** / android **3.16.4**，无需新增依赖。rootBundle 读取 assets/web/dental/牙齿牙龈_精简交互预览.html，再 loadHtmlString；牙齿组件不启动服务器、不加载线上 Demo 或默认 GLB。Web 平台用局部 srcdoc iframe 作为浏览器适配，不能将其测试等同原生 WebView。
- 页面完成后继续等待 __lite.ready；统一 ModelController 门控 JS 命令、保留区域/张口偏好，重载重新清空并下发当前记录的全部有效牙位。care-bridge.js 与原型/Flutter 共用，增加完整 FDI/中文名/Universal/Palmer 回传、ResizeObserver、自定义复位适配；复位先清除 OrbitControls 阻尼残留，再恢复启动相机。**源模型 HTML 与外部原始资源未改**，原件及资产 SHA-256 仍为 d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1。
- 覆盖业务单位始终 **0–100**，仅 normalizedCoverage / snapshotScript 边界除 100；拒绝 NaN/Infinity/越界，保留 null/缺失为未观测，已观测 0 单独计数，模型不支持牙位记录到 unsupported 且不写成 0。getFDI(51)=null 不是零菌斑。Repository.save 按成员/FDI/检测时间保存，校验牙列归属，串行写入避免并发覆盖，保护记录身份不跨成员更换。schema=1 兼容旧 teeth 字段，新增序列化 toothStates 记录观测状态、观测时间和 DemoPlaqueBand；分档 unknown/none/low(0–20]/medium(20–50]/high(50–100] 仅为模拟分档，不是临床严重程度。
- screenshot 在同一 JS 调用里同步 capture 并立即通过 CareBridge/浏览器消息回传，携带 snapshotId 防止旧记录截图串入当前界面；Dart 校验 PNG 并按 memberId/recordId/detectedAt/capturedAt 保存，提供“查看已保存截图”。Android 为应用私有目录 stage3c_dental_captures.json，Web 为同名 localStorage 键；每成员/记录保留最新一张，总计最多 12 张，单张 data URL 上限 8 MiB。失败显式提示，不误报成功，不请求相册/存储权限，不宣称已导出系统相册。
- 32 颗成人恒牙与上下牙龈，紫红 #a32178 局部 Shader 保留；覆盖参数不等于真实面积，不从颜色反推业务数据。儿童继续 20 牙位二维模板，全未知记录的最高值提示改为未知；没有乳牙/混合牙列 3D。所有数据仍为 Demo，不接真实采集、算法、后台或 AI。
- Android 画布使用实际插件支持的 gestureRecognizers / EagerGestureRecognizer，在画布内旋转缩放、画布外滚动；原生触控仍待设备验证。MIT/版权原文保留 third_party_licenses/DentalVista_LICENSE.txt 和 assets/licenses/DentalVista-LICENSE.txt，并已核对 APK 载荷。

## 本轮实际验证与交付

| 检查 | 本轮结果 | 证据 |
| --- | --- | --- |
| 专项 HTML，1440×900 / 390×844 / 360×740 / 430×932 / 844×390 | 36/36 | output/stage3C_v1.0/preview.json、preview-delivery-log.txt |
| Flutter 分析 | No issues found | analyze-delivery.log |
| Flutter 全部单元/Widget 测试 | 14/14 | test-final.log；含 17 路由五尺寸原回归及新增持久化/单位校验/截图隔离/并发保存测试 |
| 最终 Flutter Web | 成功 | build-web-final.log；保留既有缺少 CupertinoIcons 的字体提示 |
| Flutter Web 五尺寸集成 | 83/83 | flutter-browser.json、flutter-browser-final-pass.log |
| 真实点击/张口/同场景 resize/精确预览尺寸 | 7/7 | extra.json、extra-complete-log.txt |
| APK | JDK17 离线 Gradle assembleDebug 成功 | build-apk-jdk17.log |
| 存档/ZIP/原件/许可/APK 资产和三 ABI 库 | 332/332 | integrity.json；这是文件核验，不是设备运行验收 |

集成检查覆盖 ready、FDI26=.45 且其他牙位不变、clearAll、五区域、张口、真实 Pointer 旋转/选牙、缩放、精确复位、同步 PNG 回传/保存/重读、完整页面重载、缓存资产下断网重载、成员无记录隔离、儿童二维和原牙刷仍可加载；正常 Flutter 流程无未捕获浏览器异常、无外部运行请求。截图为桌面 Chrome/模拟尺寸，不能替代手机 GPU、原生 JS channel、触控/FPS/内存或设备离线冷启动结果。

- 新 Debug APK：**deliveries/stage3C_v1.0/AI-Tooth-Elf-stage3C_v1.0-debug.apk**，111,662,261 bytes；versionName0.3.2 / code9；SHA-256 **0F92D4130F24D8F9F977732D22638C0909DAFC25C2255D9AA5E11DE7731938CA**；三 ABI 为 armeabi-v7a / arm64-v8a / x86_64。许可与模型/适配脚本均在 APK 内且字节相同。权限仅 INTERNET 和 AndroidX 自有接收器权限，无相册/外部存储权限。
- 专项 HTML 工作台：http://127.0.0.1:4189/design_preview/stage3c.html；独立页添加 ?app=1。启动：设置 PREVIEW_PORT=4189，node design_preview/serve.cjs（只读回环服务仅用于开发预览）。Flutter Web：http://127.0.0.1:4180/#/health，启动 node tools/serve-flutter.cjs。Android 牙齿 WebView 本身不使用这两个服务器。

## 环境、失败记录与未完成验收

首次 APK 构建自动选择 AndroidStudio JDK25.0.2，旧 Gradle8.2.1 不兼容；沿用已有 **D:/AndroidStudio/build-tools/jdk-17.0.21.1+2**、既有官方本地 Maven 验证 init script 后离线构建成功。android/local.properties 的旧空 C 盘 SDK 改为实际 **D:/AndroidStudio/SDK**；这是被 Git 忽略的本机配置，产品代码没有新增 Windows 绝对资源路径。没有更改全局 JDK/Flutter 配置、插件源码或升级依赖。Gradle 保留既有 NDK 版本与 KGP 检测警告，不能称构建完全无警告。

已有 D 盘 adb 实际可运行，devices -l 当前**无已连接设备**。现有系统镜像为 API28，原交接记录 WebView66 不满足此模型；本轮未启动旧模拟器、未安装 APK、未做现代 Android/实机 WebGL、原生 JS Channel、离线冷启动、旋转/捏合/滚动手势、原生截图私有文件、FPS/内存压力或 iOS 测试。需要现代 Android System WebView / Chrome 和支持 WebGL2 的目标设备完成第9项；当前不能宣称 Stage3C 全量验收完成。

初次 HTML 测试过滤到了内部隐藏乳牙的条目标志，修正为只检查成人恒牙。初次 Flutter 测试等待异步 Bridge 的相机更新不足、短横屏画布未滚入交互位置，修正等待真实相机变化和模型外滚动后，原断言 83/83；成员下拉测试使用可见 button，避免误点 Flutter 绘制层隐藏文本。预览框 border-box 导致内部少2px，改 content-box 后实测正确；隐藏预览保留尺寸，避免0尺寸 framebuffer警告。原模型 Three.Clock/ShadowMap 弃用提示与测试主动阻止 Service Worker 的提示保留，不伪装为移动性能通过。中途失败日志保留；旧代码 Git 工作区已有大量未提交内容，本轮使用版本快照追溯，未自动提交或推送。

后续先由用户查看 APK/专项预览，并在现代 Android 设备完成待验收项；**本轮至此停止，不自动推进下一阶段**。详见 docs/STAGE3C.md、docs/3d_asset_inventory.md 和 output/stage3C_v1.0/README.md。

## 十项验收矩阵

| 用户验收项 | 真实结论 |
| --- | --- |
| 1 本地单HTML断网 | 原件/资产/APK哈希相同，浏览器缓存资产下断网重载通过；Android离线冷启动未测 |
| 2 ready=true | HTML和Flutter Web实际通过；Android原生未测 |
| 3 FDI26=.45且其他不变 | 浏览器逐牙读取通过；Dart单位/边界测试通过 |
| 4 clearAll | 五尺寸通过，业务记录不被清除 |
| 5 区域/张口/旋转/缩放/点击 | 浏览器真实Pointer/相机/下颌变换与事件通过；Android触控未测 |
| 6 FDI/名称回传Flutter | Web适配回传原生Flutter弹窗通过；CareBridge已编译，Android运行未测 |
| 7 重载恢复 | 组件/完整页面重载、部分未知/0与成员隔离通过；Android未测 |
| 8 resize/截图回传保存 | 同一场景resize、同步PNG、保存重读通过；APK无存储权限，Android私有文件运行未测 |
| 9 目标Android/GPU/性能/权限 | APK编译与清单权限通过，无连接设备；WebGL/FPS/内存/触控/原生截图未测 |
| 10 成人32/儿童不虚构3D | 模型成人32与隐藏乳牙核对；Flutter儿童2D/无iframe通过 |

## 实际依赖来源与复跑

插件使用已锁定版本，控制器/JavaScript channel/gestureRecognizers接口对照本机包源码及[webview_flutter4.8.0官方文档](https://pub.dev/packages/webview_flutter/versions/4.8.0)。模型稳定API对照指定DentalVista/lite.js，不依赖压缩变量名。

Flutter分析、测试、Web构建沿用Dart执行SDK的flutter_tools.snapshot（命令见本轮日志）。Android以进程级JAVA_HOME指向既有JDK17，android目录执行：

```powershell
./gradlew.bat --offline --no-daemon -I ../output/stage1B_v1.0/local-maven.gradle '-Ptarget=lib/main.dart' '-Ptarget-platform=android-arm,android-arm64,android-x64' assembleDebug
```

本机Playwright CLI运行 tools/verify-stage3c-preview.js、tools/verify-stage3c-flutter.js、tools/verify-stage3c-extra.js；原件/APK/存档核验运行 tools/verify-stage3c-integrity.ps1。浏览器须使用隔离上下文，不向日常用户浏览器写入测试记录。


交付前补充复核：专项工作台仅在宿主页设置两个预览 iframe 的 src，独立页不递归预载工作台；空 favicon 内联。最后一次预览36/36、专项7/7仍通过，工作台无零尺寸Framebuffer警告，无未捕获异常；保留原Three弃用提示。证据preview-delivery-log.txt / extra-complete-log.txt。至此停止。
