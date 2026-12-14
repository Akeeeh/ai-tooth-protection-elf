> 当前增量为[stage3D_v1.1](STAGE3D_v1.1.md)：牙刷画布冲突修复，年龄<12自动乳牙/>=12自动恒牙，无健康页手动选择，新增HTML/ZIP/APK正式交付。下文是v1.0历史。

# Stage 3D · 儿童乳牙接入与许可交接

日期：2026-12-06（Asia/Shanghai）。版本 **stage3D_v1.0 / Flutter0.4.0+13 / HTMLstage3D_v1.0**。本轮只执行Stage3D；Stage4未开始。开发侧验收与原生设备验收分别记录，不能互相替代。

## 修改前存档与版本

- `archive/stage3C_v1.4/`：216份源码/配置/关联资产/正式文档及工作区导航，保留目录结构，逐一读取与SHA-256核验。清单`ARCHIVE_MANIFEST.md`、`SHA256SUMS.txt`。
- `archive/shared_v1.0/`：完整的`android/local.properties`及其清单/SHA，修改前为0.3.5+12；仅将生成APK版本更新为0.4.0+13，原SDK路径未变。
- 已存档文件和历史交付均只读保留。没有自动提交或推送，原有未提交工作保留。初始`deliveries/stage3D_v1.0/*-release.apk`为中途候选，最终文件为`AI-Tooth-Elf-stage3D_v1.0-release-verified.apk`，两者不覆盖。

## 资源路径、对应关系与来源

原始资源根目录实际可读取：

`F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集`

| 牙列 | 原始完整路径 | Flutter副本 | bytes | SHA-256 |
| --- | --- | --- | ---: | --- |
| primary | `F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\牙齿乳牙_精简交互预览.html` | `assets/web/dental/牙齿乳牙_精简交互预览.html` | 756591 | `37d8ce11b402e1b575bd6cac8c29f923f6c9c9eb1961775d2b48d5dcf03f7644` |
| permanent | `F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\牙齿牙龈_精简交互预览.html` | `assets/web/dental/牙齿牙龈_精简交互预览.html` | 756034 | `d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1` |

两副本与原件逐字节一致。`pubspec.yaml`登记`assets/web/dental/`，实际Web构建及APK包含乳牙文件。运行时不复制源码树、`node_modules/`或启动牙齿服务器；牙刷既有只读loopback宿主另属独立资源。

资源根目录下维护链路：

| 项目 | 乳牙 | 成人 |
| --- | --- | --- |
| 源码 | `DentalVista/lite-child.html`、`lite-child.js`、`lite-child.css` | `DentalVista/lite.html`、`lite.js`、`lite.css` |
| 配置 | `DentalVista/vite.lite-child.config.js` | `DentalVista/vite.lite.config.js` |
| 构建目录 | `DentalVista/dist-lite-child/` | `DentalVista/dist-lite/` |
| 验证脚本 | `DentalVista/verify_child.mjs` | 既有原型与本轮成人回归 |

上述预期路径均已实际检查。完整17处路径的可访问性、大小、SHA、验证时间见`output/stage3D_v1.0/asset-audit.json`；源码/目录不是App运行依赖。没有找到`交接文件(2).md`，用户明确同意依据现有`交接文件.md`第15节及实际源码继续。已保存交接及本地README于`docs/sources/stage3D_v1.0/`；没有把聊天附件路径当作模型来源路径。

未来维护须先复制源码到受控工作副本并存档，然后分别执行`npx vite build --config vite.lite-child.config.js`或成人配置。读取生成HTML的实际script/link引用后重新内联，不写死hash文件名。修改共享`src/`时两入口均须重建并验收。本轮只改App适配层，原始源码/产物均未改，未声称验证过重建/内联链路。

## 界面、Bridge与数据恢复

