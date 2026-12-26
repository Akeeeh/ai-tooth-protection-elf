# AI 护牙精灵｜项目交接与修改指南

本指南对应网页 stage6_v1.27 与仓库基线 5643113。接手时先核对当前分支及实际代码。第 2 节按功能定位，第 3 节说明跨模块依赖，第 4 节提供隔离自检。

## 1. 确认项目和依赖

从仓库根目录打开 PowerShell。维护者工作区的 01 指本仓库，02 指单独管理的蓝光分割训练目录。下文用 $repo、$web、$srv、$ml 表示仓库、网页、服务和模型路径。

```powershell
$repo = (Get-Item -LiteralPath '.').FullName
$web = Join-Path $repo 'design_preview'
$srv = Join-Path $repo 'server'
$ml = 'F:/teeth_train'
$py = (Get-Command python -CommandType Application | Select-Object -First 1).Source
git status -sb
git log -1 --oneline
Get-Item -LiteralPath "$web/app.js","$srv/app.py"
```

- 先读 [维护约定](../AGENTS.md)、[项目记录](../PROJECT_CONTEXT.md) 和 [开发指南](DEVELOPMENT.md)。默认维护网页。Flutter 和 APK 按需求单独修改和验收。
- 真实推理使用仓库自带的模型权重和外部训练目录的 Python 模块。仅克隆仓库无法运行完整自检。请先激活项目 Python 环境并核对 $py，确保安装 FastAPI、PyTorch、OpenCV、Pillow、python-multipart、httpx、requests 等项目依赖。
- server/infer.py 和 server/push_frames.py 当前读取 F:/teeth_train。在维护者机器上该路径指向 02。换机须配置可用路径或同时调整两处代码，仅修改 $ml 变量不会改变程序。需要 fluorescence/、tools/crop_teeth.py，自检还需要已授权的 source_frames/src01.png、src05.png、src06.png。不要把自采数据或数据库加入 Git。
- 参阅 [模型说明](MODEL.md) 和 [接口约定](API_CONTRACT.md)。旧文档里权重、端口与指标可能过期。遇到差异以当前代码、模型哈希和实测响应为准。

## 2. 按功能定位源码

文件默认相对 `$web`。括号中是可搜索的函数或标识，优先搜名字，不依赖行号。最后一列列出应检查的关联点，只有行为或契约受影响时才修改。

| 用户的说法 | 先看这里 | 一起检查 |
|---|---|---|
| 首页、牙刷页、五张卡、重点护理区 | `app.js` 中的 home、updateHome、careFocus、focusAreas，`home.css` | syncLive、latestRecord、care-select.js、日历入口、设备状态 |
| 刷牙计时、暂停、开始结束、日历 | `app.js` 中的 brushing、toggleTimer、beginScan、finishBrushSession、refreshLiveData，`brush-calendar.js/.css` | live-api.js 的 brushStart、brushEnd、brushCalendar，服务端 app.py 与 store.py 的会话和日期统计 |
| 扫描、检测结果、保存记录 | `app.js` 中的 advanceScan、result、saveResult，`live-api.js` | stage4-data.js 的校验和指标、/api/latest、/api/records、历史和报告。检查演示回退与重复保存 |
| 牙齿健康、覆盖率曲线、健康历史 | `app.js` 中的 health、healthSummary、coverage、visibleRecords，`health-history.js/.css` | stage5-data.js、成员和牙列过滤、周月范围、无数据状态、fillDemoMonth |
| 健康档案、趋势、报告、打印 | `stage5-data.js`、`stage5-view.js`、`stage5.css`、`report-dental-snapshots.js` | app.js 的 archive、trends、report，stage6-report-messages.js、牙位和统计单位 |
| 3D 牙模、着色、点击牙位、牙刷模型 | `dental-viewer.js`、`dental-controls.css`、`model-viewer.js`，`$repo/assets/web/dental/care-bridge.js` | app.js 的 dental3D、toothDetail，牙号顺序、空值、报告截图和资源许可 |
| 我的、头像、家庭成员、设备、设置 | `app.js` 中的 profile、editProfile、applyProfile、saveProfile、changeMember、deviceList、deviceDetail、settings，`profile.css` | 本地存储键、切换成员后数据隔离、设备 ID、跨窗口同步。绑定界面和硬件在线状态分开验证 |
| 口腔助手、对话和建议 | `assistant-service.js`、`assistant-view.js`、app.js 的 assistantContext | 当前成员、最新记录、未观测值与演示提示 |
| 颜色、字号、布局、手机适配、动画 | `index.html` 样式加载顺序，`styles.css`、`mobile.css`、`typography.css`、`ui-refinements.css`、`interaction-motion.js/.css` | 对应页面 CSS、双端预览、中英文长文本和资源缓存参数 |
| 中英文、首次选语言、导航、打开哪一页 | `stage6-i18n.js`、`stage6-messages.js`、app.js 的 setLanguage、renderers、go、initWorkbench | desktop.html、mobile.html、index.html、`$repo/tools/pages-entry.html`。首次加载会重置到首页，验收跳转要实际点击 |
| 设备连接、板卡上传、局域网、档位 | `$srv/app.py` 的 frame、status、vibration_level，`$srv/push_frames.py` | `$srv/infer.py` 的 infer，live-api.js 的 Worker 端口和设备 ID，app.js 的 syncLive、refreshFrameBar，实际固件协议 |
| SQLite、历史记录、刷牙次数和时长 | `$srv/store.py` 的 init_db、save_record、get_latest、list_records、start_brush、end_brush、calendar_days | `$srv/app.py` 的校验和路由、live-api.js 的字段转换、旧库兼容、成员隔离 |
| 菌斑识别、阈值、图片裁切、逐牙识别 | `$srv/infer.py` 的 Predictor、_default_rois、mask、infer、register_tooth_segmenter | `$ml/tools/crop_teeth.py`、`$ml/fluorescence/inference.py`、app.py 的 summarize 与档位、页面牙位图 |
| 训练、数据、标注、模型评估 | `$ml/train.py`、`configs/e0_self.json`、`manifest.csv`、`manifest_v2.csv`、`crops/`、`masks_v2/` | 02 内 fluorescence/model.py、data.py、runtime.py、metrics.py、tools/evaluate_public_e0.py，模型上线另见第 3 节 |
| Flutter、安卓、APK | `$repo/lib/features/`、`$repo/lib/data/models.dart`、`$repo/android/`、`$repo/pubspec.yaml` | 单独核对原生网络层、DetectionRecord、构建和真机。HTML 改动不会自动进入 APK |
| GitHub Pages、线上预览 | `$repo/tools/build-pages.cjs`、`$repo/tools/pages-entry.html`、`$repo/.github/workflows/` | 源码改在 design_preview 和 assets，勿只改 output。公开静态站不运行本机 Python 服务 |

