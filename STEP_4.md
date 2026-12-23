# 第 4 步（P3）HTML 接入真实接口与 Mock 降级
新增 design_preview/live-api.js，修改 app.js 和 stage4-data.js，未改 CSS、HTML 或服务端。
以当前主机 8000 端口为 API 地址，首页每 5 秒刷新状态，按成员、牙列和设备拉取最新记录。
浏览器按 FDI 顺序生成 inventory、values、toothStates 和汇总，0 计入均值，null 排除。
应用根目录启动 node design_preview/serve.cjs，server 目录用指定 Python 启动 uvicorn 并运行 push_frames.py。
Chrome 访问 http://127.0.0.1:4173/design_preview/index.html?app=1#home ，首页显示已连接、实时平均覆盖率 26.4%。
检测第 4 步异步读取草稿。真实记录保存请求在 P2 服务返回 HTTP 404，保留草稿供重试，未实现服务端落库。
临时回显接口验证 POST /api/records 和响应转换通过，32 牙位，isDemo=false。
停服刷新显示未连接和 Mock，演示记录本地保存通过。最终页面控制台未捕获异常。
乳牙构造样例 0、24、其余 null，均值 12%，partial、mild。测试进程已关闭。
