**2026-12-28 · Flutter 家庭版 0.8.0+22** 主工程迁移 20 个网页入口，增加独立模拟模式、牙位聚焦、检测待确认保存和成员对话依据。保留真实 U-Net、Qwen 与家庭库。ARM64 包已签名校验。首屏对照和桌面测试有记录，未完成像素、真机及实物验收。详见 [迁移与验证](NATIVE_PARITY.md)。

# stage6_v2.0 · 2026-12-15 原生迁移补充

本轮原始牙齿HTML、牙刷GLB及模型SVG字节保留；自有assets/web/dental/care-bridge.js只增透传模型原有name.en供原生英文牙名。新增assets/fonts/NotoSerif-Regular.ttf和assets/licenses/NotoSerif-OFL.txt用于离线英文标题，来源/哈希见assets/licenses/THIRD_PARTY.md。正式包18项资源哈希与双字体登记通过，详见[APK资源记录](verification/stage6_v2.0/apk-integrity.json)；实际Flutter Web模型检查不代表手机系统WebView验收。

---

# Stage7资产审计 · stage7_v1.0

2026-12-14 13:26:30 +08:00。模型/查看器/Bridge/许可未修改；5组原资源/副本SHA一致，产品138份字节未改，详见../output/stage7_v1.0/source-audit.json。当前Flutter Web真实牙刷57批次、成人32恒牙/独立20乳牙、重载及成员隔离14项通过；HTML两模型单文件断网及FDI/重载通过。新Debug APK16项模型/图标/字体/许可包内SHA匹配、签名通过。此为桌面开发验证，Android真机未测。

成人主入口只支持32恒牙，儿童由另一个独立20乳牙HTML提供，不支持混合牙列或个人扫描；保留MIT/Three.js/OFL许可。原始F:/WorkBuddy_workplace/...牙齿目录及E:/工作 temp/...牙刷目录均只读；牙刷公开分发许可未确认。Dart新PDF使用现有PNG测试fixture，HTML新PDF使用本轮实际模型采集。详见STAGE7.md；以下历史记录保留。

---

# stage5_v1.3 · 模型操作矢量同步

capture.svg已替换为用户screenshot-fill.svg原字节（旧相机留在archive/stage5_v1.2）。clear/restore沿用原SVG。网页design_preview/assets/icons/dental和Flutter assets/icons/dental三份文件一致；release-info.json记录22px/44px和实际边界中心。Flutter使用同路径生成的Dart Path，不引入新SVG依赖。

牙刷/牙齿模型、查看器、Bridge与许可字节未改；12项APK包内资产SHA校验通过。原生截图native-toolbar.png及vector-import.json见output/stage5_v1.3/；模型外观/交互仍待目标手机验收。

---

以下为历史记录；当前状态以上文为准。

# stage5_v1.2 · 工具栏SVG资产

新增design_preview/assets/icons/dental/capture.svg、clear.svg、restore.svg；相机轮廓由用户PNG参考重绘，另两份用户SVG源文件按字节复制，运行内联同一组路径。参考与来源说明：sources/stage5_v1.2/。这些是模型操作按钮图标，不替代真实3D。

牙齿/牙刷模型、查看器/Bridge、许可与报告PNG生成逻辑保持不变；原资源目录只读。修改前完整模型/报告快照archive/stage5_v1.1/。

---

以下为历史记录；当前状态以上文为准。

# Stage5_v1.1 · 报告截图资产 · 2026-12-09

网页报告新增三张来自真实离线牙齿模型的PNG渲染，正前0°、模型左前+60°、右前−60°，固定俯仰与距离/zoom1.45。图像按所选范围最新记录生成，嵌入PDF，不替代可交互3D。使用既有恒牙/乳牙HTML+care-bridge；原模型几何、GLB、查看器与许可字节未改，原资源目录只读。

