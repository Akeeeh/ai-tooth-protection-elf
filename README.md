# AI 护牙精灵 · AI Tooth Care Elf

面向智能牙刷场景的口腔护理应用与演示链路。当前包含 **Flutter 应用（0.6.0+20 / stage6_v2.0）**、**HTML 网页原型（stage6_v1.26）**、**本机推理服务（FastAPI + U-Net E0）** 三部分。网页可以直接打开、不接硬件独立演示；也可以接入真实推理链路，跑通「推图 → 识别 → 牙位覆盖率 → 振动档位 → 网页显示」。

> **[▶ 直接打开在线原型](https://akeeeh.github.io/ai-tooth-protection-elf/)**（无需安装，纯 Mock 演示，支持电脑与手机浏览器）
> **[▶ 打开电脑 / 手机并排工作台](https://akeeeh.github.io/ai-tooth-protection-elf/design_preview/index.html)**（顶部可切换页面、电脑 / 手机 / 并排视图）

---

## 目录

- [1. 当前版本与入口](#1-当前版本与入口)
- [2. 界面预览](#2-界面预览)
- [3. 功能清单](#3-功能清单)
- [4. 快速开始：两条路线](#4-快速开始两条路线)
- [5. 最小闭环演示（三条命令）](#5-最小闭环演示三条命令)
- [6. 系统架构与文件地图](#6-系统架构与文件地图)
- [7. 接口契约：网络层 / 数据层 / 应用层](#7-接口契约网络层--数据层--应用层)
- [8. 模型部署与训练现状](#8-模型部署与训练现状)
- [9. 后续开发与统一约定](#9-后续开发与统一约定)
- [10. 已知限制与边界](#10-已知限制与边界)
- [11. 文档导航与资源许可](#11-文档导航与资源许可)

---

## 1. 当前版本与入口

| 入口 | 版本与状态 | 说明 |
| --- | --- | --- |
| [在线原型](https://akeeeh.github.io/ai-tooth-protection-elf/) | 随 `main` 最近成功部署更新 | 纯 Mock，不依赖服务器或硬件；登录、设备状态、检测数值、助手回复均为演示数据 |
| 本地纯 Mock 预览 | **HTML stage6_v1.26** | 克隆仓库后 `node design_preview/serve.cjs`，打开 `http://127.0.0.1:4173/design_preview/index.html?app=1#home`；无服务器时自动使用 Mock |
| 实时推理演示链路 | 本分支新增 `server/` + `live-api.js` | 本机 FastAPI + U-Net E0 真实推理，网页连接状态、实时覆盖率与振动档位随帧刷新 |
| [Android APK](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk) | **0.6.0+20 / stage6_v2.0（旧版）** | 约 53.9 MB，开发证书签名；仍是原首页，**未包含 stage6_v1.9 之后的五卡首页、覆盖率变化页与实时链路**；安装、升级、打印分享待真机验收 |
| [HTML 完整包](https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-source-and-evidence.zip) | stage6_v2.0 附件（旧版） | 约 120.7 MB，含原型、源码、模型与证据；解压后双击「打开护牙精灵.cmd」 |

**版本关系要分清**：HTML 原型已迭代到 **stage6_v1.26**（21 个页面路由，五卡首页与健康历史已验收）；Flutter / APK 停留在 **stage6_v2.0 / 0.6.0+20**，保留原首页。Flutter 负责页面、导航和业务状态，仅 3D 区域使用 WebView；HTML、Flutter Web 与 Android 的本地记录相互独立，没有云同步。

推荐体验顺序：**演示登录 → 选择成员 → 刷牙计时 → 六步检测 → 保存 → 档案 / 趋势 / PDF**。

## 2. 界面预览

以下截图由当前 **stage6_v1.26** 页面实际渲染采集，展示无服务器时的纯 Mock 界面（状态条为「未连接 / 帧号 — / 振动 —」，属正常情况）。

| 电脑 / 手机并排工作台 | 手机首页 · 五卡与重点护理区域 |
| --- | --- |
| <img src="docs/images/readme/workbench-v126.png" alt="电脑与手机并排工作台" width="420"> | <img src="docs/images/readme/home-html-v126.png" alt="手机首页五卡" width="200"> |

| 牙齿健康 · 3D 牙模与牙位定位 | 健康档案 · 趋势与记录 | 口腔助手 · 本地 Mock 对话 |
| --- | --- | --- |
| <img src="docs/images/readme/health-html-v126.png" alt="牙齿健康页 3D 牙模" width="180"> | <img src="docs/images/readme/archive-html-v126.png" alt="健康档案页" width="180"> | <img src="docs/images/readme/assistant-html-v126.png" alt="本地 Mock 助手" width="180"> |

早期截图仍保留在 `docs/images/readme/`（`home-html.png`、`health-html.png`、`assistant-html-en.png`、`home-flutter-web.png`），对应 Stage7 与 Flutter Web 历史基线，不代表当前版本。

## 3. 功能清单

### 已实现（HTML stage6_v1.26，纯 Mock 可用）

| 模块 | 能力 | 对应入口 |
| --- | --- | --- |
| 首页五卡 | 牙刷 3D 主卡、今日刷牙、当前模式、刷头状态、重点护理区域；连接状态与实时帧号/振动档位条 | `#home` |
| 刷牙与检测 | 2 分钟计时、暂停与结束、六步模拟检测、结果草稿与显式保存；接入服务后第 4 步读取真实记录 | `#brushing` `#scan` `#result` |
| 牙齿 3D | 32 恒牙 / 20 乳牙教学模型、选牙、显示范围、张口示意、截图与复位、蓝点定位 | `#health` |
| 档案与趋势 | 刷牙日历、覆盖率变化（7 / 30 天）、单次检测详情、7 / 30 / 90 天趋势、中英 PDF 报告 | `#calendar` `#coverage` `#archive` `#record` `#trends` `#report` |
| 家庭与成员 | 三位固定演示成员（林沐 / 悠悠 / 陈宇），记录、草稿与模型截图按成员和牙列隔离 | `#family` `#profile` |
| 口腔助手 | 离线 Mock 问答、成员上下文、清空与重试，不上传输入 | `#assistant` |
| 中英文界面 | HTML 与 Flutter 双语、独立语言偏好 | `#language` `#settings` |

共 21 个页面路由加牙位详情弹层；路由表见 `design_preview/app.js` 的 `pages` 对象。

### 本分支新增（实时演示链路）

- `server/app.py`：FastAPI 收帧、推理调度、牙位覆盖率与振动档位计算、`/api/status`、`/api/latest`、`/api/latest/mask.png`。
- `server/infer.py`：加载 U-Net E0 权重，输出掩膜并按 `zone` 映射为 FDI 牙位覆盖率。
- `server/push_frames.py`：按 1fps 推送 3 张样例荧光图，代替板卡相机。
- `design_preview/live-api.js`：Web Worker 请求接口、超时降级；将 `teeth` map 转为网页 `inventory` + `values`；服务器不可用时自动回退 Mock。
- 网页改动：`design_preview/app.js`（连接状态来自服务器、首页状态条、检测草稿与保存）、`design_preview/stage4-data.js`（`valid()` 按 `isDemo` 分支放宽）。

### 尚未实现

真实账号、BLE 连接、摄像头采集、板卡固件、服务端记录落库（`POST /api/records`）、LLM 助手、云同步、真机安装与打印分享验收。

## 4. 快速开始：两条路线

### 路线 A：直接打开 / 纯 Mock 演示（不接硬件、不启服务器）

```bash
git clone https://github.com/Akeeeh/ai-tooth-protection-elf.git
cd ai-tooth-protection-elf
node design_preview/serve.cjs
```

浏览器打开 `http://127.0.0.1:4173/design_preview/index.html?app=1#home`（或直接访问[在线原型](https://akeeeh.github.io/ai-tooth-protection-elf/)）。此模式完整保留原有预览界面：全部功能可体验，记录保存在当前浏览器，状态条显示「未连接」。在线 HTTPS 原型不会向局域网服务器发请求。

Flutter 开发环境：**Flutter 3.24.5 / Dart 3.5.4 / JDK 17 / Android SDK 34**，`flutter pub get && flutter run -d chrome`，详见 [运行说明](docs/STAGE7_RUN.md)。

### 路线 B：真实推理链路演示

见下一节。需要本机 Python 环境 `D:/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe`（FastAPI、uvicorn、python-multipart、PyTorch CPU、Pillow 已安装）与模型侧权重（见第 8 节）。

## 5. 最小闭环演示（三条命令）

打开三个 PowerShell 窗口，工作目录均为仓库根 `ai-tooth-protection-elf`，确认 8000、4173 空闲。默认成员 `lin`（恒牙）、设备 `v6-demo`、分区 `Q1`。

**窗口一：推理服务**（等待 `U-Net loaded` 与 `Application startup complete`）

```powershell
Set-Location server; & D:/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe -m uvicorn app:app --port 8000
```

**窗口二：网页服务**，然后浏览器打开 `http://127.0.0.1:4173/design_preview/index.html?app=1#home` 并保持前台

```powershell
node design_preview/serve.cjs
```

**窗口三：按 1fps 推送三张样例图**（重演只需重跑这一条）

```powershell
& D:/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe server/push_frames.py
```

**现场核对**

- 窗口一打印 `Board demo: frame_id=... vibration_level=...`（模拟板卡收到的控振指令）；窗口三逐帧返回 `isDemo: false`，表示真实模型推理。
- 网页状态条依次显示 `1 / 0 档`、`2 / 1 档`、`3 / 2 档`；首页「重点护理区域」最多等一个约 5 秒刷新周期后出现 **26.4%**（首页的 50% 是刷牙进度，不是菌斑覆盖率）。
- 三个接口可打开给评审看真实数据：`/api/status`、`/api/latest?member_id=lin&device_id=v6-demo`、`/api/latest/mask.png`。
- 结束顺序：先停推图，再在窗口二、一按 Ctrl+C。内存记录随服务退出清空。
- 服务器异常时保留窗口二并刷新首页，显示「未连接」与横线，可改讲 Mock 流程；完整启动顺序、耗时、网络配置与回退见 [DEMO_RUNBOOK.md](docs/DEMO_RUNBOOK.md)。实测从服务停止到首页显示第三帧约 9 秒。

**跨设备访问**：默认两个服务只监听 `127.0.0.1`，本机投屏最稳。若板卡或手机要访问，窗口一命令末尾加 `--host 0.0.0.0`，让板卡与电脑连同一可信局域网，把目标改为电脑实际 IPv4（如 `http://192.168.1.23:8000/api/frame`）；手机看网页还需将 4173 通过受限反向代理暴露到局域网 IP。不要向公网开放端口。

## 6. 系统架构与文件地图

```text
推送端（现为脚本，后续换 ESP32 固件）
   │ POST /api/frame  (JPEG + frame_id/device_id/timestamp/zone)
   ▼
server/app.py ──► server/infer.py ──► U-Net E0 best.pt（模型侧权重）
   │  同帧返回 teeth / distribution / vibration_level / observed_at
   ├──► GET /api/status、GET /api/latest、GET /api/latest/mask.png
   ▼
design_preview/live-api.js（Worker 请求 + 格式转换 + 超时降级）
   ▼
design_preview/app.js（首页状态条、3D 着色、重点区域、档案与报告）
```

| 路径 | 用途 |
| --- | --- |
| `docs/API_CONTRACT.md` | 三条链路的字段契约与关键文件行号定位表，改字段先改此文件 |
| `docs/DEMO_RUNBOOK.md` | 现场演示手册：三条命令、分段耗时、真实 JSON、回退步骤 |
| `server/app.py` | FastAPI 入口、振动档位、内存记录、掩膜接口 |
| `server/infer.py` | 模型加载、掩膜生成、`zone` → FDI 覆盖率映射 |
| `server/push_frames.py` | 样例图 1fps 推送模拟器 |
| `design_preview/live-api.js` | 网页接口适配层，`toHtmlRecord()` / `fetchLatest()` / `saveRecord()` / `status()` |
| `design_preview/app.js`、`stage4-data.js` | 网页主逻辑与记录校验 |
| `lib/data/models.dart` | Flutter 侧 `DetectionRecord` 权威数据模型 |
| `docs/DEVELOPMENT.md`、`AGENTS.md`、`PROJECT_CONTEXT.md` | 开发入口、开发约定与完整项目状态 |

## 7. 接口契约：网络层 / 数据层 / 应用层

完整字段、示例 JSON 与约束见 [docs/API_CONTRACT.md](docs/API_CONTRACT.md)。核心如下。

### 网络层（传输）

| 链路 | 方法与路径 | 主要字段 |
| --- | --- | --- |
| ① 板卡/脚本 → 服务器 | `POST /api/frame` (`multipart/form-data`) | `image`(JPEG)、`frame_id`、`device_id`、`timestamp`、`zone`（可选）、`member_id`（可选，默认 `lin`） |
| ② 服务器 → 板卡/脚本 | ① 的同帧 200 JSON 响应 | `frame_id`、`teeth`、`distribution`、`vibration_level`(0–4)、`observed_at`、`isDemo` |
| ③ 状态与查询 | `GET /api/status`、`GET /api/latest?member_id=&device_id=&dentition=`、`GET /api/latest/mask.png` | 帧号、末档位、推理耗时、完整检测记录、二值掩膜 PNG |
| ④ 记录保存（契约已定义，服务端未实现） | `POST /api/records` | 完整 `DetectionRecord` JSON；当前返回 404，现场不要点击保存 |

`zone` 可为单个 FDI 号或象限码 `Q1`=11–18、`Q2`=21–28、`Q3`=31–38、`Q4`=41–48；服务器在该分区统计掩膜阳性像素占比，同值填入分区内各牙位，其余为 `null`。缺少 `zone` 时全部牙位返回 `null`，振动档位 0。振动档位按已观测牙位最大覆盖率划分：`0:<10`、`1:[10,20)`、`2:[20,30)`、`3:[30,45)`、`4:≥45`。

### 数据层（语义）

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `teeth` | `map<FDI 字符串, 0–100 \| null>` | **权威格式**；与 `DetectionRecord.toJson()` 一致 |
| `inventory` / `values` | `int[]` / `(number\|null)[]` | 网页格式，由 `live-api.js` 从 `teeth` 转换生成，服务器不维护两套 |
| `coverageRate` | `number \| null` | 已观测牙位均值（1 位小数），`null` 不计入均值，`0` 计入 |
| `severity` | `unknown` / `none` / `mild` / `moderate` / `severe` | `null` / `0` / (0,12] / (12,24] / >24 |
| `observedStatus` | `unobserved` / `partial` / `observed` | 观测完整度 |
| `toothStates` | `map<FDI, object>` | 每颗牙的 `observation`、`coverageRate`、`severity`、`demoBand`、`observedAt` |

三条硬约定：**`null`（未观测）与 `0`（已观测 0%）必须区分**；业务覆盖率单位 **0–100**（模型桥接边界才用 0–1 且只转换一次）；记录按**成员与牙列**隔离，恒牙 32 颗、乳牙 20 颗。

### 应用层（页面消费）

- 首页：连接状态、帧号与振动档位来自 `/api/status`；「重点护理区域」按当前成员与牙列最近记录计算，展示前三个正值区域。
- 检测流程：`advanceScan()` 第 4 步异步调用 `LiveApi.fetchLatest()` 生成真实草稿，服务器不可用时回退 `Stage4Demo.create()`。
- 保存：`saveResult()` 走 `LiveApi.saveRecord()` → `POST /api/records`，服务端尚未实现，草稿保留供重试；Mock 草稿仍可保存在浏览器本地。

## 8. 模型部署与训练现状

**demo 阶段用局域网电脑，不租云端。** U-Net E0 约 294 万参数，256×256 输入，CPU 单帧推理约 46–144 ms，足够每秒 1 帧；当前权重来自公开集，Dice 0.3342，自采训练集尚未到达，租云 GPU 没有收益。

| 档位 | 方案 | 何时使用 |
| --- | --- | --- |
| A（当前） | 局域网电脑 + FastAPI/uvicorn + PyTorch CPU，复用 `D:/develop/AI_smart_toothbrush_env/venv` | demo 主链路 |
| A+ | A 之上加内网穿透（Cloudflare Tunnel / cpolar） | 评审要求公网 HTTPS 地址时，顺带避开 Mixed Content |
| B | 云主机 CPU（2C4G） | 需要长期脱离本地电脑在线 |
| C | 云 GPU（AutoDL / 恒源云） | 自采标注到位后训练 |

**服务端模型来源（只读，位于 `F:/GPTworkplace/smart_toothbrash`）**

- 优先权重：`multi_tooth_training/outputs/plaque_v6_shift_v1/full/best.pt`，SHA256 `ff4799f4da42510a947ba95b848d6d88dfa6d038d978e5607071e09bb1684e8a`；配套 `settings.json`（阈值 `0.3`、`opening3: false`、`source_split: val`）。
- 复用 `multi_tooth_training/predict.py` 的预处理与阈值，不重训；模型在进程内只加载一次。
- 公开集两轮结果：第一轮 Dice 0.3162 / 平移 Dice 0.1390；第二轮 Dice 0.3342 / 平移 Dice 0.3184、纯灰图误报 0%。第二轮无独立测试分数，自采效果未知。
- 模型只输出「整帧荧光掩膜」，不判断牙位、病情或临床菌斑；牙位归属依赖外部 `zone`。

**四条模型路线（详见模型仓库 `AGENT_HANDOFF.md`）**

| 路线 | 状态 |
| --- | --- |
| ① 多牙 U-Net E0（电脑主线） | 已用公开集两轮预训练，当前演示链路接入此路线；E1/E1b/E2 为可选改进 |
| ② 少标注与半监督工具 | 颜色预标、Labelme 精标转换、离线伪标签工具就绪，15 项自动检查通过；无真实训练成果 |
| ③ YOLOv8n-seg（备选对照） | 通用权重与合成烟测通过，未做自采训练 |
| ④ ESP32 板端颜色筛选 | C++11 单文件实现，三行缓冲 966 字节；未上板验证，`clean/valid` 不能当逐牙覆盖率 |

**自采数据到达后的顺序**：原图只读留存 → 按人锁定 train/val/test → 用同一清单对照「E0 随机初始化」与「第二轮编码器迁移」→ 用自采验证集选阈值、独立测试集评估。不要把数据、权重、个人信息或本地输出提交到 Git。

## 9. 后续开发与统一约定

1. **先改契约再改实现**：`docs/API_CONTRACT.md` 是板卡、服务器、App/网页三方的唯一字段依据，新增字段先写入契约并附示例 JSON。
2. **不要破坏纯 Mock 预览**：`live-api.js` 超时或请求失败时必须回退 `Stage4Demo.load()`；在线原型与本地不启服务的预览要始终可直接打开。
3. **新增功能按「HTML 原型 → 设计确认 → Flutter 迁移」推进**：不要把网页已实现的功能直接当原生已完成；APK 当前仍是 stage6_v2.0 旧首页，发版时需重新打包并更新下载链接与版本表。
4. **字段口径统一**：覆盖率 0–100、`null` ≠ `0`、`teeth` map 为权威格式、网页端转换生成 `inventory` + `values`、按成员与牙列隔离。
5. **板卡接入**：固件按 `POST /api/frame` 的 multipart 契约上传，并携带当前 `zone`；硬件到位后只需替换 `push_frames.py`，服务器与网页代码不变。若硬件分区编码不同，只改 `server/infer.py` 的 `zone` 映射表。
6. **协作规范**：从当前代码建立独立分支，修改前按项目规则将受影响文件存入 `archive/<修改前版本>/`，提交说明写清改动、验证与剩余限制，并更新 `CHANGELOG.md` 与 `PROJECT_CONTEXT.md`。缓存、密钥、签名文件、数据与权重不入 Git。
7. **网页现场避坑**：HTTPS 页面不能直接请求 HTTP 局域网地址（Mixed Content），演示用本地 HTTP 页面 + HTTP API，或两端都配 HTTPS；服务器需开 `Access-Control-Allow-Origin: *`。

## 10. 已知限制与边界

- 样例图片代替板卡相机，`zone=Q1` 由脚本指定；模型计算整帧阳性比例后填给 Q1 的 8 颗牙，**不是自动逐牙识别**。未观测牙位为 `null`，不能当作 0%。
- 振动档位取已观测最大覆盖率，由服务端日志模拟板卡反馈，尚未验证串口、LED、电机、实际振动和长时间传输。
- 服务端记录仅存内存，`POST /api/records` 未实现，现场无需点击保存。
- 模型公开集 Dice 0.3342，自采数据未到位；无可见荧光不能推断无菌斑，本项目不能用于临床诊断。
- 电量、刷头周期、刷牙计时、历史演示数据与助手回复仍为模拟；Flutter 真机安装、升级、WebView 与打印分享待验收。
- 牙刷 3D 模型的公开分发授权待确认；DentalVista 的 MIT 许可不覆盖牙刷资源。

## 11. 文档导航与资源许可

```text
lib/                Flutter 页面、数据、状态与共享组件
design_preview/     HTML / CSS / JS 原型、Design System、live-api.js
server/             FastAPI 推理服务、U-Net 推理模块、推图模拟器
assets/             模型、字体、图标及资源许可
test/               Flutter 测试
docs/               功能状态、接口契约、演示手册、设计与验收文档
tools/              构建、导出及专项检查脚本
```

- [开发指南](docs/DEVELOPMENT.md) · [接口契约](docs/API_CONTRACT.md) · [现场演示手册](docs/DEMO_RUNBOOK.md)
- [Stage 6 迁移与验证报告](docs/STAGE6_NATIVE.md) · [校验摘要](docs/verification/stage6_v2.0/summary.json)
- [网页版本与验收说明](design_preview/README.md) · [项目交接](PROJECT_CONTEXT.md) · [变更记录](CHANGELOG.md) · [开发约定](AGENTS.md)
- [Pages 部署状态](https://github.com/Akeeeh/ai-tooth-protection-elf/actions/workflows/pages.yml)

**相关训练项目**

| 项目 | 范围 |
| --- | --- |
| [U-Net 多牙荧光分割](https://github.com/Akeeeh/tooth-fluorescence-unet) | PNG 掩膜标注、语义分割与逐人评估 |
| [YOLO 多牙荧光分割](https://github.com/Akeeeh/tooth-fluorescence-yolo) | 多边形标注、实例分割与掩膜合并 |
| [少标注半监督工具](https://github.com/Akeeeh/tooth-fluorescence-semi-supervised) | 颜色预标、Labelme 精标转换与离线伪标签 |

第三方声明保留在 [assets/licenses/](assets/licenses/) 与 [third_party_licenses/](third_party_licenses/)。项目尚未设置统一代码许可证，仓库公开不代表所有内容均已获得再分发授权。

---

网页版以 [Pages 最近成功部署的提交](https://github.com/Akeeeh/ai-tooth-protection-elf/actions/workflows/pages.yml)为准；分支预览请在本地启动对应版本。
