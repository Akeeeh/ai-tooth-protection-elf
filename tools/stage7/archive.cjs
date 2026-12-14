const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const target = 'archive/project_v1.10';
if (fs.existsSync(target)) throw Error('Archive already exists; never overwrite history');
const files = [];
const skip = new Set(['.git', '.gradle', '.dart_tool', 'build', '.cxx', 'node_modules', 'temp', 'appdata']);
function walk(dir) {
  for (const e of fs.readdirSync(dir, {withFileTypes:true})) {
    if (skip.has(e.name) || e.name === 'browser-downloaded.apk') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else files.push(p);
  }
}
for (const dir of ['lib','test','assets','android','web','design_preview','docs','tools','third_party_licenses','deliveries/stage5_v2.3','output/stage5_v2.3','output/playwright/stage5_v2.3','output/stage6_v1.0','output/playwright/stage6_v1.0','output/stage6_v1.1','output/playwright/stage6_v1.1','output/handoff/project_v1.10']) walk(dir);
for (const e of fs.readdirSync('.', {withFileTypes:true})) if (e.isFile()) files.push(e.name);
for (const name of ['native-report-zh.pdf','native-report-en.pdf','native-child-zh.pdf','native-pagination-50.pdf','native-empty-en.pdf','pdf-verification.json','model-capture-verification.json']) files.push('output/stage5_v2.0/'+name);
const sha = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const entries = [];
fs.mkdirSync(target, {recursive:true});
for (const file of [...new Set(files)]) {
  const dest = path.join(target, file);
  fs.mkdirSync(path.dirname(dest), {recursive:true});
  fs.copyFileSync(file, dest);
  const hash = sha(file);
  if (sha(dest) !== hash) throw Error('Unreadable or mismatched archive: '+file);
  entries.push({file:file.replaceAll('\\','/'), sha256:hash});
}
fs.copyFileSync('../PROJECT_CONTEXT.md', target+'/WORKSPACE_PROJECT_CONTEXT.md');
if (sha('../PROJECT_CONTEXT.md') !== sha(target+'/WORKSPACE_PROJECT_CONTEXT.md')) throw Error('Workspace context mismatch');
entries.push({file:'WORKSPACE_PROJECT_CONTEXT.md', sha256:sha('../PROJECT_CONTEXT.md')});
fs.writeFileSync(target+'/SHA256SUMS.txt', entries.map(e=>e.sha256+'  '+e.file).join('\n')+'\n');
fs.writeFileSync(target+'/ARCHIVE_MANIFEST.md', `# project_v1.10\n\n存档时间：${new Date().toISOString()}（UTC；用户时区Asia/Shanghai）。\n阶段：Stage7前基线；HTML stage6_v1.1 / Flutter stage5_v2.3 / App0.5.3+19。\n修改前状态：Stage6网页及字体待用户确认，原生Stage6未迁移。\n修改目的：执行用户指定Stage7整合回归、工程检查与可追溯交付；不大规模重写模块，不擅自迁移待确认Stage6。\n涉及文件：SHA256SUMS.txt所列${entries.length}份完整源码、必要配置、模型/许可、正式文档、当前APK、Stage5/6及project_v1.10证据，保留相对结构。工作区上下文另存WORKSPACE_PROJECT_CONTEXT.md。\n排除：历史archive/archives/重复交付、SDK/Pub/Gradle/构建缓存；外部原资源只读。\n全部文件复制后实际回读SHA256一致。本目录永久冻结，禁止覆盖、重命名、删除或写入新版本。\n`);
if (!fs.readFileSync(target+'/ARCHIVE_MANIFEST.md','utf8').includes('project_v1.10')) throw Error('Manifest unreadable');
fs.mkdirSync('output/stage7_v1.0', {recursive:true});
const result = {executedAt:new Date().toISOString(), archive:target, files:entries.length, allHashesVerified:true, manifestReadable:true};
fs.writeFileSync('output/stage7_v1.0/archive-verification.json', JSON.stringify(result,null,2));
console.log(JSON.stringify(result));
