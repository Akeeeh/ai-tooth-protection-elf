# 局域网家庭版 · Flutter 0.8.0+22

## 安装和配对

1. 在 01 主仓库双击「启动家庭服务.cmd」。电脑连接家庭 Wi-Fi 并保持唤醒。首次运行请等模型加载完成，留着启动窗口。后台已运行时再次双击可查看地址与本次配对码。
2. 在 ARM64 安卓手机上安装本机 output/lan-runtime/Tooth-Elf-LAN-0.8.0-arm64.apk。沿用正式 Flutter 包名和本机开发签名。相同签名的旧版可能被更新，旧演示记录不导入家庭库。独立离线预览版不受影响。
3. 手机连同一可信 Wi-Fi。配对页只填电脑 IPv4 和配对码，端口由程序填写。地址和配对码仅保存在本机 server/data/household/connection.txt 的前两行。每次后台启动生成新码。手机重新打开进程或超过 24 小时需重新配对。已配对设备能访问本家庭全部成员。切换成员只隔离查询和写入，不是独立账号权限。
4. 在「我的」修改三个既有成员的姓名和年龄。选择恒牙成员，上传目标牙位的荧光图像，核对 FDI 再提交。原图在手机选择后转为 JPEG 并经 HTTPS 发往电脑。只存估算数据，返回的掩膜在手机临时显示。未选择的牙位保持未观测。暂不支持乳牙图像推理、自动识别牙位或按全口解读。
5. 手动计时至少 30 秒后暂停，2.5 秒内继续可累加，最多 120 秒。到日历核对结果，再问助手“我今天刷了几次牙”。以数据库原值为准。非诊断用途。
6. 退出服务请双击「停止家庭服务.cmd」。Wi-Fi 地址变化时先停止再启动，更新配对页地址。连接超时检查电脑网络配置、防火墙和路由器客户端隔离。仅在可信私网允许必要连接，不开启公网端口转发。

## 本版变化

结果页点击保存后才写入档案。新版 POST /member/{id}/draft/scan?fdi=11 返回暂存结果，随后 POST /member/{id}/draft/{uid}/save 确认保存。电脑按成员暂存最近四条估算，15 分钟内可确认，服务重启后失效。重复保存使用同一 ID。旧接口保持直接入库。首页底部可启用模拟刷牙和设备状态，模拟日历与真实历史分开。见 [页面和验证记录](NATIVE_PARITY.md)。

## 工程边界

- lib/lan、lib/app/app_router.dart、lib/main.dart、lib/data 和原生健康、档案、报告页。Android MainActivity 调用系统图片选择器。仅 3D 使用局部 WebView。启动脚本和构建依赖沿用 Windows 本机环境。工具链位于 01/output/sdk，F:/teeth_total/lan-build 是 01 仓库的目录联接，避免 Android Gradle 中文路径问题。禁止把联接作为另一个项目同步。
- 用 tools/build-lan.ps1 构建。普通 Flutter 构建未携带 ELF_CERT 会进入原演示流程。脚本注入服务器公钥证书和当前 Wi-Fi 地址。服务端私钥与数据库位于 server/data/household，勿提交或分享，按家庭隐私数据管理。更换证书需要重打 APK。SQLite 为本机文件，未提供加密备份、云同步或跨家庭账号隔离。未安装服务守护或开机启动。
- server/lan_start.py 调用 output/lan-runtime 下的 llama/llama-server.exe、qwen.gguf 和 python/cryptography。使用 Qwen 官方 Qwen2.5-1.5B-Instruct-GGUF 的 q4_k_m 文件和 ggml-org/llama.cpp b13731 Windows CPU x64。LLM 仅监听回环地址并要求令牌。模型和依赖保留在本机，不进 APK 或 Git。U-Net 读取 server/weights 中已有权重，复用 02 的 fluorescence 和裁图工具。加载失败停止，不降级生成模拟检测。当前基于候选窗口的平均阳性像素比例，无法证明临床准确性。
- server/lan_api.py 单独运行 FastAPI，HTTPS 8743。POST /pair 后以 Bearer 访问 GET /family，GET 或 PUT /member/{id}，POST /member/{id}/scan?fdi=11 上传 JPEG，POST /member/{id}/brush/start 或 pause 计时，POST 或 DELETE /member/{id}/chat 对话或清除。返回最近 40 轮对话，生成时取当前成员最近 4 轮、最近 5 条同牙列检测以及最近 7 个有刷牙记录的日期，未做长期语义检索。资料、刷牙和检测历史与已有演示库分离。网关可带认证 POST /api/device/status，沿用 v6-demo 的 10 秒时效。未实现实物配对、自动取帧或电机控制。原 8000 开发服务不要暴露到家庭网。
- server/verify_lan.py 使用独立临时库和自采样例，真实运行模型，模拟设备上报。test/lan_connection_test.dart 在提供 ELF_CERT 且后台运行时验证配对证书及联网流程。原生设备安装、双设备跨 Wi-Fi、相册、WebGL、PDF 打印、硬件和长期运行仍需实测。