新模块design_preview/report-dental-snapshots.js，运行只用相对资源路径；图片临时内存缓存、渲染后释放WebGL，无模型重导出/无网络服务。旧网页/全部模型/报告已先冻结archive/stage5_v1.0/。

---

以下为历史记录；当前状态以上文为准。

# Stage5资产核对 · stage5_v1.0 · 2026-12-09

本轮未新增/替换模型、图片、字体资产或许可，不改原资源目录。用户指定牙齿单文件/DentalVista与牙刷原目录可访问；档案详情继续使用现有局部模型，保存记录重放已浏览器检查。业务报告不从3D颜色反推覆盖率，历史牙列不按当前年龄改写。

新增仅HTML数据/视图/CSS与验证文档；PDF样例是当前报告导出，非模型替代品或Flutter正式报告。完整变更及验收见STAGE5.md。

---

以下为历史记录；当前状态以上文为准。

# Stage4 HTML资产核对 · 2026-12-09

用户指定牙齿HTML、DentalVista与牙刷原目录本轮可访问，原件未改。继续使用既有局部3D适配器与工程模型：成人HTML SHA256 d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1；乳牙HTML SHA256 37d8ce11b402e1b575bd6cac8c29f923f6c9c9eb1961775d2b48d5dcf03f7644。与存档逐字节一致，运行只用相对路径。本轮不新增资源/许可、不改模型源码；Stage4结果将同一Mock草稿交给既有Bridge，浏览器验证通过，原生未测。

---
以下为历史记录，当前状态以上文为准。

# 当前资产补充 · stage3D_v1.1（2026-12-06）

原始牙齿/牙刷文件及APP模型副本字节不改；仅修复Native探针抢占canvas和按年龄自动选择模型。<12乳牙、>=12恒牙，健康页不提供手动牙列选择；该策略不是实际牙列判断。20乳牙约3岁完整教学模型/32恒牙、混合牙列未支持边界保留。来源/许可原文和SHA沿用下表。

新离线HTML与分享ZIP已实际包含双牙列、牙刷及完整DentalVista/Three.js许可，并分别通过断网/独立服务检查。APK0.4.1+14对牙刷HTML/JS/GLB、两种牙齿、Bridge与两许可共8项包内SHA通过。完整结果output/stage3D_v1.1/summary.json；原生设备验收仍待测。修改前archive/stage3D_v1.0/（230文件）。

---
以下为历史盘点（旧手动选择展示偏好已停用）：

# Stage 3D 乳牙/恒牙增量盘点 · stage3D_v1.0

验证日期：2026-12-06 Asia/Shanghai。用户指定资源根目录 **F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集** 实际可读取；17处预期源文件/目录检查成功。根目录相对路径与完整路径逐项见 output/stage3D_v1.0/asset-audit.json。原资源只读。

| 相对资源源文件 | 工程内副本 | bytes | SHA-256 |
| --- | --- | ---: | --- |
| `牙齿乳牙_精简交互预览.html` | `assets/web/dental/牙齿乳牙_精简交互预览.html` | 756591 | `37d8ce11b402e1b575bd6cac8c29f923f6c9c9eb1961775d2b48d5dcf03f7644` |
| `牙齿牙龈_精简交互预览.html` | `assets/web/dental/牙齿牙龈_精简交互预览.html` | 756034 | `d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1` |
| `DentalVista/LICENSE` | `third_party_licenses/DentalVista_LICENSE.txt` | 1326 | `41209aa89fa91e0d5189a29534f7a6a41e4d278aa6da36b6c615df68dc26b42a` |
| `DentalVista/LICENSE` | `assets/licenses/DentalVista-LICENSE.txt` | 1326 | `41209aa89fa91e0d5189a29534f7a6a41e4d278aa6da36b6c615df68dc26b42a` |
| `DentalVista/node_modules/three/LICENSE` | `assets/licenses/Threejs-LICENSE.txt` | 1081 | `8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc` |

