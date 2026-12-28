part of 'pages.dart';

const ink = Color(0xff333333),
    mint = Color(0xffedf8f5),
    green = Color(0xff397f59),
    soft = Color(0xff546677),
    line = Color(0xffdce8ed),
    mist = Color(0xfff6f9fa),
    berry = Color(0xff9c3971);
const h1 = TextStyle(
    fontSize: 24, height: 1.15, color: ink, fontWeight: FontWeight.w400);
const h2 = TextStyle(
    fontSize: 18, height: 1.35, color: ink, fontWeight: FontWeight.w500);
const muted = TextStyle(
    fontSize: 13, height: 1.55, color: soft, fontWeight: FontWeight.w400);
const label = TextStyle(
    fontSize: 12, height: 1.4, color: soft, fontWeight: FontWeight.w400);
const big = TextStyle(
    fontSize: 36, height: 1.15, color: ink, fontWeight: FontWeight.w700);
const lightShadow = [
  BoxShadow(color: Color(0x10183a47), blurRadius: 30, offset: Offset(0, 8))
];
final extras = StateProvider<Map<String, dynamic>>((ref) => {});
final liveState =
    StreamProvider.autoDispose.family<Json, String>((ref, id) async* {
  bool done = false;
  ref.onDispose(() => done = true);
  if (!api.paired) return;
  while (!done) {
    Json data;
    try {
      data = await api.call('/member/$id');
    } catch (_) {
      data = {'offline': true};
    }
    if (done) return;
    yield data;
    final clock = data['timer'];
    await Future.delayed(Duration(
        seconds:
            clock?['running'] == true || clock?['pending'] == true ? 1 : 4));
  }
});
final trendRange = StateProvider<int>((ref) => 7);
final lastResult = StateProvider.family<Json?, String>((ref, id) => null);
Future<void> savePrefs(WidgetRef ref, Map<String, dynamic> patch) async {
  final data = {...ref.read(extras), ...patch};
  await DemoStore('household_style_v1').write(jsonEncode(data));
  ref.read(extras.notifier).state = data;
}

Widget portrait(FamilyMember m, Map prefs, {double size = 32}) {
  final bytes = prefs['avatar-${m.id}'];
  return CircleAvatar(
      radius: size / 2,
      backgroundColor: mint,
      foregroundColor: ink,
      backgroundImage: bytes == null ? null : MemoryImage(base64Decode(bytes)),
      child: bytes == null
          ? Text(m.name.characters.last,
              style: TextStyle(fontSize: size < 40 ? 12 : 18))
          : null);
}

Widget group(List<Widget> children, {double gap = 14}) =>
    StackGap(gap: gap, children: children);
Widget surface(List<Widget> children,
        {double padding = 16,
        double gap = 12,
        Color color = Colors.white,
        bool border = true}) =>
    Container(
        decoration: BoxDecoration(
            color: color,
            border: border ? Border.all(color: line) : null,
            borderRadius: BorderRadius.circular(21),
            boxShadow: lightShadow),
        padding: EdgeInsets.all(padding),
        child: group(children, gap: gap));
Widget tap(Widget child, VoidCallback fn) => Material(
    color: Colors.transparent,
    child: InkWell(
        borderRadius: BorderRadius.circular(18), onTap: fn, child: child));
Widget pill(String title, VoidCallback? fn,
        {bool main = false, IconData? icon, bool quiet = false}) =>
    TextButton(
        style: TextButton.styleFrom(
            backgroundColor: main
                ? green
                : quiet
                    ? Colors.white
                    : mint,
            foregroundColor: main ? Colors.white : green,
            minimumSize: const Size(40, 44),
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
            side: const BorderSide(color: Color(0x13065349)),
            textStyle: label.copyWith(fontFamily: 'NotoSansSC'),
            shape: const StadiumBorder()),
        onPressed: fn,
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          if (icon != null) Icon(icon, size: 18),
          Flexible(child: Text(title, textAlign: TextAlign.center))
        ]));
Widget header(String title, String subtitle, {Widget? end}) => Padding(
    padding: const EdgeInsets.only(bottom: 6),
    child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Expanded(
          child: group([
        Text(title,
            style: h1.copyWith(
                fontFamily: RegExp('[a-zA-Z]').hasMatch(title[0])
                    ? 'NotoSerif'
                    : 'NotoSansSC')),
        if (subtitle.isNotEmpty) Text(subtitle, style: muted)
      ], gap: 8)),
      if (end != null) ...[
        const SizedBox(width: 8),
        ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 135), child: end)
      ]
    ]));
Widget tile(IconData icon, Color color) => Container(
    width: 42,
    height: 42,
    decoration: BoxDecoration(
        color: color.withOpacity(.1), borderRadius: BorderRadius.circular(15)),
    child: Icon(icon, size: 21, color: color));
Future<void> memberSheet(BuildContext context, WidgetRef ref) {
  final people = ref.read(householdProvider),
      chosen = ref.read(memberIdProvider),
      prefs = ref.read(extras);
  final en = ref.read(languageProvider) == 'en';
  return showModalBottomSheet<void>(
      context: context,
      showDragHandle: true,
      builder: (c) => SafeArea(
              child: Column(mainAxisSize: MainAxisSize.min, children: [
            for (final m in people)
              ListTile(
                  leading: portrait(m, prefs),
                  title: Text(m.name),
                  subtitle: Text(en ? 'Age ${m.age}' : '${m.age} 岁'),
                  trailing: chosen == m.id
                      ? const Icon(Icons.check_circle_outline, color: green)
                      : null,
                  onTap: () {
                    Navigator.pop(c);
                    ref.read(memberIdProvider.notifier).state = m.id;
                  }),
            ListTile(
                leading: const Icon(Icons.group_outlined),
                title: Text(en ? 'Family' : '家庭成员'),
                onTap: () {
                  Navigator.pop(c);
                  context.push('/family');
                })
          ])));
}

