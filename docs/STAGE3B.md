> 当前补充 · **stage3B_v1.1 / Flutter0.3.1+8 · 2026-12-05**：按用户要求将牙刷整体下移，改以真实感应底座几何中心锚定发光椭圆DOM中心，保持旋转/缩放/复位后的对齐，倒影参考线同步。模型/光环尺寸和首页布局不变。修改前archive/stage3B_v1.0/（374文件及独立ZIP）；三种HTML各320/320，四形态对齐各51/51，Flutter Web构建成功。新版入口与交付使用stage3B_v1.1，详见output/stage3B_v1.1/README.md。下文为v1.0交付与历史测试，不冒充本轮重跑结果。

---

# Stage 3B：首页牙刷 3D 产品模型 · stage3B_v1.0

日期：2026-12-05（Asia/Shanghai）。Flutter版本：**0.3.0+7**；HTML revision：**stage3B_v1.0**。用户本轮明确授权本阶段；已确认的视觉基线沿用，功能开发和自动检查不代替用户视觉验收。本阶段结束后停止。

## 版本追溯

修改前完整快照：**archive/stage3A_v1.0/**，424个文件逐项复制、读取、SHA-256一致，含源代码/配置/本地模型/许可、Stage3A清单和证据、上版HTML交付与工作区交接。`ARCHIVE_MANIFEST.md`记录范围，`SHA256SUMS.txt`列出路径。独立ZIP：**archives/stage3A_v1.0-before-stage3B_v1.0.zip**（177,711,456 bytes），附SHA-256。旧快照/交付不覆盖。

新成果保持在工作副本。原始E盘/F盘资源不修改；牙刷整机仍是 `assets/models/toothbrush/assembled.glb`，80,987,496 bytes，SHA-256 `f4685e570c25b961aac0b4a78c13ec81b3f4c29a757eea6d0b3721d6c38b22f5`。

## 首页组件与真实模型

- Flutter独立组件：`lib/features/home/toothbrush_hero_3d.dart` 的 **ToothbrushHero3D**，从原ProductModel抽出，单独管理局部ModelController及释放。首页按LayoutBuilder可用宽度选择260/320高度，圆角与背景使用既有CareTokens，没有新UI库。
- 组件只承载牙刷的局部3D画布；首页布局、导航、成员、连接、统计与Demo记录仍由Flutter/Riverpod负责。旧设备详情原有的牙刷展示复用组件名称，未新增设备业务；牙齿健康页继续使用独立DentalModelWebView，资源与数据不混用。
- HTML为 `design_preview/model-viewer.js`；Flutter局部查看器为 `assets/web/toothbrush/index.html` / `viewer.js`。两份渲染脚本保持相同逻辑，只允许项目相对GLB路径不同。pubspec已登记静态资源，无新依赖。
- 实际解析GLB并上传顶点/法线/索引到WebGL，绘制483个图元；没有用图片/视频/截图代替产品模型。淡倒影是当前GPU画面的辅助镜像，主体仍为实际网格。
- 初始与复位姿态保持正面直立：yaw=0、tilt=0、zoom=1；背景、光环、柔影、倒影及页面信息层级沿用原版。

## 交互

| 操作 | 支持方式 |
| --- | --- |
| 旋转 | 单指/鼠标横向拖动；键盘左右方向键 |
| 缩放 | 滚轮、双指捏合；键盘加/减号 |
| 复位 | 双击、双点或Home键，统一恢复旋转与缩放 |
| 合理范围 | 默认大小的80%–115%；最大缩放在五种验证尺寸中均未裁切主体 |
| 页面滚动 | 保留canvas的pan-y和原有模型手势排除规则；缩放达到边界后普通滚轮可继续滚动页面 |

Pointer状态按pointerId跟踪，双指手势不会顺带当作单指旋转；抬起/取消/释放捕获时清理，双点只识别短时且未移动的单指点击。移除组件时撤销新增监听、ResizeObserver、待绘制帧和GPU资源。画面按操作/尺寸变化重绘，不新增常驻动画。

为保留原有简洁展示，本轮没有重新加入模型旁的三组按钮或可见操作说明；完整操作写入canvas无障碍名称和本交付说明。键盘操作保留浏览器焦点提示。

## 加载与失败

加载有独立状态，首次读取约77MiB本地GLB；失败显示明确提示，其他Demo内容继续可操作，不使用替代图片冒充成功。HTML已实测中断GLB请求后仍可进入牙齿健康页。

`model_bridge.dart` 的牙刷分支轮询到模型error后立即向宿主发error，不再仅等待30秒超时。Flutter Web用同色占位覆盖模型内部错误文案，保留一个宿主提示；原生宿主沿用既有错误/重载界面。Web消息带实例channel，同源/parent校验保留。原生WebView/GPU未在本轮实机验收。

## 首页内容与演示边界

首页保留当前成员、当前设备名称、模拟连接、电量86%、真实牙刷Hero、今日进度、本周趋势、当前模式、早晚日记/最近使用、刷头提醒、最近菌斑摘要、牙齿健康与AI助手入口。主要信息与动作仍围绕“上展示、下操作”组织，不更换已确认的配色/卡片/导航。

成员与记录读取原共享状态，固定演示日期仍为2026-12-03。null/缺失仍是未检测；零是已检测零值；菌斑摘要不从3D颜色反推。没有真实登录、连接、电量读取、硬件控制、检测或AI服务；Demo标记和非临床边界保留。没有推进其他阶段。

## 预览与交付

- 活动双形态预览：`http://127.0.0.1:4186/design_preview/index.html?rev=stage3B_v1.0`。
- 直接首页：`http://127.0.0.1:4186/design_preview/index.html?app=1&rev=stage3B_v1.0#home`。
- Flutter Web构建：`build/web/`；本机服务 `node tools/serve-flutter.cjs` 后访问 `http://127.0.0.1:4180/#/home`。
- 分享ZIP：`deliveries/AI-Tooth-Elf-stage3B_v1.0.zip`（29,780,107 bytes），附.sha256；接收方完整解压后按包内说明用Node启动。
- 离线单文件：`deliveries/AI-Tooth-Elf-stage3B_v1.0-single.html`（122,282,883 bytes），桌面Chrome直接打开，无需服务器；同名.json为开发校验信息。

所有服务只监听127.0.0.1，没有发布网站或向他人发送文件。旧交付继续保留。本轮不构建/安装APK，不把Flutter Web浏览器验证写成Android真机通过。

## 实际验证与停止点

结果索引见 `output/stage3B_v1.0/README.md`，每种交付有独立JSON/原始日志和截图。HTML版本的活动页、分享包、离线单文件分别完成17页320项双形态回归，覆盖1440×900、390×844、360×740、430×932、短屏/横屏及真实工作台尺寸；牙刷专项另检查像素变化、缩放边界、CDP双指和复位。

开发侧功能交付后等待本阶段用户视觉确认。**未完成**现代Android原生WebView/JS通道、真实手机GPU/触控/内存/FPS、Safari/iOS及牙刷对外分发许可确认。Stage3A记录的牙齿复位阻尼问题仍未修改；Stage3A中的“App牙刷缺少缩放”由本轮解决。不得自动进入下一阶段。
