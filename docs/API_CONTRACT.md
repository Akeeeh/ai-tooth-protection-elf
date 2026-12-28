# API 契约 · AI 护牙精灵演示链路（demo 最小版）

> 本文件是板卡、服务器、App/网页三方的唯一字段依据。改字段必须先改本文件。
> 依据：`F:/WorkBuddy_workplace/AI护牙原型梳理/网络层与链路落地方案.md`、`lib/data/models.dart`、`design_preview/stage4-data.js`、`design_preview/stage5-data.js`。

## 0. 通用约定

- 编码 UTF-8；时间 ISO8601（如 `2026-12-23T14:30:00+08:00`）；HTTP JSON，图像用 `multipart/form-data`。
- 覆盖率单位 **0–100**（浮点，1 位小数）。模型桥接边界才用 0–1，且只转换一次。
- **`null` = 未观测，`0` = 已观测 0%**，严禁把未扫到的牙位补 0；`null` 不计入均值。
- **`teeth` 是权威格式**（FDI 字符串 → 0–100 或 `null`）。网页的 `inventory` + `values` 由 `design_preview/live-api.js` 的 `toHtmlRecord()` 从 `teeth` 转换生成，服务器不维护两套格式。
- 服务器开 CORS `Access-Control-Allow-Origin: *`；固定端口 `8000`，局域网电脑固定 IP。
- 记录按 `member_id` + `dentition` 隔离；`dentition=permanent` 用 32 恒牙，`primary` 用 20 乳牙。

## 硬件刷牙事件与只读计时

板卡或网关在电机实际起振时 POST `/api/brush/start`，停振时 POST `/api/brush/end`，均使用 JSON。网页不发送这两个请求。推图返回的 vibration_level 是建议档位，不能推断电机启停。设备须将事件发至与网页相同的服务，并正确指定成员。

板卡参考 [brush_cycle.h](../server/device/brush_cycle.h)。每个电机使用独立清零的 BrushCycle。起振调用 brush_start，使用单调毫秒时钟。以板卡定时器周期调用 brush_tick，实体键停振传 manual_stop=1。回调先关闭本机电机，再排队发送本段 duration_ms。定时精度取决于调用周期，网络操作不能阻塞控制循环。到限停振无需等待服务响应。仓库未包含实际主控驱动。

- 起振示例 `{"member_id":"lin","device_id":"v6-demo","mode":"日常清洁"}`。mode 可省略。保存响应的 session_id。同成员设备在未结束时重试返回原会话，切勿在会话结束后重发旧启动事件。
- 停振示例 `{"member_id":"lin","device_id":"v6-demo","session_id":"起振响应的 ID","duration_sec":30}`。建议提供硬件实际振动的完整秒数，非负整数。省略时按服务接收间隔向下取整。兼容省略 ID 结束当前会话，建议总是带 ID 防止误关新会话。无匹配未结束会话返回 404。可用非负整数 duration_ms 代替 duration_sec 精确上报毫秒，两者不能同时提供。duration_sec 只报本段，不含之前各段或暂停。等待期内停振响应 pending=true、counted=false，已结算的到限回执返回 pending=false、counted=true，duration_sec 为累计有效整秒。2.5 秒内同成员同设备重启则沿用首次开始时间、返回新的 session_id，请保存新 ID。暂停不计时。停满 2.5 秒后累计满 30 秒才进入日历和 last_counted_id，无需客户端再次上报。未达标保留原始事件用于显示结束状态，排除在所有正式统计外，历史数据同样过滤。
- GET `/api/brush/state?member_id=lin&device_id=v6-demo` 返回 member_id、device_id、session_id（从未启动为 null）、running、pending（停振未满 2.5 秒）、elapsed_ms（累计振动毫秒）、idle_ms（未结束为 null）和 last_counted_id（最后一次有效会话或 null）。前端约每秒同步，断网时不推断停机，恢复后从服务校时。累计振动达到 120 秒即完成，不能续刷该轮。start 返回 remaining_ms，板卡从本段实际起振时算起，按剩余时间在本地停机，不能等待网页或网络通知。state 的 stop_required 为 true 表示该轮已到限，须按 session_id 核对。服务按截止时间封顶，2.5 秒后计入日历，即使未收到 end 也可同步。带匹配 ID 的到限停振回执可重发，不会重复结算。服务计时不证明电机已停止。
- GET `/api/brush/calendar?member_id=lin&device_id=v6-demo` 按服务本地起始日统计。days 的 count、total_seconds、sessions 和早晚 slots 仅含有效会话。相同时段多次计入次数，时段标记只显示最早时间。网页默认设备 v6-demo，成员 lin、you 或 chen，网页切换成员不改变板卡端身份。GitHub Pages 不运行本机 API。

