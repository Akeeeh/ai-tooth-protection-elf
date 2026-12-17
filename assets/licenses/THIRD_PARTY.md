# Stage 3D bundled source and licenses

DentalVista source: https://github.com/FreedomIntelligence/DentalVista, FreedomAI 自由动脉 / FreedomIntelligence.
Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence

The local lite variants keep 32 permanent teeth or setAge(3) with 20 primary teeth, adapted gingiva and plaque visualization. This app adds member/dentition selection, record isolation and a JavaScript bridge. No local derivative author is invented. Attribution does not imply upstream endorsement.

Full original MIT text and appended average-dimension/teaching/non-clinical restrictions: DentalVista-LICENSE.txt, byte-identical to supplied DentalVista/LICENSE; additional delivery copy at third_party_licenses/DentalVista_LICENSE.txt. Three.js full notice: Threejs-LICENSE.txt, byte-identical to supplied DentalVista/node_modules/three/LICENSE. Both are registered in Flutter LicenseRegistry and available offline from the model source dialog and About. Both original single HTML files lack searchable inline copyright/@license headers; the app preserves their bytes and accompanies them with these complete license files.

Model not a patient scan and must not be used for clinical diagnosis or treatment. Primary teaching model is an approximately 3-year-old complete primary dentition; mixed dentition is unsupported.

Toothbrush assembled.glb / assembled-runtime.glb is a separate user-supplied V6 concept-model resource; public distribution permission remains unconfirmed. DentalVista's MIT license is not asserted to license the toothbrush. All health data and detection/AI/device behavior remain Demo.

Other Flutter/package licenses remain in Flutter's standard license registry. No external network runtime is required by the two dental single-file models. See docs/STAGE3D.md and docs/3d_asset_inventory.md for verification.


## stage6_v2.0 · 2026-12-15 字体补充

- assets/fonts/NotoSerif-Regular.ttf：Google Fonts的NotoSerif变量字体（上游文件名NotoSerif[wdth,wght].ttf；本地仅改名），上游 https://github.com/google/fonts/tree/main/ofl/notoserif ，本轮从该官方目录下载。离线用于英文标题，许可完整保留于NotoSerif-OFL.txt；SHA256 4d8e6761424656867019081a1a01336f3cb086982682698714054fc33f782713。
- 原NotoSansSC正文/PDF字体及其OFL、DentalVista/Threejs许可继续打包。模型与SVG原资源未改；自有care-bridge仅透传已有英文牙名。APK已核验两字体登记和18资源哈希，见../../docs/verification/stage6_v2.0/apk-integrity.json。
