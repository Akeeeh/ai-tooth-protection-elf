# 第 5 步 · 振动档位与帧号
server/app.py 按本帧 teeth 已观测最大值计算档位，全 null 返回 0，阈值为 10、20、30、45。
design_preview/app.js 仅调整首页状态条，前台约每 350 ms 查询 /api/status，停服后显示占位符。
启动 uvicorn app:app --port 8000 和 node design_preview/serve.cjs，打开首页后运行 push_frames.py。
Chrome 实测 1 fps，帧 1、2、3 最大覆盖率 2.2%、10.3%、26.4%，对应 0、1、2 档。
三帧的 POST 响应、状态接口、网页和服务端日志均一致。11 组边界与空值测试通过。
板卡反馈用服务端日志模拟，未实测串口、LED 或电机。未改 CSS、固件或推理代码。测试服务已停止。
