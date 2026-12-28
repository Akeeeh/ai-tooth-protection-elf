part of 'pages.dart';

extension RecordsDesign on _DashboardState {
  List<Widget> dental() {
    final detail = widget.page.startsWith('record/');
    final r = detail
        ? records.where((e) => e.id == widget.page.split('/').last).firstOrNull
        : latest;
    final type = r?.dentition ?? person.modelDentition;
    final stamp = r == null
        ? t('暂无检测记录', 'No records')
        : r.time.toLocal().toString().substring(0, 16);
    final analysis = RecordAnalysis(
        records.where((item) => item.dentition == type).toList(),
        30,
        DateTime.now());
    return [
      header(
          detail
              ? t('单次检测详情', 'Record details')
              : t('每一颗牙，都值得关心', 'Every tooth matters'),
          "${person.name} · ${type == Dentition.primary ? t('乳牙', 'Primary') : t('恒牙', 'Permanent')} · $stamp",
          end: detail ? back('/archive', t('返回档案', 'Archive')) : null),
      surface([
        Row(children: [
          Expanded(child: Text(t('牙菌斑分布', 'Plaque distribution'), style: h2)),
          if (detail) Text(t('全部牙位', 'All teeth'), style: label)
        ]),
        if (type == Dentition.primary)
          Text(
              t('乳牙教学模型 · 暂不支持乳牙实测与混合牙列。',
                  'Primary teaching model. Primary inference and mixed dentitions unavailable.'),
              style: muted),
        DentalModelWebView(
            focus: !detail,
            key: ValueKey('${person.id}/${r?.id}/$type'),
            record: r,
            member: person,
            dentition: type),
      ]),
      if (!detail)
        tap(
            surface([
              Row(children: [
                tile(Icons.chat_bubble_outline, green),
                const SizedBox(width: 12),
                Expanded(
                    child: group([
                  Text(t('口腔助手', 'Oral care assistant'), style: h2),
                  Text(t('关于口腔护理，慢慢聊', 'Talk about your oral care'),
                      style: muted)
                ], gap: 3)),
                const Icon(Icons.chevron_right, color: green)
              ])
            ]),
            () => context.push('/assistant')),
      surface([
        Text(t('牙齿护理摘要', 'Care summary'), style: h2),
        Text(percent(r?.average), style: big),
        Text(t('已检测 ${r?.known ?? 0} / ${type.inventory.length} 牙位',
            'Observed ${r?.known ?? 0} / ${type.inventory.length}')),
        Text(
            t('图像估算仅对应手选牙位，未检测不代表 0%。',
                'Only selected teeth have image estimates. Unknown is not zero.'),
            style: muted),
        if (r != null)
          for (final e in r.teeth.entries.where((e) => e.value != null))
            ListTile(
                title: Text('FDI ${e.key}'),
                trailing: Text(percent(e.value)),
                onTap: () => showTooth(context, e.key, r)),
        pill(t('上传图像检测', 'Analyze image'), () => context.push('/scan'),
            main: true),
        link(t('查看健康档案', 'Health archive'), '/archive'),
        TextButton(
            onPressed: () => showDentalAttribution(context),
            child: Text(t('模型来源与许可', 'Model credits')))
      ]),
      if (!detail)
        surface([
          Text(t('健康历史', 'Care history'), style: h2),
          for (final n in [7, 30])
            ListTile(
                contentPadding: EdgeInsets.zero,
                title: Text(t('最近 $n 天', 'Last $n days')),
                trailing: Text(
                    percent(n == 30
                        ? analysis.coverage
                        : RecordAnalysis(analysis.rows, 7, DateTime.now())
                            .coverage),
                    style: h2),
                onTap: () {
                  ref.read(archiveRangeProvider.notifier).state = n;
                  context.push('/coverage');
                })
        ]),
    ];
  }

