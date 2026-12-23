# 第 1 步 · 演示链路 API 契约
更新 docs/API_CONTRACT.md，定义 JPEG 上行、同帧控振响应和 App 查询与保存。
zone 可选，缺失时不推断牙位，全部未观测并返回 0 档。
查询与保存均返回 DetectionRecord，按成员和牙列隔离。
teeth 使用 FDI 字符串键和 0–100 百分数，均值忽略 null，计入 0。
两条构造的接口示例均通过 json.loads 和 32 个恒牙键校验，记录均值为 12.0%。
仅验证文档，未联调设备或服务，未改代码、CSS 或提交 Git。