## 1. 关键文件定位（直接读，不要全库搜索）

| 用途 | 绝对路径 | 行号/要点 |
|---|---|---|
| 契约本文 | `F:/WorkBuddy_workplace/AI护牙原型梳理/ai-tooth-protection-elf/docs/API_CONTRACT.md` | 全文件 |
| 字段来源（Flutter） | `F:/WorkBuddy_workplace/AI护牙原型梳理/ai-tooth-protection-elf/lib/data/models.dart` | `173-197` `toJson()`；`198-217` `fromJson()`；`63` 牙列 inventory |
| 网页 Mock 仓库 | `F:/WorkBuddy_workplace/AI护牙原型梳理/ai-tooth-protection-elf/design_preview/stage4-data.js` | `3` inventory 顺序；`5` `observed()`；`6` `band()`；`7` `metrics()`；`11-14` `create()`；`15` `valid()` 硬校验（接真实数据必须放宽） |
| 网页汇总逻辑 | `F:/WorkBuddy_workplace/AI护牙原型梳理/ai-tooth-protection-elf/design_preview/stage5-data.js` | `10-16` `summarize()` 依赖 `inventory`+`values` 平行数组 |
| 网页主入口 | `F:/WorkBuddy_workplace/AI护牙原型梳理/ai-tooth-protection-elf/design_preview/app.js` | `59-64` fixtures；`175,289,355,357,361`「模拟已连接」状态；`362` `advanceScan()`；`364` `saveResult()`；`454-459` 事件分发 |
| 网页静态服务 | `F:/WorkBuddy_workplace/AI护牙原型梳理/ai-tooth-protection-elf/design_preview/serve.cjs` | 本地 HTTP `http://127.0.0.1:4173` |
| 待新建服务器 | `F:/WorkBuddy_workplace/AI护牙原型梳理/ai-tooth-protection-elf/server/app.py` | P1 建；P2/P4 扩展 |
| 待新建推图脚本 | `F:/WorkBuddy_workplace/AI护牙原型梳理/ai-tooth-protection-elf/server/push_frames.py` | P1 建 |
| 待新建推理模块 | `F:/WorkBuddy_workplace/AI护牙原型梳理/ai-tooth-protection-elf/server/infer.py` | P2 建 |
| 待新建网页适配层 | `F:/WorkBuddy_workplace/AI护牙原型梳理/ai-tooth-protection-elf/design_preview/live-api.js` | P3 建，含 `fetchLatest()` / `toHtmlRecord()` |
| 模型侧权重 | `server/weights/public_full_ft_best.pt` | SHA256 `491da7cc52acdcfafcecdb55c05eb0f50d905c2cfdb37833a7f9f4d544539111` |
| 模型侧推理脚本 | `F:/GPTworkplace/smart_toothbrash/multi_tooth_training/predict.py` | 历史接口方案；现行服务使用 `server/infer.py`，阈值 `0.10`，具体见 [MODEL.md](MODEL.md) |
| 样例图目录 | `F:/GPTworkplace/smart_toothbrash/multi_tooth_training/data/dental-plaque-v6/v6_a358c6ee1bef/images` | P1 推图取 3 张 |
| Python 环境 | `D:/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe` | FastAPI/uvicorn + PyTorch CPU |

