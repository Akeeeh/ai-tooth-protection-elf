# AI 护牙精灵 · 原型与蓝光菌斑分割模型

[电脑 / 手机双端在线原型（GitHub Pages，纯 Mock）](https://akeeeh.github.io/ai-tooth-protection-elf/)

本仓库为私有仓库，包含护牙精灵网页/Flutter 原型、本地推理服务，以及已微调的蓝光菌斑分割 U-Net 权重。

[项目交接与修改指南](docs/PROJECT_HANDOFF.md) 提供功能与源码对照表、接口依赖和临时数据库自检步骤。

## 模型与训练速览

- **线上权重**：`server/weights/public_full_ft_best.pt`（34 MB，SHA256 `491da7cc52acdcfafcecdb55c05eb0f50d905c2cfdb37833a7f9f4d544539111`，推理阈值 `0.10`）。
- **微调方式**：公开白光 Master PLAQUE v1 预训练权重 `public_e0/best.pt` → 自采蓝紫荧光 126 张人工 `plaque_v2` 标注**全权重微调**（编码器＋解码器一起迁移，让模型在自采 gold 监督下重学颜色响应）。
- **训练轮次**：累计 5 次正式训练，每次 20 轮（详见 [`docs/MODEL.md`](docs/MODEL.md)）。
- **成果**：公开集 test Dice **0.6700**（阈值 0.60）；自采蓝光 v2 test Dice **0.4765**、val Dice **0.5142**（阈值 0.10），是自采域首个取得非零分割能力的模型。
- **公开训练集**：[Roboflow · Master PLAQUE v1](https://universe.roboflow.com/panka/master-plaque)（CC BY 4.0，512 张，本任务只取 `plaque` 单类）。自采蓝光数据集为私有本地数据，暂无公开链接。

完整模型说明、训练参数表、结果指标与复现命令见 **[docs/MODEL.md](docs/MODEL.md)**。

## 本地运行（真实模型链路）

需要 Python 环境 `D:/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe`（FastAPI + PyTorch CPU），以及本机 `F:/teeth_train` 下的 `fluorescence/` 与 `tools/crop_teeth.py` 推理依赖。

```bash
cd server
"D:/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe" -u -m uvicorn app:app --host 0.0.0.0 --port 8000
```

浏览器打开 `http://127.0.0.1:8000/design_preview/index.html?app=1#home`；另开终端运行 `python server/push_frames.py` 模拟板卡推图（3 帧，间隔 3 秒）。检测记录与刷牙会话保存在 `server/data/teeth_live.db`（SQLite，不入库）。

## 文档索引

| 文档 | 用途 |
|---|---|
| [`docs/MODEL.md`](docs/MODEL.md) | **模型微调、训练轮次、训练成果、训练集链接与复现命令** |
| [`docs/API_CONTRACT.md`](docs/API_CONTRACT.md) | 板卡 / 服务器 / App 三方字段契约（覆盖率 0–100、`null` = 未观测、`teeth` 权威格式） |
| [`docs/ONLINE_PREVIEW.md`](docs/ONLINE_PREVIEW.md) | GitHub Pages 部署与在线原型验收 |
| [`docs/DEMO_RUNBOOK.md`](docs/DEMO_RUNBOOK.md) | 演示步骤与现场约束 |
| [`docs/GITHUB.md`](docs/GITHUB.md) | 历史 GitHub 交付记录 |

> 边界说明：演示链路不提供自动逐牙 FDI 识别与临床准确率验证，牙位归属依赖采集端 `zone`。数据集与权重仅供项目内部演示，不公开分发。