成人与乳牙分别对应32恒牙/约3岁完整20乳牙，保留上下牙龈；混合牙列不支持，不按成员年龄自动匹配。当前Flutter均使用上表单文件+局部WebView，pubspec目录登记生效；不复制node_modules或源码树作为模型运行依赖。

维护：资源根目录下DentalVista/lite-child.html、lite-child.js、lite-child.css，构建vite.lite-child.config.js→dist-lite-child/，verify_child.mjs；成人lite.html/lite.js/lite.css与vite.lite.config.js→dist-lite/。源码与原构建目录已实际检查，本轮不修改/重建。未来维护必须先复制到受控工作副本并存档，构建后读取HTML中的真实script/link引用再内联，不写死hash；改共享src/须两种入口同时重建与回归。

原始许可完整路径：F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\DentalVista\LICENSE；Three.js原始许可：F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\DentalVista\node_modules\three\LICENSE。来源https://github.com/FreedomIntelligence/DentalVista；本地README/源码/交接核对完成，无额外上游背书声明。Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence全文随App打包；详情入口为模型卡片/我的→关于，完整许可离线可读。

**原始HTML两份均缺少可检索版权行/@license注释**，详见审计JSON；原始字节保持一致，另行打包完整DentalVista/Three.js许可，未将缺失说成已存在。完整MIT及附加“平均尺寸教学示意、不是个体扫描、不得用于临床诊断或治疗”文字原样保留。

修改前archive/stage3C_v1.4/，生成Android版本配置另存archive/shared_v1.0/。开发侧验证与未执行项见STAGE3D.md、output/stage3D_v1.0/summary.json；无连接设备/AVD，Mate70原生验收待测。原牙刷运行GLB及Stage3B底座/Stage3C性能处理保留，不赋予其新增分发许可。

---
以下均为历史记录，Stage3A/3C的“儿童二维”及“当前版本”等表述不代表Stage3D：

# 当前3D资产 · stage3C_v1.4

更新：2026-12-06 15:26:46 GMT+8。牙齿原单文件、care-bridge.js、32恒牙/成人边界及MIT未改。牙刷外部原目录及工程assembled.glb未改（SHA-256 f4685e570c25b961aac0b4a78c13ec81b3f4c29a757eea6d0b3721d6c38b22f5）；新增运行副本assets/models/toothbrush/assembled-runtime.glb，52,069,388bytes，SHA-256 49506860d11f39094ee5ee0049e5dddbff03392afe8f1828e81d7f83a47cf36e。

静态合批/完整三角形/同材质及透明顺序保留，483→57批次，2,213,344→1,398,406顶点，1,538,360三角形未减。原AABB/底座锚点作为extras保留；逐位置分量浮点舍入检查6,640,032项，最大误差约7.45e-9模型单位。正面/侧面像素对照通过。两份查看器同步VAO、闲时倒影与初次GL错误查询，不再逐帧读回画布。Flutter/APK/网页/分享/正式离线使用同一运行GLB；原GLB仍保留作重建来源。

用户复位.svg只读副本docs/feedback/stage3C_v1.4/reset-source.svg；标准assets/icons/reset.svg、原生lib/ui/reset_icon.dart，46条填充路径操作，无新增插件或字体。运行数据/未知语义与截图持久化不改。

本轮HTML牙刷56/Flutter Web45、牙齿93、三交付各320+83、像素2、SVG/过渡5及APK538通过；目标Mate70原生性能与触控仍待复验。来源与资源版权说明保留；没有宣称牙刷获得新的对外分发许可。修改前archive/stage3C_v1.3/。详见../PROJECT_CONTEXT.md。

以下为历史盘点记录。

---

