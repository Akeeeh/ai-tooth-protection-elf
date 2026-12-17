import '../../l10n/localized_text.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../ui/components.dart';

const dentalCopyright =
    'Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence';
const dentalSource = 'https://github.com/FreedomIntelligence/DentalVista';

void showDentalAttribution(BuildContext context) => showCareDialog(
    context,
    '模型来源与许可',
    StackGap(children: [
      const CareText(
          '牙齿模型基于 DentalVista，来源：FreedomAI 自由动脉 / FreedomIntelligence。本 APP 使用经过本地适配的精简交互版本。'),
      const SelectableText(dentalSource),
      const SelectableText(dentalCopyright),
      const CareText(
          '儿童版调用 setAge(3)，筛选乳牙，并适配牙龈和菌斑可视化。本 APP 增加牙列选择、业务隔离与交互桥接。'),
      const Notice(
          '模型基于平均尺寸，仅供教学示意，不是个人扫描，不得用于临床诊断或治疗。来源署名不表示 FreedomAI / DentalVista 对本 APP 的背书。'),
      CareButton('完整许可（离线）', onPressed: () {
        Navigator.of(context, rootNavigator: true).pop();
        showCareDialog(
            context, 'DentalVista / Three.js 完整许可', const _DentalLicenses());
      })
    ]));

class _DentalLicenses extends StatelessWidget {
  const _DentalLicenses();
  @override
  Widget build(BuildContext context) => FutureBuilder<List<String>>(
      future: Future.wait([
        'assets/licenses/DentalVista-LICENSE.txt',
        'assets/licenses/Threejs-LICENSE.txt'
      ].map(rootBundle.loadString)),
      builder: (context, snapshot) => snapshot.hasError
          ? const Notice('许可读取失败，请重新打开；未将缺失内容标为已展示。')
          : snapshot.hasData
              ? SelectableText(snapshot.data!.join('\n\n—— Three.js ——\n\n'))
              : const CareText('正在读取离线许可…'));
}
