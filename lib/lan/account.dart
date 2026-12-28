part of 'pages.dart';

extension AccountDesign on _DashboardState {
  Widget lineItem(
      String title, String sub, IconData icon, Color color, VoidCallback onTap,
      {bool nested = false}) {
    final row = Row(children: [
      tile(icon, color),
      const SizedBox(width: 13),
      Expanded(
          child: group([
        Text(title, style: nested ? muted : h2),
        Text(sub, style: muted)
      ], gap: 5)),
      const Icon(Icons.chevron_right, color: green, size: 19)
    ]);
    return tap(nested ? row : surface([row], padding: 17), onTap);
  }

  Widget avatar(FamilyMember m, {double size = 54}) =>
      portrait(m, prefs, size: size);
  String sex(String? value) => switch (value) {
        'male' => t('男', 'Male'),
        'female' => t('女', 'Female'),
        _ => t('未设置', 'Not set')
      };
  Widget myBack() => back('/profile', t('我的', 'Profile'));
  List<Widget> profileBoard() => [
        header(
            t('我的', 'Profile'), t('个人与家庭设置', 'Personal and family settings')),
        surface([
          Row(children: [
            avatar(person),
            const SizedBox(width: 10),
            Expanded(
                child: group([
              Text(person.name, style: h2),
              Text(
                  t('${person.age} 岁', 'Age ${person.age}') +
                      ' · ' +
                      sex(prefs['sex-${person.id}']),
                  style: muted),
              tap(
                  Padding(
                      padding: const EdgeInsets.symmetric(vertical: 6),
                      child: Text(t('编辑资料  ›', 'Edit profile  ›'),
                          style: label.copyWith(color: green))),
                  () => context.push('/editProfile'))
            ], gap: 5)),
            pill(t('切换成员', 'Switch'), () => memberSheet(context, ref))
          ])
        ], color: const Color(0xfff4fbf8), padding: 19),
        lineItem(
            t('健康档案', 'Health archive'),
            t('查看检测记录、趋势与报告', 'Records, trends and reports'),
            Icons.assignment_outlined,
            green,
            () => context.push('/archive')),
        lineItem(
            t('设备管理', 'Devices'),
            t('查看牙刷与连接状态', 'Brush and connection status'),
            Icons.electric_bolt_outlined,
            const Color(0xff406eb7),
            () => context.push('/devices')),
        lineItem(
            t('设置', 'Settings'),
            t('账号绑定、语言与版本', 'Account, language and version'),
            Icons.settings_outlined,
            const Color(0xff8265c1),
            () => context.push('/settings')),
      ];
  List<Widget> editor() {
    final key = 'avatar-${person.id}';
    return [
      header(
          t('编辑资料', 'Edit profile'),
          t('姓名、年龄同步到电脑，头像和性别保存在本机。',
              'Name and age sync to your PC. Photo and gender stay here.'),
          end: myBack()),
      surface([
        Wrap(
            spacing: 8,
            runSpacing: 8,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              clearPhoto
                  ? CircleAvatar(
                      radius: 27,
                      backgroundColor: mint,
                      child: Text(person.name.characters.last))
                  : draftPhoto == null
                      ? avatar(person)
                      : CircleAvatar(
                          radius: 27,
                          backgroundImage: MemoryImage(draftPhoto!)),
              pill(
                  t('选择头像', 'Photo'),
                  () => act(() async {
                        final bytes =
                            await const MethodChannel('elf/local_image')
                                .invokeMethod<Uint8List>('pick');
                        if (bytes != null && mounted) {
                          draftPhoto = bytes;
                          clearPhoto = false;
                        }
                      })),
              pill(
                  t('恢复默认', 'Reset'),
                  () => setState(() {
                        clearPhoto = true;
                        draftPhoto = null;
                      }))
            ]),
        Text(t('用户名', 'Username'), style: label),
        TextField(
            controller: name,
            maxLength: 24,
            decoration: const InputDecoration(counterText: '')),
        Text(t('年龄', 'Age'), style: label),
        TextField(controller: age, keyboardType: TextInputType.number),
        Text(t('性别', 'Gender'), style: label),
        DropdownButtonFormField<String>(
            value: gender ?? prefs['sex-${person.id}'] ?? 'na',
            items: [
              for (final id in ['na', 'male', 'female'])
                DropdownMenuItem(value: id, child: Text(sex(id)))
            ],
            onChanged: (id) => setState(() => gender = id)),
        Text(
            t('未满 12 岁展示乳牙，满 12 岁展示恒牙。',
                'Under 12 shows primary teeth. Age 12+ shows permanent teeth.'),
            style: label),
        pill(
            t('保存修改', 'Save changes'),
            busy
                ? null
                : () => act(() async {
                      final data = await api.call(path, method: 'PUT', body: {
                        'name': name.text.trim(),
                        'age': int.tryParse(age.text)
                      });
                      if (!mounted) return;
                      ref.read(householdProvider.notifier).state =
                          api.profiles(data);
                      await savePrefs(ref, {
                        'sex-${person.id}':
                            gender ?? prefs['sex-${person.id}'] ?? 'na',
                        if (clearPhoto || draftPhoto != null)
                          key: clearPhoto ? null : base64Encode(draftPhoto!)
                      });
                      if (mounted) context.go('/profile');
                    }),
            main: true)
      ])
    ];
  }

  List<Widget> familyBoard() => [
        header(t('一起照顾，全家的微笑', 'Caring for every smile'),
            t('选择成员，独立查看记录', 'Select a family member')),
        LayoutBuilder(
            builder: (c, box) => Wrap(spacing: 12, runSpacing: 14, children: [
                  for (final m in ref.watch(householdProvider))
                    SizedBox(
                        width: (box.maxWidth - 12) / 2,
                        child: surface([
                          Center(child: avatar(m)),
                          Center(child: Text(m.name, style: h2)),
                          Text(
                              t('${m.role} · ${m.age} 岁 · ${m.age < 12 ? "乳牙" : "恒牙"}',
                                  'Age ${m.age} · ${m.age < 12 ? "Primary" : "Permanent"}'),
                              style: label,
                              textAlign: TextAlign.center),
                          pill(
                              m.id == person.id
                                  ? t('正在查看', 'Selected')
                                  : t('切换到此成员', 'Switch'),
                              m.id == person.id
                                  ? null
                                  : () {
                                      ref
                                          .read(memberIdProvider.notifier)
                                          .state = m.id;
                                      context.go('/home');
                                    },
                              quiet: true)
                        ],
                            padding: 14,
                            color: m.id == person.id ? mint : Colors.white))
                ])),
        Text(
            t('记录按成员和牙列分别展示。',
                'Records are separated by member and dentition.'),
            style: muted),
        Align(
            alignment: Alignment.centerLeft,
            child: pill(
                t('添加成员', 'Add member'),
                () => sheet(t('添加家庭成员', 'Add member'), [
                      Text(t('当前表单不保存信息。家庭服务支持三个成员，可在编辑资料中修改。',
                          'This preview form does not save. Edit one of the three profiles.')),
                      TextField(
                          decoration:
                              InputDecoration(labelText: t('称呼', 'Name'))),
                      DropdownButtonFormField(
                          value: 0,
                          items: [
                            DropdownMenuItem(
                                value: 0, child: Text(t('恒牙', 'Permanent'))),
                            DropdownMenuItem(
                                value: 1, child: Text(t('乳牙', 'Primary')))
                          ],
                          onChanged: (_) {}),
                      pill(t('完成', 'Done'), () => Navigator.pop(context),
                          main: true)
                    ]),
                icon: Icons.add))
      ];
  List<Widget> settingsBoard() => [
        header(t('设置', 'Settings'), t('账号与偏好', 'Account and preferences'),
            end: myBack()),
        surface([
          for (final s in [t('绑定手机', 'Phone'), t('绑定微信号', 'WeChat')]) ...[
            tap(
                Padding(
                    padding: const EdgeInsets.symmetric(vertical: 12),
                    child: Row(children: [
                      Expanded(
                          child: Text(s, style: const TextStyle(color: green))),
                      Text(t('未绑定', 'Not linked'), style: muted)
                    ])),
                () => sheet(s, [
                      Text(t('家庭版使用电脑配对，尚未接入第三方账号。',
                          'This version uses PC pairing. Third-party accounts are not connected.'))
                    ])),
            const Divider(height: 1, color: line)
          ],
          lineItem(t('语言设置', 'Language'), en ? 'English' : '简体中文',
              Icons.language, soft, () => context.push('/language'),
              nested: true),
          const Divider(height: 1, color: line),
          lineItem(
              t('当前版本', 'Version'),
              '0.8.0 · LAN',
              Icons.verified_user_outlined,
              soft,
              () => showLicensePage(
                  context: context, applicationVersion: '0.8.0'),
              nested: true),
        ]),
        pill(
            t('退出登录', 'Disconnect'),
            () => sheet(t('断开并重新配对', 'Disconnect and pair again'), [
                  Text(t('电脑上的家庭档案和对话将保留。',
                      'Records and messages remain on the PC.')),
                  pill(t('退出登录', 'Disconnect'), () {
                    Navigator.pop(context);
                    logout();
                  }, main: true)
                ]),
            icon: Icons.chevron_left),
        link(t('欢迎页', 'Welcome'), '/welcomeLan')
      ];
  List<Widget> languages() => [
        header(t('用熟悉的语言，开始护理', 'Choose your language'), '中文 / English',
            end: back('/settings', t('设置', 'Settings'))),
        for (final id in ['zh', 'en'])
          Builder(builder: (_) {
            final active = (chosenLang ?? (en ? 'en' : 'zh')) == id;
            return tap(
                surface([
                  Row(children: [
                    Expanded(
                        child: group([
                      Text(id == 'zh' ? '简体中文' : 'English'),
                      Text(
                          id == 'zh'
                              ? t('中文界面与回复', 'Chinese interface and replies')
                              : t('英文界面与回复', 'English interface and replies'),
                          style: label)
                    ], gap: 3)),
                    Icon(
                        active
                            ? Icons.check_circle_outline
                            : Icons.circle_outlined,
                        color: active ? green : line)
                  ])
                ], color: active ? mint : Colors.white, padding: 20),
                () => setState(() => chosenLang = id));
          }),
        Text(
            t('切换后保留当前成员、设备、历史记录和对话。用户姓名与已有消息保留原文。报告可单独选择语言。',
                'Members, records and chat history are preserved. Reports have their own language setting.'),
            style: muted),
        Align(
            alignment: Alignment.centerLeft,
            child: pill(t('保存选择', 'Save'), () {
              if (chosenLang != null)
                ref.read(languageProvider.notifier).state = chosenLang!;
              context.go('/settings');
            }, main: true))
      ];
  List<Widget> devicePages(bool detail) {
    final status = displayState(ref, person.id)?['device'];
    final online = status?['connected'] == true;
    void rename() {
      final controller = TextEditingController(text: brushName);
      sheet(t('修改名称', 'Rename brush'), [
        TextField(controller: controller, maxLength: 24),
        pill(t('保存', 'Save'), () {
          final v = controller.text.trim();
          if (v.isEmpty) return;
          Navigator.pop(context);
          act(() => savePrefs(ref, {'brushName': v}));
        }, main: true)
      ]);
    }

    if (!detail)
      return [
        header(
            t('设备管理', 'Devices'), t('家庭共用牙刷，显示当前使用成员', 'Shared family brush'),
            end: myBack()),
        tap(
            surface([
              Row(children: [
                const SizedBox(width: 45, child: ToothbrushHero3D(height: 95)),
                const SizedBox(width: 8),
                Expanded(
                    child: group([
                  Text(brushName, style: const TextStyle(color: green)),
                  tap(Text(t('修改名称', 'Rename'), style: label), rename),
                  const Text('V6', style: muted)
                ], gap: 9)),
                Flexible(
                    child: group([
                  Text(person.name, style: muted),
                  Text(
                      online
                          ? t('● 已连接', '● Connected')
                          : t('● 未连接', '● Offline'),
                      style: label)
                ])),
                const Icon(Icons.chevron_right, color: green)
              ])
            ]),
            () => context.push('/device')),
        pill(
            t('搜索新设备', 'Search for devices'),
            () => sheet(t('发现设备', 'Device discovery'), [
                  Text(brushName),
                  Text(t('显示家庭网关最近上报的连接状态。', 'Showing gateway status.')),
                  pill(t('查看此设备', 'View device'), () {
                    Navigator.pop(context);
                    context.push('/device');
                  }, main: true)
                ]),
            icon: Icons.add)
      ];
    return [
      header(t('我的 AI 智能牙刷', 'My smart toothbrush'),
          t('设备状态与刷头管理', 'Device and brush head'),
          end: back('/devices', t('返回设备', 'Devices'))),
      surface([
        const ToothbrushHero3D(height: 280),
        Text(brushName, style: h2),
        BrushStatus(status, en),
        Text(t('U 形刷头 / 家庭共用 · 型号 V6', 'U-shaped head / Shared · V6'),
            style: muted),
        Row(children: [
          for (final (v, k) in [
            (
              online && status['battery_percent'] != null
                  ? "${status['battery_percent']}%"
                  : "—",
              t('电量', 'Battery')
            ),
            ('$used', t('刷头已用天数', 'Days used')),
            ('${90 - used}', t('剩余天数', 'Days left'))
          ])
            Expanded(
                child: Container(
                    margin: const EdgeInsets.all(2),
                    padding: const EdgeInsets.all(8),
                    decoration: BoxDecoration(
                        color: mist, borderRadius: BorderRadius.circular(18)),
                    child: group([
                      FittedBox(
                          fit: BoxFit.scaleDown,
                          alignment: Alignment.centerLeft,
                          child: Text(v, style: big)),
                      Text(k, style: label)
                    ])))
        ]),
        Text(
            t('刷头周期按 90 天估算，初始 32 天为示例。',
                '90-day estimate. Initial 32 days are an example.'),
            style: label),
        pill(
            t('更换刷头', 'Replace head'),
            () => sheet(t('确认更换刷头？', 'Reset brush head?'), [
                  pill(t('从今天开始', 'Start today'), () {
                    Navigator.pop(context);
                    act(() => savePrefs(
                        ref, {'headStart': DateTime.now().toIso8601String()}));
                  }, main: true)
                ])),
        pill(t('修改名称', 'Rename'), rename)
      ])
    ];
  }
}
