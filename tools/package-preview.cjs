/* Package an unchanged HTML revision using local files and Node built-ins only. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const revision=fs.readFileSync(path.join(root,'design_preview/index.html'),'utf8').match(/name="preview-revision" content="([^"]+)"/)[1];
if(!/^[a-zA-Z0-9_.-]+$/.test(revision))throw new Error('Invalid preview revision');
const id='AI-Tooth-Elf-'+revision,dest=path.join(root,'deliveries',id);
if(fs.existsSync(dest))throw new Error('Frozen package already exists: '+dest);
const files=[
 'design_preview/index.html','design_preview/styles.css','design_preview/mobile.css',
 'design_preview/product-stage.css','design_preview/polished.css','design_preview/glass.css','design_preview/typography.css','design_preview/dental-controls.css',
 'design_preview/app.js','design_preview/interaction-motion.js','design_preview/interaction-motion.css','design_preview/model-viewer.js','design_preview/dental-viewer.js',
 'design_preview/serve.cjs','design_preview/assets/mark.svg','design_preview/assets/RESOURCE_NOTES.md',
 'assets/web/dental/牙齿牙龈_精简交互预览.html','assets/web/dental/牙齿乳牙_精简交互预览.html','assets/web/dental/care-bridge.js',
 'assets/licenses/DentalVista-LICENSE.txt','assets/licenses/Threejs-LICENSE.txt','assets/licenses/THIRD_PARTY.md','third_party_licenses/DentalVista_LICENSE.txt',
 'assets/models/toothbrush/assembled-runtime.glb'
];
const sha=data=>crypto.createHash('sha256').update(data).digest('hex');
const manifest=[];
function write(rel,data,source){const target=path.join(dest,rel);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);const buffer=fs.readFileSync(target);if(source&&sha(buffer)!==sha(fs.readFileSync(path.join(root,source))))throw new Error('Copy mismatch: '+rel);manifest.push({path:rel,bytes:buffer.length,sha256:sha(buffer),...(source?{source}: {})});}
for(const rel of files)write(rel,fs.readFileSync(path.join(root,rel)),rel);
write('启动本地预览.cmd',[
 '@echo off','setlocal','cd /d "%~dp0"','where node >nul 2>nul','if errorlevel 1 (',
 '  echo Node.js is required. Install Node.js, then run this file again.','  pause','  exit /b 1',')',
 'if not defined PREVIEW_PORT set "PREVIEW_PORT=4173"',
 'echo Keep this window open while viewing the prototype.',
 'echo After the Preview URL appears, open the .url shortcut in this folder.',
 'node design_preview\serve.cjs','if errorlevel 1 echo The server failed to start. Check whether the port is already in use.','pause',''
].join('\r\n'));
const url='http://127.0.0.1:4173/design_preview/index.html';
write('打开电脑手机预览.url','[InternetShortcut]\r\nURL='+url+'?rev='+revision+'\r\n');
write('打开独立页面.url','[InternetShortcut]\r\nURL='+url+'?app=1&rev='+revision+'#home\r\n');
write('版本信息.json',JSON.stringify({revision,stage:revision.split('_v')[0],scope:'HTML demo with desktop and mobile layouts',sourceRuntimeFiles:files.length,defaultUrl:url+'?rev='+revision,localOnly:true},null,2)+'\n');
write('请先阅读.md',`# AI 护牙精灵 · 本地网页预览包

版本：**${revision}**。HTML / CSS / 原生 JavaScript 原型，全部业务数据为 Demo / 演示数据。电脑与手机共用同一版本、同一演示数据；真实 GLB 只表示教学模型，不代表真实检测或诊断。助手仅供参考，不替代专业牙医检查。

## 接收方怎么打开（Windows）

1. 把整个 ZIP 解压到一个文件夹，保留目录结构，不要在压缩包内直接打开 HTML。
2. 电脑需安装 Node.js，并可在终端运行 node。本包只用内置模块，**不需要 npm install、Flutter 或 Android Studio**。
3. 双击根目录 **启动本地预览.cmd**，看到 Preview 地址后，保持该窗口打开。
4. 双击 **打开电脑手机预览.url**，或在浏览器输入：

${url}?rev=${revision}

独立页面：${url}?app=1&rev=${revision}#home

工作台顶部可选电脑 / 手机 / 并排，手机预设 360×740、390×844、430×932，可调整高度和横竖屏。电脑布局为 1440×900，窄窗口只缩放展示；内容可在预览中滚动。

关闭服务窗口或按 Ctrl+C 停止服务。若 4173 已被其他程序占用，在 PowerShell 进入解压目录，设置 $env:PREVIEW_PORT=4176 后执行 node design_preview/serve.cjs，再将上述网址中的 4173 改为 4176；快捷方式仍使用默认 4173。

## 发给别人需要哪些文件

直接发送整个 **${id}.zip** 即可。必要文件已全部包含，无需再发送原 Windows 模型目录或整个开发工程：

- design_preview/：HTML、CSS、JavaScript、静态服务、标志 SVG 与资源说明。
- assets/web/dental/：当前单文件牙齿 HTML 与项目适配脚本；assets/licenses/ 和 third_party_licenses/ 保留 MIT 版权。
- assets/models/toothbrush/assembled-runtime.glb：真实牙刷模型。
- 根目录的启动文件、网址快捷方式、说明、版本信息与 MANIFEST.json 校验清单。

不要只发送 index.html，也不要单独移动上述文件夹。无需发送 .git、build、.dart_tool、android、lib、APK、历史存档、开发测试输出或原始资源网站。历史怪兽图片不参与运行，本包没有包含。

## 本地网址与分享范围

127.0.0.1 始终表示“当前这台电脑”。别人不能通过你发出的这个地址访问你的电脑；对方需要拿到完整 ZIP 并在自己的电脑启动，才可使用相同地址。包内网页和模型运行时不需要访问互联网；安装 Node.js 本身另行完成。

本服务仅监听本机，不能直接从另一台手机或电脑访问。工作台手机视图是浏览器尺寸预览；真机访问需要另行配置局域网或托管地址。这里没有发布公网网站。

## 验证与边界

本包复制的 ${files.length} 个运行 / 来源文件逐一与源文件哈希核对。当前版本的活动页、独立包与离线单文件分别执行实际浏览器回归；本版真实检查结果见项目 output/${revision}/summary.json，不将历史结果作为本版新增测试。

需要支持 WebGL2 的现代浏览器。平台分享目录应通过本地 HTTP 加载；另有单文件离线导出。成人使用当前 32 恒牙单文件教学模型及局部紫红 Shader 斑块，12岁以下自动使用约3岁完整20乳牙教学模型，12岁及以上自动使用32恒牙；暂不支持混合牙列。本包无真实后端、登录、硬件、检测或 AI 服务，也不包含 Flutter 实现。
`);
fs.writeFileSync(path.join(dest,'MANIFEST.json'),JSON.stringify({id,revision,files:manifest},null,2)+'\n');
console.log(JSON.stringify({id,revision,directory:dest,sourceFiles:files.length,files:manifest.length,bytes:manifest.reduce((n,f)=>n+f.bytes,0)}));
