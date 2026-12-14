const fs=require('node:fs'),path=require('node:path');
const root='output/stage6_v1.0/l10n_contract';
fs.mkdirSync(root+'/resources',{recursive:true});
for(const lang of ['zh','en'])fs.copyFileSync('design_preview/l10n/app_'+lang+'.arb',root+'/resources/app_'+lang+'.arb');
fs.writeFileSync(root+'/pubspec.yaml','name: stage6_l10n_contract\npublish_to: none\nenvironment:\n  sdk: ">=3.5.0 <4.0.0"\nflutter:\n  generate: true\n');
fs.writeFileSync(root+'/l10n.yaml','arb-dir: resources\ntemplate-arb-file: app_zh.arb\noutput-dir: generated\noutput-localization-file: stage6_localizations.dart\noutput-class: Stage6Localizations\nsynthetic-package: false\nuntranslated-messages-file: untranslated.json\n');
console.log(path.resolve(root));
