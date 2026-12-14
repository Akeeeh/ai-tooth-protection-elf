# 当前下载入口 · project_v1.13

- **[下载HTML原型完整包（ZIP）](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-source-and-evidence.zip)**：包含HTML、运行模型/资源、Flutter源码和测试证据；解压后本地启动Node。
- **[下载Android APK](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-debug.apk)**：Android开发验收包，App0.5.3+19。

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
