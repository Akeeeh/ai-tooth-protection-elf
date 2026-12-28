# 蓝光菌斑分割 U-Net · 模型与训练说明

> 更新：2026-12-26。本文记录 `server/weights/public_full_ft_best.pt` 的微调内容、训练轮次、训练成果、训练集来源与复现方式。
> 字段契约见 [API_CONTRACT.md](API_CONTRACT.md)；详细实验历史见本地工作区 `F:/WorkBuddy_workplace/蓝光迁移收尾/交接.md` 与 `F:/teeth_train/交接.md`。

## 1. 模型与权重

| 项 | 值 |
|---|---|
| 模型结构 | E0 U-Net，2,944,865 参数，单通道输出（sigmoid 概率） |
| 仓库内权重 | `server/weights/public_full_ft_best.pt`（34 MB） |
| SHA256 | `491da7cc52acdcfafcecdb55c05eb0f50d905c2cfdb37833a7f9f4d544539111` |
| 初始化权重 SHA256 | `22637c2697995f5e4864aa843812cb5e71a745ca93676d66479c53948226f6e2`（`public_e0/best.pt`，`mode=full`） |
| 推理阈值 | `0.10`（在自采 val 11 档 0.10–0.70 中按「阳性图 macro Dice 最大、并列取阴性误报更小」选出） |
| 输入尺寸 | 256×256 RGB |
| 服务加载 | `server/infer.py` 优先加载仓库内 `server/weights/public_full_ft_best.pt`，并校验上述 SHA256 与初始化信息；否则回退本机 `F:/teeth_train/outputs/public_full_ft/best.pt` |

## 2. 训练集链接与数据口径

**公开训练集（可下载）**