> stage3C_v1.3 · 2026-12-06：牙齿模型相机工具区精简为框内右上角单个48px复位键，上/右12px；HTML与Flutter0.3.4+11同步。新APK deliveries/stage3C_v1.3/AI-Tooth-Elf-stage3C_v1.3-release.apk。修改前archive/stage3C_v1.2/，229项目文件+导航及独立ZIP。原模型/Bridge/牙刷/许可未改。用户华为Mate70 / HarmonyOS4.3.0报告牙刷加载卡顿、切页卡顿与文字重影，均未解决；见[手机性能问题](ANDROID_PERFORMANCE_ISSUES.md)。建议现在先解决基础问题，再继续功能，最后统一打磨。15测试、Flutter Web93、三种HTML各320+83、完整性540/12与APK484通过；Agent未在目标机复现或测性能。交接后停止。

---

> 安卓验收包 · stage3C_v1.2 · 2026-12-06：Flutter0.3.3+10已同步当前网页牙齿工具区并生成最终Release/AOT APK：deliveries/stage3C_v1.2/AI-Tooth-Elf-stage3C_v1.2-release.apk，44,265,123bytes。原单文件、共用care-bridge.js、牙刷和许可未改，APK资源哈希逐项一致，三ABI libapp/libflutter与public JavascriptInterface入口已查。15项测试、浏览器83+专项11、最终Release检查与460项完整性通过。修改前archive/stage3C_v1.1/（217源文件+导航及独立ZIP）。网页仍stage3C_v1.1，本轮未重建HTML分享；真机安装/原生GPU/触控/FPS/内存待测，见[安卓验收清单](ANDROID_ACCEPTANCE_stage3C_v1.2.md)。交接后停止。

---

> 完整平台 · stage3C_v1.1 · 2026-12-06：当前单文件HTML + __lite已置入完整17页平台的牙齿健康/单次检测详情，电脑/手机和工作台共用同一模型及演示记录。原件/副本哈希不变，GLB已退出当前Web运行及新分享包；Flutter仍0.3.2+9/v1.0，本轮没有改APK。活动/分享包/file://单文件各320/320双形态和73/73专项，存档/ZIP504/504、导出12/12。成人32、儿童2D、紫红局部Shader与许可边界不变。入口index.html?rev=stage3C_v1.1；专项stage3c.html是旧v1.0联调页。先存档archive/stage3C_v1.0/（211项目文件+工作区导航及独立ZIP），详见[STAGE3C](STAGE3C.md)和output/stage3C_v1.1/README.md。更新交接后停止；真机未验收。

---

> Stage 3C 更新 · stage3C_v1.0 · 2026-12-06：已采用本地单文件 HTML + Flutter 局部 DentalModelWebView。原始单文件756,034 bytes及其 SHA-256保持不变，MIT版权两份保留并随APK分发；新增 care-bridge.js 为项目适配层，共用原型/Flutter。补齐完整选牙元数据、参数校验、Repository保存/重载恢复、私有截图保存及尺寸/精确复位。成人32颗、儿童20牙位二维、#a32178局部Shader及教学边界不变。HTML36/36、Flutter测试14/14、浏览器83/83、专项7/7、APK编译和332项文件核验通过。D盘adb无连接设备，现代Android原生WebGL/Channel/离线冷启动/触控/FPS/内存仍未验收；不覆盖下方历史测试结论。实现/路径/实际命令/10项验收矩阵见 [STAGE3C.md](STAGE3C.md)，证据 output/stage3C_v1.0/。修改前 archive/project_v1.4/，新APK deliveries/stage3C_v1.0/。更新交接后停止。

---

> 后续状态 · 2026-12-05：Stage3B_v1.0已补齐App牙刷缩放、手势复位及独立首页组件，见[Stage3B交付](STAGE3B.md)。下文保留Stage3A_v1.0当时的资源盘点和真实测试结论；牙齿复位阻尼及现代Android原生验收仍待完成，不改写旧测试结果。

---

# 阶段 3A：牙刷与牙齿 3D 资源盘点、接入验证

版本：**stage3A_v1.0**；日期：**2026-12-05（Asia/Shanghai）**。

