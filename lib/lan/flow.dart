part of 'pages.dart';

extension CareFlows on _DashboardState {
  List<Widget> welcome() {
    final login = widget.page == 'loginLan';
    return [
      surface([
        Center(
            child: Container(
                width: login ? 46 : 64,
                height: login ? 46 : 64,
                decoration: BoxDecoration(
                    color: green, borderRadius: BorderRadius.circular(18)),
                child:
                    CareIcon(CareGlyph.tooth, size: 36, color: Colors.white))),
        Text(t('照顾牙齿，\n也照顾每一个微笑。', 'Caring for teeth,\nand every smile.'),
            style: h2, textAlign: TextAlign.center),
        if (!login)
          Text(
              t('把日常刷牙、牙菌观察与家庭关怀，轻轻放在一起。',
                  'Daily brushing, observations and family care in one place.'),
              textAlign: TextAlign.center)
      ], color: mist, padding: 26),
      header(
          login
              ? t('欢迎，开始今天的护理', 'Welcome back')
              : t('你好，欢迎来到护牙精灵', 'Welcome to Tooth Elf'),
          login
              ? t('输入昵称继续', 'Enter a nickname')
              : t('开始一段轻松的护理旅程。', 'Start your care journey.')),
      if (login)
        TextField(
            controller: name,
            decoration: InputDecoration(labelText: t('昵称', 'Nickname'))),
      pill(
          login ? t('登录', 'Sign in') : t('开始使用', 'Get started'),
          () => act(() async {
                if (!login) {
                  context.push('/loginLan');
                  return;
                }
                if (!api.paired) {
                  context.go('/pair');
                  return;
                }
                if (name.text.trim() != person.name) {
                  final data = await api.call(path,
                      method: 'PUT',
                      body: {'name': name.text.trim(), 'age': person.age});
                  if (!mounted) return;
                  ref.read(householdProvider.notifier).state =
                      api.profiles(data);
                }
                if (mounted) context.go('/home');
              }),
          main: true),
      if (login) action(t('返回欢迎页', 'Back'), () => context.go('/welcomeLan'))
    ];
  }

  List<Widget> results() {
    final data = ref.watch(lastResult(person.id));
    if (data == null)
      return [
        header(t('暂无待保存的检测结果', 'No new results'),
            t('请先完成检测流程', 'Complete a scan first')),
        Align(
            alignment: Alignment.centerLeft,
            child:
                pill(t('首页', 'Home'), () => context.go('/home'), main: true)),
        link(t('检测流程', 'Scan'), '/scan')
      ];
    final r = DetectionRecord.fromJson(data['record']);
    final saved = data['saved'] == true;
    return [
      header(t('检测结果', 'Results'), '${person.name} · U-Net'),
      surface([
        Text('FDI ${r.teeth.entries.firstWhere((e) => e.value != null).key}',
            style: h2),
        Text(percent(r.average), style: big),
        Image.memory(base64Decode(data['mask']), height: 180),
        Text(
            !saved
                ? t('尚未保存。请在 15 分钟内确认，原图不入库。',
                    'Not saved yet. Confirm within 15 minutes. The original image is not stored.')
                : t('图像区域估算已保存至电脑。原图未写入数据库，未检测的牙位不补零。',
                    'Estimate saved. The original image is not saved. Unobserved teeth remain unknown.'),
            style: muted)
      ]),
      if (!saved)
        pill(
            t('保存检测结果', 'Save result'),
            busy
                ? null
                : () => act(() async {
                      await api.call('$path/draft/${r.id}/save',
                          method: 'POST');
                      if (!mounted) return;
                      ref.read(lastResult(person.id).notifier).state = {
                        ...data,
                        'saved': true
                      };
                      ref.invalidate(recordsProvider);
                    }),
            main: true)
      else
        pill(t('查看详情', 'Details'), () => context.push('/record/${r.id}'),
            main: true),
      link(t('健康档案', 'Archive'), '/archive'),
      link(t('重新检测', 'Scan again'), '/scan')
    ];
  }

