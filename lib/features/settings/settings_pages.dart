import '../../l10n/localized_text.dart';
import '../../l10n/care_localizations.dart';
import '../../ui/care_select.dart';
import '../../app/build_info.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../app/app_theme.dart';
import '../../data/mock_repository.dart';
import '../../ui/components.dart';
import '../../ui/care_icon.dart';
import '../auth/auth_pages.dart';
import '../home/home_page.dart';
import '../home/toothbrush_hero_3d.dart';
import '../models/model_attribution.dart';

class ProfilePage extends ConsumerWidget {
  const ProfilePage({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final m = ref.watch(memberProvider);
    return StackGap(children: [
      const PageHeading('你好，每一天的护理伙伴', '个人与家庭设置'),
      GlassCard(
          child: Wrap(
              spacing: 24,
              runSpacing: 16,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
            CircleAvatar(
                radius: 32,
                backgroundColor: context.care.mint,
                foregroundColor: context.care.green,
                child: CareText(m.name.substring(m.name.length - 1),
                    style: const TextStyle(fontSize: CareTokens.titleCompact))),
            Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              CareText(m.name, style: Theme.of(context).textTheme.titleLarge),
              CareText('${m.role} · ${m.age} 岁 · ${m.dentitionLabel}')
            ]),
            CareButton('切换成员', onPressed: () => context.push('/family'))
          ])),
      AdaptiveGrid(children: [
        GlassCard(
            child: Column(children: [
          CareRow('我的家庭', '3 位演示成员，分别查看记录',
              icon: Icons.people_outline,
              onPressed: () => context.push('/family')),
          CareRow('设备管理', 'AI 护牙精灵 V6 · 模拟连接',
              icon: Icons.battery_charging_full_outlined,
              onPressed: () => context.push('/devices')),
          CareRow('健康档案', '回看每一次演示检测',
              icon: Icons.folder_open_outlined,
              onPressed: () => context.go('/archive')),
          CareRow('健康报告', '报告排版预览 UI',
              icon: Icons.description_outlined,
              onPressed: () => context.push('/report'))
        ])),
        GlassCard(
            child: Column(children: [
          CareRow(
              '语言设置',
              ref.watch(languageProvider) == 'zh'
                  ? '简体中文（选择演示）'
                  : 'English（选择演示）',
              icon: Icons.language,
              onPressed: () => context.push('/language')),
          CareRow('口腔助手', '仅供参考，不替代牙医检查',
              icon: Icons.chat_bubble_outline,
              onPressed: () => context.push('/assistant')),
          CareRow('关于此演示', '${BuildInfo.stage} · ${BuildInfo.version}',
              icon: Icons.info_outline,
              onPressed: () => showCareDialog(
                  context,
                  '关于 AI 护牙精灵',
                  StackGap(children: [
                    Notice(CareLocalizations.message(context, 'nativeAbout')),
                    CareButton('模型来源与许可',
                        onPressed: () => showDentalAttribution(context)),
                    CareButton('第三方许可',
                        onPressed: () => showLicensePage(
                            context: context,
                            applicationName: 'AI 护牙精灵',
                            applicationVersion: BuildInfo.version))
                  ]))),
          CareRow('退出演示', '返回演示登录页',
              icon: Icons.logout, onPressed: () => context.go('/login'))
        ]))
      ]),
    ]);
  }
}