## 3. 改一处时沿数据流检查上下游

**推图和控振动。** 板卡或 push_frames.py → POST `/api/frame` → app.py 解码校验 → infer.py 裁牙及 U-Net 推理 → app.py 写 SQLite，并在同一响应返回 teeth、vibration_level 和 isDemo。板卡自行执行电机控制。网页并行读取服务数据，不负责转发档位。

**网页和历史。** GET `/api/status`、`/api/latest`、`/api/latest/mask.png`、`/api/records` → live-api.js 的 toHtmlRecord → app.js 的 syncLive、refreshLiveData → 首页、牙模、档案、报告。网页保存另走 POST `/api/records`。推图时已经写记录，同一记录再次保存须保持 id 与 recordId 一致，核查是否重复。

**刷牙会话。** toggleTimer → POST `/api/brush/start` → 会话 ID → finishBrushSession → POST `/api/brush/end` → GET `/api/brush/calendar` → calendarState.realLog → 日历。开始和结束独立于推图。改计时要测暂停再继续、提前结束、切换成员和请求失败，确认不会多开或遗留会话。

| 如果改动涉及 | 必须跟到的边界 |
|---|---|
| 字段、单位或协议 | 先核对并更新 `$repo/docs/API_CONTRACT.md`，再核对请求方、app.py 校验、store.py、live-api.js、stage4-data.js、统计和显示。保留兼容或写迁移办法。 |
| 模型替换 | 服务优先加载 `$srv/weights/public_full_ft_best.pt`，缺失时才取 `$ml/outputs/public_full_ft/best.pt`。训练完成不会自动切换。仅在用户要求启用新模型时更换，保留旧版回退。核对 infer.py 的 CHECKPOINT_SHA256、INIT_SHA256、初始化模式、输入尺寸、线程数及验证集确定的阈值，保留校验。同步 `$repo/docs/MODEL.md`。 |
| 分区与牙号 | frame 接收 multipart 的 image（JPEG）、frame_id、device_id、timestamp，另有 zone、member_id。当前按恒牙处理。zone 为 Q1–Q4 或单一恒牙 FDI，同区共用覆盖率。缺 zone 时全部未观测、档位 0。接入实例分割后另做牙号映射，检查 infer → teeth → inventory/values → 牙模和报告。 |
| 统计或档位 | teeth 使用 FDI 字符串键，覆盖率 0–100，null 表示未观测，0 表示已观测为零。均值排除 null。档位按已观测最大值和 10、20、30、45 分界，返回 0–4。模型阈值 0.10、网页严重程度分档和电机档位分别定义。 |
| 网络、设备或数据源 | 端口 8000 同时出现在启动命令、live-api.js 和 push_frames.py。设备默认 v6-demo，实际设备 ID 要同步查询、会话及最新掩膜。记录区分成员和牙列，恒牙 32、乳牙 20。改端口、设备或成员时逐端核对过滤条件。 |

