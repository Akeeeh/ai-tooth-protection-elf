# Stage7 运行与交付说明

当前交付标签stage7_v1.0；网页stage6_v1.1；Flutter业务stage5_v2.3 / App0.5.3+19。请先读[功能状态](STAGE7_FUNCTIONS.md)和[测试报告](STAGE7.md)。

## HTML

依赖Node.js，使用HTML/CSS/原生JavaScript，无业务后端。在工程根目录的PowerShell运行：

```powershell
$env:PREVIEW_PORT='4231'
node design_preview/serve.cjs
```

打开[电脑/手机工作台](http://127.0.0.1:4231/design_preview/index.html?rev=stage6_v1.1)或[独立手机页面](http://127.0.0.1:4231/design_preview/index.html?app=1&rev=stage6_v1.1#home)。端口被占用时换一个空闲端口；运行回归脚本时也同步基址。127.0.0.1只供本机访问。

HTML需要整个源码目录中的design_preview及其相对引用的assets。不要把index.html单独发送；旧Stage3D离线单文件不是当前Stage6原型。HTML、Flutter Web与Android私有JSON各有独立仓储，不自动同步。

## Flutter

本轮使用Flutter3.24.5 / Dart3.5.4、JDK17、Android SDK34、Gradle8.2.1/AGP8.2.1。安装相应SDK后，在工程根目录运行：

```powershell
flutter pub get
flutter analyze
flutter test --dart-define=TEST_ARTIFACT_DIR=output/stage7-local
flutter build apk --debug
```

导出五份Dart PDF时给test再加`--dart-define=STAGE5_EXPORT_PDF=true`。测试输出默认在output/test-artifacts，使用参数可按每轮隔离；不会覆盖旧Stage3D/5证据。

本机SDK在output/toolchain/flutter-sdk-3.24.5/flutter，Pub缓存output/pub-cache；均为可再生成工具缓存，不随源码ZIP重复打包。使用工具快照的本轮实际命令及日志见[测试报告](STAGE7.md)。新机器需自行准备SDK/依赖；ZIP不是包含所有SDK的离线开发环境。

本机Flutter包装命令优先选到Android Studio JDK25，首次APK构建失败。成功替代是设置当前进程JAVA_HOME为JDK17，在android目录调用Gradle，并通过`-I ../output/stage3C_v1.2/local-maven.gradle --offline --no-daemon`使用此前已缓存的官方Maven资源，执行assembleDebug。该旧Maven缓存不在源码ZIP内，不能把本机离线成功推定为任意新机器离线可构建。未改全局JDK配置。新机器可在当前进程GRADLE_OPTS中设置`-Dorg.gradle.java.home=<JDK17目录>`，或从已配置JDK17的Android Studio构建。

## APK与证据

- 本轮[Debug APK](../deliveries/stage7_v1.0/AI-Tooth-Elf-stage7_v1.0-debug.apk)，用于开发验收；仍是0.5.3+19，未迁移Stage6。包名com.example.ai_tooth_protection_elf，minSdk21/target34，三种Android ABI，本地验收签名。
- 既有[Release APK](../deliveries/stage5_v2.3/AI-Tooth-Elf-stage5_v2.3-release.apk)保持字节不变。本轮没有重新发布Release或生产签名包。
- [本轮测试目录](../output/stage7_v1.0/)包含原始日志、JSON、生成PDF；[截图](../output/playwright/stage7_v1.0/)含本轮渲染证据。
- [手机待验收项](STAGE7_DEVICE_ACCEPTANCE.md)。Debug/Release性能不同；桌面浏览器通过不替代手机实测。

源码ZIP排除SDK、Pub/Gradle/构建缓存、机器local.properties及历史archive；保留源码、必要配置、完整模型/许可、原型、测试、文档、当前APK及本轮证据。包内有SHA256清单，外附ZIP哈希。

外部原始牙齿/牙刷资源只读；运行仅用工程相对资源。DentalVista MIT、Three.js和字体OFL保留；牙刷对外公开分发许可仍未确认。本轮只进行用户本地交付，不代表新增公开分发许可。
