# 当前公开发布范围 · 2026-12-28

源码、在线原型和 U-Net 微调权重继续公开；旧版 Android APK 不再面向公众分发。自采图像与标注、内部数据库、签名及凭据保持非公开。以下为历史交付记录，不代表当前下载权限。

---

# 五卡首页交付 · 2026-12-20

[公开仓库](https://github.com/Akeeeh/ai-tooth-protection-elf) 的目标主分支为 main。HTML stage6_v1.9 已验收，本次从 `2000345` 提交五卡首页和交接文档，分支为 `feat/home-five-cards`。[PR #3](https://github.com/Akeeeh/ai-tooth-protection-elf/pull/3) 已创建，目标分支为 `main`。首页提交 [`6762fcc`](https://github.com/Akeeeh/ai-tooth-protection-elf/commit/6762fcce26945b672229133f8b1ec631f991e10c) 已推送并核对远端。本地快照、输出目录、截图和安装包均不随提交上传。

分支推送与 PR 不触发当前 Pages 工作流。后续合并若包含 design_preview/ 改动，应核对 [Publish HTML prototype](https://github.com/Akeeeh/ai-tooth-protection-elf/actions/workflows/pages.yml) 的提交和[在线验收入口](ONLINE_PREVIEW.md)。[既有 Release](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/tag/stage6_v2.0) 的源码包和 APK 仍是旧首页。下文是历史记录。

---

# 当前GitHub交付 · project_v1.19 / stage6_v2.0

2026-12-17 22:20:05 +08:00。用户明确要求把最新版文件部署到其GitHub，授权本轮提交/推送main并创建新私有Demo Release stage6_v2.0；历史“不自动推送/未更新远端”仅描述当时状态，不限制本次明确授权。目标Akeeeh/ai-tooth-protection-elf保持private。改前archive/project_v1.18/共601份SHA回读一致，历史档/Stage7附件不覆盖。

本轮发布范围：当前HTMLstage6_v1.4、Flutterstage6_v2.0/App0.6.0+20源码/锁文件/测试/资源/许可/交接，及Release APK、完整源码与证据ZIP、SHA256和PACKAGE_VERIFICATION.json。README提供新版下载入口；新增仓库内打开护牙精灵.cmd及tools/open-preview.ps1，解压可启动本地服务。不是公网网站或商店发布。SDK/依赖缓存、archive/output大目录、机器配置和签名私钥不进入Git。

业务代码与冻结APK不重建，本轮不重跑功能测试；沿用12月15日57 Flutter/3定向/19实际FlutterWeb/75页PDF/18APK资产证据，12月17日路径/依赖/访问核对另见上一节。手机安装/升级/性能/键盘/打印分享仍待验收。远端提交及附件哈希最终核验见output/github/stage6_v2.0/，发布过程成功后以GitHub实际记录为准。完成发布与核验后停止，不开发下一阶段。

---

# 当前下载入口 · project_v1.13

- **[下载HTML原型完整包（ZIP）](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-source-and-evidence.zip)**：包含HTML、运行模型/资源、Flutter源码和测试证据；解压后本地启动Node。
- 历史 Android 开发验收包（App0.5.3+19）：不再提供公开下载。

两项均为现有Stage7私有Release附件，需登录有仓库权限的GitHub账号。HTML不是在线演示链接；README的本机地址只有在自己的电脑启动预览服务后才可用。当前未部署公开演示站，仓库及资源权限保持不变。

---

# GitHub 私有备份 · project_v1.11

用户于2026-12-14明确选择新建私有仓库：**Akeeeh/ai-tooth-protection-elf**。

- [源码仓库](https://github.com/Akeeeh/ai-tooth-protection-elf)
- [Stage7交付与下载](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/tag/stage7_v1.0)
- [功能状态](STAGE7_FUNCTIONS.md)、[Stage7测试报告](STAGE7.md)、[Git中保留的验证汇总](verification/stage7_v1.0/summary.json)

## 上传范围

Git保存Flutter源码/配置与锁文件、design_preview完整HTML/CSS/原生JS、必要3D模型和许可、测试与fixtures、文档和工具。运行资源不依赖用户本机F/E盘原资源目录。

Debug APK与完整源码/测试证据ZIP作为私有仓库Release附件；.sha256及PACKAGE_VERIFICATION.json同时提供。Git源码分支不存储APK、交付ZIP、历史archive、Flutter SDK、Pub/Gradle依赖及构建缓存、output大目录、机器local.properties、环境凭据或签名私钥。当前提交没有这些秘密文件；.gitignore集中约束后续上传。

旧文档中相对deliveries/output路径和127.0.0.1入口是本地交付记录，在GitHub下载请使用上方Release链接。完整Stage7运行/测试证据仍在Release ZIP中，SDK/依赖缓存需自行准备。

## 版本与边界

本轮仅GitHub备份配置/入口文档，文档版本project_v1.11。业务版本保持HTML stage6_v1.1、Flutter stage5_v2.3 / App0.5.3+19。Stage7已有46项Flutter测试、560项HTML检查、14项Flutter浏览器检查及75页Dart PDF证据；本轮没有重新运行产品测试。

Stage6原生新助手、全站中英及字体尚未迁移，最新HTML/Design System仍待确认；真机WebView/性能/覆盖安装/打印分享未验收。登录/连接/检测/助手仍是Demo。牙刷公开分发许可待确认，所以本仓库保持私有；DentalVista MIT不代表牙刷获得同样授权。

修改前完整快照为本机archive/stage7_v1.0/，541份文件逐项SHA256回读一致，含当前源代码、模型、文档、APK、测试证据及工作区上下文/Git配置和索引。历史存档、Stage7原ZIP/APK只读保留；本轮不改业务、依赖、模型或既有交付文件。
