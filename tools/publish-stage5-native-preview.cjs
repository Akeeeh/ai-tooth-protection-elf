// Update the existing local workbench only after the immutable APK is present.
const fs=require('node:fs'),crypto=require('node:crypto');
const apk='deliveries/stage5_v2.0/AI-Tooth-Elf-stage5_v2.0-release.apk';
const evidence=JSON.parse(fs.readFileSync('output/stage5_v2.0/apk-integrity.json','utf8').replace(/^\uFEFF/,''));
const hash=crypto.createHash('sha256').update(fs.readFileSync(apk)).digest('hex');
if(hash!==evidence.sha256.toLowerCase())throw Error('Frozen APK hash mismatch');
const file='design_preview/app.js';let s=fs.readFileSync(file,'utf8');
if(!s.includes('stage5_v1.3/AI-Tooth-Elf-stage5_v1.3-release.apk'))throw Error('Unexpected previous download link');
s=s.replaceAll('stage5_v1.3/AI-Tooth-Elf-stage5_v1.3-release.apk','stage5_v2.0/AI-Tooth-Elf-stage5_v2.0-release.apk')
 .replace('download="AI-Tooth-Elf-stage5_v1.3-release.apk"','download="AI-Tooth-Elf-stage5_v2.0-release.apk"')
 .replace('下载 Android APK · 0.4.2+15','下载 Android APK · 0.5.0+16')
 .replace('Stage 5 HTML · 待视觉验收','Stage 5 HTML · 已确认')
 .replace('当前牙齿模型与电脑 / 手机布局待用户视觉确认；现代 Android 真机验收待完成。','网页已于2026-12-11确认；APK已迁移当前演示业务，目标手机验收待完成。');
fs.writeFileSync(file,s);
const server='design_preview/serve.cjs';let js=fs.readFileSync(server,'utf8');
const old="target===path.join(root,'deliveries','stage5_v1.3','AI-Tooth-Elf-stage5_v1.3-release.apk')";
if(!js.includes(old))throw Error('Unexpected server allowlist');
js=js.replace(old,"(target===path.join(root,'deliveries','stage5_v2.0','AI-Tooth-Elf-stage5_v2.0-release.apk')||"+old+")")
 .replace("'attachment; filename=\"AI-Tooth-Elf-stage5_v1.3-release.apk\"'","'attachment; filename=\"'+path.basename(target)+'\"'");
fs.writeFileSync(server,js);
console.log('Workbench download points to verified 0.5.0+16; HTML design baseline remains stage5_v1.3.');