本轮完成资源定位、原件与项目副本核验、桌面浏览器验证及现有 Flutter Web 接入复核。**尚不能判定全部验收通过**：牙齿相机精确复位有阻尼残留；App 牙刷查看器没有缩放；现代 Android WebView / 真机 GPU / 原生 JS Channel 尚未验证。未修改原始资源、模型源码或运行页面，未开展检测业务或下一阶段。

修改前快照：`archive/project_v1.3/`，155 个文件逐项复制、读取、SHA-256 一致；见其 `ARCHIVE_MANIFEST.md` / `SHA256SUMS.txt`。本轮新增清单、许可证交付副本、验证脚本/证据，更新交接与变更记录。HTML 运行版本仍为 `stage1A-2_v1.10`；Flutter 仍为 `stage1B_v1.4 / 0.2.4+6`。

## 1. 实际资源位置与文件核验

先按精确文件名搜索可访问工作区，发现工程内已有副本；随后实际读取用户给定原始目录进行确认。以下路径均本轮实际可访问，不是推测或待用户补充的路径。

| 资源 | 实际绝对路径 | 大小 |
| --- | --- | ---: |
| 牙齿资源包 | `F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\` | 目录 |
| 唯一优先运行入口 | `F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\牙齿牙龈_精简交互预览.html` | 756,034 bytes |
| 可编辑源码 | `F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\DentalVista\` | 目录 |
| 牙刷原始资源包 | `E:\工作 temp\teeth\AI护牙精灵-模型离线网站\AI护牙精灵-V6离线网站\` | 目录 |
| 牙刷离线工作台 | 上述牙刷目录下 `viewer.html` | 见 asset-audit.json |
| 牙刷整机 GLB | 上述牙刷目录下 `models/assembled.glb` | 80,987,496 bytes |
| 可选牙齿 GLB | 上述 DentalVista 目录下 `blender/dentalvista.glb` | 10,475,180 bytes |

工程根为 `F:\GPTworkplace\re_develop_app\ai_tooth_protection_elf\`。下文工程文件均相对此目录；Windows 原始绝对路径仅记录于维护文档/验证脚本，没有写入 App 运行路径。

五组原件／副本 SHA-256 全部一致，包括主入口、既有运行许可证、新增交付许可证、牙刷整机及历史 HTML 牙齿 GLB。证据：`output/playwright/stage3A_v1.0/asset-audit.json`。

- 牙齿主入口及副本：`d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1`。
- DentalVista 许可证三处核对：`41209aa89fa91e0d5189a29534f7a6a41e4d278aa6da36b6c615df68dc26b42a`。
- 牙刷整机及副本：`f4685e570c25b961aac0b4a78c13ec81b3f4c29a757eea6d0b3721d6c38b22f5`。
- 牙齿备选 GLB 及历史原型副本：`2b78bd912ef708e9a8a3bba76c8cb374e93fe171ed2fb944764c7e7512d5abec`。

## 2. 牙齿主入口：离线与 WebGL 实测

使用独立临时配置的桌面 Chrome。浏览器设置为 **offline=true 后通过 file:// 重新打开原始主入口**；全过程只记录到该本地 HTML 请求，**没有 HTTP/HTTPS 运行请求、没有本地服务器依赖**。这不等同于物理断开网卡，但浏览器网络离线模式和请求监测均已执行。

静态检查为 1 个内联 `type="module"` 脚本、1 个内联样式，无外部 script/link 引用。Three.js 运行时与程序化模型构建逻辑在同一文件内，WebGL2 场景实际生成、点选与截图可用；未以图片冒充模型。

| 检查 | 本轮结果 |
| --- | --- |
| 初始化门控 | 确认 `window.__lite.ready === true` 后才操作接口 |
| 成人牙列 | 32 颗可见恒牙，FDI 11–18、21–28、31–38、41–48；乳牙隐藏 |
| 牙龈 | `gum_upper`、`gum_lower` 均可见 |
| 区域 | 全口32／上颌16／下颌16／前牙12／后牙20，牙位归属正确 |
| 张口 | `model.setJawOpen(0)` 与 `.25` 改变下颌变换，UI 滑块可达100 |
| 旋转、缩放 | Pointer 拖动、滚轮、放大按钮均改变相机 |
| 点击 | 射线定位牙面后真实鼠标点击，`select` 事件回传相同FDI |
| 菌斑 | `setFDI(14,.36)`、`getFDI(14)`、Shader uniform 均为 `.36`；清空全部牙位成功 |
| 颜色与100% | uniform 固定 `#a32178`；100%截图中牙面射线采样1681点，白色972点、紫红613点，确认局部斑块及白色保留；这些计数不是临床覆盖率测量 |
| 截图 | `viewer.capture()` 同步返回 PNG data URL；拍照按钮生成可保存的PNG |
| 尺寸 | 1440×900桌面、390×844手机画布；另核对360/430宽度，调用 `viewer.resize()` 后画布尺寸正确、无文档横向溢出 |
| 不持久化 | 设置菌斑后刷新，恢复模型默认零参数；业务侧必须重放记录，不能把默认白牙当作已检测零值 |
| 控制台 | 无 console error、无未捕获异常；有两类已记录的弃用警告 |
| 精确复位 | **未通过**：旋转后点击复位仍有相机阻尼残留，见下文 |

