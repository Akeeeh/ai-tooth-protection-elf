# DentalVista 本地模型来源

## 当前使用：原生 WebGL + GLB（2026-12-03）

- 用户本轮重申 HTML / CSS / 原生 JavaScript 约束，并取消儿童怪兽分布方案。已停止加载源 HTML 内联的 Three.js，当前入口 `viewer/index.html` 仅加载本项目 `embed.js` / `embed.css`。
- 网格原件：`F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\DentalVista\blender\dentalvista.glb`。
- 项目副本：`assets/models/dental/dentalvista.glb`，10,475,180 bytes，原件与副本 SHA-256 均为 `2b78bd912ef708e9a8a3bba76c8cb374e93fe171ed2fb944764c7e7512d5abec`。
- GLB 2.0，174 节点、内置 buffer，无外部 URI / 图片 / required extensions；可选 clearcoat / sheen 未完整还原。只选择 32 恒牙 enamel 网格和 2 个 gingiva，其他结构不绘制；下颌运动是本项目参考源结构旋转轴实现的教学示意。
- `embed.js` 为本项目原生 JavaScript/WebGL：近似光照、正常齿色、统一紫红菌斑 shader、点选和宿主数据快照；按用户全牙检测的预览假设移除整牙灰纹及问号。不是源 HTML 的完整效果移植，不读取渲染面积作为覆盖率。
- 原始目录未修改；MIT LICENSE 原样保留。GLB 的导出器名称含 THREE.GLTFExporter 只表示制作来源，运行时不依赖 Three.js。
- 当前无怪兽图片 / 最高值图片 / 怪兽三维模型。历史 PNG 不再被运行代码引用，保留其来源说明如下。

## 此前内联 HTML 方案（历史，已停止加载）

- 原文件：牙齿牙龈_精简交互预览.html
- 来源目录：F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\
- 复制日期：2026-12-03
- 上游：DentalVista，THREE r187，MIT。保留同目录 LICENSE 全文。
- 源文件 SHA-256：d3d8b72e3daf714f920b6a0c1e83778bb3e8ad06aa5fc8caab97051bb8a2a4d1
- 源文件大小：756034 bytes。
- 项目副本 viewer/index.html 调整 viewport，并添加 embed.css / embed.js / plaque-highlight.js；内联上游模型与运行时代码保持不变。原件未修改。
- embed.js / embed.css 为本项目适配：未知牙位纹理、统一紫红菌斑、点选、宿主 API、展示样式与生命周期；plaque-highlight.js 只显示单个最高值二维图片，并检查模型遮挡。
- 只开放成人恒牙 32 颗。乳牙成员仍使用宿主二维示意。菌斑图案是教学演示，不是实测面积或疾病诊断。
- 未复制独立 GLB、node_modules、完整源码、截图或视频。

## 二维角色图片 · 历史资源，当前不加载

- 项目保存位置：`assets/models/dental/plaque-monster.png`，1254×1254 RGBA PNG。
- 输入：用户附件 `C:\Users\keeehli\AppData\Local\Temp\codex-clipboard-8be4cc21-b002-4794-966c-916410fa99ef.jpg`。这是用户提供的参考图片，不属于上面的 DentalVista 模型来源。
- 工具：内置 imagegen，透明背景编辑模式；未使用 CLI 或 API key。
- 生成原件：`F:\Codex\Home\generated_images\01a23a19-ede3-7ba2-bf33-3e04474c3bc0\exec-00fe782c-ad9c-4674-ab24-fa9bb1be4f53.png`，已复制进项目，运行不依赖此绝对路径。
- 用途：只在最高覆盖率牙位放一张提示图，无 3D 怪兽建模；不得据此解释为牙面面积测量或诊断。

完整提交提示词：

> Edit target: the supplied purple creature reference image. Use case: background-extraction. Create ONE clean transparent PNG cutout of exactly this same purple spotted little monster, full body, retaining its rounded purple body, single curved pointed top, blue dark half-lidded eyes, cheeky smile with one small fang, stubby arms and feet, purple spots, original glossy textured surface, pose and proportions. Remove only the pale background, floor, cast shadow and bottom-right source label. Do not redesign, do not create a new character, do not add text, borders, objects or a backdrop. Center the complete character with a small transparent margin on all sides. Intended asset: a small 2D marker beside a tooth with the highest plaque coverage, not a 3D model.

## 明亮齿色修正 · 2026-12-03

用户再次反馈仍发灰。核对实际 HTTP 返回代码已没有未知灰色材质；根因还包括旧照明在背光面仅有 0.50 的光照下限。当前提高牙釉质基色，牙面照明采用 0.88 环境项加双方向轻补光，保留牙龈与紫红斑块的区别。只改项目 shader，没有修改 GLB 或原始资源。该修正首次版本为 20261203-enamel-2，实际画面标注“明亮齿色”。

2026-12-03 双形态适配版 `20261203-dual-1` 沿用相同模型、光照和数据，只统一更新资源版本参数；当前专项证据在 `output/web-versions/20261203-dual-1/lighting.json`。适配前的 enamel-2 完整副本保存在项目 `archives/`，原始资源目录仍未修改。
