/* One-time Stage6 integration. Refuses to run against a different baseline. */
const fs=require('node:fs');
if(!fs.existsSync('archive/project_v1.9/ARCHIVE_MANIFEST.md'))throw Error('Verified baseline archive required');
let app=fs.readFileSync('design_preview/app.js','utf8');
if(app.includes('Stage6AssistantView.create'))throw Error('Stage6 integration already applied');
function replace(from,to){if(!app.includes(from))throw Error('Missing integration anchor: '+from.slice(0,80));app=app.replace(from,()=>to);}
replace("'use strict';", "'use strict';\nconst I=window.Stage6I18n, tr=(key,args)=>I.t(key,args);");
replace("language:'zh',route:","language:I.language,route:");
replace("reportLanguage:'zh',chats:[]","reportLanguage:I.language");
replace("const percent = v", `function assistantContext(){const m=member(),rows=fixtures.filter(r=>r.memberId===m.id).sort((a,b)=>recordTime(b)-recordTime(a)),r=rows[0],s=summary(r?.values);return {memberId:m.id,name:m.name,age:m.age,count:rows.length,latest:r?r.date+' '+r.time:'—',observed:s.known,total:r?.inventory.length||m.inventory.length,coverage:s.avg===null?'—':s.avg+'%'};}
const assistantChat=window.Stage6AssistantView.create({member,context:assistantContext,language:()=>state.language,icon});
assistantChat.activate(state.memberId);
function setLanguage(lang,feedback=true){const saved=I.setLanguage(lang);state.language=I.language;state.reportLanguage=I.language;render();if(feedback)toast(tr(saved?'languageSaved':'languageStorageFailed'));}
const percent = v`);
app=app.replace(/^function assistant\(\).*$/m,`function assistant(){return heading(esc(tr('assistantTitle')),esc(tr('assistantSubtitle',{name:member().name})),demo)+'<div class="assistant-root" data-i18n-skip>'+assistantChat.view()+'</div>';}`);
app=app.replace(/^function chatMessages\(\).*\r?\n/m,'');
app=app.replace(/^function sendChat\(q\).*$/m,'function sendChat(q){return assistantChat.send(q);}');
app=app.replace(/^function languages\(welcome=false\).*$/m,`function languages(welcome=false){return '<div class="'+(welcome?'welcome-lang':'stack settings-list')+'">'+[['zh','简体中文','languageChinese'],['en','English','languageEnglish']].map(([id,name,key])=>'<button class="language-option '+(state.language===id?'selected':'')+'" data-language="'+id+'" aria-pressed="'+(state.language===id)+'"><span><strong data-i18n-skip>'+name+'</strong><br><small class="muted">'+esc(tr(key))+'</small></span><span class="check">'+(state.language===id?'✓':'')+'</span></button>').join('')+'</div>';}`);
app=app.replace(/^function language\(\).*$/m,`function language(){return heading(esc(tr('languageTitle')),esc(tr('languageSubtitle')),demo)+languages()+'<div class="notice space settings-list">'+esc(tr('languageNote'))+'</div>'+button('保存选择','language-save','primary space');}`);
replace("state.language==='zh'?'简体中文（选择演示）':'English（选择演示）'","state.language==='zh'?'简体中文':'English'");
app=app.replaceAll('Stage 5 HTML · 已确认',"${esc(tr('stage6Label'))}").replaceAll('Stage 5 HTML · 待视觉验收',"${esc(tr('stage6Label'))}");
app=app.replaceAll('Stage 1A-2 · HTML 原型初稿',"${esc(tr('stage6Label'))}");
replace('<button class="icon-btn" data-action="notifications"', '<button class="language-quick" data-action="language-toggle" aria-label="${esc(tr(\'languageToggle\'))}">${state.language===\'zh\'?\'EN\':\'中文\'}</button><button class="icon-btn" data-action="notifications"');
replace("const stage=$('.model-stage');", "I.apply();document.title=I.text(document.title);\n const stage=$('.model-stage');");
replace("t.textContent=message;t.hidden=false", "t.textContent=I.text(message);t.hidden=false");
replace("state.chats=[];", "assistantChat.activate(id);");
replace("$('.modal-close').focus();window.PreviewMotion", "I.apply($('.modal-layer'));$('.modal-close').focus();window.PreviewMotion");
replace("if(b.dataset.language){state.language=b.dataset.language;render();return;}", "if(b.dataset.language){setLanguage(b.dataset.language);return;}");
replace("case 'language-save':toast('语言选择已应用于本次演示；全站翻译未实现');break;", "case 'language-save':toast(tr('languageSaved'));break;\n case 'language-toggle':setLanguage(state.language==='zh'?'en':'zh');break;\n case 'assistant-retry':assistantChat.retry();break;\n case 'assistant-clear':modal(esc(tr('assistantClearTitle')),'<p class=\"notice\">'+esc(tr('assistantClearBody'))+'</p><div class=\"modal-actions\">'+button(esc(tr('cancel')),'close-modal')+button(esc(tr('clear')),'assistant-clear-confirm','primary')+'</div>');break;\n case 'assistant-clear-confirm':closeModal(false);assistantChat.clear();break;");
replace("document.addEventListener('change',", "document.addEventListener('input',e=>{if(e.target.id==='chat-input')assistantChat.input(e.target.value);});\ndocument.addEventListener('change',");
replace("if(e.key==='Escape')closeModal();", "if(e.target.id==='chat-input'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendChat(e.target.value);return;}if(e.key==='Escape')closeModal();");
replace("if(e.data?.type==='preview-navigate'", "if(e.data?.type==='preview-language'){setLanguage(e.data.language,false);return;}if(e.data?.type==='preview-navigate'");
replace("clearTimeout(scanTimer);pauseTimer();cleanReportSnapshots?.();", "assistantChat.dispose();clearTimeout(scanTimer);pauseTimer();cleanReportSnapshots?.();");
replace("Stage 5 HTML · 牙齿 3D 集成", "Stage 6 HTML · 牙齿 3D 集成");
replace("function initWorkbench(){", "function initWorkbench(){\n const initialRoute=Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'assistant';");
replace("${id==='home'?'selected':''}","${id===initialRoute?'selected':''}");
app=app.replaceAll('#home"', '#${initialRoute}"');
replace('<nav class="segmented" aria-label="预览尺寸">', '<button class="language-quick" id="bench-language" aria-label="切换界面语言">${I.language===\'zh\'?\'EN\':\'中文\'}</button><nav class="segmented" aria-label="预览尺寸">');
replace('下载 Android APK · 0.5.3+19', "${esc(tr('oldApk'))}");
replace('Stage 5 HTML 完整平台演示。网页已于2026-12-11确认；APK已迁移当前演示业务，目标手机验收待完成。', "${esc(tr('stage6Note'))}");
replace("let fit=true,phoneLandscape=false;", "I.apply();\n $('#bench-language').addEventListener('click',()=>{I.setLanguage(I.language==='zh'?'en':'zh');I.apply();$('#bench-language').textContent=I.language==='zh'?'EN':'中文';$$('iframe').forEach(f=>f.contentWindow.postMessage({type:'preview-language',language:I.language},location.protocol==='file:'?'*':location.origin));});\n let fit=true,phoneLandscape=false;");
fs.writeFileSync('design_preview/app.js',app);
let index=fs.readFileSync('design_preview/index.html','utf8').replaceAll('stage5_v2.3','stage6_v1.0').replace('AI 护牙精灵 · Stage 5 健康档案、趋势与报告','AI 护牙精灵 · Stage 6 Mock 口腔助手与国际化');
index=index.replace('<script src="app.js', '<link rel="stylesheet" href="stage6.css?v=stage6_v1.0"><script src="stage6-messages.js?v=stage6_v1.0" defer></script><script src="stage6-i18n.js?v=stage6_v1.0" defer></script><script src="assistant-service.js?v=stage6_v1.0" defer></script><script src="assistant-view.js?v=stage6_v1.0" defer></script>\n<script src="app.js');
fs.writeFileSync('design_preview/index.html',index);
let report=fs.readFileSync('design_preview/stage5-view.js','utf8');
report=report.replaceAll('stage5_v1.1','stage6_v1.0').replace('这是 HTML 报告原型，打印对话框可选择“另存为 PDF”。Flutter 的 pdf / printing 生成、打印与分享将在视觉确认后实现。', '${window.Stage6I18n.t(\'reportNote\')}');
fs.writeFileSync('design_preview/stage5-view.js',report);
console.log('Stage6 HTML integrated; Flutter sources and frozen APK untouched.');
