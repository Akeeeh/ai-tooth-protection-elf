# 当前牙齿资源 · stage3C_v1.1 · 2026-12-06

完整平台已使用 assets/web/dental/牙齿牙龈_精简交互预览.html 与 care-bridge.js（和 Flutter/专项预览共用）。原始单文件未改；使用 __lite.ready、0–1 参数与紫红 #a32178 局部 Shader。32 成人恒牙及上下牙龈，儿童保留 20 牙位二维示意；未知与已观测 0 分开保存。HTML 平台业务记录仍是内存 Demo，刷新重置，不从模型颜色估算检测值。

旧 DentalVista GLB / embed.js 作为历史源码保留，已退出当前平台运行和新版分享包。第三方 MIT 版权原文包含在 assets/licenses/DentalVista-LICENSE.txt 和 third_party_licenses/DentalVista_LICENSE.txt。牙刷继续使用原本 assembled.glb，两套资源不混用。下文为历史资源盘点，涉及旧“当前选用 GLB”的段落以本节为准。

---
# 模型资源核查 · 2026-12-03

## 牙齿（当前：原生 JavaScript / WebGL）

正确源目录为 F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\，已确认可访问。用户通用模板中的“智能牙刷牙齿模型搜集文件夹”旧路径仍不可访问，以此前明确更正的目录为准；未猜测文件名。

- 已读源“交接文件.md”、DentalVista/LICENSE 与源码中的牙列 / 下颌结构，递归检查模型、HTML/JS/CSS 和图片资源（排除 node_modules / .git）。
- 当前选用 DentalVista/blender/dentalvista.glb，复制到项目 assets/models/dental/dentalvista.glb，10,475,180 bytes。
- 原件与副本 SHA-256：2b78bd912ef708e9a8a3bba76c8cb374e93fe171ed2fb944764c7e7512d5abec。GLB 2.0，174 节点、内置 buffer，无外部 URI / 图片 / required extensions，无需额外 bin 或纹理文件。
- 原生查看器 assets/models/dental/viewer/index.html 只加载项目 embed.js / embed.css；不再内联或加载源 Three.js HTML。原始目录未修改、移动或覆盖。
- 原生 WebGL 只绘制 32 个恒牙牙冠 enamel 与 2 个牙龈网格，其余结构不显示；光照、菌斑与下颌运动为本项目教学示意实现，没有声称完整复现源 HTML 效果。
- 成人和儿童统一用紫红色表达菌斑；牙齿保留自然颜色，不再整牙灰化或投影问号；当前按用户全牙检测预览假设显式补齐 Demo 值，无记录成员仍保留空记录。没有怪兽分布、单只最高值角色或其他角色图片。
- 源 GLB 未提供可用乳牙布局；乳牙成员保留准确的 20 牙位二维模板和紫红斑块，不将乳牙 FDI 映射到成人模型。没有实现乳牙 / 混合牙列 3D。
- MIT 许可与署名保留于 assets/models/dental/LICENSE；模型为程序化教学示意，不用于临床诊断或治疗。来源及历史方案记录见同目录 SOURCE.md。
- 已停用的怪兽 PNG 只保留来源历史，不被页面加载；最高值图片投影脚本及其旧专项脚本已移除。

本轮验证与截图位于 output/playwright/native-dental/，最终数量见 PROJECT_CONTEXT.md 文末。此前 dental-replacement / plaque-peak 目录为历史方案证据，不代表当前实现。未迁移 Flutter 或进行真机验收。

## 牙刷

指定源目录 `E:\工作 temp\teeth\AI护牙精灵-模型离线网站\AI护牙精灵-V6离线网站`：可访问。

- 递归找到 `index.html`、`viewer.html`、`source/` 中 JS / HTML、三张 PNG、`models/assembled.glb`、`models/exploded.glb` 及 `models/components/` 中 19 个组件 GLB。
- `index.html` 确实引用这些 GLB 下载链接。离线交互页面原先内嵌 Three.js 与程序化建模代码；没有把整个网站当作一个模型复制。
- 只选用 `models/assembled.glb`，复制到项目 `assets/models/toothbrush/assembled.glb`。未复制图片、网页、拆解模型或组件；未修改、移动、覆盖原始资源。
- 文件长度 80,987,496 bytes（约 77.2 MiB）。原件和副本 SHA-256 相同：`F4685E570C25B961AAC0B4A78C13EC81B3F4C29A757EEA6D0B3721D6C38B22F5`。
- GLB 2.0、THREE.GLTFExporter r170 导出，586 nodes / 483 meshes / 38 materials，内置单个二进制 buffer。无外部 buffer URI，images 为空，无需外部 bin 或纹理。
- 可选材质扩展为 clearcoat、emissive_strength、unlit，无 required extensions。原生 WebGL 渲染实际网格、法线、索引和节点层级，以近似光照显示基础材质，未完整还原扩展材质。
- 根节点注明 V6、mm、双牙槽、16 摄像头、参数化概念模型，非量产 CAD。这不是实际硬件成效、安全或临床验证。
- 实际外观为 U 形刷头与深色手柄，页面据实展示。
- 未找到可确认使用授权的文件，授权范围未知。本轮仅按用户要求复制并用于本地原型预览，未上传或发布。

## 自制图形与联网边界

`mark.svg`、界面图标、SVG 趋势和二维牙位均由 HTML / CSS / SVG 代码绘制，不冒充真实模型。原型无远程字体、外链图片或 CDN，也无真实后台请求。

明亮齿色修正仅调整本项目牙釉质与光照，GLB / LICENSE / Demo 数值不变；最初版本为 20261203-enamel-2，证据在 output/playwright/dental-lighting/。当前双形态适配版为 20261203-dual-1，沿用该照明和数据，主页面及模型资源统一版本；本轮亮度专项证据在 output/web-versions/20261203-dual-1/lighting.json，旧目录保留为历史。