  List<Widget> scanBoard() {
    final stages = en
        ? ['Device', 'Image', 'Validation', 'Analysis', 'Load result', 'Result']
        : ['设备状态', '采集图像', '有效帧筛选', '分析牙菌斑', '加载检测结果', '展示检测结果'];
    final status = displayState(ref, person.id)?['device'];
    final fields = scan();
    return [
      header(t('检测流程', 'Scan'), "${person.name} · $brushName"),
      surface([
        Center(
            child: Text(t('第 ${step + 1} / 6 步', 'Step ${step + 1} / 6'),
                style: muted)),
        const Padding(
            padding: EdgeInsets.symmetric(vertical: 14),
            child: Center(child: _Sweep())),
        Text(stages[step], style: h2, textAlign: TextAlign.center),
        if (step == 0) ...[
          Text(t('查看连接状态和电量。也可从相册选图。', 'Check status or import an image.'),
              textAlign: TextAlign.center, style: muted),
          BrushStatus(status, en)
        ],
        if (step == 1) ...fields.skip(1).take(3),
        if (step >= 2 && image != null) Image.memory(image!, height: 136),
        if (step == 2)
          Text(t('请确认图像清晰，仅包含目标牙位 FDI $fdi。', 'Check the image and FDI $fdi.')),
        if (step == 3)
          Text(t('将选中图像发往配对电脑进行 U-Net 分析，查看结果后可选择保存。',
              'Send to your paired computer for U-Net analysis. Review before saving.')),
        if (step >= 4) Text('FDI $fdi · $rate%', style: h2),
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          for (final (i, s) in stages.indexed)
            Expanded(
                child: Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 5, vertical: 10),
                    margin: const EdgeInsets.symmetric(horizontal: 2),
                    constraints: const BoxConstraints(minHeight: 138),
                    decoration: BoxDecoration(
                        color: i == step ? mint : mist,
                        borderRadius: BorderRadius.circular(15),
                        border: Border.all(color: i == step ? green : line)),
                    child: Text(
                        '${i + 1}. $s\n\n${i == step ? t("当前步骤", "Current") : i < step ? t("已完成", "Done") : t("待开始", "Pending")}',
                        style:
                            label.copyWith(color: i == step ? green : soft))))
        ]),
        if (person.age < 12)
          fields.first
        else
          Row(children: [
            Expanded(
                child: pill(
                    step == 3
                        ? t('开始分析', 'Analyze')
                        : step == 5
                            ? t('查看结果', 'Results')
                            : t('继续', 'Continue'),
                    busy || step == 1 && image == null
                        ? null
                        : () => act(() async {
                              if (step == 5) {
                                context.push('/result');
                                return;
                              }
                              if (step == 3) {
                                final data = await api.call(
                                    '$path/draft/scan?fdi=$fdi',
                                    method: 'POST',
                                    image: image);
                                if (!mounted) return;
                                ref.read(lastResult(person.id).notifier).state =
                                    data;

                                rate = (data['record']['coverageRate'] as num)
                                    .toDouble();
                              }
                              step++;
                            }),
                    main: true)),
            const SizedBox(width: 6),
            Expanded(
                child: pill(
                    t('重新开始', 'Restart'),
                    busy
                        ? null
                        : () => setState(() {
                              step = 0;
                              image = null;
                              rate = null;
                            }),
                    quiet: true))
          ]),
        link(t('返回首页', 'Home'), '/home')
      ])
    ];
  }

  List<Widget> conversation() {
    final List rows = snapshot?['turns'] ?? [];
    final fields = assistant();
    Widget bubble(String text, bool user) => Align(
        alignment: user ? Alignment.centerRight : Alignment.centerLeft,
        child: Row(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              if (!user) ...[
                const CircleAvatar(
                    radius: 16,
                    backgroundColor: mint,
                    child: Icon(Icons.auto_awesome_outlined,
                        size: 18, color: green)),
                const SizedBox(width: 8)
              ],
              Flexible(
                  child: Container(
                      padding: const EdgeInsets.all(14),
                      decoration: BoxDecoration(
                          color: user ? mint : mist,
                          borderRadius: BorderRadius.circular(18),
                          border: Border.all(color: line)),
                      child: SelectableText(text)))
            ]));
    return [
      header(t('关于口腔护理，慢慢聊', 'Let’s talk about oral care'),
          t('为 ${person.name} 留一点了解护理的时间。', 'Care for ${person.name}')),
      surface([
        Row(children: [
          avatar(person, size: 39),
          const SizedBox(width: 8),
          Expanded(
              child: group(
                  [Text(t('当前成员', 'Member'), style: label), Text(person.name)],
                  gap: 2)),
          Flexible(
              child: rows.isNotEmpty
                  ? fields.last
                  : TextButton(
                      onPressed: null,
                      child: Text(t('清空本成员对话', 'Clear history'), style: label)))
        ]),
        Row(children: [
          Expanded(
              child: Text(
                  person.age < 18
                      ? t('儿童 · 温和说明', 'Child · Gentle')
                      : t('成人 · 简明说明', 'Adult · Concise'),
                  style: muted)),
          Text(t('${records.length} 条 · 按成员隔离', '${records.length} records'),
              style: label)
        ])
      ]),
      surface([
        Row(children: [
          tile(Icons.chat_bubble_outline, green),
          const SizedBox(width: 9),
          Expanded(
              child: group([
            Text(t('口腔助手', 'Assistant'), style: h2),
            Text(
                t('本机 Qwen · 电脑保存对话，结合最近 4 轮。',
                    'Local Qwen · Last 4 turns in context.'),
                style: label)
          ], gap: 2))
        ]),
        const Divider(height: 1, color: line),
        ConstrainedBox(
            constraints: const BoxConstraints(minHeight: 238),
            child: group([
              bubble(
                  t('你好，${person.name}。我可以解释指标，或帮你阅读当前成员的记录。选择一个问题开始吧。',
                      'Hello, ${person.name}. Ask about your records or care indicators.'),
                  false),
              for (final row in rows) ...[
                bubble(row['question'], true),
                bubble(row['answer'], false)
              ],
              if (busy) const LinearProgressIndicator()
            ]))
      ]),
      if (evidence != null) fields.first,
      Text(t('可以先问这些', 'Try asking'), style: muted),
      Wrap(spacing: 7, runSpacing: 7, children: [
        for (final q in en
            ? [
                'How many times did I brush today?',
                'What does missing mean?',
                'Summarize my records',
                'Which areas need attention?'
              ]
            : ['怎样理解覆盖率？', '未检测和 0% 有什么区别？', '解读我的记录', '我今天刷牙几次？'])
          pill(
              q,
              busy
                  ? null
                  : () {
                      input.text = q;
                      sendQuestion();
                    },
              quiet: true)
      ]),
      ...fields.whereType<TextField>(),
      action(t('发送', 'Send'), sendQuestion, primary: true),
      Text(
          t('回复可能有误，请核对记录，不用于诊断。',
              'Check the records. Replies may be inaccurate and are not a diagnosis.'),
          style: label)
    ];
  }
}