- 沿用`lib/features/health/health_page.dart`中的`DentalModelWebView`、`ModelSurface`及现有导航/配色/卡片；HTML健康/历史页在同一区域同步接入。没有新增第二套健康页，没有将整站HTML装入WebView。
- `models.dart`的`DentitionModel`统一资源/FDI；健康卡片提供“乳牙示意 / 恒牙示意”。`dentition_preferences.dart`用现有`DemoStore`保存每个成员的展示偏好，不将年龄当作实际牙列。默认沿用原有演示配置。
- 乳牙固定约3岁完整20牙列：51–55、61–65、71–75、81–85；成人32恒牙：11–18、21–28、31–38、41–48。两种入口都保留上下牙龈。约3岁及“暂不支持混合牙列；不代表个人实际牙齿状态”可见；6–12岁成员有额外边界说明。
- 实际插件：`webview_flutter 4.8.0`、Android实现`3.16.4`、接口`2.10.0`，未新增运行依赖。Native用`rootBundle.loadString`→`loadHtmlString`；Web是局部`srcdoc`iframe。
- 共用`assets/web/dental/care-bridge.js`，等待`window.__lite.ready === true`，轮询30秒上限且可取消，外层35秒超时/重试。乳牙校验`dentition=primary`、`age=3`、恰好20个唯一`primaryFDI`；成人允许缺少这些新字段。加载/初始化/WebGL失败有错误状态，不用静态图替代模型。
- Dart与JS均检查牙列/FDI/有限coverage；业务0–100仅在边界除100，模型统一0–1。写入前检查`getFDI`非null，并回读校验；非法/恒牙FDI向乳牙入口写入会被拒绝。`null`模型牙位不存在，与业务缺失/未观测、已观测0%分别处理。
- `DetectionRecord.dentition`随记录存储；Repository schema2兼容旧schema1，仅依据已知FDI集合推断旧牙列，空/混合集合保留待核实，不按年龄改写。记录身份包含成员/牙列/检测时间与记录ID，不改号复制。健康页只取当前成员、当前牙列、当前记录。
- 原生私有JSON/Web localStorage架构保留；截图扩展为成员+牙列+记录隔离，保留检测/截图时间。旧截图因已知原功能只支持成人而迁移permanent，未按年龄推断。
- 实例加载channel、成员/牙列及snapshotId过滤旧消息；重载/成员/牙列/记录切换重建同一区域，取消旧轮询/监听/observer与动画循环，释放旧GPU资源。没有声称完成Android长期内存/FPS验证。
- 五区域、张口、旋转、缩放、阻尼清理后的复位、选牙、同步PNG到原截图存储保留。Flutter在模型外滚动；原HTML内部工具条由适配层隐藏。紫红`#a32178`为牙冠局部Shader，未改成整牙换色，不反推真实面积。

## 来源、完整许可和离线入口

