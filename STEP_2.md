# 第 2 步 · FastAPI 演示链路
新增 server/app.py 和 server/push_frames.py，指定虚拟环境已安装 FastAPI、uvicorn、python-multipart。
在 server 目录用指定 Python 运行 -m uvicorn app:app --port 8000，另开终端运行 push_frames.py。
指定目录的 3 张图以 JPEG 上传，全部 HTTP 200，响应时间间隔 0.976、0.989 秒。
帧号 1–3，Q1 占位覆盖率 18.5%、32%、0%，对应档位 1、3、0，isDemo=true。
curl.exe http://127.0.0.1:8000/api/latest 返回 32 牙位，8 个 0、24 个 null，均值 0%。
无参数查询默认 lin、v6-demo、恒牙。其他成员、设备或牙列无记录时实测 404。
状态接口返回末帧 3、档位 0，CORS 为 *。connected 表示启动以来已收到帧，无超时判定。
仅内存保存，未接真实模型，验收服务已停止。