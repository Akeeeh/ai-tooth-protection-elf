# AI 护牙精灵

Stage 0 项目骨架。产品页面先在 `design_preview/` 用 HTML、CSS 和原生 JavaScript 设计、预览和确认，之后才迁移到 Flutter。当前 Flutter 仅有启动占位页。

## 目录

- `lib/app/`：主题、GoRouter 和应用入口；Riverpod 在应用根部初始化。
- `lib/features/stage_zero/`：初始化阶段的唯一占位页。
- `lib/l10n/`：中文和英文 ARB，使用 Flutter `gen-l10n`。
- `design_preview/`：独立 HTML 工作台。
- `assets/models/`：后续选定的牙齿和牙刷模型；现在尚未加载模型。
- `docs/`：后续阶段文档。

后续的 Drift/SQLite、`pdf`/`printing`、`fl_chart` 将按对应阶段需要接入，不在 Stage 0 添加空业务代码。

## 运行 HTML 预览

用浏览器打开 `design_preview/index.html`。如需本地服务器：

```powershell
cd design_preview
python -m http.server 8000
```

打开 `http://localhost:8000`。工具栏可切换电脑、手机和并排预览。此页只有占位内容。

## 运行 Flutter

安装 Flutter 3.24 或更新的兼容版本和 Android SDK，在项目根目录执行：

```powershell
flutter pub get
flutter gen-l10n
flutter analyze
flutter test
flutter run
```

需要 APK 时执行 `flutter build apk --debug`。Android 构建应使用与项目 Gradle 版本兼容的 JDK 17；本机 Flutter 工具曾默认选择 Android Studio 的 Java 25，导致首次构建失败。请以本机实际命令结果为准；当前阶段验证状态见 `PROJECT_CONTEXT.md`。