牙位顺序（`stage4-data.js:3` 与 `models.dart` 一致）：
- permanent(32)：`18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28,48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38`
- primary(20)：`55,54,53,52,51,61,62,63,64,65,85,84,83,82,81,71,72,73,74,75`

## 2. 链路 ① 板卡 → 服务器（上行图像）

`POST /api/frame`，`multipart/form-data`：

| 字段 | 类型 | 必需 | 说明 |
|---|---|---|---|
| `image` | file(JPEG) | 是 | 压缩图像帧，建议 ≤320×240 |
| `frame_id` | string | 是 | 递增帧号，与下行配对 |
| `device_id` | string | 是 | 设备编号，demo 用 `v6-demo` |
| `timestamp` | ISO8601 | 是 | 采集时间 |
| `zone` | string | 否 | 当前刷牙分区/牙位，见 §3 映射；**牙位归属唯一可靠来源** |
| `member_id` | string | 否 | 演示成员，默认 `lin` |

## 3. 链路 ② 服务器 → 板卡（下行控制，与 ① 同一次响应返回）

`POST /api/frame` 的 200 JSON 响应即携带控制字段，一次请求完成闭环：

| 字段 | 类型 | 说明 |
|---|---|---|
| `frame_id` | string | 与上行配对 |
| `teeth` | map<FDI, 0–100\|null> | 仅 `zone` 覆盖牙位有值，其余为 `null` |
| `distribution` | map<zone, number> | 可选，分区均值，便于控振动 |
| `vibration_level` | int 0–4 | 按已观测牙位最大覆盖率映射：`0:<10`、`1:[10,20)`、`2:[20,30)`、`3:[30,45)`、`4:≥45` |
| `observed_at` | ISO8601 | 推理完成时间 |
| `isDemo` | bool | 用占位推理时为 `true`，真实模型为 `false` |

缺少 `zone` 时无法定位牙位，返回当前牙列全部牙位为 `null`，省略可选的 `distribution`，振动档位为 0。全未观测的记录均值为 `null`。恒牙键为 11–18、21–28、31–38、41–48，乳牙键为 51–55、61–65、71–75、81–85，均为字符串。乳牙可直接传单牙 FDI。

**`zone` → FDI 映射（demo 约定）**：`zone` 可为一个 FDI 号（如 `"16"`，只填该牙），或象限码 `Q1`=11–18、`Q2`=21–28、`Q3`=31–38、`Q4`=41–48；该分区内统计掩膜阳性像素占比，同值填入分区内每个 FDI，其余填 `null`。硬件若另有分区编码，替换此映射表即可，服务器与网页代码不变。

## 4. 链路 ③ 服务器 ↔ App/网页（查询与记录）

- 手机网关每 3 秒向 `POST /api/device/status` 提交 JSON `{"device_id":"v6-demo","connected":true,"battery_percent":86,"charging":false}`。仅在牙刷可更新数据时发送在线心跳，断连立即报 connected=false。电量为 0–100 整数，充电为布尔值，未知可省略。使用单进程内存，不写检测记录。
- `GET /api/status?device_id=v6-demo` 返回 connected、battery_percent、charging 及本设备帧信息。显式上报优先，服务端按接收时间满 10 秒失效，离线电量和充电均为 null。未接入心跳的旧设备以最近成功推图或刷牙启停为在线依据，不能据此确认蓝牙连接。查询本身不续期。
- `GET /api/status` → `{"connected":true,"last_frame_id":"...","last_vibration_level":2,"last_observed_at":"..."}`
- `GET /api/latest?member_id=&device_id=` → 按两个必填参数和成员当前牙列查询最新 DetectionRecord，禁止回退到其他成员或牙列。返回与 `DetectionRecord.toJson()` 对齐的记录（字段见下表）
- `POST /api/records` → 请求体为下表的 DetectionRecord JSON，成功返回保存后的完整 DetectionRecord（同 GET）；记录按成员+牙列隔离

