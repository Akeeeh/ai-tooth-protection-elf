# 当前网页 · stage6_v1.1 · 字体统一

预览 http://127.0.0.1:4221/design_preview/index.html?rev=stage6_v1.1#assistant 。中文系统无衬线/英文主标题衬线，所有字号/字重/行高集中typography.css并最后加载；组件全部引用变量。完整档位/改动文件/位置与测试见../docs/TYPOGRAPHY.md。296开发检查通过，当前视觉待复核。改前存档../archive/stage6_v1.0/，下轮先存当前stage6_v1.1；Flutter/APK仍Stage5 0.5.3+19。文案/结构/业务不变。

---

# 当前网页 · stage6_v1.0

入口 index.html，工作台 http://127.0.0.1:4221/design_preview/index.html?rev=stage6_v1.0#assistant ，独立页加app=1。Mock助手与17页中英已开发检查；本轮HTML/Design System待确认，确认后才迁移Flutter。下载入口是上一版Stage5 APK 0.5.3+19。完整交接见../docs/STAGE6.md；改前存档../archive/project_v1.9/363文件SHA一致。

新增assistant-service.js/assistant-view.js、stage6-messages/i18n/report-messages、stage6.css、l10n双ARB。tools/export-stage6-l10n.cjs从集中资源导出550项；gen-l10n仅在output/stage6_v1.0/l10n_contract验证，未接正式Flutter。旧离线单文件/ZIP未重出，不作为最新Stage6交付。下方历史说明按原日期解释。

---

# 当前网页/按钮同步交付 · stage5_v1.3

工作台：http://127.0.0.1:4221/design_preview/index.html?rev=stage5_v1.3 ，有“下载Android APK · 0.4.2+15”。独立健康页添加app=1和#health。PREVIEW_PORT=4221，node design_preview/serve.cjs重启。

三个操作图标22px/圆钮44px，截图SVG新替换并与Flutter一致。APK位于../deliveries/stage5_v1.3/；下载白名单只开放此APK，旧archive仍禁止访问。服务仅本机，未配置手机局域网托管。报告/PDF仍v1.1，其他业务状态见../PROJECT_CONTEXT.md。

---

以下为历史记录；当前状态以上文为准。

# 当前网页 · stage5_v1.2

牙齿模型下方截图/清除/恢复改为用户指定图标，功能保留。PREVIEW_PORT=4219，node design_preview/serve.cjs；index.html?app=1&rev=stage5_v1.2#health。当前报告内容/PDF交付仍stage5_v1.1，不因按钮外观变更重出PDF。修改前archive/stage5_v1.1/316文件已校验。

---

以下为历史记录；当前状态以上文为准。

# 当前HTML · stage5_v1.1

报告新增同一条最新记录的正前、左前60°、右前60°模型截图；加载/失败重试、空记录、手机/打印布局已检查。

PREVIEW_PORT=4218，node design_preview/serve.cjs；工作台选择报告页，独立index.html?app=1&rev=stage5_v1.1#report。新版PDF在../output/stage5_v1.1/（中/英5页、儿童4页、压力10页）；原版本完整冻结../archive/stage5_v1.0/。详见../docs/STAGE5.md。

仅HTML报告修订，Flutter未迁移，无新版APK/离线整包。

---

以下为历史记录；当前状态以上文为准。

# 当前HTML · stage5_v1.0

档案/趋势/客观中英文报告已完成开发检查，待用户视觉确认。工作台使用index.html；PREVIEW_PORT=4217，node design_preview/serve.cjs。页面选择器进入健康档案、趋势分析、PDF健康报告预览。

PDF样例../output/stage5_v1.0/demo-report-{zh,en}.pdf各5页；50条分页压力报告10页。正常浏览器7天日期不足时保留缺测提示，可切30/90天；隔离验收样例不会自动写入用户浏览器。

详见../docs/STAGE5.md。Flutter未迁移此阶段，无Stage5 APK/离线整包；旧Stage3D交付保留。

---

以下为历史记录；当前状态以上文为准。

# 当前HTML · stage4_v1.0

本地演示：首页→开始刷牙→开始/暂停/结束→六步检测→结果→保存演示记录→档案查看。未保存草稿刷新丢失，已保存记录保留在当前浏览器origin。电脑/手机/并排预览使用index.html；设置PREVIEW_PORT=4215后运行node design_preview/serve.cjs。

详见../docs/STAGE4.md。当前无新版离线HTML/ZIP/APK；下列Stage3D文件仅为历史交付。

---
以下为历史记录，当前状态以上文为准。

# 当前HTML · stage3D_v1.1

HTML/CSS/原生JS完整17页与电脑/手机/并排工作台。PREVIEW_PORT=4211，node design_preview/serve.cjs。年龄<12自动20乳牙、>=12自动32恒牙，移除模型选择；旧偏好不再读取。模型仅教学示意，混合牙列未支持。

正式离线单文件../deliveries/AI-Tooth-Elf-stage3D_v1.1-offline.html、分享包../deliveries/AI-Tooth-Elf-stage3D_v1.1.zip；两个牙列/牙刷/完整许可均包含且分别验收。完整交接../docs/STAGE3D_v1.1.md。历史产物保留，不覆盖。
