# Stage6原生迁移 · stage6_v2.0 / App0.6.0+20

日期：2026-12-15 19:28:35 +08:00。用户明确确认HTML stage6_v1.4与Design System，并要求迁移至APK。本轮交付覆盖Stage6助手/全站中英/字体与v1.3–v1.4视觉反馈；原生页面、导航、成员状态、档案和PDF由Flutter实现，仅模型区域使用局部WebView。

## 安装包

[下载本机APK](../deliveries/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk) · [SHA256](../deliveries/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk.sha256)。文件53871664 bytes（约53.9 MB），包名com.example.ai_tooth_protection_elf，versionName0.6.0、versionCode20。SHA256：17FE18830F5B3B4BE274E655BBF552845F5A7208CE2E73E29792D9C30CD80E78。

v1/v2签名校验通过，与stage5_v2.3证书一致。版本码19→20，具备开发包升级条件；未在手机执行覆盖安装。构建为Release模式但沿用Android Debug开发证书，非商店生产签名。历史deliveries及远端Stage7附件只读保留，本轮未提交/推送/发布。

## 原生功能与状态边界

- assistant_service.dart定义独立异步接口，MockAssistantService仅本地延时/模板，没有HTTP或真实AI。支持成人/儿童、菌斑指标、未知与0、刷头、记录、症状边界和兜底；空记录不编造覆盖率。<18决定语言风格，<12决定教学模型牙列。
- assistant_controller.dart按memberId维护会话与草稿；取消/代次拒绝迟到结果、等待中禁止重复发送，错误重试保持原上下文且不重复用户消息，清空只影响当前成员，最多80条。Enter/Shift+Enter及输入法组合处理；原始用户输入保留，模板存语义key/args，换语言可重绘。会话仅当前App进程有效，不上传。
- 正式lib/l10n中821对中英ARB资源，实际gen-l10n生成；CareText/CareTooltip/表单和语义回复绑定生成类。tools/generate-l10n-catalog.cjs验证key/占位符并生成短语适配，适配只作用显示，不改Repository、业务枚举或表单value。新页面直接语义key，姓名/用户输入/设备ID/许可原文保留。语言单独持久化stage6_language_v1，异步读取不覆盖用户刚选的新语言，写入失败有提示。
- 原生17路由、表单/提醒/弹窗、模型标签、助手、图表和DartPDF中英已绑定。切语言不重建路由/仓储、不切成员/设备/模式、不丢草稿或历史；报告默认跟随界面，可独立选语言。英文PDF历史未记录设备占位也经资源翻译。
- CareTokens实现批准的字阶/灰字/离线NotoSerif英文标题；CareSelect共享圆角白菜单、浅绿选中与勾选、44px选项、长列表滚动/禁用、方向/Home/End/Esc/Tab/返回关闭与焦点恢复。顶栏下固定桌面16px/手机12px，窄屏助手摘要两列；四个模型操作图标及复位原路径实心。指定三句成人/首页说明不再生成，儿童说明保留。
- 原牙齿HTML/GLB/SVG资源保留；自有care-bridge.js增透传模型原有name.en供原生牙位标签。模型仍实时GLB/WebGL，不用截图冒充交互。schema/日期、未知null与观测0、成员隔离、截图与记录逻辑沿用原基线。

## 存档与恢复

首次修改前Git清单快照archive/project_v1.16有492份。旧.gitignore的archive/意外忽略lib/features/archive/四个报告源码，后续发现即暂停编辑。原文从archive/project_v1.10恢复，SHA与独立archive/stage7_v1.0一致，将已发生的确定性迁移转换重放后与当前文件逐字节一致，证明对应修改前原文；完整基线另存archive/project_v1.17，共496份，全部SHA回读一致。两份旧档永久保留，未补写不完整档。当前规则已锚定/archive/，报告源码不再被忽略。证据[恢复记录](verification/stage6_v2.0/archive-recovery.json)。下一轮改前冻结当前stage6_v2.0新目录。

## 本轮验证

| 项目 | 结果与范围 | 原始证据（工程根下） |
| --- | --- | --- |
| Dart分析 | lib/test无问题 | output/stage6_v2.0/analyze-delivery.log |
| Flutter测试 | 57项通过，含旧数据/档案/报告与新助手取消/重试/隔离/上限、locale持久化/竞态、17路由×5尺寸英文和换语言保状态、菜单键盘与返回 | test-acceptance.log |
| 最后图标/按钮字号 | 3项定向通过；全套57项早于这两个纯样式微调，未重复计数 | toolbar-test.log |
| 正式资源 | 821对gen-l10n生成，key/占位符一致 | lib/l10n/、tools/generate-l10n-catalog.cjs |
| 实际Flutter Web | 19项通过；真实57批次牙刷GLB、成人32牙/儿童20牙及独立值、观测0、成员聊天/语言持久化/记录字节保持、360–430及短屏/横屏/1440桌面，无未捕获错误 | browser-acceptance.json，截图output/playwright/stage6_v2.0/ |
| DartPDF | 五份75页：中文6/英文6/儿童5/50记录56/空记录2；每页实际渲染、嵌入字体、文本/三模型图片/安全墨迹边界/分页通过；英文界面中文残留0 | test-artifacts/pdf-verification.json、pdf-final.log、pdf-language-audit.json |
| 最终构建 | Web成功；AndroidRelease成功（JDK17/离线Gradle，本机Flutter3.24.5） | build-web-final.log、build-release-final.log |
| APK | versionCode20/0.6.0、v1/v2签名、旧证书一致、18项本地资源逐项哈希及双字体登记通过 | apk-integrity.json、apk-signature.txt |

除标注完整路径外日志均在output/stage6_v2.0。正式摘要[summary.json](verification/stage6_v2.0/summary.json)。PDF使用此前验证的真实模型PNG夹具，不称本轮真机截图；浏览器仅Flutter Web开发侧证据。

调试记录保留：首轮测试发现英文侧栏溢出，已用Expanded换行修复；实际截图发现窄屏助手摘要偏高，按批准的紧凑两列调整；英文PDF历史设备占位残留已翻译后重新导出全部五份并逐页验证。最终Web/Release均在这些修改之后构建。Web字体树摇提示CupertinoIcons缺项、历史NDK版本提示未阻止构建；不因警告修改无关依赖或原模型。

## 未验收与停止点

adb当前无设备。手机安装/覆盖升级、Android系统WebView重建/触控、真实键盘/读屏、Mate70性能及手机系统打印/分享未验收；iOS未构建。全部检测与助手仍Demo，未连接硬件/摄像头/真实AI，不作临床诊断。

HTML工作台只更新状态和下载目标，交互基线stage6_v1.4不变；本机4222需要预览服务运行。远端Stage7包仍旧版本，未更新Release。完成本轮交接后停止，不自动扩展功能或进入其他阶段。
