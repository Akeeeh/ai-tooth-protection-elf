const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve('output/playwright/parity');
const pages=[
 ['home','首页','状态药丸、今日进度、模式、刷头和重点区域。模拟控制在页面下方。示例牙位和原型数据不同。'],
 ['calendar','刷牙日历','周月切换、日期选择和记录入口。系统日期选择器与网页弹层有差异。'],
 ['health','牙齿健康','切换显示范围、开合、截图和牙位详情。独立 3D 测试见下方，安卓合成效果待测。'],
 ['coverage','覆盖率变化','每日点与说明。统计数据、坐标刻度和文字换行有差异。'],
 ['profile','我的','资料卡和三个入口。图标和行距仍有差异。'],
 ['editProfile','编辑资料','头像与性别保存在手机本地，姓名与年龄同步电脑。'],
 ['devices','设备管理','名称、成员和连接状态。使用网关上报，未进行真实蓝牙发现。'],
 ['device','设备详情','电量与使用周期。默认 32 天为示例，重置保存在本机。'],
 ['settings','设置','家庭配对、语言、版本和退出。未接手机号或微信，不显示虚构绑定。'],
 ['family','家庭成员','可切换三个成员，添加表单与网页一样仅预览。'],
 ['language','语言设置','中文与英文选择。截图为中文，英文在窄屏路由测试中检查。'],
 ['assistant','口腔助手','助手使用真实问答与成员历史。截图为示例空对话，非真实用户记录。'],
 ['archive','健康档案','成员、日期范围、趋势和记录。图中检测记录是测试数据。'],
 ['trends','趋势','7、30、90 天切换。两侧样本与折线刻度不同。'],
 ['report','报告预览','报告成员、范围、语言与系统 PDF 操作。模型截图未就绪时禁止导出。'],
 ['record','检测详情','单次牙位和模型。测试器无法加载 WebView，真实平台截图与保存待测。'],
 ['scan','检测流程','图示为第一步。实际使用手机相册选图并确认牙位，未接入牙刷自动采集。'],
 ['result','检测结果','图示为空状态。真实结果在确认保存前不进入家庭档案。'],
 ['welcome','欢迎页','可以从设置打开。家庭版首次启动先要求电脑配对。'],
 ['login','登录','昵称界面和返回入口。家庭共享权限由电脑配对控制。']
];
const img=f=>'<img alt="'+f+'" src="data:image/png;base64,'+fs.readFileSync(path.join(dir,f+'.png')).toString('base64')+'">';
const html=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>护牙精灵 · 0.8.0 页面核对</title>
<style>body{font:15px/1.7 "Microsoft YaHei",sans-serif;color:#263938;background:#eff6f4;margin:0 auto;padding:20px;max-width:830px}header{position:sticky;top:0;background:#eff6f4f7;padding:12px 0}nav{display:flex;gap:12px;overflow:auto}a{color:#196143;white-space:nowrap;text-decoration:none}h1,h2{font-weight:500}article{scroll-margin-top:72px;margin:24px 0;padding:20px;border-radius:22px;background:white}p{color:#50635e}section{display:grid;grid-template-columns:1fr 1fr;gap:10px}img{max-width:100%;border-radius:10px}b{display:block;margin-bottom:8px}small{color:#396e60}@media print{header{display:none}article{break-before:page;break-inside:avoid}}</style>
<h1>护牙精灵 · 20 个页面对照</h1><small>Flutter 家庭版 0.8.0+22　/　网页 orb-white1　/　390 × 844</small>
<p>左侧是 Chrome 手机视口，右侧是 Flutter 组件测试首屏。两侧均使用测试数据。系统状态栏、示例数值和抓取动画时刻不同。右侧模型占位来自测试器，未把浏览器渲染替换到截图中。这些截图不能证明每一帧或每个交互一致。</p>
<header><nav>${pages.map(([id,t])=>'<a href="#'+id+'">'+t+'</a>').join('')}</nav></header>
${pages.map(([id,t,n],i)=>'<article id="'+id+'"><small>'+String(i+1).padStart(2,'0')+' / 20</small><h2>'+t+'</h2><p>'+n+'</p><section><div><b>网页原型</b>'+img(id)+'</div><div><b>Flutter 组件测试</b>'+img('flutter-'+id)+'</div></section></article>').join('')}
<article><h2>独立 3D 资源测试</h2><p>以下截图来自 Chrome 单独加载的应用模型资源，用于确认旋转和选中标记。安卓 WebView、手势冲突和整机性能仍待实机复验。</p><section>${['brush','brush-rotated','permanent','primary'].map(id=>'<div>'+img(id)+'</div>').join('')}</section></article></html>`;
fs.writeFileSync(path.join(dir,'index.html'),html);console.log(pages.length,html.length);
