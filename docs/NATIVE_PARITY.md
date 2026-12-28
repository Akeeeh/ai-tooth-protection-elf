# Flutter 家庭版 0.8.0+22 · 2026-12-28

本轮以 orb-white1 手机网页为参照。Android 包与安装步骤见 [家庭版说明](LAN_APP.md)。保留 0.7.0 APK 和独立离线预览。网页未修改。正式应用仅 3D 区域使用 WebView。

## 定位

| 入口 | 维护位置与接口 |
| --- | --- |
| 配对、首页导航与页面过渡 | lib/app/app_router.dart、lib/lan/pages.dart、shell.dart、lib/ui/app_shell.dart。ELF_CERT 启用家庭模式。首次进入先配对，欢迎与昵称页从设置打开 |
| 首页、周月日历、状态、计时与悬浮球 | lib/lan/home.dart、brush_widgets.dart、preview.dart。手动计时经 /member/{id}/brush，网关上报依赖有效连接。首页底部启用模拟，退出后恢复家庭数据。模拟日历按成员单独写入手机，计时不进入家庭服务 |
| 健康、单次记录、覆盖率、档案、趋势和报告 | lib/lan/history.dart、lib/ui/record_charts.dart、lib/features/health/health_page.dart、lib/features/archive/report_page.dart。趋势默认 7 天，报告继承入口范围。快照未就绪不导出 |
| 牙刷与牙列 | lib/features/home/toothbrush_hero_3d.dart、lib/features/models/model_surface_native.dart、assets/web/toothbrush 和 assets/web/dental/native-focus.js。首页水平旋转，健康页最多三个随相机投影的标记。原始模型文件未改 |
| 我的、资料、设备、设置、家庭与语言 | lib/lan/account.dart。头像、性别、设备名、模式与刷头偏好保存在本机。既有三个成员的名称和年龄保存在家庭库。添加成员是预览表单，未接第三方账号 |
| 欢迎、登录、检测、结果及助手 | lib/lan/flow.dart、pages.dart、server/lan_api.py。检测走待确认接口。助手使用真实 Qwen，按成员查询历史，回复后展示本次依据 |

## 验证与复现

- 基线 1b3f9bf，改前存档 archive/1b3f9bf-flutter-parity。手机网页与 Flutter 中文 390×844 首屏逐页比对，覆盖 20 个入口。用 Chrome 和 Playwright 执行 node tools/compare-native.cjs，再运行 flutter test --dart-define=ELF_CERT=dGVzdA== test/native_parity_test.dart。该占位证书仅用于离线组件测试。依次执行 node tools/compare-native.cjs --compare、node tools/check-native-models.cjs、node tools/parity-report.cjs。本机报告 output/playwright/parity/index.html，不入库。
- Flutter 默认回归 59 项通过，3 项按模式跳过。家庭版使用真实证书运行 test/lan_connection_test.dart，5 项通过。覆盖 360×740 中英文路由、配对页面、本机 HTTPS、模拟计时与成员隔离、日历切换、趋势到报告范围传递、检测重置和儿童限制。模拟计时上限采用注入累计时长。
- server/verify_lan.py 用临时库运行真实 U-Net 和 Qwen。样例图 1.1%，暂停后刷牙计数 1，两次问答均返回 1 次。校验跨成员隔离、重新打开数据库、清空对话、待确认结果不入库、重复保存、拒绝跨成员保存和旧接口兼容。设备上报为模拟。家庭服务已重启并实测认证和新版接口，原家庭数据未用于推理测试。
- ARM64 构建成功，版本码 22，37501262 字节。SHA256 da72a867b87db7bff14b93d60a15b5482768887e23a813fbee7e2bad0a502276。开发签名与 0.7.0 一致，v1、v2、zipalign、证书绑定与主要模型资源校验通过。构建有 NDK 版本提示，v1 校验有 META-INF 警告。
- 截图含示例数据与测试器占位，独立 Chrome 验证了应用 3D 资源的旋转、牙位聚焦、复位和无观测状态。字体、留白、图标、图表、弹窗、转场和操作流程仍有差异。未做像素或动画逐帧验收。未连接安卓真机、模拟器或真实牙刷，待实机验证系统 WebView 合成、手势、相册、跨设备 Wi-Fi、打印和性能。手动上传恒牙荧光图并指定 FDI，不支持自动取帧、牙位识别或电机控制。
