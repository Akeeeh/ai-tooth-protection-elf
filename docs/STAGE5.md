# 当前增量 · Stage5原生迁移已交付

2026-12-11用户确认当前HTML并授权迁移，已完成stage5_v2.0 / App0.5.0+16。详见[原生迁移交接](STAGE5_NATIVE.md)。下方HTML阶段记录完整保留；不再以其中“Flutter未迁移”描述当前状态。

---

以下为此前交接原文，完整保留供版本追溯；当前状态以上文为准：

# Stage5_v1.3 · 仅模型操作按钮双端同步 · 2026-12-10交接

用户要求新截图SVG、三个图标小一些/居中并同步APK。本轮完成HTML/Flutter同一组三SVG、22px图形/44px圆钮/可访问名称与原动作；APK0.4.2+15已构建、与旧包同证书，12项包内资源校验通过。工作台4221支持真实下载，浏览器下载副本SHA与发布APK一致。改前快照archive/stage5_v1.2/281文件。

HTML20/20、Flutter分析无问题、28测试通过；一个只写旧证据的导出测试被排除，语义句柄测试错误已修正再通过。AndroidRelease2m14s成功。下载验证于12-10续完，交接与安装说明同步，未真机安装。证据output/stage5_v1.3/，新APKdeliveries/stage5_v1.3/。

同步范围是本次三个按钮；Stage4/5网页流程/趋势/报告仍未整体迁到Flutter，本阶段整体状态继续以此前交接为准。Stage5 PDF样例与报告源码保持v1.1。本轮无需重新导PDF，不进入下阶段。

---

以下为历史记录；当前状态以上文为准。

# Stage5网页图标修订 · stage5_v1.2 · 2026-12-09

本轮仅替换牙齿模型工具栏截图/清除/恢复三个按钮的文字为指定SVG，功能/键盘/aria-label/title保留。app.js内联SVG，dental-controls.css统一44px按钮/28px图形，index.html标网页v1.2。图1PNG被按轮廓重绘为SVG，图2/3使用原始SVG路径；资产及来源见assets清单和sources/stage5_v1.2/。

完整改前快照archive/stage5_v1.1/316份SHA核验文件，含当前模型、网页、四PDF和24页渲染图；不覆盖历史。浏览器18/18通过（2026-12-09T13:21:28.108Z，即本地21:21:28），检查三个操作、数据不变、六视口、详情/结果和成人儿童布局；输出output/stage5_v1.2/，截图output/playwright/stage5_v1.2/。验证脚本首次错误寻找健康页不存在的scan-start动作，改为从首页进入演示检测后全程通过，页面实现未因此变动。

报告源码/三视角/PDF交付仍为stage5_v1.1；此轮未重新导出PDF或做Flutter迁移/真机测试，不构建新APK，不进入后续阶段。预览端口4219，完成交接后停止。

---

以下为历史记录；当前状态以上文为准。

# Stage5 · stage5_v1.1 · 报告三视角修订 · 2026-12-09

本轮用户请求先对当前网页、模型、报告存档，再加正前/左前60°/右前60°三张模型截图，已完成。仍为HTML/PDF预览，Flutter保持stage3D_v1.1/0.4.1+14。

修改前完整快照archive/stage5_v1.0/共305文件，逐一回读SHA核验；包含工程源码/模型/许可、旧三PDF、Stage5 JSON/日志和20页渲染图、工作区上下文。历史只读，不把新版本写入旧档。

报告三图来自所选范围内最新检测自身的memberId/recordId/dentition/牙位百分数；标题列出来源。无记录不生成图片。复用现有DentalViewer与离线模型，等待__lite.ready与参数写入，设置all/张口0.25，独立临时渲染表面。左右按模型自身方向(+X为左)；绕目标竖轴0/+60/−60°，距离283.13247782619356与原俯仰相同，zoom1.45、960×720、pixelRatio1。viewer.step(0)后同步capture()，PNG解码后启用页面打印按钮。

切成员/范围/离开页取消旧生成；失败提示重试，成功与取消均释放临时WebGL。最多缓存4组，键包含版本与完整记录牙位参数；语言切换图片复用。主健康页原模型/相机/资产不改。手机单列、桌面/PDF三列，打印不拆模块。图片仅教学模拟；默认牙色无法区别未观测与已观测0%，应读业务表格，不从颜色反推指标。

新增report-dental-snapshots.js；修改app.js/index.html/stage5-view.js/stage5.css。更新上下文、AGENTS、CHANGELOG、Design System/README与资产清单。统计逻辑stage5-data.js、Stage4仓储、原模型及Flutter未改。

验收：tools/verify-stage5-v1.1-browser.js **34/34**；workbench.js **5/5**。相机实际yaw验证0/59.999999999999986/−59.999999999999986°，距离/俯仰一致；空值/0、成员隔离、加载取消、故障注入重试、打印、6视口和档案/趋势回归通过；双端内部1440×900与390×844均有三图并释放临时GPU。