- [Roboflow · Master PLAQUE v1](https://universe.roboflow.com/panka/master-plaque)（版本页：[dataset/1](https://universe.roboflow.com/panka/master-plaque/dataset/1)）
- 许可：CC BY 4.0；采集方式：白光红染色剂口内照；图像 512 张、432×432；任务为实例分割，类别 `tooth / gum / plaque`。
- 本任务只取 `category_id=2`（`plaque`）合并多边形栅格化为 0/255 掩膜，保留官方划分 train 346 / val 107 / test 59，按原图分组（跨 split 重叠 0、重复像素 0）。
- 下载文件：`Master PLAQUE.v1i.coco-segmentation.zip`（COCO segmentation 格式）；前景占比 train 10.22% / val 13.84% / test 14.38%。

**自采蓝光训练集（私有，无公开链接）**

- 蓝紫激发光牙面图，菌斑指示呈橙黄荧光；单类标签 `plaque`（`labels.txt` 单行 `plaque`，`label_version=plaque_v2`）。
- 权威清单 `manifest.csv` / `manifest_v2.csv`：126 张有效标注（36 阳 / 90 阴），按 `srcNN` 原图分组，train 86 / val 17（4 阳 / 13 阴）/ test 23（5 阳 / 18 阴）；前景占比中位 3.37%。
- 42 张候选 `keep=0` 排除；168 张候选已全量重标为单类 `plaque`（Labelme 精标 → `masks_v2/` 0/255 掩膜）。

**三套数据口径不可混用**

| 口径 | 清单 | 标签 | 图像数 | 说明 |
|---|---|---|---|---|
| **v2 权威（主评估）** | `manifest.csv` / `manifest_v2.csv` | `plaque_v2` | 126 | 按原图分组，当前微调与评估口径 |
| 公开白光集 | `public_master_plaque/manifest_master_plaque.csv` | `master_plaque_v1_plaque_only` | 512 | 预训练与公开集评估 |
| gold_v1（留档） | `manifest_gold_v1.csv` | `visible_fluorescence` | 22 | 早期对照，patch 级分组有跨 split 泄漏，指标虚高 |

## 3. 统一超参数（五次正式训练全部沿用 `configs/e0_self.json`）

| 参数 | 值 | 参数 | 值 |
|---|---|---|---|
| 输入尺寸 | 256×256 | epochs / batch_size | 20 / 2 |
| 优化器 | Adam，学习率 1e-4 | 损失 | BCE + Dice（1:1） |
| seed | 2022 | 数据增强 | `horizontal_flip=true`（唯一增强） |
| lr_patience / lr_factor | 3 / 0.5 | min_lr | 1e-7 |
| 默认决策阈值 | 0.5（实际按 val 扫描选定） | 运行环境 | CPU 4 线程，无 CUDA |

## 4. 微调了什么

**模型结构、超参、损失函数与数据管线均未改动；唯一实质调整是权重初始化与微调策略**，三步递进：

1. **换预训练源**：放弃旧公开集权重 `pretrained/best.pt`（SHA `ff4799f4…`，阈值 0.3），先在 512 张 Master PLAQUE v1 白光红染色斑上从零训练 `public_e0/best.pt`（val Dice 0.7080 / test Dice 0.6700）。
2. **从 `--encoder-only` 改为全权重微调（`mode=full`）**：连编码器带解码器一起搬入，再用自采 126 张人工 `plaque_v2` 掩膜继续训练 20 轮。公开白光图平均 RGB ≈ `[167, 91, 91]`（R 主导），自采蓝光图 ≈ `[60, 75, 140]`（B 主导）；人工 gold 提供监督，BCE + Dice 梯度把「颜色 → 概率」映射拉到蓝紫域，同时保留牙面边缘与斑块形态先验。此前 `--encoder-only` 只搬前半截、解码器从零，终点与随机初始化持平且阴性误报翻倍。
3. **标签语义对齐**：确认自采已全量重标为单类 `plaque`，与公开集 `plaque` 同类，使全权重迁移在监督语义上成立。

## 5. 进行了几轮训练

**正式训练共 5 次，每次 20 轮（合计 100 个 epoch 的训练运行）**；此外还有若干零标注推理、调色与增强离线对照（非训练，见 §6.3）。

| # | 输出目录 | 数据与初始化 | 耗时 | best val loss | val 选定阈值 | val Dice | test Dice | 说明 |
|---|---|---|---|---|---|---|---|---|
| 1 | `outputs/random` | gold_v1 22 行 / 随机 | 1m46s | 1.0822 (ep16) | 0.20 | 0.1492 | 0.0427 | 阈值 ≥0.50 全黑 |
| 2 | `outputs/encoder` | gold_v1 22 行 / 旧权重 `--encoder-only` | 1m46s | 1.0855 (ep20) | 0.10 | 0.1500 | 0.0442 | 阴性误报 0.126→0.257 |
| 3 | `outputs/v2_e0` | v2 126 行 / 随机 | 6m30s | 1.0166 (ep8) | 0.45 | **0.0** | **0.0** | 11 档全 0，预测与真值错开 |
| 4 | `outputs/public_e0` | 公开 512 行 / 随机 | 30m14s | 0.6570 (ep20) | 0.60 | **0.7080** | **0.6700** | 公开 val/test；ep20 仍在刷新 best |
| 5 | `outputs/public_full_ft` | v2 126 行 / `public_e0/best.pt` **全权重微调** | 6m47s | 0.9523 (ep5) | 0.10 | **0.5142** | **0.4765** | **当前入库权重，自采首个非零分割能力** |

## 6. 训练成果

### 6.1 详细指标（阳性图 macro 均值 / 阴性图误报面积占比）

| 实验 | 评估口径 | 阈值 | Dice | IoU | precision | recall | 阴性 FP |
|---|---|---|---|---|---|---|---|
| `random` | gold_v1 val (3+/1-) | 0.20 | 0.1492 | 0.0840 | 0.0990 | 0.3295 | 0.1259 |
| `random` | gold_v1 test (3+/2-) | 0.20 | 0.0427 | 0.0221 | 0.0253 | 0.3572 | 0.1179 |
| `encoder` | gold_v1 val (3+/1-) | 0.10 | 0.1500 | 0.0848 | 0.0884 | 0.5455 | 0.2570 |
| `encoder` | gold_v1 test (3+/2-) | 0.10 | 0.0442 | 0.0232 | 0.0257 | 0.4479 | 0.2067 |
| `v2_e0` | v2 val (4+/13-) | 0.45 | 0.0 | 0.0 | — | 0.0 | 0.0 |
| `v2_e0` | v2 test (5+/18-) | 0.45 | 0.0 | 0.0 | — | 0.0 | 0.0 |
| `public_e0` | 公开 val (94+/13-) | 0.60 | 0.7080 | 0.5535 | 0.6648 | 0.7706 | 0.1125 |
| `public_e0` | 公开 test (54+/5-) | 0.60 | 0.6700 | 0.5124 | 0.6222 | 0.7445 | 0.1192 |
| `public_e0` | 自采 22 张 gold 零样本 | 0.60 | 0.0245 | 0.0130 | 0.0340 | 0.0204 | 0.0746 |
| `public_full_ft` | v2 val (4+/13-) | 0.10 | **0.5142** | 0.3963 | 0.6169 | 0.4503 | 0.00327 |
| `public_full_ft` | v2 test (5+/18-) | 0.10 | **0.4765** | 0.3495 | 0.4135 | 0.7828 | 0.01760 |

### 6.2 关键结论

- 同一 E0 模型与同一超参，在 512 张前景占比 10% 以上的公开白光集上 test Dice 达 0.6700；直接零样本迁移到自采蓝光 22 张 gold 仅 0.0245（11 档扫描上限 0.0529）。**白光数据替代不了自采域监督，但作为全权重微调起点效果显著**。
- 全权重微调后自采 v2 test Dice 由 0 升至 0.4765，best val loss 由 1.0166 降至 0.9523。
- 概率标定偏低：`t=0.15–0.35` 时 val precision 达 0.874–0.920，但 recall 仅 0.137–0.357；阴性误报低（0.33% / 1.76%），13/13 与 18/18 张阴性图仍有零星误报像素。
- 瓶颈仍在数据：36 张阳性中 27 张来自 src01–03，val/test 阳性来自 src04/05/06/09，形态分布偏移；现有 168 张候选已标满，真正缺的是新受试者与多 session 采集。

### 6.3 非训练对照实验（已排除的路线）

| 实验 | 参数 | 结论 |
|---|---|---|
| 现成权重零标注推理 | `pretrained/best.pt` + t=0.3 对 121 张 keep=1 | pmax 中位 0.4707，t=0.5 全黑，失效 |
| 5 种全局调色 | `original` / `swap_rb` / `gain_public` / `gray_red` / `hist_match` | IoU≈0，无效 |
| 6 种亮度/对比度/饱和度增强 | 含 `sat_boost`（S×1.6 + V×1.08）、`clahe`、`gamma_065` | `sat_boost` 仅对颜色规则与可读性有效（规则召回 0.629→0.986、precision 0.544→0.434）；**从未进入 U-Net 训练管线** |
| 颜色规则推理 | `tools/color_infer.py` 对 135 张 | 相对人工 gold 高精度、极低召回（覆盖 gold 的 0.5%–17.8%），不能当伪标签 |

## 7. 已知限制与红线

- val 仅 4 张阳性、test 仅 5 张阳性，阈值在 4 张上选，指标方差大；**不得宣称临床准确率或自动逐牙识别**。
- 演示链路中牙位归属依赖采集端 `zone`，服务器不做自动 FDI 编号；网页显示的 0.8–2.2% 覆盖率是 320×240 缩图后滑窗的演示口径，不代表模型精度。
- 推理前全局调色、旧权重 `--encoder-only`、大幅 gamma 提亮、公开权重零样本迁移均已实测证伪，勿重复。
- 不把公开集权重输出当作预标或伪标签。微调模型权重随公开仓库提供；自采蓝光原始图像及标注不公开分发；模型限于研究与演示场景，暂无统一开源许可证声明，不作临床用途。

## 8. 复现与服务端接入

训练侧依赖本机 `F:/teeth_train`（Python `D:/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe`，CPU 训练）：

```bash
PY="/d/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe"
cd /f/teeth_train

# 1) 公开集 plaque 单类预训练权重（public_e0）
"$PY" train.py --config configs/e0_self.json \
  --manifest public_master_plaque/manifest_master_plaque.csv --output outputs/public_e0

# 2) 自采全权重微调（当前入库模型 public_full_ft）
"$PY" train.py --config configs/e0_self.json --manifest manifest.csv \
  --pretrained outputs/public_e0/best.pt --output outputs/public_full_ft

# 3) 自采 v2 阈值扫描 + 冻结 test 评估
"$PY" tools/evaluate_public_e0.py --checkpoint outputs/public_full_ft/best.pt \
  --manifest manifest.csv --output outputs/public_full_ft --skip-transfer
```

服务端启动（权重已随仓库提供，优先加载 `server/weights/public_full_ft_best.pt`）：

```bash
cd server
"D:/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe" -u -m uvicorn app:app --host 0.0.0.0 --port 8000
python push_frames.py
```

打开 `http://127.0.0.1:8000/design_preview/index.html?app=1#home`，核对 `/api/status` 中 `isDemo=false`、`tooth_source=window_crop_v1`。后续如接入牙齿实例分割模型，通过 `infer.register_tooth_segmenter(fn, label)` 注册，覆盖率按「菌斑像素 ÷ 牙面像素」计算。
