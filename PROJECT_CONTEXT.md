# AI 护牙精灵项目交接

## 项目规则

- 当前阶段：Stage 0，项目初始化。每次开始工作前先读本文件。
- 先用 `design_preview/` 中的 HTML、CSS 和原生 JavaScript 完成并确认视觉与交互，再迁移至 Flutter；每轮只完成用户授权的一个阶段。
- 演示登录、连接、检测和 AI 回复须标明 `Demo / 演示数据`。未检测牙位与已检测但未发现菌斑要分开表示。牙菌斑覆盖率不是疾病诊断；助手须提示“仅供参考，不替代专业牙医检查”。
- HTML 与 Flutter 分目录管理。不得以 WebView 冒充 Flutter 正式页面，也不得在 HTML 原型确认前接入真实服务或开发新的 Flutter 业务功能。

## Stage 0 目标与状态

目标：建立 Flutter 项目、基础架构、HTML 预览目录、文档与 Git。状态：已完成。

已建立 Flutter 官方 Android/Web 平台骨架，`lib/app/` 中提供独立的 Theme、GoRouter 和 Riverpod 入口，`lib/features/stage_zero/` 只有一个占位页；中文/英文 ARB 由 `gen-l10n` 生成 Dart 文件。`design_preview/` 提供独立 HTML/CSS/原生 JS 工作台，可切换电脑 1440 × 900、手机 390 × 844 和并排预览，窄屏可切换。Stage 0 未制作完整业务页面、未加载 3D 模型、未连接真实服务。

依赖：Flutter、`flutter_localizations`、`flutter_riverpod`、`go_router`；开发依赖 `flutter_test`、`flutter_lints`。Drift/SQLite、`pdf`/`printing`、`fl_chart` 留待对应阶段。

## 本地 3D 资源核查（2026-12-03）

- 牙齿资源原路径 `F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集文件夹`：路径不可访问。若后续需要使用，请将牙齿模型及依赖复制到本项目 `assets/models/dental/`。
- 牙刷离线网站原路径 `E:\工作 temp\teeth\AI护牙精灵-模型离线网站\AI护牙精灵-V6离线网站`：可访问。已找到 `models/assembled.glb`、`models/exploded.glb` 和 19 个组件 GLB；`models/` 下未发现 glTF、bin 等外部模型依赖。Stage 0 不加载或展示模型，资源尚未复制，后续选定使用时只复制所需文件到 `assets/models/toothbrush/`。
- 不修改原始资源，不在正式项目中硬编码这些绝对路径，也不将图片当作真实 3D 模型。

## 阶段记录

2026-12-03 Stage 0：

- `flutter create --no-pub --platforms=android,web --project-name ai_tooth_protection_elf`：成功。Flutter SDK 位于另一个只读工作区，直接执行时缓存锁和 stamp 写入受限；经允许的 SDK 缓存写入后成功。
- `flutter pub get`：成功；锁定 `flutter_riverpod 2.6.1`、`go_router 14.8.1` 等依赖，`pubspec.lock` 已生成。
- `flutter gen-l10n`：成功。首次 `flutter analyze` 在生成文件前报告 6 个缺失本地化类的错误；生成后复跑通过，`No issues found`。
- `flutter test`：首次因测试环境使用英文地区设置而匹配不到中文演示标签；修正断言后复跑，1/1 通过。
- `node --check design_preview/app.js`：通过。
- `flutter build apk --debug`：首次因工具自动选用 Java 25，与 Gradle 8.2.1 不兼容而失败。将本次 Flutter 工具配置为使用本机 JDK 17 后复跑成功；产物 `build/app/outputs/flutter-apk/app-debug.apk`。未在真实设备上安装或交互验收。
- Git：已初始化项目仓库，并建立 Stage 0 基线提交；构建产物、IDE 文件、本机 SDK 配置和自动生成的 Android 插件注册文件不纳入提交。

下一阶段待确认：用户确认可开始 Stage 1A 后，先扩展 HTML 原型并检查两种预览尺寸和交互。Flutter 业务页面须等 HTML 原型明确确认后再实现。牙齿模型原路径仍不可访问；需要使用时请将资源与依赖放到 `assets/models/dental/`。本阶段不自动进入 Stage 1A。