class _Sweep extends StatefulWidget {
  const _Sweep();
  @override
  State<_Sweep> createState() => _SweepState();
}

class _SweepState extends State<_Sweep> with SingleTickerProviderStateMixin {
  late final controller = AnimationController(
      vsync: this, duration: const Duration(milliseconds: 1650));
  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!MediaQuery.disableAnimationsOf(context)) {
      controller.repeat(reverse: true);
    } else {
      controller.stop();
    }
  }

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Container(
      height: 156,
      width: 156,
      decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(36),
          color: mist,
          border: Border.all(color: line)),
      child: Stack(alignment: Alignment.center, children: [
        for (final x in [-1, 1])
          for (final y in [-1, 1])
            Transform.translate(
                offset: Offset(x * 22.0, y * 22.0),
                child: RotatedBox(
                    quarterTurns: y < 0 ? (x < 0 ? 0 : 1) : (x < 0 ? 3 : 2),
                    child: Container(
                        width: 18,
                        height: 18,
                        decoration: const BoxDecoration(
                            border: Border(
                                top: BorderSide(
                                    color: Color(0xff7eaf90), width: 1.5),
                                left: BorderSide(
                                    color: Color(0xff7eaf90), width: 1.5)))))),
        AnimatedBuilder(
            animation: controller,
            builder: (c, _) => Transform.translate(
                offset: Offset(0, (controller.value - .5) * 76),
                child: Container(
                    height: 2,
                    width: 124,
                    decoration: const BoxDecoration(
                        color: Color(0xff8abe9b),
                        boxShadow: [
                          BoxShadow(
                              color: Color(0x73589262),
                              blurRadius: 9,
                              spreadRadius: 2)
                        ]))))
      ]));
}