| 字段 | 类型 | 必需 | 依据/备注 |
|---|---|---|---|
| `id` / `recordId` | string | 是 | 两者同值（Flutter 读 `id`，网页 `valid()` 读 `recordId`） |
| `memberId` | string | 是 | `lin`/`you`/`chen` |
| `dentition` | `permanent`\|`primary` | 是 | |
| `time` / `detectionTime` | ISO8601 | 是 | 两者同值 |
| `deviceId` | string | 是 | |
| `mode` | string | 否 | 默认「日常清洁」 |
| `isDemo` / `demo` | bool | 是 | 真实数据均 `false`；网页 `valid()` 需按此分支放宽 |
| `teeth` | map<FDI, 0–100\|null> | 是 | **权威字段**；Flutter `fromJson()` 直接消费 |
| `inventory` | int[] | 网页用 | `live-api.js` 从 `teeth` 转换生成 |
| `values` | (number\|null)[] | 网页用 | 与 `inventory` 下标一一对应 |
| `coverageRate` | number\|null | 是 | 已观测牙位均值，1 位小数 |
| `severity` | `unknown`\|`none`\|`mild`\|`moderate`\|`severe` | 是 | `null`:unknown；`0`:none；(0,12]:mild；(12,24]:moderate；>24:severe |
| `observedStatus` | `unobserved`\|`partial`\|`observed` | 是 | 按已观测牙位数与总数比较 |
| `toothStates` | map<FDI, object> | 网页结果页 | 每项 `{observation, observedStatus, coverageRate, severity, demoBand, observedAt}` |

## 5. 示例 JSON（均可直接 `json.loads` 解析）

示例 A：`POST /api/frame` 响应（链路 ②，zone=`16`，单牙观测）

```json
{"frame_id":"f-0001","teeth":{"11":null,"12":null,"13":null,"14":null,"15":null,"16":18.5,"17":null,"18":null,"21":null,"22":null,"23":null,"24":null,"25":null,"26":null,"27":null,"28":null,"31":null,"32":null,"33":null,"34":null,"35":null,"36":null,"37":null,"38":null,"41":null,"42":null,"43":null,"44":null,"45":null,"46":null,"47":null,"48":null},"vibration_level":1,"observed_at":"2026-12-23T14:30:01+08:00","isDemo":false}
```

示例 B：`GET /api/latest` 与 `POST /api/records` 共用的完整 32 恒牙记录（链路 ③，`teeth` 权威格式；`inventory`/`values`/`toothStates` 由 `live-api.js` 派生）

```json
{"id":"live-20261223-143001","recordId":"live-20261223-143001","memberId":"lin","dentition":"permanent","time":"2026-12-23T14:30:01+08:00","detectionTime":"2026-12-23T14:30:01+08:00","deviceId":"v6-demo","mode":"日常清洁","isDemo":false,"demo":false,"coverageRate":12.0,"severity":"mild","observedStatus":"partial","teeth":{"11":24.0,"12":0,"13":null,"14":null,"15":null,"16":null,"17":null,"18":null,"21":null,"22":null,"23":null,"24":null,"25":null,"26":null,"27":null,"28":null,"31":null,"32":null,"33":null,"34":null,"35":null,"36":null,"37":null,"38":null,"41":null,"42":null,"43":null,"44":null,"45":null,"46":null,"47":null,"48":null}}
```

说明：示例 B 已观测牙位为 11=24.0、12=0，均值 `(24.0+0)/2=12.0`→`severity=mild`。派生字段必须按公式计算，不得硬编码。

## 6. 演示现场约束

- 避免 Mixed Content：用 `node design_preview/serve.cjs` 开本地 HTTP 页面请求局域网 HTTP 服务器，或加内网穿透拿 HTTPS 地址；不要在线 HTTPS 原型直连 HTTP 局域网 IP。
- 不要把自采原始数据、个人信息、数据库、APK 或签名材料提交到 Git；现有公开 U-Net 微调权重可保留。
- 当前公开集预训练模型 test Dice 0.6700；自采蓝光微调模型 test Dice 0.4765（详见 [MODEL.md](MODEL.md)）。牙位归属依赖 `zone`，不得宣称临床准确率或自动逐牙识别。