Widget lanShell(String location, Widget child) => _Phone(location, child);

class _Phone extends ConsumerWidget {
  final String location;
  final Widget child;
  const _Phone(this.location, this.child);
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final m = ref.watch(memberProvider),
        prefs = ref.watch(extras),
        en = ref.watch(languageProvider) == 'en';
    final live = displayState(ref, m.id);
    final preview = ref.watch(previewState(m.id));
    final items = [
      ('/home', en ? 'Home' : '首页', CareGlyph.home),
      ('/health', en ? 'Dental health' : '牙齿健康', CareGlyph.tooth),
      ('/profile', en ? 'Profile' : '我的', CareGlyph.user)
    ];
    final index = const [
      '/home',
      '/calendar',
      '/brushing',
      '/welcomeLan',
      '/loginLan'
    ].contains(location)
        ? 0
        : const [
            '/profile',
            '/archive',
            '/trends',
            '/report',
            '/device',
            '/devices',
            '/settings',
            '/family',
            '/editProfile',
            '/language'
          ].contains(location)
            ? 2
            : 1;
    final theme = Theme.of(context);
    final input = OutlineInputBorder(
        borderRadius: BorderRadius.circular(17),
        borderSide: const BorderSide(color: line));
    return Theme(
        data: theme.copyWith(
            textTheme: theme.textTheme.apply(bodyColor: ink, displayColor: ink),
            inputDecorationTheme: InputDecorationTheme(
                filled: true,
                fillColor: Colors.white,
                border: input,
                enabledBorder: input,
                contentPadding:
                    const EdgeInsets.symmetric(horizontal: 14, vertical: 12))),
        child: Scaffold(
            backgroundColor: mist,
            body: DecoratedBox(
                decoration: const BoxDecoration(
                    gradient: LinearGradient(
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                        colors: [
                      Color(0xffeaf8f5),
                      Color(0xfff5f9fa),
                      Color(0xfffafbfc)
                    ])),
                child: SafeArea(
                    child: Stack(children: [
                  Column(children: [
                    Container(
                        height: 55,
                        padding: const EdgeInsets.symmetric(horizontal: 22),
                        decoration: const BoxDecoration(
                            color: Colors.white, boxShadow: lightShadow),
                        child: Row(children: [
                          Flexible(
                              child: tap(
                                  Row(
                                      mainAxisSize: MainAxisSize.min,
                                      children: [
                                        portrait(m, prefs, size: 30),
                                        const SizedBox(width: 5),
                                        Flexible(
                                            child: Text(m.name,
                                                maxLines: 1,
                                                overflow: TextOverflow.ellipsis,
                                                style: label)),
                                        const Icon(Icons.keyboard_arrow_down,
                                            size: 16)
                                      ]),
                                  () => memberSheet(context, ref))),
                          const Spacer(),
                          if (preview.enabled)
                            TextButton(
                                onPressed: preview.exit,
                                child: Text(en ? 'End demo' : '退出模拟'))
                          else if (live?['offline'] == true)
                            TextButton(
                                onPressed: () => context.go('/pair'),
                                child: Text(en ? 'Reconnect' : '重新配对'))
                        ])),
                    Expanded(
                        child: GestureDetector(
                            behavior: HitTestBehavior.translucent,
                            onHorizontalDragEnd: (d) {
                              final v = d.primaryVelocity ?? 0;
                              if (v.abs() < 220 ||
                                  !items.any((i) => i.$1 == location)) return;
                              final k = index + (v < 0 ? 1 : -1);
                              if (k >= 0 && k < 3) context.go(items[k].$1);
                            },
                            child: child)),
                    Container(
                        height: 68,
                        padding: const EdgeInsets.symmetric(
                            horizontal: 8, vertical: 7),
                        decoration: const BoxDecoration(
                            color: Colors.white,
                            border: Border(top: BorderSide(color: line))),
                        child: Row(children: [
                          for (final (i, item) in items.indexed)
                            Expanded(
                                child: tap(
                                    AnimatedContainer(
                                        duration:
                                            const Duration(milliseconds: 200),
                                        decoration: BoxDecoration(
                                            color: i == index
                                                ? mist
                                                : Colors.transparent,
                                            borderRadius:
                                                BorderRadius.circular(14)),
                                        child: Column(
                                            mainAxisAlignment:
                                                MainAxisAlignment.center,
                                            children: [
                                              CareIcon(item.$3,
                                                  size: 21,
                                                  color: i == index
                                                      ? green
                                                      : soft),
                                              const SizedBox(height: 3),
                                              FittedBox(
                                                  fit: BoxFit.scaleDown,
                                                  child: Text(item.$2,
                                                      maxLines: 1,
                                                      style: label.copyWith(
                                                          fontSize: 11,
                                                          fontWeight: i == index
                                                              ? FontWeight.w700
                                                              : FontWeight
                                                                  .w400)))
                                            ])),
                                    () => context.go(item.$1)))
                        ]))
                  ]),
                  if (!['/welcomeLan', '/loginLan'].contains(location) &&
                      MediaQuery.viewInsetsOf(context).bottom == 0)
                    FloatingBrush(
                        key: ValueKey(m.id),
                        timer: live?['timer'],
                        home: location == '/home')
                ])))));
  }
}