class FamilyPage extends ConsumerWidget {
  const FamilyPage({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) => StackGap(children: [
        const PageHeading('一起照顾，全家的微笑', '选择成员，独立查看演示记录'),
        AdaptiveGrid(columns: 3, children: [
          for (final m in familyMembers)
            GlassCard(
                child: StackGap(gap: 16, children: [
              Pill(m.id == ref.watch(memberIdProvider) ? '当前成员' : m.role),
              CareText(m.name, style: Theme.of(context).textTheme.titleLarge),
              CareText('${m.age} 岁 · ${m.dentitionLabel}'),
              CareText(m.id == 'chen' ? '暂无演示检测记录' : '独立的预置演示记录'),
              CareButton(
                  m.id == ref.watch(memberIdProvider) ? '正在查看' : '切换到此成员',
                  primary: m.id == ref.watch(memberIdProvider), onPressed: () {
                ref.read(memberIdProvider.notifier).state = m.id;
                context.go('/health');
              })
            ]))
        ]),
        const Notice('成员记录按用户、牙位和时间分开。切换不会把另一位成员的数据带入当前视图。'),
        CareButton('添加成员示意',
            onPressed: () => showCareDialog(
                context, '添加家庭成员 · 表单示意', const _AddMemberForm()))
      ]);
}

class _AddMemberForm extends StatefulWidget {
  const _AddMemberForm();
  @override
  State<_AddMemberForm> createState() => _AddMemberFormState();
}

class _AddMemberFormState extends State<_AddMemberForm> {
  final form = GlobalKey<FormState>();
  @override
  Widget build(BuildContext context) => Form(
      key: form,
      child: StackGap(children: [
        const Notice('本阶段仅预览表单结构，提交不会新增或保存成员。'),
        TextFormField(
            maxLength: 20,
            decoration: careInputDecoration(context, labelText: '称呼'),
            validator: (v) =>
                v == null || v.trim().isEmpty ? context.tr('请填写称呼') : null),
        CareSelect<String>(
            value: '恒牙',
            items: [
              for (final s in ['恒牙', '乳牙', '混合牙列'])
                DropdownMenuItem(value: s, child: CareText(s))
            ],
            onChanged: (_) {},
            decoration: careInputDecoration(context, labelText: '牙列模板')),
        CareButton('体验提交反馈', primary: true, onPressed: () {
          if (form.currentState!.validate()) {
            Navigator.pop(context);
            showCareDialog(
                context, '提交反馈演示', const CareText('表单校验完成；未新增真实成员。'));
          }
        })
      ]));
}

class LanguagePage extends ConsumerWidget {
  const LanguagePage({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    t(String key) => CareLocalizations.message(context, key);
    final warning = ref.watch(languageWarningProvider);
    return StackGap(children: [
      PageHeading(t('languageTitle'), t('languageSubtitle')),
      const GlassCard(child: LanguageOptions()),
      Notice(t('languageNote')),
      if (warning != null) Notice(warning),
      CareButton(context.tr('保存选择'), primary: true, onPressed: () async {
        await ref.read(languageProvider.notifier).flush();
        if (!context.mounted) return;
        showCareDialog(context, t('languageTitle'),
            CareText(ref.read(languageWarningProvider) ?? t('languageSaved')));
      })
    ]);
  }
}

class DevicesPage extends ConsumerWidget {
  const DevicesPage({super.key, this.detail = false});
  final bool detail;
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final connected = ref.watch(connectedProvider);
    return StackGap(children: [
      PageHeading(
          detail ? '我的 AI 智能牙刷' : '让护理设备，随手可见', '设备名称、连接、电量和刷头周期均为 Demo'),
      ProductShowcase(
          child: StackGap(children: [
        Wrap(spacing: 12, runSpacing: 12, children: [
          const Pill('AI 护牙精灵 V6'),
          Pill(connected ? '模拟已连接' : '模拟未连接'),
          const BatteryStatus()
        ]),
        const ToothbrushHero3D(height: 300),
        Wrap(spacing: 12, runSpacing: 12, children: [
          CareButton(connected ? '模拟断开' : '模拟连接',
              primary: true,
              onPressed: () =>
                  ref.read(connectedProvider.notifier).state = !connected),
          CareButton(detail ? '返回设备列表' : '查看设备详情',
              onPressed: () => context.push(detail ? '/devices' : '/device')),
          CareButton('搜索演示设备',
              onPressed: () => showCareDialog(
                  context,
                  '发现演示设备',
                  StackGap(children: [
                    const Notice('未扫描蓝牙。V6-Demo 是固定演示设备。'),
                    CareButton('模拟连接此设备', primary: true, onPressed: () {
                      ref.read(connectedProvider.notifier).state = true;
                      Navigator.pop(context);
                    })
                  ])))
        ]),
        AdaptiveGrid(children: [
          SectionCard('刷头更换提醒',
              child: StackGap(gap: 12, children: [
                const Metric('58 天', '按 90 天周期演示 · 已使用 32 天'),
                CareButton('记录已更换 · 演示',
                    onPressed: () => showCareDialog(context, '更换记录反馈',
                        const Notice('演示记录成功；固定样例周期未改变，未保存实际刷头记录。')))
              ])),
          const SectionCard('设备信息',
              child: StackGap(gap: 12, children: [
                CareText('型号：V6 · 概念整机'),
                CareText('设备编号：V6-Demo'),
                CareText('固件版本：Demo 1.0'),
                CareText('非真实蓝牙连接，未读取硬件状态。')
              ]))
        ]),
      ])),
      const Notice('此处只演示设备 UI。原始牙刷 GLB 为产品概念模型，不代表临床效果或量产状态。'),
    ]);
  }
}