主检查 **30/31通过**，保留未通过项，不报告为31项全通过。另有独立复位复核：初始相机 `[0,40,250]`；旋转后复位约2.2秒时仍为 `[-10.0127,43.8561,249.2149]`，与初始位置距离约10.7583模型单位。`controls.enableDamping=true`、`dampingFactor=.08`；lite.js 的复位处理只设置位置/target并 update，未清理旋转残留。该结果符合阻尼残留原因，**本轮没有修改原始源码或压缩产物，也未修复此问题**。缩放后复位的定点复核误差约0.0016单位，不能用它覆盖旋转后失败。

警告为 `THREE.Clock` 已弃用（建议 Timer）及 `PCFSoftShadowMap` 已移除（自动使用 PCFShadowMap）。属于资源现状；没有把控制台写为零警告。

证据：`dental.json`、`reset.json`、对应原始 `*-log.txt`、`dental-100-desktop.png`、`dental-390.png`、`dental-photo.png`，均位于 `output/playwright/stage3A_v1.0/`。已查看桌面/手机截图。手机这里只验证画布适配，不宣称原始工具面板完成产品视觉验收或手机真机验收。

## 3. 源码与重建链路

以下文件均实际读取，原目录保持原样：

| 文件 | 作用 / 实现位置 |
| --- | --- |
| `DentalVista/lite.html` | 入口、五种区域按钮、jaw/plaque滑块、FDI选择、截图/缩放/复位控件 |
| `DentalVista/lite.js` | 构建模型、移除非牙齿/牙龈结构、隐藏乳牙、attachPlaque Shader、setRegion、选择事件；末尾公开 `window.__lite` |
| `DentalVista/lite.css` | 原始查看器布局和手机样式 |
| `DentalVista/src/model/build.js` | `OralModel.setJawOpen` 等模型结构变换 |
| `DentalVista/src/viewer/scene.js` | WebGL查看器、resize及同步capture（渲染后立即toDataURL） |
| `DentalVista/src/viewer/interact.js` | Pointer/Raycaster点选与select事件 |
| `DentalVista/vite.lite.config.js` | `base:'./'`、`target:'es2022'`、入口lite.html、输出dist-lite |
| `DentalVista/package.json` | 源包1.0.0；声明three `^0.187.0`、vite `^8.3.5`；这是声明范围，不等于本轮安装解析版本 |

只有需要维护模型功能时才在**另建工作副本并存档后**执行：

```powershell
# 在复制出来的 DentalVista 源码目录执行；本轮未执行安装或重建。
npm install
npx vite build --config vite.lite.config.js
```

