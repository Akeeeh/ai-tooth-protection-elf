# AI 护牙精灵 | AI Tooth Protection Elf

面向家庭口腔护理的智能牙刷配套原型，探索将刷牙数据、3D 牙齿可视化和蓝光荧光分割模型结合，为日常护理提供直观反馈。

**[体验在线原型（电脑 / 手机）](https://akeeeh.github.io/ai-tooth-protection-elf/)** · [模型与训练](docs/MODEL.md) · [接口契约](docs/API_CONTRACT.md) · [联调手册](docs/DEMO_RUNBOOK.md)

> 当前为学生科创原型和科研实验项目，非医疗器械，不用于临床诊断或治疗。

## 项目功能

| 功能 | 当前实现 |
| --- | --- |
| 智能牙刷 | 设备状态、电量、刷牙模式、刷牙计时与日历 |
| 3D 牙齿健康 | 成人恒牙 / 儿童乳牙交互模型、菌斑覆盖可视化与护理区域展示 |
| 家庭档案 | 成员切换、刷牙记录、健康历史、报告 |
| 口腔助手 | 中英界面、演示交互与护理建议原型 |
| 局部推理链路 | FastAPI、U-Net 分割、掩膜与覆盖率、SQLite 记录和设备事件接口 |

## 两种体验方式

- **在线原型**：GitHub Pages 提供无需安装的 HTML 双端演示。设备连接、检测、刷牙与助手使用模拟逻辑，不连接真实硬件或本地模型服务。
- **本地联调**：Python 服务提供模型推理与数据接口，支持网页同源访问、帧上报和刷牙启停事件。全链路仍需项目环境及硬件验收。

Flutter 原生原型版本为 `0.6.0+20`。本仓库不提供公开 APK 安装包下载，Android 应用可从源码开展本地开发和构建。

## 蓝光菌斑分割模型

| 项目 | 内容 |
| --- | --- |
| 网络结构 | E0 U-Net（PyTorch），约 294 万参数 |
| 预训练 | Master PLAQUE v1 公开白光数据集（512 张，CC BY 4.0） |
| 迁移学习 | 126 张自采蓝紫荧光人工标注样本，全权重微调 |
| 公开集测试 Dice | 0.6700（阈值 0.60，公开集预训练模型） |
| 自采蓝光测试 Dice | 0.4765（阈值 0.10，微调模型） |
| 自采蓝光验证 Dice | 0.5142（阈值 0.10） |

累计 5 次正式训练，每次 20 轮。推理权重已公开提供：[public_full_ft_best.pt](server/weights/public_full_ft_best.pt)（约 34 MB）。

- SHA256：`491da7cc52acdcfafcecdb55c05eb0f50d905c2cfdb37833a7f9f4d544539111`
- 公开训练数据：[Master PLAQUE v1 · Roboflow](https://universe.roboflow.com/panka/master-plaque)
- 自采原始图片及人工标注数据为非公开数据，不随本仓库分发。
- 详细的训练参数、划分、评价口径和实验对照见 [模型说明](docs/MODEL.md)。

指标为特定实验数据划分下的分割结果，并非临床准确率；现有演示牙位归属依赖采集端 `zone`，不具备自动逐牙 FDI 识别能力。

## 快速开始

**在线 demo**：[打开网页](https://akeeeh.github.io/ai-tooth-protection-elf/)。

**本地静态网页**（需 Node.js）：

```bash
git clone https://github.com/Akeeeh/ai-tooth-protection-elf.git
cd ai-tooth-protection-elf
node design_preview/serve.cjs
```

启动后按照终端提示访问本地页面。

**本地推理服务**（已有项目开发环境时）：

```bash
cd server
python -m uvicorn app:app --host 127.0.0.1 --port 8000
```

浏览器访问 `http://127.0.0.1:8000/design_preview/index.html?app=1#home`。可在仓库根目录另开终端，用同一 Python 环境运行 `python server/push_frames.py` 模拟板卡推图。

当前推理实现仍依赖开发者本机的 `F:/teeth_train` 中的 `fluorescence/` 与 `tools/crop_teeth.py`；公开权重不代表所有私有实验环境依赖均已打包。配置与限制见 [模型说明](docs/MODEL.md) 和 [现场演示手册](docs/DEMO_RUNBOOK.md)。

## 项目结构

```text
design_preview/    HTML、CSS、JS 与双端预览
lib/               Flutter 原型及业务界面
server/            FastAPI、推理、设备事件与 SQLite
server/weights/    公开 U-Net 微调权重
assets/            3D 模型、字体与第三方许可
docs/              技术说明、接口、验证与交付记录
tools/             构建与验证工具
test/              Flutter 测试
```

## 开放范围与许可

- 公开内容：项目源码、网页演示、U-Net 模型权重与技术文档。
- 不公开内容：APK 安装包、自采原始照片和标注、私有数据库、签名与凭据。
- 第三方资源分别保留原许可与署名，见 [第三方许可](assets/licenses/THIRD_PARTY.md)。牙刷外观 3D 素材的公开再分发授权仍需确认。代码及权重的统一开源许可证尚未声明；公开可查看并不自动赋予超出已有许可的使用、再分发权利。

## 相关研究

- [U-Net 荧光语义分割实验](https://github.com/Akeeeh/tooth-fluorescence-unet)
- [少标注数据与训练工具](https://github.com/Akeeeh/tooth-fluorescence-semi-supervised)

感谢项目所使用的公开数据和第三方资源作者。项目当前仅供学习、研究与原型展示。
