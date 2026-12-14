import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../app/app_theme.dart';
import 'components.dart';
import 'brand_mark.dart';
import 'care_icon.dart';
import 'member_switch.dart';

const navItems = [
  ('/home', '首页', CareGlyph.home),
  ('/health', '牙齿健康', CareGlyph.tooth),
  ('/archive', '健康档案', CareGlyph.archive),
  ('/profile', '我的', CareGlyph.user)
];

class AppShell extends StatelessWidget {
  const AppShell({super.key, required this.child, required this.location});
  final Widget child;
  final String location;
  @override
  Widget build(BuildContext context) =>
      LayoutBuilder(builder: (context, constraints) {
        final sizeClass = WindowSizeClass.of(constraints.maxWidth);
        final compact = sizeClass == WindowSizeClass.compact;
        final c = context.care;
        final current = location.startsWith('/record') ||
                location == '/trends' ||
                location == '/report'
            ? '/archive'
            : location == '/family' ||
                    location == '/devices' ||
                    location == '/device' ||
                    location == '/language'
                ? '/profile'
                : location;
        Widget nav(bool vertical) => Flex(
                direction: vertical ? Axis.vertical : Axis.horizontal,
                mainAxisSize: MainAxisSize.min,
                children: [
                  for (final item in navItems)
                    if (vertical)
                      Padding(
                          padding: const EdgeInsets.only(bottom: 8),
                          child: _NavItem(
                              item: item,
                              selected: current == item.$1,
                              vertical: true))
                    else
                      Expanded(
                          child: _NavItem(
                              item: item,
                              selected: current == item.$1,
                              vertical: false))
                ]);
        final content = Column(children: [
          Padding(
              padding: EdgeInsets.symmetric(
                  horizontal: compact ? 16 : 32, vertical: 16),
              child: Row(children: [
                if (compact)
                  Expanded(
                      child: Text('AI 护牙精灵',
                          style: TextStyle(
                              color: c.green,
                              fontSize: 18,
                              fontWeight: FontWeight.w500)))
                else
                  const Spacer(),
                MemberSwitch(compact: compact),
              ])),
          Expanded(child: child),
        ]);
        return Scaffold(
            body: DecoratedBox(
                decoration: BoxDecoration(
                    gradient: LinearGradient(
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                        colors: [c.mint, c.background, c.background])),
                child: SafeArea(
                    child: Row(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                      if (!compact)
                        Container(
                            width: 220,
                            padding: const EdgeInsets.all(24),
                            decoration: BoxDecoration(
                                color: c.surface.withOpacity(.55),
                                border:
                                    Border(right: BorderSide(color: c.line))),
                            child: SingleChildScrollView(
                                child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                  const BrandMark(size: 38),
                                  const SizedBox(height: 12),
                                  Text('AI 护牙精灵',
                                      style: TextStyle(
                                          fontSize: 20,
                                          color: c.green,
                                          fontWeight: FontWeight.w500)),
                                  const SizedBox(height: 8),
                                  Text('让每一次微笑，\n都被好好照顾',
                                      style: Theme.of(context)
                                          .textTheme
                                          .bodySmall),
                                  const SizedBox(height: 40),
                                  nav(true),
                                  const SizedBox(height: 40),
                                  const Pill('Stage 3D · Demo'),
                                  const SizedBox(height: 16),
                                  Text('仅供日常护理演示\n不用于医学诊断',
                                      style:
                                          Theme.of(context).textTheme.bodySmall)
                                ]))),
                      Expanded(child: content)
                    ]))),
            bottomNavigationBar: compact
                ? ColoredBox(
                    color: c.surface.withOpacity(.96),
                    child: SafeArea(
                        top: false,
                        child: Padding(
                            padding: const EdgeInsets.symmetric(
                                vertical: 8, horizontal: 8),
                            child: nav(false))))
                : null);
      });
}

class _NavItem extends StatelessWidget {
  const _NavItem(
      {required this.item, required this.selected, required this.vertical});
  final (String, String, CareGlyph) item;
  final bool selected, vertical;
  @override
  Widget build(BuildContext context) {
    final c = context.care;
    final color = selected ? c.deep : c.muted;
    final items = [
      CareIcon(item.$3, color: color),
      SizedBox(width: vertical ? 12 : 0, height: vertical ? 0 : 4),
      Text(item.$2,
          style: TextStyle(color: color, fontSize: vertical ? 14 : 12))
    ];
    return Pressable(
        key: ValueKey('nav-${item.$1.substring(1)}'),
        label: item.$2,
        onPressed: () => context.go(item.$1),
        child: Container(
            constraints: const BoxConstraints(minHeight: 48),
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 8),
            decoration: BoxDecoration(
                color: selected ? c.mint : c.clear,
                borderRadius: BorderRadius.circular(16)),
            child: vertical
                ? Row(children: items)
                : Column(mainAxisSize: MainAxisSize.min, children: items)));
  }
}

class CarePage extends StatelessWidget {
  const CarePage({super.key, required this.child});
  final Widget child;
  @override
  Widget build(BuildContext context) => LayoutBuilder(builder: (context, c) {
        final compact = WindowSizeClass.of(MediaQuery.sizeOf(context).width) ==
            WindowSizeClass.compact;
        return SingleChildScrollView(
            padding: EdgeInsets.fromLTRB(
                compact ? 16 : 32, 8, compact ? 16 : 32, 32),
            child: Center(
                child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 1240),
                    child: child)));
      });
}