新版PDF：output/stage5_v1.1/demo-report-zh.pdf、demo-report-en.pdf各5页；child-report-zh.pdf 4页；pagination-stress.pdf 50条/10页。四份均恰有3张960×720模型图，标题正确，全部24页实际渲染，中文/英文、表格/图表/图像、完整历史/未观测列表、跨页重复表头检查通过。pdf-verification.json及output/playwright/stage5_v1.1/pdf/为证据。执行tools/verify-stage5-v1.1-pdf.py；字体与Type3坐标限制同下方历史交接，不把坐标异常说成实际裁切。

执行浏览器命令：已缓存Playwright CLI隔离会话tooth-stage5-views的run-code --filename tools/verify-stage5-v1.1-browser.js（工作台用workbench.js）。最终浏览器UTC时间2026-12-09T12:54:59.430Z（本地20:54:59），工作台12:56:23.817Z（本地20:56:23）。一次测试恢复localStorage后未刷新内存样例导致档案计数断言失败；已修正测试再全程通过，未改数据逻辑。正常路径未捕获JS错误0，只有本地资源请求；既有Three.js弃用警告保留，故障注入页请求失败为预期，不当作正常路径。

预览：http://127.0.0.1:4218/design_preview/index.html?app=1&rev=stage5_v1.1#report 。工作台去掉app=1和hash。PowerShell设置PREVIEW_PORT=4218，再node design_preview/serve.cjs重启。scope-verification.json验证存档/旧输出及变更边界。

未测试真机/WebView打印/分享、实体打印机或Safari/iOS；未改Flutter或依赖/模型，未生成新APK/离线整包，未进入下阶段。交接后停止。

---

以下为历史记录；当前状态以上文为准。

# Stage 5 · stage5_v1.0 · HTML 档案、趋势和客观报告

日期：2026-12-09（Asia/Shanghai）。**HTML 开发检查完成，待用户视觉确认；Stage5 Flutter 尚未实现，整个阶段尚未完成。**

## 范围与确认门槛

本轮用户明确要求进入 Stage5，同时要求所有新功能先 HTML，确认 HTML 与 Design System 后才新增 Flutter 业务。此前 Stage4 新 HTML 也没有视觉签收。因此本轮实施 Stage5 HTML，实际生成浏览器 PDF 样例；不把它标为 Flutter `pdf` / `printing` 交付。Flutter 保持 stage3D_v1.1 / App 0.4.1+14，未改依赖、Android 配置或模型。没有进入 Stage6。

## 预览与文件

- 双端工作台：http://127.0.0.1:4217/design_preview/index.html?rev=stage5_v1.0 。页面选择器可进入档案、趋势或报告；电脑/手机/并排保留。
- 独立档案：http://127.0.0.1:4217/design_preview/index.html?app=1&rev=stage5_v1.0#archive 。趋势与报告分别为 #trends / #report。
- 启动：在工程根目录 PowerShell 设置 `$env:PREVIEW_PORT='4217'`，执行 `node design_preview/serve.cjs`。仅本机服务；停止后需重启。
- 样例：`output/stage5_v1.0/demo-report-zh.pdf`、`demo-report-en.pdf`（各5页）；`pagination-stress.pdf`（50条检测，10页）。均由当前 HTML 报告的真实 Chromium 打印版式生成。
- `demo-records.json` 保存最终测试用的8条 Stage4 兼容样例（林沐/悠悠各4条）；实际主报告为林沐30天范围内4条新样例+4条原固定历史=8次，其中7次含有效观测。压力报告为50次，其中49次有效。
- 样例只写入隔离的验收浏览器，不自动植入用户日常浏览器。原固定历史保留原日期。正常浏览器7天有效日期不足时显示数据不足，可切到30/90天查看固定样例；不会改日期制造连续趋势。

## 输出与统计口径

`stage5-data.js` 集中实现 summarize/select/analyze；`stage5-view.js` 统一渲染档案、趋势和报告；`stage5.css` 仅扩展 Stage5 布局和打印规则。`app.js` 接入现有路由、成员、范围和详情；`index.html` 按顺序加载新模块。HTML/CSS/原生 JavaScript + SVG，无新 UI 框架或线上图表服务。

档案按实际检测时间倒序，显示时间、覆盖率均值、有效/总牙位数、整体演示分档及逐档数量、最高数值牙位与详情。详情调用原有局部3D重放。报告入口继承当前档案/趋势的成员和范围；报告成员可独立更改，控件明确显示选择。