构建结果在 `dist-lite/`。按交接约定，将 `dist-lite/lite.html` 的JS/CSS引用内联为 `<script type="module">` / `<style>` 后才形成新的主交付；此链路本轮只读检查，**未验证重新内联的产物**。不反向修改压缩主HTML；不把node_modules、完整版dist、截图/视频作为Flutter运行依赖。

## 4. Flutter资产、WebView与JS Bridge

资产已由历史阶段接入，本轮没有重复覆盖相同文件或更改pubspec/依赖。

| 项目项 | 当前实际状态 |
| --- | --- |
| 主入口副本 | `assets/web/dental/牙齿牙龈_精简交互预览.html`，与原件哈希一致 |
| pubspec.yaml | 已登记 `assets/web/dental/`、`assets/web/toothbrush/`、牙刷整机GLB及 `assets/licenses/` |
| 牙齿组件 | `lib/features/health/health_page.dart` 的 `DentalModelWebView`，仅模型区域交给 `ModelSurface` |
| Native实现 | `lib/features/models/model_surface_native.dart`：rootBundle读单文件，再loadHtmlString；JavaScript unrestricted，WebGL2兼容检查，CareBridge接收消息 |
| Web实现 | `lib/features/models/model_surface_web.dart`：局部srcdoc iframe，带实例channel/同源校验及parent命令来源检查 |
| 桥接 | `lib/features/models/model_bridge.dart`：等待真实 `__lite.ready`，页面加载完成不作ready依据；0–100除100，null跳过，clearAll后重放 |
| 消息与截图 | ready/select/capture/error；截图同步执行capture并立即发送，Flutter接收PNG显示弹窗 |
| 持久化责任 | 业务按成员/牙位/时间读取本地Demo记录并重放；模型内置参数不是健康数据存储 |
| 实际解析插件 | webview_flutter4.8.0、android3.16.4、platform_interface2.10.0；iOS传递依赖不等于已验证iOS |

**本轮验证**：既有Bridge测试2/2；当前源码Flutter Web（HTML renderer、no-pub）构建成功；Chrome集成8/8。实际验证ready/32恒牙、牙位14的36→0.36及API回读、区域控制、模型选牙事件到Flutter弹窗、同步PNG到Flutter、页面刷新后的记录重放，以及首页真实牙刷加载。含1440×900、390×844截图。此处选牙集成由模型真实select事件触发；真实Pointer点牙另外在原始单文件测试完成。

Web构建保留一条已有字体提示：预期CupertinoIcons但未声明对应字体；构建成功，本轮没有调整字体/依赖。证据：`flutter-bridge-test.log`、`flutter-build-web.log`、`flutter-web.json`、`flutter-web-log.txt`和Flutter截图。

**仍未验证**：本轮未运行现代Android WebView、实机GPU、触摸/手势与原生CareBridge通道，也未重建/安装APK。Chrome srcdoc消息通过不能作为Android插件联调通过。历史旧WebView66不兼容的记录仍只是历史证据。本轮不宣称原生接入已验收。

**HTML原型历史差异**：`design_preview` 仍使用旧GLB / `__dentalEmbed` 局部查看器；它不是Flutter指定的单文件 / `__lite` 主方案。此次没有改动整套原型或把该GLB升级为App默认入口，既有HTML v1.10及Design System视觉确认仍待用户完成。

## 5. GLB仅为备选

`DentalVista/blender/dentalvista.glb` 本轮解析为GLB2：**174节点、138网格/图元**，包含成人`t11`…`t48`、`gum_upper`、`gum_lower`，以及硬/软腭、舌等其他结构。**此实际文件只发现32个`tXX`牙节点，未发现`t51`…`t85`**，不将交接中描述的所有可能乳牙节点当作本文件已有内容。节点全表见asset-audit.json。