来源项目DentalVista；FreedomAI 自由动脉 / FreedomIntelligence；[来源仓库](https://github.com/FreedomIntelligence/DentalVista)。本地README、LICENSE、交接和源码已读取；没有声称本地衍生版是官方APP、官方授权合作或获得额外背书。儿童源码实际调用`setAge(3)`、筛选乳牙、重建乳牙牙龈并沿用局部菌斑可视化；未虚构本地修改作者。

原始许可路径为资源根目录`DentalVista/LICENSE`。全文原样复制到：

- `third_party_licenses/DentalVista_LICENSE.txt`：交付副本。
- `assets/licenses/DentalVista-LICENSE.txt`：实际随App打包的副本，含完整MIT和全部附加限制。
- `assets/licenses/Threejs-LICENSE.txt`：实际随包Three.js的完整许可，原件为资源根目录`DentalVista/node_modules/three/LICENSE`。

保留版权行：`Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence`。两份原始HTML没有可检索的版权行/@license标记；本轮保留原件字节，并附完整DentalVista与Three.js许可，不把原始缺失标为已有或声称已修复上游压缩流程。

模型卡片“模型来源与许可”及“我的→关于此演示→模型来源与许可/第三方许可”可查看来源、版权、本地修改、完整许可和用途限制。两份许可在Flutter `LicenseRegistry`登记；启动预读资产，Web在本次运行后首次断网打开完整许可也可读取，Android从APK读取本地字节。完整许可替换来源弹层，使用根Navigator关闭弹层，不退出健康页；有专门回归测试。

模型基于平均尺寸，为参数化教学示意，不是个人口腔扫描，不得用于临床诊断或治疗。菌斑参数是模拟数据，不是临床测量或疾病诊断。来源署名不代表背书。牙刷模型另属独立资源，未替其宣称获得DentalVista的MIT许可或新的公开分发授权。

## 实际验证与证据

最终数字、执行时间、APK SHA及检查明细以`output/stage3D_v1.0/summary.json`为准；原始命令输出保留在同目录。

| 检查 | 实际结果/证据 |
| --- | --- |
| 原始文件/副本/许可 | 17处源路径可读取，5份副本字节一致，`asset-audit.json` |
| HTML真实模型验收 | 38/38，`browser-preview.json`；20可见乳牙、2牙龈、恒牙隐藏、51=.8/邻牙不变/26拒绝、全部区域/张口/旋转/缩放/真实Pointer点选/截图/复位/清除、快速切换和file断网加载 |
| Bridge生命周期 | 6/6，`bridge-lifecycle.json`；ready等待、30秒超时、取消、错误元数据拒绝、监听/observer/GPU清理路径 |
| Flutter静态分析 | 无问题，`flutter-analyze.log` |
| Flutter测试 | 23项通过，`flutter-test.log`；含历史迁移、同成员双牙列、截图隔离和许可弹窗不退出健康页 |
| Flutter Web构建 | 成功，`flutter-build-web.log` |
| Flutter Web模型/许可联调 | **23/23通过**，`browser-flutter.json`与原始日志；未用HTML测试代替Flutter结论 |
| Android Release构建 | **成功**，版本/签名及5项包内资源SHA通过；`android-build-release-final.log`、`apk-integrity.json`、`apk-badging.txt`、`apk-signature.txt` |
| 屏幕尺寸 | HTML与Flutter覆盖1440×900、390×844、360×740、430×932、390×560短屏、844×390横屏；`primary-*.png`、`flutter-primary-*.png` |
| Android设备/模拟器 | 未执行：adb无连接设备，AVD列表为空；不能写成真机通过 |
| iOS | 未执行：本轮Windows环境未运行iOS目标 |

Flutter Web联调仅对隔离测试浏览器中的Demo存储注入部分测试记录（26=45%、51=80%、未观测与0），未修改项目预置数据、原始资源或真实检测记录。正常模型仍有既有Three.js Clock/ShadowMap弃用警告；Web构建有既有字体提示，隔离测试阻止service worker的警告保留。中途定位失败与许可问题已修正，最终只以summary/最终日志判断，不把失败候选冒充通过。

## 交付与停止点

当前预览：`http://127.0.0.1:4210/design_preview/index.html?rev=stage3D_v1.0`，独立健康页加`&app=1#health`。Flutter Web：`http://127.0.0.1:4180/?stage3d=1#/health`。127.0.0.1仅供本机。

最终APK：`deliveries/stage3D_v1.0/AI-Tooth-Elf-stage3D_v1.0-release-verified.apk`，本地测试签名，版本0.4.0/code13，非商店发布；SHA与实际打包检查见同目录.sha256及`apk-integrity.json`。初始`*-release.apk`只读保留为非最终候选。本轮不导出新分享ZIP/整站离线HTML；历史Stage3C分享包不是Stage3D。旧整站导出器只内联成人，后续双牙列导出须另行修改并实际验收。

Stage3A资产盘点、Stage3B牙刷底座对齐、Stage3C页面过渡/合批优化及用户Mate70反馈均保留。本轮没有把历史通过数复制成本轮新结果。剩余为目标Android/Mate70的原生WebView、手势/触控、截图、离线冷启动、连续切换资源释放与性能、覆盖安装、用户视觉验收；混合牙列不支持，牙刷公开分发授权仍待确认。当前为Stage3D开发侧成果，移动端验收待完成。更新交接后停止，不自动进入Stage4。

最终APK：43271967 bytes；SHA-256 `B0554E83C4CEFF640DD52A1C445873ABFDC145FD808118461B67258632C764B7`。签名证书SHA-256与Stage3C_v1.4实查一致；尚未在设备覆盖安装。