- 记录自身 inventory 与 dentition 是历史依据，不用当前年龄改号；乳牙与恒牙分别统计。本轮不引入或修改模型，也不宣称支持混合牙列。
- 只有有限的0–100数值是有效观测；null/缺失/非法值为未观测。0%保留，未观测排除。均值保留一位小数，与Stage4 HTML一致。
- 单次均值为有效牙位百分数算术平均。报告均值为有效检测均值的等权平均；无有效观测显示“—”。不是全口实测牙面面积。
- 7/30/90天是本地日历范围，包含首日零时至当前时刻，排除未来时间。界面与报告显示实际时区；本轮浏览器为Asia/Shanghai。没有将UTC日期误作用户日期。
- 趋势按日期聚合，当日点为有效检测均值的平均。纵轴固定0–100%；无记录或当日全未观测留空，不跨缺口连线。至少两个日期含有效值才展示覆盖率变化图。观测0%是有效点。
- 高频残留按阳性次数/有效观测次数排序（比例、次数、FDI），显示前8牙位及分子/分母；>0%计阳性，未观测不计分母。它不是风险预测。
- 严重程度柱形为每日牙位观测分档比例，重复检测分别计数；灰色为未观测，无记录日期不绘制。分档与Stage4 HTML一致：0=none；(0,12]=mild；(12,24]=moderate；(24,100]=severe；null=unknown。中文轻/中/高是演示数值分组，不是医学严重程度。

报告包括成员/年龄、范围/生成时间/时区、设备信息、检测次数、有效次数、覆盖率、趋势、检测历史、逐FDI分布与分档、逐次未观测清单和Demo标记。历史样例没有设备ID时如实标“未记录设备标识”，不把当前模拟连接状态当作历史设备来源。只展示客观数据与口径，不生成护理建议或诊断。

## 验证与证据

| 验证 | 实际结果 | 证据 |
| --- | --- | --- |
| 数据逻辑 | 12/12 | output/stage5_v1.0/data.json |
| 真实浏览器 | 40/40，未捕获JS异常0、无外部业务请求 | browser.json、browser.log |
| 布局 | 档案/趋势/报告各测1440×900、390×844、360×740、430×932、390×560、844×390；检查文档及滚动容器无横向溢出 | browser.json；output/playwright/stage5_v1.0/ |
| 双预览 | iframe内容真实1440×900/390×844，窄屏两种模式可切换 | browser.json、workbench.png |
| PDF | 中/英文各5页，50条压力10页；全20页渲染，A4、非空、字符/记录完整，表头跨页重复；中文与英文已目视检查 | pdf-verification.json、三份PDF和文本；output/playwright/stage5_v1.0/pdf/ |
| 基线保护 | Flutter源码/依赖与模型查看器未改；历史资源保持 | scope-verification.json |

执行：`node tools/verify-stage5-data.cjs`、`node tools/verify-stage5-scope.cjs`；本机已缓存 Playwright CLI 的隔离 `tooth-stage5` 会话执行 `run-code --filename tools/verify-stage5-browser.js`；实际Python执行 `tools/verify-stage5-pdf.py`，使用已安装pypdf/PDFium/Pillow。CLI、Python完整绝对路径见原始执行环境/下轮可定位已有工具，不是App运行依赖。

PDF校验通过递归资源检查嵌入字体和Type3字形/ToUnicode；PDFium对部分Type3字形返回非页面坐标边界，记录在JSON，不把这些误报成真实裁切，也不宣称所有字形坐标检查通过。另以全部页面的真实栅格墨迹边距、内容提取与人工阅图验证。测试脚本曾因打印媒体状态残留/字符提取空格而失败，修正测试后重跑；最终PDF均以print媒体生成，最终日志/JSON对应最终文件。旧Three.js弃用警告仍出现，见console.log；不称零警告。

未执行：Flutter功能测试/构建、Android真机打印与分享、实体打印机、iOS/Safari及Mate70验收。本轮不生成APK或新版离线单HTML/ZIP，也不把旧交付标为Stage5。

## 存档与恢复

所有本次修改的旧文件先冻结在 `archive/project_v1.6/` 并逐文件回读。终检发现递归排除同名archive目录时遗漏了**未修改**的 `lib/features/archive/archive_pages.dart`。原档完全保留；独立建立 `archive/project_v1.7/`，复制已冻结旧字节并补入该未修改文件。307份工程文件+工作区上下文回读核验；清单为ARCHIVE_MANIFEST.md和SHA256SUMS.txt。

**恢复优先使用 archive/project_v1.7/**，其运行内容仍是修改前HTML stage4_v1.0 / Flutter stage3D_v1.1，project_v1.7只作补全冻结编号，不是运行版本。没有把Stage5新文件写回旧存档。依赖/构建缓存与旧output/交付未复制，仍在原处保留。恢复旧状态时新建副本，勿反写历史档。

## 下一步与停止点

请用户确认本轮档案、趋势、报告和Design System。确认前不迁移Flutter。本阶段余下工作：在已批准样式下使用fl_chart绘图；pdf+printing建立离线中文字体、独立客观报告生成服务及预览/打印/分享；统一Flutter与HTML演示分档/记录元数据，保持旧数据迁移与未知牙列；按真实目标平台重新验证。Stage4 Flutter闭环仍是单独待授权事项，不自动顺带迁移。

报告只列业务记录，不从3D颜色反推覆盖率。没有后端、真实登录、蓝牙、摄像头、识别或AI调用。交接更新后停止。