本轮做文件结构解析及历史原型副本一致性核验，没有进行Unity/Unreal/新原生引擎导入测试。GLB不是当前App入口，不包含精简HTML运行时的菌斑Shader、区域筛选、张口控制和UI状态；改用原生引擎需另行实现并取得用户决定。`DentalVista/tools/export-glb.mjs`已读取存在，本轮未重新导出。

## 6. 牙刷：独立验证结果

原始 `viewer.html` 是自包含离线工作台。浏览器offline模式、file://打开，实际得到19组结构、16个演示镜头、8个演示光源；Pointer旋转、滚轮缩放、复位到整机模式均通过。模拟WebGL不可用时显示“未能启动/新版浏览器”提示，截图保留。硬件参数/照明仍是原始概念演示，不构成真实设备能力验收。

App使用 `assets/models/toothbrush/assembled.glb`，加载483个实际图元；项目资产中的 `assets/web/toothbrush/index.html` / `viewer.js` 是轻量独立查看器。原/副本哈希一致，HTML与Flutter首页各有实际加载证据；两套牙齿资源未混用。

| App牙刷检查 | 结果 |
| --- | --- |
| 加载、Pointer旋转 | 通过，真实GLB像素随旋转变化 |
| 复位 | Home恢复到与默认正面直立完全相同的画面 |
| 尺寸 | 1440×900、390×844、360×740、430×932独立画布适配通过 |
| 缩放 | **未实现**：滚轮前后画面不变，viewer.js无wheel/pinch处理；不能将原始工作台缩放通过写成App缩放通过 |
| 加载失败 | 中断GLB请求后显示明确失败提示，无图片/视频代替3D |

`brush.json`中的17/17是盘点/验证断言数，其中一项确认“测得缩放不可用”，**不代表17项产品功能全部具备**。中断GLB请求时有预期`Failed to fetch`警告；正常运行无未捕获异常。截图含原始工作台、App两尺寸和两种失败提示。牙刷整机约77.24MiB，本轮没有做移动端内存/FPS性能验收或资源压缩。

## 7. MIT许可与交付范围

- 原始 `DentalVista/LICENSE` 保持不动，保留MIT全文、`Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence`，及教学示意/非个体扫描/非临床声明。
- 本轮按指定交付路径新增 **`third_party_licenses/DentalVista_LICENSE.txt`**；字节与原件一致。
- 既有打包运行路径 `assets/licenses/DentalVista-LICENSE.txt` 继续由pubspec登记，并在 `lib/main.dart` 的LicenseRegistry展示；新增副本不要求重复打包或改动pubspec。
- `assets/licenses/THIRD_PARTY.md` 补充两种许可路径。MIT不自动覆盖牙刷整机资源；牙刷对外分发授权仍待确认，未公开发布。
- App运行不需要原资源包完整目录、源码、node_modules或原始工作台中的截图/视频。

## 8. 数据、模型与验收边界

仅成人32恒牙教学示意，不支持当前UI中的真实儿童乳牙/混合牙列；儿童页面继续使用清楚标注的20牙位二维模板。牙龈/牙齿不是用户扫描，不用于临床诊断或治疗。

紫红局部菌斑是Shader视觉模拟；coverage参数不是牙面像素面积或经临床验证的检测覆盖率，不能从颜色反推记录。业务0–100仅在桥接处除100；模型0–1直接传入。null/缺失为未检测，0为已检测零值，二者不可混用。

模型不持久化，Flutter须按成员/牙位/检测时间保管数据并在ready/重建后重放。登录、设备状态、记录、助手均仍是Demo；未接入真实后端、硬件、检测或AI。助手“仅供参考，不替代专业牙医检查”边界保持。

本阶段停止在 **stage3A_v1.0盘点交付／待用户确认**。待处理为牙齿复位阻尼、App牙刷缩放、现代Android原生联调、实机性能/触控、最新视觉确认及牙刷分发许可；本轮不自动进入3B或其他阶段。