  List<Widget> archives() {
    final trends = widget.page == 'trends', cover = widget.page == 'coverage';
    final period = ref.watch(trends ? trendRange : archiveRangeProvider);
    final all = records
        .where((r) => !cover || r.dentition == person.modelDentition)
        .toList();
    final a = RecordAnalysis(all, period, DateTime.now());
    final daily = a.daily.where((d) => d.coverage != null).toList();
    final diff =
        daily.length < 2 ? null : daily.last.coverage! - daily.first.coverage!;
    Widget report() =>
        pill(t('报告预览', 'Report'), () => context.push('/report', extra: period),
            quiet: true);
    Widget chart() => surface([
          Text(
              cover
                  ? t('近$period天的覆盖率', 'Last $period days')
                  : t('覆盖率变化', 'Coverage over time'),
              style: h2),
          if (cover) ...[
            Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Expanded(
                  child: group([
                Text(percent(a.coverage), style: big),
                Text(t('有效观测平均覆盖率', 'Mean coverage'), style: muted)
              ])),
              Expanded(
                  child: group([
                Text(
                    diff == null
                        ? '—'
                        : '${diff >= 0 ? "+" : ""}${diff.toStringAsFixed(1)} ' +
                            t('个百分点', 'pp'),
                    style: big),
                Text(t('首末有效日累计变化', 'First to last change'), style: muted)
              ]))
            ]),
            Text('${a.validRecords}', style: big),
            Text(t('有效检测次数', 'Valid scans'), style: muted)
          ],
          CoverageChart(a),
          Text(
              t('每日点为当日有效检测均值。缺少有效观测的日期留空，不补零。',
                  'Daily average of observations. Missing days are not zero.'),
              style: label),
          ExpansionTile(
              tilePadding: EdgeInsets.zero,
              title:
                  Text(t('查看每日覆盖率数值', 'Daily coverage values'), style: muted),
              children: [
                for (final d in a.daily)
                  ListTile(
                      title: Text(dateLabel(d.day)),
                      trailing: Text(percent(d.coverage)))
              ])
        ]);
    return [
      header(
          cover
              ? t('覆盖率变化', 'Coverage')
              : trends
                  ? t('让变化有迹可查', 'Follow your progress')
                  : t('把每一次观察，留成记录', 'Every observation matters'),
          '${person.name} · ${dateLabel(a.start)} — ${dateLabel(a.now)}',
          end: cover
              ? back('/health', t('返回牙齿健康', 'Health'))
              : trends
                  ? null
                  : report()),
      if (!cover)
        Row(children: [
          Text(t('家庭成员', 'Member'), style: muted),
          const SizedBox(width: 10),
          Flexible(
              child: SizedBox(
                  width: 152,
                  child: pill(person.name, () => memberSheet(context, ref),
                      icon: Icons.expand_more, quiet: true)))
        ]),
      if (!cover)
        Wrap(
            spacing: 6,
            runSpacing: 6,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              if (trends)
                for (final n in [7, 30, 90])
                  pill(t('最近 $n 天', '$n days'),
                      () => ref.read(trendRange.notifier).state = n,
                      quiet: n != period)
              else ...[
                Text(t('日期范围', 'Range'), style: muted),
                pill(
                    t('最近 $period 天', 'Last $period days'),
                    () => sheet(t('日期范围', 'Date range'), [
                          for (final n in [7, 30, 90])
                            ListTile(
                                title: Text(t('最近 $n 天', '$n days')),
                                onTap: () {
                                  ref
                                      .read(archiveRangeProvider.notifier)
                                      .state = n;
                                  Navigator.pop(context);
                                })
                        ]),
                    icon: Icons.expand_more,
                    quiet: true)
              ],
              TextButton(
                  onPressed: () => context.go(trends ? '/archive' : '/trends'),
                  child: Text(
                      trends ? t('记录列表', 'Records') : t('查看趋势分析', 'Trends'))),
              if (trends) report()
            ]),
      if (trends || cover) chart(),
      if (trends) ...[
        surface([
          Text(t('覆盖率分档变化', 'Coverage bands'), style: h2),
          SeverityChart(a)
        ]),
        surface([
          Text(t('高频残留牙位', 'Frequently observed'), style: h2),
          FrequencyChart(a)
        ])
      ],
      if (!cover && !trends)
        surface([
          Row(children: [
            Expanded(child: Text(t('检测记录', 'Records'), style: h2)),
            Text(t('$period 天 · 时间倒序', '$period days · Newest first'),
                style: label)
          ]),
          if (a.rows.isEmpty)
            Text(t('此时段暂无检测记录。', 'No observations in this period.')),
          for (final r in a.rows) ...[
            const Divider(color: line),
            tap(
                group([
                  Row(children: [
                    Expanded(
                        child:
                            Text(r.time.toLocal().toString().substring(0, 16))),
                    Text(percent(r.average), style: big)
                  ]),
                  Text(
                      t('${r.known}/${r.teeth.length} 有效观测 · ${plaqueBand(r.average).label}',
                          '${r.known}/${r.teeth.length} observed · ${plaqueBand(r.average).english}'),
                      style: muted),
                  Text(
                      t('未检测 ${r.teeth.length - r.known} 牙位',
                          'Unknown ${r.teeth.length - r.known}'),
                      style: label),
                  Wrap(spacing: 6, children: [
                    for (final b in DemoPlaqueBand.values.skip(1))
                      Text(
                          '${en ? b.english : b.label} ${r.teeth.values.where((v) => plaqueBand(v) == b).length}',
                          style: label)
                  ]),
                  Text(focusLabel(r), style: label),
                  Text(t('查看详情 ›', 'View details ›'),
                      style: label.copyWith(color: green))
                ], gap: 8),
                () => context.push('/record/${r.id}'))
          ]
        ]),
      action(t('刷新记录', 'Refresh'), () => ref.invalidate(recordsProvider))
    ];
  }
}
