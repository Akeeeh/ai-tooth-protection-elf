# 第 3 步（P2）真实 U-Net 推理
新增 server/infer.py，更新 server/app.py。CPU 单进程一次加载 shift_v1/full/best.pt，校验权重与 settings.json。
复用 predict.py，输入 256，阈值 0.3，opening3=false。加载失败才回退 P1 并返回 isDemo=true。
同 P1 的 3 张 JPEG 均返回 isDemo=false。Q1 代表上传画面，11–18 共用整帧比例，其余 24 牙为 null。
阳性像素分别为 1270、5959、15233，总像素各 57600。PNG 复算与下行及 latest 一致。
服务端耗时（含预处理及 PNG 编码）119.13、96.67、46.20 ms，HTTP 往返 140.18、100.16、49.07 ms。
GET /api/latest/mask.png 仅返回内存中最近帧的二值掩膜。单牙 16、缺失 zone、Q4 映射另测通过。
未重训。牙位依赖外部 zone，不能据此验证逐牙识别准确率。验收后已停止服务。
```jsonl
{"frame_id":"1","teeth":{"11":2.2,"12":2.2,"13":2.2,"14":2.2,"15":2.2,"16":2.2,"17":2.2,"18":2.2,"21":null,"22":null,"23":null,"24":null,"25":null,"26":null,"27":null,"28":null,"31":null,"32":null,"33":null,"34":null,"35":null,"36":null,"37":null,"38":null,"41":null,"42":null,"43":null,"44":null,"45":null,"46":null,"47":null,"48":null}}
{"frame_id":"2","teeth":{"11":10.3,"12":10.3,"13":10.3,"14":10.3,"15":10.3,"16":10.3,"17":10.3,"18":10.3,"21":null,"22":null,"23":null,"24":null,"25":null,"26":null,"27":null,"28":null,"31":null,"32":null,"33":null,"34":null,"35":null,"36":null,"37":null,"38":null,"41":null,"42":null,"43":null,"44":null,"45":null,"46":null,"47":null,"48":null}}
{"frame_id":"3","teeth":{"11":26.4,"12":26.4,"13":26.4,"14":26.4,"15":26.4,"16":26.4,"17":26.4,"18":26.4,"21":null,"22":null,"23":null,"24":null,"25":null,"26":null,"27":null,"28":null,"31":null,"32":null,"33":null,"34":null,"35":null,"36":null,"37":null,"38":null,"41":null,"42":null,"43":null,"44":null,"45":null,"46":null,"47":null,"48":null}}
```