**不要误判通过。** 模型加载失败可能返回 HTTP 200 和 isDemo=true。前端也可能使用 Stage4Demo、补齐的演示趋势或日历样例。connected=true 只说明当前进程收到过帧。用最新帧号、时间、设备、成员、isDemo=false、掩膜和落库记录一起确认。当前没有真板卡、电机、手机局域网及自动逐牙定位验收证据，不能据此宣布硬件闭环完成。

## 4. 启动和联调

执行第 1 节变量初始化后，在 PowerShell 启动本机服务。

```powershell
Set-Location -LiteralPath $srv
& $py -m uvicorn app:app --host 127.0.0.1 --port 8000
```

打开 [本机网页](http://127.0.0.1:8000/design_preview/index.html?app=1#home)，查看 [状态](http://127.0.0.1:8000/api/status)。Ctrl+C 停止。手机或板卡联调时再使用可信局域网监听和当前电脑 IP。本机回环地址不能从手机访问。常规测试避免运行会写入正式库的 `push_frames.py` 主程序。

### 隔离自检，适用于当前 01 和 02

先在同一 PowerShell 窗口执行第 1 节，再运行下方代码。无需启动监听。复制 store.py 到临时目录，让它的相对数据库路径落在临时目录，使用真实服务逻辑和 02 的三张样例图。若以后修改数据库定位或字段，请先适配此测试。保留原库 `server/data/teeth_live.db`。测试通过仅覆盖进程内接口，60 秒为测试输入。

```powershell
Set-Location -LiteralPath $repo
@'
from pathlib import Path
from tempfile import TemporaryDirectory
import sys, shutil
from fastapi.testclient import TestClient
server = Path.cwd() / "server"
with TemporaryDirectory() as folder:
    temp = Path(folder)
    shutil.copyfile(server / "store.py", temp / "store.py")
    sys.path[:0] = [folder, str(server)]
    import store
    assert store.DB_PATH.resolve().is_relative_to(temp.resolve())
    import app, infer, push_frames
    assert app.store is store and infer.predictor is not None
    print("checkpoint:", infer.CHECKPOINT, "threshold:", infer.THRESHOLD)
    with TestClient(app.app) as c:
        def ok(r):
            assert r.status_code == 200, (r.status_code, r.text[:200])
            return r.json()
        assert c.get("/design_preview/index.html").status_code == 200
        user = dict(member_id="lin", device_id="v6-demo")
        sid = ok(c.post("/api/brush/start", json=user))["session_id"]
        for i, img in enumerate(push_frames.samples(), 1):
            fields = dict(user, zone="Q"+str(i), frame_id=str(i), timestamp="2026-12-26T08:00:00+08:00")
            r = ok(c.post("/api/frame", data=fields, files={"image":("demo.jpg", img, "image/jpeg")}))
            assert r["isDemo"] is False and r["frame_id"] == str(i)
            assert len(r["teeth"]) == 32 and r["vibration_level"] in range(5)
            assert {k for k,v in r["teeth"].items() if v is not None} == {str(i*10+j) for j in range(1,9)}
            print(i, r["vibration_level"])
        assert ok(c.get("/api/status"))["isDemo"] is False
        assert c.get("/api/latest/mask.png").content.startswith(b"\x89PNG")
        last = ok(c.get("/api/latest"))
        assert last["teeth"] == r["teeth"]
        assert ok(c.post("/api/records", json=last))["id"] == last["id"]
        assert len(ok(c.get("/api/records"))["records"]) == 3
        assert not ok(c.get("/api/records?member_id=chen"))["records"]
        ok(c.post("/api/brush/end", json=dict(user, session_id=sid, duration_sec=60)))
        assert ok(c.get("/api/brush/calendar"))["days"][0]["total_seconds"] == 60
        print("PASS")
'@ | & $py -I -X utf8 -B -
if ($LASTEXITCODE -ne 0) { throw '接口联调失败，请查看上方错误' }
```


## 5. 修改后的交接

1. 对照第 2 节核查受影响的请求、响应、界面和存储。训练目录独立管理，记录其变更和实验输出。维护者使用本地总目录时，确认最终文件已同步到对应的 01 和 02，避免只改临时副本。
2. 网页改动实测桌面和手机尺寸，检查刷新、返回、切换成员、断网和控制台。服务或模型改动执行隔离自检并补测本次边界。训练时按原图或受试者分组，验证集定阈值后再测独立测试集。
3. 更新相关模块索引、接口约定和交接记录。报告实测范围、未验证项、分支及部署状态。模拟推图不能证明真实板卡、手机或电机已通过验收。
