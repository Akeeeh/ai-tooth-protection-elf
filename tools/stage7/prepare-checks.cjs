// Reuse the existing behavioral checks against current sources, with fresh
// output paths. Do not execute historical mutation/finalization scripts.
const fs = require('node:fs');
const out = 'output/stage7_v1.0';
fs.mkdirSync(out, {recursive:true});
fs.mkdirSync('output/playwright/stage7_v1.0', {recursive:true});
const cases = {
  'html-typography.js':'output/stage6_v1.1/verify-typography.js',
  'html-assistant.js':'tools/verify-stage6-browser.js',
  'html-flows.js':'tools/verify-stage4-browser.js',
  'html-controls.js':'output/stage5_v2.3/verify-browser.js',
  'flutter-models.js':'tools/verify-stage3d-auto-flutter.js',
  'bridge.cjs':'tools/verify-stage3d-bridge.cjs',
  'data.cjs':'tools/verify-stage4-data.cjs',
  'assistant-service.cjs':'tools/verify-stage6-service.cjs',
  'pdf.py':'tools/verify-stage5-native-pdf.py'
};
for (const [dest, src] of Object.entries(cases)) {
  let s=fs.readFileSync(src,'utf8');
  s=s.replaceAll('http://127.0.0.1:4221/','http://127.0.0.1:4231/')
     .replaceAll('http://127.0.0.1:4215/','http://127.0.0.1:4231/');
  s=s.replace(/output\/playwright\/stage(?:3D_v1\.1|5_v2\.0|5_v2\.3|6_v1\.1)/g,'output/playwright/stage7_v1.0');
  s=s.replace(/output\/stage(?:3D_v1\.0|3D_v1\.1|4_v1\.0|5_v2\.0|5_v2\.3|6_v1\.0|6_v1\.1)/g,out);
  if(dest==='html-typography.js')s=s.replace("version:'stage6_v1.1'", "version:'stage7_v1.0' ");
  if(dest==='flutter-models.js')s=s.replaceAll('重载并恢复记录','恢复记录').replaceAll(':4180/',':4181/').replace("out='output/stage7_v1.0/'","out='output/playwright/stage7_v1.0/'");
  if(dest.startsWith('html-'))s=s.replace('async(page)=>{', "async(page)=>{await page.goto('http://127.0.0.1:4231/design_preview/index.html?app=1#home');await page.evaluate(()=>localStorage.clear());");
  fs.writeFileSync(out+'/'+dest,s);
}
fs.copyFileSync('output/stage3C_v1.4/browser.config.json',out+'/browser.config.json');
for(const member of ['lin','you'])for(const view of ['front','left','right'])
  fs.copyFileSync('test/fixtures/stage5/'+member+'-'+view+'.png',out+'/'+member+'-'+view+'.png');
console.log('Prepared version-isolated regression scripts and PDF fixtures');
