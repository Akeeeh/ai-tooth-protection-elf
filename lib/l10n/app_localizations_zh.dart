import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for Chinese (`zh`).
class AppLocalizationsZh extends AppLocalizations {
  AppLocalizationsZh([String locale = 'zh']) : super(locale);

  @override
  String get assistantTitle => '关于口腔护理，慢慢聊';

  @override
  String assistantSubtitle(String name) {
    return '为 $name 留一点了解护理的时间';
  }

  @override
  String get assistantDisclaimer => '仅供参考，不替代专业牙医检查。当前为 Mock 预设回复，未接入真实 AI，不进行诊断。';

  @override
  String assistantWelcomeAdult(String name) {
    return '你好，$name。我可以解释演示指标，或帮你阅读当前成员的演示记录。选择一个问题开始吧。';
  }

  @override
  String assistantWelcomeChild(String name) {
    return '嗨，$name！我是护牙小伙伴。一起认识牙齿上的小斑块和记录里的小问号吧！';
  }

  @override
  String get assistantGreeting => 'Demo · 欢迎语';

  @override
  String get assistantReply => 'Demo · 预设回复';

  @override
  String get assistantUser => '你的输入';

  @override
  String get assistantTyping => '正在准备演示回复…';

  @override
  String get assistantInput => '输入想了解的护理问题';

  @override
  String get assistantPlaceholder => '例如：怎样理解未检测牙位？';

  @override
  String get assistantSend => '发送';

  @override
  String get assistantRetry => '重试';

  @override
  String get assistantFailed => '演示回复暂时失败，请重试。你的输入已保留。';

  @override
  String get assistantCancelled => '已取消上一条等待中的回复，可重试。';

  @override
  String get assistantClear => '清空本成员对话';

  @override
  String get assistantClearTitle => '清空演示对话？';

  @override
  String get assistantClearBody => '仅清空当前成员的聊天和输入草稿，检测记录和其他成员的对话不受影响。';

  @override
  String get assistantSessionNote => '本次会话内按成员保留对话；刷新后清空。输入内容不会上传。';

  @override
  String get assistantMockLabel => '本地 Mock 助手';

  @override
  String get assistantFaq => '可以先问这些';

  @override
  String get assistantCurrentMember => '当前成员';

  @override
  String get assistantStyle => '交流方式';

  @override
  String get assistantAdultStyle => '成人 · 简明说明';

  @override
  String get assistantChildStyle => '儿童 · 友善陪伴';

  @override
  String get assistantDataSource => '演示记录';

  @override
  String assistantRecordCount(int count) {
    return '$count 条 · 按成员隔离';
  }

  @override
  String get assistantLatest => '最近一次';

  @override
  String get assistantNoRecords => '尚无演示记录';

  @override
  String assistantCount(int count) {
    return '$count / 300 字符';
  }

  @override
  String get assistantInputHint => 'Enter 发送 · Shift+Enter 换行';

  @override
  String get questionPlaque => '怎样理解菌斑覆盖率？';

  @override
  String get questionUnknown => '未检测和 0% 有什么不同？';

  @override
  String get questionRecords => '解读我的演示记录';

  @override
  String get questionBrushhead => '刷头什么时候更换？';

  @override
  String get replyPlaqueAdult => '演示覆盖率是已观测牙位百分数的算术平均。未观测牙位不计入分母，已观测 0% 会计入；它不是全口实测面积，也不是龋齿或牙周炎诊断。模型颜色只是教学示意。';

  @override
  String get replyPlaqueChild => '小斑块的数字，是演示记录里“看过的牙齿”的平均值。还没看过的牙齿要留着小问号，不能当成 0。紫红小斑块只是教学示意，不能判断有没有牙病哦。';

  @override
  String get replyUnknownAdult => '未检测表示缺少可判断的数据，不参与均值；已检测 0% 表示该演示牙位有观测，数值为零。正常牙色不能区分两者，请以牙位详情和数值表为准。';

  @override
  String get replyUnknownChild => '“未检测”就像还没打开的小盒子，里面是什么还不知道；“0%”表示这个演示小盒子已经看过，数字是零。我们一起看牙位详情，不靠牙齿颜色猜答案。';

  @override
  String get replyBrushheadAdult => '首页的 90 天周期、已用 32 天和剩余 58 天都是固定提醒样例，不读取真实刷头磨损。实际更换请参考厂商说明和刷头状态。';

  @override
  String get replyBrushheadChild => '首页的小日历只是演示：用了 32 天，还显示 58 天。它不知道真实刷头有没有磨损。可以和家长一起看看刷头，并按厂商说明决定什么时候更换。';

  @override
  String replyRecordsAdult(String name, int count, String latest, int observed, int total, String coverage) {
    return '$name有 $count 条演示记录。最近记录：$latest；$observed/$total 个牙位已观测，均值 $coverage。未知与 0 分开统计。这些是本地模拟数据，不是真实检测或诊断。';
  }

  @override
  String replyRecordsChild(String name, int count, String latest, int observed, int total, String coverage) {
    return '$name的小记录本里有 $count 条演示记录！最近一次是 $latest，看过 $observed/$total 颗示意牙齿，平均数是 $coverage。没看过的牙齿还留着小问号。这只是演示，不是牙医检查。';
  }

  @override
  String replyEmptyAdult(String name) {
    return '$name暂时没有演示记录，无法计算覆盖率或判断牙位状态。可以先体验一次 Mock 检测并明确保存，再回到这里查看。';
  }

  @override
  String replyEmptyChild(String name) {
    return '$name的小记录本还是空的呢！空白不是 0%，也不能说明牙齿健康。可以和家长一起体验演示检测，保存后再来看看。';
  }

  @override
  String get replySymptomsAdult => '这个 Mock 助手不能评估个人症状、诊断疾病或提供用药方案。涉及疼痛、出血等个人问题，请向专业牙医咨询。';

  @override
  String get replySymptomsChild => '小伙伴不能看病，也不能帮你选药。如果牙齿不舒服，请告诉家长，一起向专业牙医求助。';

  @override
  String get replyFallbackAdult => '我目前只能用预设话术解释演示指标、未观测牙位、演示记录和刷头提醒。可以选择下方示例问题；这不是实时 AI 理解或多轮推理。';

  @override
  String get replyFallbackChild => '这个问题，小伙伴还不会回答呢。可以点一个下面的小问题，一起认识演示记录吧！我使用预设话术，不是真实 AI。';

  @override
  String get languageTitle => '用熟悉的语言，开始护理';

  @override
  String get languageSubtitle => '中文 / English · 全站界面与演示助手';

  @override
  String get languageNote => '切换后保留当前成员、设备、历史记录和本次会话对话。用户输入、成员姓名、设备标识和许可原文保留原样。报告默认跟随界面语言，也可单独选择。';

  @override
  String get languageChinese => '中文界面与演示回复';

  @override
  String get languageEnglish => '英文界面与演示回复';

  @override
  String get languageSaved => '语言已保存；成员、设备与记录已保留';

  @override
  String get languageStorageFailed => '语言已切换，但浏览器未允许保存偏好';

  @override
  String get stage6Label => 'Stage 6 HTML · 待视觉验收';

  @override
  String get oldApk => '下载上一版 APK · Stage 5 · 0.5.3+19';

  @override
  String get cancel => '取消';

  @override
  String get clear => '清空';

  @override
  String get languageToggle => '切换到 English';

  @override
  String get reportNote => 'HTML 报告原型可通过浏览器打印 / 另存为 PDF；当前 APK 仍为上一版 Stage 5，Stage 6 的 Flutter 国际化待本轮 HTML 确认后迁移。';

  @override
  String get stage6Note => 'Stage 6 HTML 原型。Mock 助手与双语开发检查完成后，等待本轮 HTML / Design System 确认，再迁移 Flutter。';

  @override
  String get screenText453efefcf8c0 => '已演示';

  @override
  String get screenText09009133d86c => '播放分析动画';

  @override
  String get screenText08378717bb2e => '分析动画中…';

  @override
  String get screenTextf8b953570a34 => '查看检测结果';

  @override
  String get screenText51a75f4634df => '一';

  @override
  String get screenText084b42f6e95e => '二';

  @override
  String get screenTexta4c3313deb18 => '三';

  @override
  String get screenText754a9d5828d5 => '四';

  @override
  String get screenTextc9b87f516a38 => '五';

  @override
  String get screenTextde07b5383874 => '六';

  @override
  String get screenText85217f7aff77 => '日';

  @override
  String get screenText9aa64abc364a => '轻';

  @override
  String get screenTexta567bdaa1136 => '中';

  @override
  String get screenTextb1c27820fec2 => '高';

  @override
  String get screenTextb70bb4acc048 => '我';

  @override
  String get screenText36e0911f0323 => '保存选择';

  @override
  String get screenText03d17cf37eba => '切换界面语言';

  @override
  String get screenTexte590e84f23a5 => '当前步骤';

  @override
  String get screenText58defefa065d => '待演示';

  @override
  String get screenTexta53760e8d549 => '继续演示';

  @override
  String get screenTexteab9cf58dd17 => 'Demo / 演示数据 · 本流程不采集照片、不筛选真实帧、不调用 AI。重新开始或切换成员会丢弃未保存草稿。';

  @override
  String get screenText2a340dfaa1dc => 'Stage 6 HTML · 牙齿 3D 集成 · 完整平台原型 · Demo / 演示数据。HTML / CSS / 原生 JavaScript 页面与本地 3D 模块。真实牙刷 GLB + 原生 WebGL；恒牙使用本地 DentalVista 单文件 HTML + __lite 教学模型，乳牙使用约3岁完整乳牙列教学模型，混合牙列暂不支持。未接后端、真实登录、硬件、图像识别或 AI 服务。';

  @override
  String get screenTextf4f16d00806f => '当前版本 ';

  @override
  String get screenTextf2e31d7d5aa8 => '本轮原型与 Design System 待用户视觉验收；所有业务交互均为演示。';

  @override
  String get screenTextf66b005d419b => 'AI 护牙精灵';

  @override
  String get screenTextb8e9359dc42a => '让每一次微笑，都被好好照顾';

  @override
  String get screenText69d2841e286d => 'Demo / 演示数据';

  @override
  String get screenText9b69141a5d8e => '启动与语言选择';

  @override
  String get screenTextd6f5bfc2acd8 => '演示登录';

  @override
  String get screenText203c08e0d44a => '首页';

  @override
  String get screenTextf16b8271a7a7 => '牙齿健康';

  @override
  String get screenText94b7d217fabd => '健康档案';

  @override
  String get screenText4cd8573c8d5a => '单次检测详情';

  @override
  String get screenText95b0287904cc => '趋势分析';

  @override
  String get screenText7e708dd49f0a => '设备管理';

  @override
  String get screenText1e624e211995 => '牙刷详情';

  @override
  String get screenText8e013ca044e1 => '刷牙过程';

  @override
  String get screenTextfdf6d4c27c9c => '检测过程';

  @override
  String get screenTexta63cd6a7f26f => '检测结果';

  @override
  String get screenTexta0a9de3be45e => 'AI 口腔助手';

  @override
  String get screenTextb88ea98cb1f7 => '口腔助手';

  @override
  String get screenText7f1d9dd04cd1 => '我的';

  @override
  String get screenText885d75c757df => '家庭成员';

  @override
  String get screenTextb054335218b9 => '语言设置';

  @override
  String get screenText285cc204db6f => 'PDF 健康报告预览';

  @override
  String get screenText9bae68040509 => '主导航';

  @override
  String get screenText6bb29f763d65 => '手机主导航';

  @override
  String get screenText0397e92f76df => '我的护理空间';

  @override
  String get screenTextfe27c184bde4 => '每天一点，认真呵护';

  @override
  String get screenTextc37c51897fe2 => '这里的每一份记录，都是演示数据。';

  @override
  String get screenText8e88f5d5662e => '仅供参考，不替代专业牙医检查';

  @override
  String get screenText75f0a57ff5ea => '查看演示提醒';

  @override
  String get screenTextb18a6c74e00c => '切换家庭成员，当前';

  @override
  String get screenText6e95909c646d => '，微笑从今天开始';

  @override
  String get screenText376517274728 => '2026 年 12 月 3 日 · 星期四';

  @override
  String get screenText98f133ce509b => '日常护理伙伴';

  @override
  String get screenText598da4dc2d27 => '我的 AI 智能牙刷';

  @override
  String get screenTextc46d0e39bf6e => '模拟已连接';

  @override
  String get screenTextcf49cdb1cf00 => '模拟未连接';

  @override
  String get screenText1115501ff986 => '概念整机';

  @override
  String get screenText4b2366ea2575 => '给每一次微笑，多一点照顾。';

  @override
  String get screenTextc0eddaedb7bf => '连接、电量与护理记录均为 Demo / 演示数据';

  @override
  String get screenTexte16d51ff8ce6 => '今天，也认真照顾自己';

  @override
  String get screenText2bb82de3a4d6 => '两分钟的日常，从一个小习惯开始。';

  @override
  String get screenText0edf16c23520 => '开始刷牙';

  @override
  String get screenTextf58c77313de4 => '牙菌斑检测';

  @override
  String get screenText6c08f42d5c5d => '今日刷牙';

  @override
  String get screenText106fead71d58 => '目标 2 次';

  @override
  String get screenTexte6619c819af3 => '/ 2 次';

  @override
  String get screenTextcedb624ca13d => '早晨已完成，晚间继续加油';

  @override
  String get screenText3f6c3947fee7 => '今天的护理，从现在开始';

  @override
  String get screenText13dae241b5f8 => '今日进度';

  @override
  String get screenText76704dbe9b64 => '本周刷牙趋势';

  @override
  String get screenTextc5d064a73d27 => '达标 ';

  @override
  String get screenText4ce3054e7c4d => ' 天';

  @override
  String get screenText7238841788e9 => '每天 2 次 · Demo';

  @override
  String get screenTexte9611912b35f => '空白为无记录 / 尚未到来';

  @override
  String get screenText452bbe4638e4 => '最近菌斑摘要';

  @override
  String get screenText979a332955c8 => '详情';

  @override
  String get screenText0cbed14ebafd => '牙位已检测';

  @override
  String get screenText61884a2d5d2d => '尚无演示检测记录';

  @override
  String get screenTexta244c1b6f5bd => '已检测牙位均值';

  @override
  String get screenText7ea6e454433b => '未检测不代表 0% 或健康';

  @override
  String get screenText21bdd79099d2 => '看看每一颗牙的状态';

  @override
  String get screenTexte1c98c0fbd0d => '聊一聊日常护理';

  @override
  String get screenText6579cdca3bb2 => '家庭关怀';

  @override
  String get screenText2cef8b5d379b => '切换成员，分别查看';

  @override
  String get screenText5ef366af164c => '当前刷牙模式';

  @override
  String get screenText776b17fc9c59 => '日常清洁';

  @override
  String get screenText7e2928bf26f6 => '轻柔呵护';

  @override
  String get screenText2b62815be316 => '牙龈护理';

  @override
  String get screenText5af369e280f9 => '中档强度 · 2 分钟演示计时';

  @override
  String get screenTextc5e8fe3d1aed => '切换模式';

  @override
  String get screenTextc3ec77ed9973 => '早晚刷牙日记';

  @override
  String get screenText5c55a67935af => '全部';

  @override
  String get screenText119af509ad07 => '早晨';

  @override
  String get screenText9247ceaa21f8 => '晚间';

  @override
  String get screenTextf28461bb49c8 => '已完成';

  @override
  String get screenText7f750504c5ba => '待完成';

  @override
  String get screenText6c4c58df03dd => '尚未记录';

  @override
  String get screenText919c29a91f32 => '展开最近使用';

  @override
  String get screenText64a7f4be9702 => '暂无使用记录';

  @override
  String get screenTexta6fa3ad64a64 => '刷头更换提醒';

  @override
  String get screenTextbb6d995724f4 => '管理';

  @override
  String get screenTextacb3352a9fd3 => '已使用 32 天';

  @override
  String get screenTexte84a5d2ec188 => '剩余 58 天';

  @override
  String get screenTextf55c67f13dfa => '按 90 天周期演示 · 请结合实际磨损';

  @override
  String get screenText85f50a87fe52 => '正在加载本地真实 3D 模型…';

  @override
  String get screenText1e4f34061014 => '首次加载约 77 MB';

  @override
  String get screenTextbcd28be885c8 => '牙刷三维模型，拖动旋转，滚轮或双指缩放，双击或双点复位，方向键旋转、加减号缩放、Home复位';

  @override
  String get screenText37fda5b1b854 => '牙刷 3D 模型暂时无法显示';

  @override
  String get screenTextda600c730ae6 => '请检查浏览器图形支持后重试。';

  @override
  String get screenText85d0bff0c841 => '页面其他演示功能仍可使用。';

  @override
  String get screenText9aaf4f77e07f => '演示趋势：';

  @override
  String get screenTextab9ba6d10394 => '无数据';

  @override
  String get screenTextddba9bd90615 => '显示范围';

  @override
  String get screenTextd655b9e861da => '三维模型显示范围';

  @override
  String get screenText3b6077b7a1f1 => '全口';

  @override
  String get screenText7365651d8f14 => '上颌';

  @override
  String get screenText1fdf4c072f46 => '下颌';

  @override
  String get screenText3987df9f9906 => '前牙';

  @override
  String get screenText56267d7a3358 => '后牙';

  @override
  String get screenTexta0873110ac96 => '乳牙教学模型';

  @override
  String get screenText5c4f4986562d => '恒牙教学模型';

  @override
  String get screenTextf6eebda700e5 => '正在载入真实牙齿与牙龈模型…';

  @override
  String get screenTextb0fe2a90aa51 => '复位视角';

  @override
  String get screenText838538801ceb => '张口示意';

  @override
  String get screenText1cc70125ead2 => '张口程度';

  @override
  String get screenText5ac049d898a1 => '截图预览';

  @override
  String get screenText6da56f160b45 => '清除当前显示';

  @override
  String get screenTextd6240c5f7436 => '恢复记录';

  @override
  String get screenText5bad2de7adfc => '适应尺寸';

  @override
  String get screenTextae2581d4cfc7 => '查看截图';

  @override
  String get screenTextc81c5c62a4d8 => '乳牙教学示意 20 颗';

  @override
  String get screenText7028fb37ae92 => '成人恒牙教学示意 32 颗';

  @override
  String get screenTexta360d6db716d => '成人恒牙 32 颗';

  @override
  String get screenTexta38e5e9ce378 => '紫红 / 有菌斑';

  @override
  String get screenTextb13481243052 => '已检测 0%';

  @override
  String get screenTextd0b1628e2a92 => '选择牙位查看详情';

  @override
  String get screenText3acaa83343cf => '未检测';

  @override
  String get screenTextde8bcce39a89 => '演示菌斑';

  @override
  String get screenText20e15160d681 => '护牙小伙伴 · Demo';

  @override
  String get screenText16b835abe665 => '友善的紫红菌斑提示伙伴';

  @override
  String get screenText79c3c8c8081b => '还没有记录，我们先认识每颗牙吧。';

  @override
  String get screenTextf1a16c2e4da2 => '这份演示记录没有发现菌斑，继续保持小习惯吧。';

  @override
  String get screenText58fc5908d002 => '一起看看 ';

  @override
  String get screenText5373ef063b94 => ' 牙位吧！演示菌斑 ';

  @override
  String get screenTextc24374531891 => '有较多小斑块';

  @override
  String get screenText210a6394e9c0 => '有一些小斑块';

  @override
  String get screenTextec70bdd3412d => '有少量小斑块';

  @override
  String get screenText02b3119c5bc6 => '关注程度仅为演示分档，不是诊断。乳牙为约3岁完整乳牙列教学示意。';

  @override
  String get screenText1a2156c64b14 => '每一颗牙，都值得关心';

  @override
  String get screenText449e44ad9f13 => '乳牙';

  @override
  String get screenText278d53f7ac88 => '恒牙';

  @override
  String get screenText65c83dfb4727 => '示意';

  @override
  String get screenText46ca86da52b3 => '暂无记录';

  @override
  String get screenText1d98c9de027d => '返回档案';

  @override
  String get screenText06bd4d577c89 => '牙菌斑分布示意';

  @override
  String get screenText608befad9e56 => '部分牙位演示';

  @override
  String get screenTextc33aa2a31d36 => '全牙检测演示';

  @override
  String get screenText72951885e5b5 => '模型外观演示';

  @override
  String get screenText1d8a7190bf0b => '按年龄自动展示';

  @override
  String get screenText485e93f102d9 => '乳牙教学示意（约3岁完整乳牙列）。暂不支持混合牙列；不代表个人实际牙齿状态。';

  @override
  String get screenText89396cec0d3e => '6–12岁可能处于混合牙列。当前按年龄选择教学模型，不代表实际牙列；暂不支持混合牙列。';

  @override
  String get screenText5bac58cf9371 => '教学示意，不用于临床诊断或治疗。';

  @override
  String get screenText614c24b1d97e => '模型来源与许可';

  @override
  String get screenTextf6d319161275 => '拖动旋转 · 缩放与张口 · 点选牙齿查看详情';

  @override
  String get screenTextd3c4b4e0bc61 => '已接入当前牙列单文件教学模型。请以牙位详情确认检测状态；未检测项不计入均值，正常齿色不代表已检测。紫红 #a32178 为牙冠局部 Shader 模拟斑块，100% 参数仍可能保留白色牙尖，不是实测面积。';

  @override
  String get screenTextbbf87bf7c565 => '此成员暂无检测记录；模型仅展示正常外观，不表示已检测或覆盖率为 0%。';

  @override
  String get screenTextf8300dfb0bc5 => '成人与儿童保留相同的紫红菌斑；儿童另有同数据提示伙伴。';

  @override
  String get screenTexted122a4d032e => '这一次的护理摘要';

  @override
  String get screenText24ed08ae526d => '已检测 / 模板牙位';

  @override
  String get screenText524cf58a080d => '发现演示菌斑牙位';

  @override
  String get screenText9f48e279e6d4 => '未检测牙位';

  @override
  String get screenTextc157c7531676 => '暂无记录牙位';

  @override
  String get screenTextd0896f427d81 => '均值 = 已检测牙位覆盖率算术平均；未检测项不计入分母。不是全口真实面积覆盖率。';

  @override
  String get screenText66d0d1a3e542 => '下一步，轻松一点';

  @override
  String get screenText80665646f47f => '查看紫红色牙位，了解局部演示数据。';

  @override
  String get screenText0a2e32154132 => '尚无记录，可以先体验演示检测流程。';

  @override
  String get screenText7a99dad2a9d0 => '体验一次检测';

  @override
  String get screenTextde9db0800da9 => '上牙定位 → 翻转 → 下牙定位';

  @override
  String get screenText10d823617b0a => '咨询口腔助手';

  @override
  String get screenTextaff117bc43f8 => '固定话术演示，非真实 AI';

  @override
  String get screenText5790a2b21925 => '查看变化趋势';

  @override
  String get screenText11237d26f492 => '只比较已记录的样本';

  @override
  String get screenTextc61578f176a8 => '牙菌斑覆盖率不是龋齿、牙周炎等疾病诊断。未检测不能解释为未发现菌斑。仅供参考，不替代专业牙医检查。';

  @override
  String get screenText89e168040ac9 => '让设备，成为护理伙伴';

  @override
  String get screenText142bda81d398 => '连接状态、电量与设备操作均为演示';

  @override
  String get screenTextb13e5ff44462 => '返回设备';

  @override
  String get screenTextf186e97e5da6 => 'U 形刷头 / 深色手柄 · 家庭演示设备 · 型号 V6-Demo';

  @override
  String get screenText043ca4ce32a7 => '演示电量';

  @override
  String get screenText756f8f583fd0 => '刷头已用';

  @override
  String get screenTextac1dcdbdc124 => '演示剩余周期';

  @override
  String get screenTextb949067fd473 => '模拟断开连接';

  @override
  String get screenTextfba099eb816f => '模拟连接';

  @override
  String get screenTexta52f40fb0eca => '查看牙刷详情';

  @override
  String get screenText21c4908f0697 => '设备设置';

  @override
  String get screenTextdeb50a139314 => '刷牙模式';

  @override
  String get screenText653b60e62232 => '设备为共用演示，记录按成员区分';

  @override
  String get screenTextebd5fd5e98fc => '刷头更换记录';

  @override
  String get screenText62576abe4cb2 => '预览确认弹层，不写入真实设备';

  @override
  String get screenText3acd5f680096 => '页面加载的是真实本地 GLB 网格。模型展示与模拟连接相互独立；此原型没有访问蓝牙、电池或硬件接口。';

  @override
  String get screenText784bf815c165 => '模拟搜索新设备';

  @override
  String get screenText25aff3f0697c => '留两分钟，好好照顾自己';

  @override
  String get screenTextdd663d1ea59d => '演示计时中';

  @override
  String get screenText92ebd39bf226 => '准备 / 已暂停';

  @override
  String get screenTextc5e0413c4cba => '2 分钟演示倒计时';

  @override
  String get screenText715cbde76873 => '演示清洁进度';

  @override
  String get screenText14d844c9b7aa => '进度仅按本地计时计算，不代表真实清洁效果。当前设备：V6-Demo · ';

  @override
  String get screenText0d450810e15f => '暂停演示';

  @override
  String get screenText4ea75d8aa6d5 => '开始 / 继续';

  @override
  String get screenTextf2d8a644fb95 => '结束并进入检测';

  @override
  String get screenTextcb5d682bac3d => '重置';

  @override
  String get screenText347684be3df3 => 'Demo / 演示数据 · 没有压力、姿态、清洁或硬件反馈。提前结束也可体验模拟检测。';

  @override
  String get screenTextc9be8d441b49 => '模拟设备状态检查';

  @override
  String get screenText698a42ecadad => '检查演示连接状态和固定电量 86%，不访问蓝牙。';

  @override
  String get screenText915508d0e88f => '图像采集演示';

  @override
  String get screenText8c2c31c5e804 => '演示上、下牙采集顺序，不调用摄像头，不保存照片。';

  @override
  String get screenText9ac1760cbfe7 => '有效帧筛选演示';

  @override
  String get screenText4cd1974f84a6 => '固定 Mock 样例：24 帧中选取 18 帧。不是实际图像质量评价。';

  @override
  String get screenTextec4f9a0bb671 => 'AI 分析动画';

  @override
  String get screenText4f7675a75b52 => '仅播放本地等待动画，不调用 AI 或图像识别服务。';

  @override
  String get screenText2d746454b10b => '加载 Mock 检测结果';

  @override
  String get screenTexta70be2bbca45 => '按当前成员教学牙列加载固定模拟模板；包含未观测和已观测 0%。';

  @override
  String get screenText842985afe1dd => '展示检测结果';

  @override
  String get screenText42947cc6483a => 'Mock 草稿已生成，需在结果页点击保存才写入档案。';

  @override
  String get screenTexteb010075dd85 => '一步步，了解演示检测';

  @override
  String get screenText9a7290e50c32 => '模拟已连接 · 86% 演示电量';

  @override
  String get screenText64e41ef2b867 => '模拟未连接，请先模拟连接后继续';

  @override
  String get screenText79e121e9aadc => '正在演示…';

  @override
  String get screenTextd06bc6efdd8c => '查看结果';

  @override
  String get screenTextacfc4e74a650 => '下一步';

  @override
  String get screenTextcc92cb4b8980 => '重新开始';

  @override
  String get screenTextcd5587e18127 => '取消检测';

  @override
  String get screenText23dc3086a311 => '暂无待保存的检测结果';

  @override
  String get screenTextb4e629f517ed => '请先完成演示检测流程';

  @override
  String get screenText0a4e11e0cde4 => '开始检测演示';

  @override
  String get screenText1886bfe3d1ba => '这一刻的牙齿护理摘要';

  @override
  String get screenText33e0ad021331 => '同一份记录的 3D 示意';

  @override
  String get screenText2346895bb7f6 => 'Shader 模拟，不代表实际牙面面积';

  @override
  String get screenText1e91153f00a5 => '已保存到本地演示档案';

  @override
  String get screenTextc9b378a9108d => 'Mock 结果 · 尚未保存';

  @override
  String get screenTextf3da3415aae7 => '牙菌斑覆盖率 · 已观测牙位算术平均';

  @override
  String get screenTexta52886c173fe => '有效观测牙位数';

  @override
  String get screenText106c27a45e66 => '未观测牙位';

  @override
  String get screenText884bf0e19fde => '已观测 0%';

  @override
  String get screenTexteb5daa08b497 => '整体演示分档';

  @override
  String get screenTexte7b0cafb7040 => '演示分档：0% 为 none；(0,12] mild；(12,24] moderate；(24,100] severe。未观测不分档、不参与均值。不是医学严重程度。';

  @override
  String get screenText1e73ee6e4acd => '记录 ID：';

  @override
  String get screenText3dbd64c13303 => '设备：';

  @override
  String get screenText02e8dc4a864d => '观测状态：';

  @override
  String get screenText1bd91a7d0c53 => '已保存';

  @override
  String get screenTexta778105f1746 => '保存演示记录';

  @override
  String get screenText5b807728b6a3 => '查看健康档案';

  @override
  String get screenText993b76d36e9e => '本地保存成功，刷新后可在档案查看。';

  @override
  String get screenText43b370bd0dd3 => '保存前仅为本次页面草稿；离开或刷新不会自动写入档案。';

  @override
  String get screenTexte083356d62c3 => '重点清洁建议 · Demo';

  @override
  String get screenText1c37582e8b4c => '可以在日常护理中留意 ';

  @override
  String get screenText2efddef1efa1 => ' 牙位周围的清洁习惯，保持轻柔并遵循设备说明。未观测牙位不能据此判断是否清洁。';

  @override
  String get screenText391187daccde => '各个';

  @override
  String get screenText1dfc2f9b242c => '仅供参考，不替代专业牙医检查。牙菌斑覆盖率不是龋齿或牙周炎诊断。';

  @override
  String get screenTextcc4bac62345f => '牙位级数据 · 点击查看';

  @override
  String get screenText9fcc27fdfe3f => '未观测';

  @override
  String get screenTextf23f2896c879 => '你好，每一天的护理伙伴';

  @override
  String get screenText2ced44670912 => '个人与家庭设置';

  @override
  String get screenText3dee8529f866 => '切换成员';

  @override
  String get screenTextd3964e1cf09c => '我的家庭';

  @override
  String get screenText370cfa871f48 => '3 位演示成员，分别查看记录';

  @override
  String get screenTextf24a5fff43bd => '回看每一次演示检测';

  @override
  String get screenText82e14d3d3780 => '健康报告';

  @override
  String get screenTextaf11f21d4b62 => 'HTML 排版与打印预览';

  @override
  String get screenText0d044c2c515f => '仅供参考，不替代牙医检查';

  @override
  String get screenText2522b15b4c5a => '关于此原型';

  @override
  String get screenText50a42a43c352 => '退出演示';

  @override
  String get screenText754d528931cd => '一起照顾，全家的微笑';

  @override
  String get screenText57c92d3e4740 => '选择成员，独立查看演示记录';

  @override
  String get screenText928185acc1ca => '当前成员';

  @override
  String get screenTextee04f93a02b7 => '正在查看';

  @override
  String get screenText1e045460c99d => '切换到此成员';

  @override
  String get screenTextebb1305c2cff => '家庭成员是固定演示样本。林沐、悠悠有各自的检测记录；陈宇暂无记录。切换不会将一位成员的数据带给另一位。成人与儿童统一使用紫红色菌斑显示，记录按成员独立保存。';

  @override
  String get screenText022dbc69f825 => '添加成员示意';

  @override
  String get screenText43e84a7a98a4 => '岁';

  @override
  String get screenText62b95daecb7f => '模板';

  @override
  String get screenText5f887419f463 => '孩子';

  @override
  String get screenText9baff1803c0a => '家人';

  @override
  String get screenTextec29dd123363 => '照顾牙齿，';

  @override
  String get screenText02c3867f8ef2 => '也照顾每一个微笑。';

  @override
  String get screenTextd3c87085f017 => '把日常刷牙、牙齿观察与家庭关怀，轻轻放在一起。';

  @override
  String get screenTextc3d2852c56e1 => '欢迎，开始今天的护理';

  @override
  String get screenTextff5c15414433 => '你好，欢迎来到护牙精灵';

  @override
  String get screenText7d74cc3040ad => '此页面仅模拟登录，无需真实手机号或密码。';

  @override
  String get screenTextde1a9fd4e4a4 => '选择你习惯的语言，开始一段轻松的护理旅程。';

  @override
  String get screenText94cb938801f5 => '演示昵称';

  @override
  String get screenText686b6d6fd430 => '填写任意演示昵称';

  @override
  String get screenTextfddecbe40055 => '我了解此为 Demo，不会创建真实账户，也不会上传个人数据。';

  @override
  String get screenText157567dc3a4a => '进入演示';

  @override
  String get screenText25248da2f7b0 => '返回语言选择';

  @override
  String get screenTexte07d14e12aaf => '开始体验';

  @override
  String get screenText75ecc0706f19 => '所有连接、检测和助手回复均为 Demo / 演示数据';

  @override
  String get screenTextc6e4a84c7334 => '关闭弹层';

  @override
  String get screenText588cc5c848b5 => '当前成员和记录暂无截图，请先点击截图预览。网页截图在本次会话内保留，刷新后清除。';

  @override
  String get screenText373b31d4e3a8 => '查看截图 · Demo';

  @override
  String get screenText0a8f87ef6e0f => '模型当前截图 · Demo';

  @override
  String get screenText79bfbc759b59 => '当前成员牙齿教学模型截图';

  @override
  String get screenText06062fd2aeee => '截图仅保存模型画面，不代表真实检测结果。网页按成员、牙列和记录在本次会话内保留截图，刷新后清除；可下载PNG。';

  @override
  String get screenText6a240287dbe7 => '保存 PNG';

  @override
  String get screenTextdc11e03c1fe0 => '牙位 ';

  @override
  String get screenText14a14eff03ca => '演示详情';

  @override
  String get screenText3c6ede8e1ad1 => '检测状态';

  @override
  String get screenTextbdce2a8d84d1 => '已检测 · 未发现菌斑';

  @override
  String get screenTextb5d5c2295d5e => '已检测 · 有演示菌斑';

  @override
  String get screenTextec8eaed6034d => '演示覆盖率';

  @override
  String get screenTextceb1ba34e3ac => '未知 / 不计算';

  @override
  String get screenText2ff5ad68176b => '所属成员';

  @override
  String get screenText968b56baa310 => '示意观察范围';

  @override
  String get screenText0c3abdcfbfc4 => '尚无记录';

  @override
  String get screenText00210a3fd2b7 => '预置可见表面';

  @override
  String get screenText3e77096587f6 => '未检测与已检测 0% 不同；不能推断此牙位的菌斑状态。';

  @override
  String get screenTextfb678dafa012 => '覆盖率是固定演示值，不是真实识别或疾病诊断；色块形状不对应实际位置。';

  @override
  String get screenTextde32e20193ad => '知道了';

  @override
  String get screenText1aef350e4b48 => '选择家庭成员';

  @override
  String get screenTextd2c85de13e6c => '管理家庭成员';

  @override
  String get screenTextcb62ebd689ee => '当前';

  @override
  String get screenTextf3cb065e2192 => '选择刷牙模式';

  @override
  String get screenTexte8eb99d3c972 => '只切换演示标签，不设置真实牙刷。';

  @override
  String get screenTextf624aba46bf0 => '已切换演示模式';

  @override
  String get screenText252282ea83a0 => '已更新模拟连接状态';

  @override
  String get screenText90f3c69827e5 => '发现演示设备';

  @override
  String get screenTextaeb8cfed4f7c => '没有调用蓝牙。下面是固定演示设备。';

  @override
  String get screenText8f01cdc539a7 => '模拟连接此设备';

  @override
  String get screenText16555c479391 => '模拟连接成功';

  @override
  String get screenText98c9b37e98e8 => '当前为已使用 32 天、剩余 58 天的固定示例。点击下方按钮只预览记录成功的反馈。';

  @override
  String get screenText2cd0f3be8738 => '取消';

  @override
  String get screenTextfed7fa5a6c37 => '演示记录已更换';

  @override
  String get screenTextd2b0fe9642c9 => '已展示更换成功反馈，样例周期未改变';

  @override
  String get screenTextc260e404c00c => '添加家庭成员 · 结构示意';

  @override
  String get screenTextf14e10891cd6 => '本阶段使用固定三位成员。这里预览表单结构，信息不保存。';

  @override
  String get screenText27521b16c728 => '称呼';

  @override
  String get screenText50e47c4704da => '例如：家人';

  @override
  String get screenText377295e9f64a => '牙列模板';

  @override
  String get screenText6bf2de94e494 => '混合牙列';

  @override
  String get screenText98f8d0578c67 => '体验提交反馈';

  @override
  String get screenTextf82c76cbc8fc => '你的护理提醒';

  @override
  String get screenText209fd443fd3c => '今晚记得留一点时间照顾牙齿。刷头更换周期仅为固定提醒样例，不读取真实使用状态。';

  @override
  String get screenText51616c6dceaa => '查看刷头提醒';

  @override
  String get screenTextf61504951eb1 => '已退出演示';

  @override
  String get screenText6c63abd3be2a => '已进入 Demo，未创建真实账户';

  @override
  String get screenTextf190a4e50786 => '提交反馈演示完成；未添加真实成员';

  @override
  String get screenTextc1ef2693f907 => '请先重试生成三张模型截图';

  @override
  String get screenText4358b445c692 => '演示记录已保存到此浏览器';

  @override
  String get screenText81d98936b2c5 => '保存失败，草稿保留，请重试';

  @override
  String get screenText6ade7baf8737 => '保存失败：';

  @override
  String get screenTextf218b44e591a => '本地演示记录格式异常，未覆盖原数据';

  @override
  String get screenText7730150e365f => '演示记录校验失败';

  @override
  String get screenText2ce2cf40d0e4 => '牙齿 3D 暂未加载。请确认浏览器支持 WebGL2；下方仍可查看牙位记录。';

  @override
  String get screenText428538c451f3 => '重新加载模型';

  @override
  String get screenTextf43284b82073 => '来源仓库';

  @override
  String get screenTextc1cb75bc158e => '完整许可（离线）';

  @override
  String get screenText9576b2f91b45 => '正在读取本地许可…';

  @override
  String get screenText40e9764d6399 => '许可读取失败';

  @override
  String get screenText9971ccfa0363 => '请通过本地预览服务重试。';

  @override
  String get screenText5cafcd72421e => '牙齿模型基于 DentalVista，来源：FreedomAI 自由动脉 / FreedomIntelligence。本 APP 使用经过本地适配的精简交互版本。';

  @override
  String get screenTextdd74caa8b01a => '儿童版调用 setAge(3)，具有乳牙筛选、牙龈适配及菌斑可视化等本地修改。本 APP 增加牙列切换、状态隔离与交互桥接。';

  @override
  String get screenText555e502b9fc2 => '模型基于平均尺寸，仅供教学示意，不是个人扫描，不得用于临床诊断或治疗。来源署名不表示 FreedomAI / DentalVista 对本 APP 的背书。';

  @override
  String get screenText7aa3fafd7aa8 => '把每一次观测，留成记录';

  @override
  String get screenText60b388aaa58b => '的健康档案';

  @override
  String get screenText832a12cf7434 => '报告预览';

  @override
  String get screenTextc95ff6b50078 => '日期范围';

  @override
  String get screenText4bbd69a6004f => '最近 ';

  @override
  String get screenText28278affac5e => '查看趋势分析';

  @override
  String get screenText33b9a642c0cc => '检测记录';

  @override
  String get screenTextab151e3f5e9b => ' 次 · 时间倒序';

  @override
  String get screenText057023df9d31 => '检测时间';

  @override
  String get screenTexte0f6599cd742 => '覆盖率均值';

  @override
  String get screenTexteda4d82bfb4d => '有效观测';

  @override
  String get screenText2a459db620da => '演示严重程度';

  @override
  String get screenText15b5446cd217 => '重点区域（最高数值牙位）';

  @override
  String get screenTexta748cc074f78 => '查看详情';

  @override
  String get screenText477ef47a9e6e => '零值';

  @override
  String get screenTextac9726d4dfa8 => '无阳性数值';

  @override
  String get screenText3d0541d64ac0 => '重点：';

  @override
  String get screenText69e24fcc5fd7 => '档 · Demo';

  @override
  String get screenText3cb4022ca340 => '此范围暂无检测记录。可切换范围或成员；无记录不代表 0%。';

  @override
  String get screenText235b30c276d8 => '未观测与已观测 0% 分开统计。覆盖率是已观测牙位百分数的算术平均，不是全口牙面面积。';

  @override
  String get screenTextacfe40f91453 => '演示分档：0% 零值；(0,12] 轻；(12,24] 中；(24,100] 高。未观测不分档。这是数值分组，不是医学严重程度。';

  @override
  String get screenTexta224c6f9ead0 => '让变化有据可查';

  @override
  String get screenText6fac70218774 => '趋势时间范围';

  @override
  String get screenText810e561fd1d9 => '记录列表';

  @override
  String get screenText0a81d5e819ef => '覆盖率变化';

  @override
  String get screenText1c00870f31bb => ' 次检测 / ';

  @override
  String get screenTexteec85dda60fc => ' 次有效';

  @override
  String get screenText36529374f891 => '至少需要两个日期的有效观测，才能展示变化趋势。';

  @override
  String get screenText2eaed7305435 => '每日覆盖率趋势，缺测日期保留断点';

  @override
  String get screenTextcb19c0c012d9 => '每日点为当日有效检测均值的算术平均。纵轴固定 0–100%；缺测日期或全未观测记录留空，不跨缺口连线。';

  @override
  String get screenTextcb189fda5311 => '查看每日数值与观测分档';

  @override
  String get screenText70d0c1b33626 => '日期';

  @override
  String get screenText05c518eb94a0 => '次数';

  @override
  String get screenText7111163972a2 => '均值';

  @override
  String get screenText8543d1ed52ef => '分档牙位数';

  @override
  String get screenText7fd69c5d930f => '严重程度变化 · 演示分档';

  @override
  String get screenText1eff95ccffb6 => '每日牙位演示分档占比';

  @override
  String get screenText99b3d01ee4c5 => '此范围暂无记录。';

  @override
  String get screenTextdb20926a1ff5 => '每根柱为当日牙位观测分档占比（重复检测分别计数），浅灰为未观测；无记录日期不绘制。';

  @override
  String get screenText070ca3557680 => '高频残留牙位';

  @override
  String get screenTextb2860f93216e => '当前范围 · 按阳性次数 / 有效观测次数排序';

  @override
  String get screenTextf2fd1722d390 => '阳性 / 有效观测';

  @override
  String get screenText81ebac10fb76 => '暂无阳性观测；未观测牙位不计入分母。';

  @override
  String get screenText5703e0a57c1f => '覆盖率 > 0% 记为一次阳性。仅统计被观测牙位，乳牙与恒牙分别计算；样本很少时比例可能偏高，不代表风险预测。';

  @override
  String get screenTextc043bb6d8fec => '一份客观的观测报告';

  @override
  String get screenText3a3d5b4a0e60 => 'HTML 报告原型 · 浏览器打印 / 另存为 PDF';

  @override
  String get screenTexte9ff345866f5 => '打印 / 另存为 PDF';

  @override
  String get screenText3e9a3f2ab5ba => '报告成员';

  @override
  String get screenText4ee378e305e4 => '报告范围';

  @override
  String get screenText5455ecec4cb4 => '报告语言';

  @override
  String get screenText0458fcd32244 => '电脑预览';

  @override
  String get screenTextb825cf536be6 => '手机预览';

  @override
  String get screenText6cb5d6f6889b => '并排展示';

  @override
  String get screenText9c0b2deac3ad => '预览尺寸';

  @override
  String get screenText452c7b10d57a => '页面';

  @override
  String get screenText1c0911435efb => '各预览状态独立 · 可在视图内滚动';

  @override
  String get screenTextf27f2ec6027d => '打开独立自适应预览 ↗';

  @override
  String get screenTextf76bcc9fc4d9 => '电脑网页 · 1440 × 900';

  @override
  String get screenTextc84604d8eede => '适合窗口 · 点击切换 1:1';

  @override
  String get screenText20afc3db02c8 => '1:1 原尺寸 · 点击适合窗口';

  @override
  String get screenText115d21bab5ef => '1440 × 900 电脑原型';

  @override
  String get screenText5a0d998fc121 => '手机 App · ';

  @override
  String get screenTextc51e9b3762f3 => '手机宽度';

  @override
  String get screenText6740bb18b6f2 => '手机高度';

  @override
  String get screenTexta5282e654e58 => '手机 App 原型';

  @override
  String get screenText3769a85ea312 => '切换手机横屏预览';

  @override
  String get screenText25e5ba959fdf => '切换手机竖屏预览';

  @override
  String get screenText055a6b3a3de7 => '横屏';

  @override
  String get screenTextc35bd83b94b4 => '竖屏';

  @override
  String get screenTextaab5363164f5 => '展开完整页面目录 · 17 个页面 + 牙位详情弹层 + 统一菌斑显示';

  @override
  String get screenTextf5f7d2342b41 => '牙位详情：进入健康页后点任意牙齿';

  @override
  String get screenTextfc389310909c => '直接打开可看页面；真实 3D 需本地 HTTP。请运行 start-preview.cmd。';

  @override
  String get screenTextb37b0dd6cbb2 => '正前';

  @override
  String get screenText2a2f89fd2402 => '左前 60°';

  @override
  String get screenTextb3ab11da52fd => '右前 60°';

  @override
  String get screenText52c6d59d5fdc => '牙齿模型截图';

  @override
  String get screenText26ba01753d27 => '本范围最新检测';

  @override
  String get screenText6cddc9fdd01f => '乳牙示意';

  @override
  String get screenText58fc0652158d => '恒牙示意';

  @override
  String get screenTexte91f98200a72 => '本范围无检测记录，不生成模型截图。';

  @override
  String get screenTextd5638d161f8f => '尚未生成';

  @override
  String get screenText689987fa7783 => '牙齿教学模型：';

  @override
  String get screenTexta98960f839cd => '正在准备模型截图…';

  @override
  String get screenText87c22c13de5c => '无记录，未生成。';

  @override
  String get screenText83bbc69314de => '重试生成截图';

  @override
  String get screenText44c1fbc4ea0e => '三图来自同一条记录，左右按模型自身方向标注。紫红色为模拟菌斑；默认牙色不能区分未观测与已观测 0%，请以数据表为准。模型为教学示意，不是个人口腔扫描或检测原图。';

  @override
  String get screenText110a2a3601a5 => '牙菌斑观测数据报告';

  @override
  String get screenTextba4e5e15247e => '基本信息与范围';

  @override
  String get screenTextfb08423827ec => '成员 / 年龄';

  @override
  String get screenTextb6e766581589 => '日期范围（含首尾日）';

  @override
  String get screenText0959354c58f1 => '生成时间 / 时区';

  @override
  String get screenText6c07bb6fd4b6 => '设备信息';

  @override
  String get screenTextb09a62e14a88 => '历史样例未记录设备标识';

  @override
  String get screenText6844838dbf7a => '无记录，无设备数据';

  @override
  String get screenText6e89737a00e1 => '数据来源';

  @override
  String get screenTextb61f96c2a169 => '演示数据（固定样例及本地保存的 Mock 记录）';

  @override
  String get screenText26b7f57d2739 => '检测次数';

  @override
  String get screenText47b400ce3bbc => '含有效观测的次数';

  @override
  String get screenText18ff6b3426c4 => '有效检测均值的平均';

  @override
  String get screenText64e80bc9e86c => '覆盖率与严重程度变化';

  @override
  String get screenTextd2400a6da1a8 => '每日点为当日有效检测均值的平均。缺测不补零，不跨缺口连线。';

  @override
  String get screenTextd67803c28d57 => '柱形表示当日牙位观测分档比例；重复检测分别计数，灰色为未观测。';

  @override
  String get screenTextd862d498377b => '检测历史（时间倒序）';

  @override
  String get screenText8b6ff498515b => '时间';

  @override
  String get screenText76535e25acdd => '有效 / 总数';

  @override
  String get screenText751b037a1e6b => '分档';

  @override
  String get screenText146084d6b3ab => '重点区域';

  @override
  String get screenText2edee2fa78eb => '此范围无记录。无数据不代表 0%。';

  @override
  String get screenText229a98bcf2f2 => '牙位分布与严重程度';

  @override
  String get screenText5af3d35f8030 => '每行汇总同一牙列、同一 FDI 牙位；分档基于该牙位的有效观测均值。';

  @override
  String get screenText93381ccc918c => '牙列';

  @override
  String get screenTexta8024f7d83fa => '有效 / 记录数';

  @override
  String get screenText30c3383fe33b => '无牙位数据。';

  @override
  String get screenText2a33f4d271ea => '未观测区域说明';

  @override
  String get screenText147b08fc4559 => '以下逐次列出未观测牙位；已观测 0% 不在此列。不同牙列按记录自身牙位集合统计，不按当前年龄改写。';

  @override
  String get screenText28ca9f4f9af0 => '未观测 / 总数';

  @override
  String get screenTextc1efa819aa80 => '未观测 FDI';

  @override
  String get screenText484d55613910 => '无';

  @override
  String get screenText6f69becbf775 => '无检测记录，不能判断任何牙位状态。';

  @override
  String get screenText51f97ef99a86 => '统计口径与数据边界';

  @override
  String get screenText70c89c8e1b67 => '单次覆盖率为已观测牙位百分数的算术平均；未观测排除，0% 保留。报告均值对有效检测等权；没有有效观测时显示 —。这些数值不是实测全口牙面面积。';

  @override
  String get screenTextbb2d7f55e64b => '菌斑覆盖率不是龋齿、牙周炎等疾病诊断。报告仅列客观演示数据，不生成护理建议或诊断。';

  @override
  String get screenText738da94059ef => '演示数据 · 仅供参考，不替代专业牙医检查。';

  @override
  String get appTitle => 'AI 护牙精灵';

  @override
  String get stageZeroTitle => '项目基础结构已就绪';

  @override
  String get stageZeroNote => '页面设计请先查看 HTML 原型。';

  @override
  String get demoLabel => 'Demo / 演示数据';

  @override
  String get nativeTextdb15eddf19ba => '展示偏好读取失败，当前使用预设示意。';

  @override
  String get nativeTexte9b758d4cd55 => '展示偏好未能保存，下次启动可能恢复默认。';

  @override
  String get nativeText152e5e94af87 => '恒牙演示记录';

  @override
  String get nativeText13bb315b437b => '乳牙演示记录';

  @override
  String get nativeText2dac7468b231 => '历史未记录 / Legacy unrecorded';

  @override
  String get nativeText985101c42d5f => '无阳性观测；未观测另列';

  @override
  String get nativeText7944e2f356fc => '看看护理的每一点变化';

  @override
  String get nativeText8bb188d37c68 => '把日常护理，慢慢积累';

  @override
  String nativeTextb0469efe46f9(String p0) {
    return '$p0 · 本地演示历史，不代表真实检测';
  }

  @override
  String nativeText5e39467702c3(String p0) {
    return '最近 $p0 天';
  }

  @override
  String get nativeText621e17c543bc => '刷新记录';

  @override
  String get nativeText2763f32b005c => '读取本地演示档案…';

  @override
  String get nativeText7723f05f0d7e => '读取失败，原数据保留；未将错误当作无菌斑。';

  @override
  String get nativeText4db17adea7ac => '当前区间暂无记录。可选择90天查看旧样例，或完成一次检测演示并保存。未观测不代表0%。';

  @override
  String get nativeText5877724f96e4 => '演示检测';

  @override
  String nativeText8025c91e91f2(String p0) {
    return '$p0 次';
  }

  @override
  String nativeText46aa670d9131(String p0) {
    return '有效数据 $p0 次';
  }

  @override
  String get nativeTextb01b4749120c => '区间均值';

  @override
  String get nativeText1373278cf178 => '各次有效牙位均值等权平均';

  @override
  String get nativeTexta4c95aa09722 => '最近观测';

  @override
  String nativeText111278956620(String p0) {
    return '$p0 · 最近一次';
  }

  @override
  String get nativeText82158b209817 => '覆盖参数变化 · Demo';

  @override
  String get nativeTextc101c9f67ed5 => '高频残留牙位 · Demo';

  @override
  String get nativeTextb7ef2c0a32ef => '演示分档变化';

  @override
  String get nativeText42661457f802 => '检测记录 · 按时间倒序';

  @override
  String nativeText9a820b5f64de(String p0, String p1, String p2, String p3, String p4, String p5) {
    return '$p0 · 有效观测 $p1/$p2\n演示分档：$p3 · 重点：$p4\n$p5 · Demo';
  }

  @override
  String get nativeTextf3698ba92ea3 => '图表只计算有效观测；缺日和全未观测留断点，已观测0%保留。旧样例日期不自动变成今日。覆盖参数不等于临床检测或疾病诊断。';

  @override
  String get nativeText28d4a1c555df => '左前60°';

  @override
  String get nativeText62646507eb07 => '右前60°';

  @override
  String get nativeText63655d5426ef => '模型截图尚未就绪，请检查WebView后重试。报告数值仍可查看。';

  @override
  String get nativeTextbfbd374d9a2d => '无法生成模型截图，请重新进入报告重试。';

  @override
  String nativeText10ce79c4e630(String p0, String p1) {
    return '最新记录 $p0 · $p1';
  }

  @override
  String nativeText6852607bbee2(String p0) {
    return '正在生成三视角截图（$p0/3）…';
  }

  @override
  String get nativeText25a634b8c935 => '重试截图';

  @override
  String get nativeTextf4abc1fdfb8e => '三图来自所选范围最新记录的独立教学模型，左右按模型自身方向。未观测和已观测0%均可能显示白色，以数值表为准。不是个人扫描或检测原图。';

  @override
  String get nativeText1eb05d311508 => '关闭预览';

  @override
  String get nativeTextbf065059d965 => 'PDF生成或系统操作失败，请重试。未声称已保存或打印成功。';

  @override
  String get nativeText98ec9cfa31f9 => '一份可以回看的护理摘要';

  @override
  String get nativeText49b697f23634 => '客观数据报告 · Demo / 演示数据 · 不生成护理建议或诊断';

  @override
  String get nativeText6a31b23b4698 => '读取报告记录…';

  @override
  String get nativeText437b6fa3d8f2 => '记录读取失败，未生成报告；原数据保留。';

  @override
  String get nativeText08483da37a07 => '口腔护理数据报告';

  @override
  String get nativeText776a03c815c2 => '有效记录均值的等权平均';

  @override
  String get nativeText3d8d52e8ad4c => '当前范围暂无记录，不生成模型图。未观测不代表0%。';

  @override
  String get nativeText5f800c1ca8c6 => '最新记录牙列待核实，模型截图不可生成；不按当前年龄补号。';

  @override
  String get nativeTextd93c146b6714 => 'PDF包含全部所选记录的逐牙位数值、演示分档、趋势、未观测区域和Demo边界；不生成护理建议或诊断。';

  @override
  String get nativeText00acecfa977e => '牙齿模型三视角';

  @override
  String get nativeTextd4002b35356b => '正在生成报告或等待系统操作，请稍候…';

  @override
  String get nativeText7eda4ddd15d1 => '预览 PDF';

  @override
  String get nativeText26d24440d8fd => '分享 / 保存 PDF';

  @override
  String get nativeText230698262cef => '打印 PDF';

  @override
  String get nativeText18ad16b54aa5 => '分享后通过系统选择保存位置或目标应用；取消操作不代表已保存。仅供参考，不替代专业牙医检查。';

  @override
  String get nativeText1dad7d07dd26 => '三张模型截图全部就绪后才能导出。截图失败时请重新进入报告重试；数值仍可查看。';

  @override
  String get nativeText77bdedd4df22 => '用户基本信息';

  @override
  String get nativeText6cbea76707b0 => '口径：各次有效牙位均值等权平均；未观测不进入分母。覆盖参数不是实测牙面面积或疾病诊断。';

  @override
  String get nativeTextb566da5fef99 => '历史设备元数据未保存时如实标为“历史未记录”；不按当前设备回填。';

  @override
  String get nativeTexte2c8c16118aa => '检测历史';

  @override
  String get nativeText108d670a8103 => '当前范围暂无记录。未检测不代表0%或健康。';

  @override
  String get nativeText9ae070046a0c => '覆盖率';

  @override
  String get nativeText839571ad3561 => '演示分档';

  @override
  String get nativeTextccf9206892f8 => '待核实';

  @override
  String get nativeText063dc8c4fc6c => '20乳牙';

  @override
  String get nativeText65e9f79aa316 => '32恒牙';

  @override
  String get nativeText1dbaf926b82f => '趋势图与每日数据';

  @override
  String get nativeTextdf22bf6d8600 => '按当地日历聚合，每日点是当日有效记录均值的等权平均；缺失日期留断点。';

  @override
  String get nativeText069fe4c291b5 => '至少两个有效观测日期才绘制变化图；当前数据不足。';

  @override
  String get nativeTextc1b0d98f1701 => '0 / 轻 / 中 / 高 / 未观测';

  @override
  String get nativeText1566a7f98fe7 => '频率=阳性次数/有效观测次数，未观测不计分母。乳牙和恒牙分开；这是演示统计，不是疾病风险。';

  @override
  String get nativeTextddec15be331d => '无阳性观测记录。未观测另列。';

  @override
  String get nativeTextc97477e3f333 => '阳性 / 观测';

  @override
  String get nativeText98cbdc548557 => '频率';

  @override
  String get nativeText2f8f2094347f => '无可确认牙列的最新记录，不生成模型截图。';

  @override
  String get nativeTexte47054c8f06e => '左右按模型自身方向；三图同距离、俯仰与缩放。教学示意并非个人扫描。默认白色不能区分未观测和已观测0%，以表格为准。';

  @override
  String get nativeText0b1ee8bcc839 => '牙位分布与严重程度（演示分档）';

  @override
  String get nativeText399fcc1086e4 => '分档：0%=零；(0,12]%轻；(12,24]%中；>24%高。仅客观演示分类，不是临床严重程度。';

  @override
  String get nativeTextff7c67278c8f => '观测状态';

  @override
  String get nativeText2aecd93622a9 => '已观测';

  @override
  String get nativeTextf6ce7ba761f9 => '未观测不计入覆盖参数均值，不能解释为0%或健康。未观测与已观测0%分别保存。';

  @override
  String get nativeTextd6ade47b5869 => '数据边界';

  @override
  String get nativeTextd0d47a5c37be => 'Demo / 演示数据。未调用摄像头、真实设备、后端或AI服务，不生成护理建议或诊断。模型是程序化教学示意；菌斑Shader为视觉模拟，不持久化业务数据。儿童教学模型为约3岁完整20乳牙，不代表所有儿童，暂不支持混合牙列。';

  @override
  String get nativeText75b34dc71ca0 => '仅供参考，不替代专业牙医检查。';

  @override
  String get nativeText9d735468b6aa => 'AI Tooth Elf | Demo / 演示数据';

  @override
  String get nativeText2e29846fa090 => '照顾牙齿，\n也照顾每一个微笑。';

  @override
  String get nativeText74433f419691 => '请输入任意演示昵称';

  @override
  String get nativeText951fee8a3a15 => '请确认演示说明';

  @override
  String get nativeText8708e2f3788d => '请先勾选确认，了解此为 Demo。';

  @override
  String nativeTextd964a6fe8905(String p0, String p1) {
    return '$p0 · $p1 · 安卓验收演示\n所有连接、检测和助手回复均为 Demo / 演示数据';
  }

  @override
  String get nativeText91979aec64bd => '中文界面预览';

  @override
  String get nativeText1f610986649b => '语言选中状态演示';

  @override
  String get nativeText6d72714bb76d => '两分钟，认真照顾自己';

  @override
  String nativeTextca6037005117(String p0, String p1) {
    return '$p0 · $p1 · 本地演示计时';
  }

  @override
  String get nativeText40d50e640bef => '演示已结束';

  @override
  String get nativeTextb82867b6214e => '正在计时';

  @override
  String get nativeTextc1e032f6be9a => '准备开始';

  @override
  String get nativeTextb553d5839f2f => '轻轻移动，让每一侧都被照顾';

  @override
  String get nativeText8d12fc0d4eb2 => '暂停';

  @override
  String get nativeTextd2bb025a2e51 => '开始';

  @override
  String get nativeText824d777753c6 => '结束演示';

  @override
  String get nativeText2c32d5e5e52f => '进入检测演示';

  @override
  String get nativeText44a7aa1cd214 => '未控制真实牙刷，不读取刷牙姿态，不生成刷牙质量评分，也不写入真实刷牙记录。离开此页或进入后台会暂停计时。';

  @override
  String get nativeTextaf844d0d210e => '模拟连接与固定电量86%，不访问蓝牙。';

  @override
  String get nativeTexta6077871c6e1 => '上牙定位 → 取出翻转 → 下牙定位；不调用摄像头或保存照片。';

  @override
  String get nativeText06fe742db95d => '固定 Mock：24帧选18帧，不是实际图像质量评价。';

  @override
  String get nativeText28543f1b6ea2 => '仅播放本地等待动画，不调用 AI 或图像识别。';

  @override
  String get nativeTexta0dff6605c7e => '按会话成员牙列加载固定模板，包含未观测与已观测0%。';

  @override
  String get nativeTextf9fe3ce7bf06 => '草稿已生成，在结果页显式保存才写入档案。';

  @override
  String get nativeTextfe2313137cb3 => '了解自己的牙齿，从这里开始';

  @override
  String nativeText0daaffaaf7a5(String p0) {
    return '$p0 · 检测流程演示';
  }

  @override
  String nativeText4e84401b9042(String p0) {
    return '第 $p0 / 6 步';
  }

  @override
  String get nativeTexte1506406a5bd => '设备';

  @override
  String get nativeText6a0ae77f8d9c => '采集';

  @override
  String get nativeText275a3a6a92e5 => '筛帧';

  @override
  String get nativeText2af437d328db => '分析';

  @override
  String get nativeTextbb7ef73495dd => '结果';

  @override
  String get nativeText9e1811e6e6ec => 'Demo / 演示数据 · 不采集照片、不调用 AI；切换成员或重新开始会丢弃未保存草稿。覆盖率不是疾病诊断。';

  @override
  String get nativeText73803c918b43 => '保存失败，草稿仍保留；未覆盖损坏的历史数据，请检查存储后重试。';

  @override
  String get nativeTextc76616ef48cb => '暂无当前成员的检测草稿。请先完成六步演示，未检测不代表0%。';

  @override
  String get nativeTextbd9f7978a51d => '牙位分布 · Demo';

  @override
  String get nativeText3f829e67b83c => '检测摘要';

  @override
  String get nativeTextea98c6954bbb => '已保存到本地档案';

  @override
  String get nativeText5d22d3bcb03c => '未保存草稿';

  @override
  String get nativeTextd1b9fbd7e262 => '有效观测牙位覆盖参数均值';

  @override
  String nativeText649bc2e7fd01(String p0, String p1, String p2) {
    return '已观测 $p0 / $p1 牙位；未观测 $p2';
  }

  @override
  String get nativeText6bdb4435095e => '正在保存…';

  @override
  String get nativeText471dbd37585d => '查看牙位详情';

  @override
  String get nativeText8c9cc4450397 => 'Demo / 演示数据 · 未保存草稿不会进入档案或趋势。模型为教学示意，覆盖参数不是实测面积或疾病诊断。';

  @override
  String get nativeText427b523b41ea => '正在读取本地演示记录…';

  @override
  String get nativeText7155b389f1e6 => '本地演示记录读取失败，未将错误当作无菌斑。';

  @override
  String get nativeText1133d6759e10 => '重试读取';

  @override
  String get nativeText574e39cab33f => '该记录牙列待核实：仅展示空教学模板，不向模型写入记录；原始数值保留在下方。';

  @override
  String get nativeTextfabc845ca065 => '乳牙教学示意（约3岁完整乳牙列）· 20颗乳牙。暂不支持混合牙列；不代表个人实际牙齿状态。';

  @override
  String get nativeTextc2a45fa93e3c => '存在牙列待核实的历史记录，未向模型写入。';

  @override
  String get nativeTextfda2fe18c5f9 => '当前牙列/记录暂无匹配数据；其他牙列记录保留，未改号或转为0%。';

  @override
  String get nativeText0e4568e534de => '牙齿护理摘要';

  @override
  String get nativeTextd506c8d3558f => '已检测牙位覆盖参数均值';

  @override
  String nativeTextaa4fa71dcdf5(String p0) {
    return '有效观测 $p0 牙位 · 完整牙列范围待核实';
  }

  @override
  String nativeText3c68d690eba0(String p0, String p1) {
    return '已检测 $p0 / $p1 牙位';
  }

  @override
  String nativeText96ee78ce2ac9(String p0) {
    return '有演示菌斑 $p0 牙位；不推算完整未观测数';
  }

  @override
  String nativeTextbc66e6a19432(String p0, String p1) {
    return '有演示菌斑 $p0 牙位 · 未检测 $p1 牙位';
  }

  @override
  String get nativeTextdef2ea02d273 => '菌斑覆盖参数属于模拟指标，不是龋齿、牙周炎等疾病诊断。未检测牙位与已检测 0% 分别记录，不能从模型颜色反推数值。';

  @override
  String get nativeText73e3eeb6e9ee => '原记录数值 · 牙列待核实';

  @override
  String get nativeTextfef975d63fdf => '模型为程序化教学示意，不是个体口腔扫描。紫红色 #a32178 为牙冠局部模拟斑块，100% 参数仍可能保留白色牙尖；覆盖参数不等于真实牙面面积。';

  @override
  String nativeText057088340ecb(String p0) {
    return 'FDI $p0 · 牙位详情';
  }

  @override
  String get nativeText144f97adbe53 => '有演示菌斑';

  @override
  String get nativeText11bae0cd4c7d => '该牙位演示覆盖参数';

  @override
  String get nativeTextbbecad8a1a3a => '数据来自当前成员、当前记录。未检测不代表 0% 或健康；本信息不是医学诊断。';

  @override
  String get nativeTexte4b623175064 => '截图已保存 · Demo';

  @override
  String get nativeTextb89089c3d6aa => '已保存到应用本地存储，关联当前成员和记录。';

  @override
  String get nativeText802d8859c6ff => '截图保存失败';

  @override
  String get nativeTextf1a11d59289f => '本地存储不可用或空间不足，未声称保存成功。请重试。';

  @override
  String get nativeTexte435180af20d => '已保存的模型截图';

  @override
  String get nativeText829267ec798d => '当前成员、当前记录还没有已保存截图。';

  @override
  String get nativeText6aa27f14bff1 => '读取失败';

  @override
  String get nativeTextf6a3810d1957 => '无法读取本地截图，请检查存储后重试。';

  @override
  String get nativeText1ba6b9f7a8d5 => '记录包含当前牙列模型不支持的牙位；这些牙位没有按 0% 写入模型。';

  @override
  String nativeText796a53389700(String p0) {
    return 'Demo / 演示数据 · $p0 · 模型内拖动旋转、双指缩放；在模型外滚动页面。清除仅影响显示，重载后恢复已存记录。';
  }

  @override
  String get nativeText2c706d6a3f7b => '当前是 20 乳牙位二维模板，非儿童真实 3D 牙列。成人 32 恒牙模型未用于冒充乳牙。';

  @override
  String nativeTextebf787368532(String p0) {
    return '牙位 $p0';
  }

  @override
  String get nativeText965c659c9543 => '护理小伙伴：还没有演示检测记录。';

  @override
  String nativeText667e9fd5b078(String p0) {
    return '护理小伙伴：最高演示参数为 $p0，一起看看需要关注的牙位吧。分档不代表临床严重程度。';
  }

  @override
  String nativeTextcc339931c2b3(String p0) {
    return '$p0，微笑从今天开始';
  }

  @override
  String nativeText7345c9b59710(String p0) {
    return '$p0 · 本地演示数据';
  }

  @override
  String nativeTexta04289bdb61e(String p0) {
    return '$p0 / 2 次';
  }

  @override
  String get nativeText1714be773bc6 => '目标 2 次 · Demo';

  @override
  String get nativeText864675cf2035 => '每天 2 次 · 空白为无记录';

  @override
  String nativeText0ab0e74b8d44(String p0, String p1, String p2) {
    return '$p0 / $p1 牙位已检测\n$p2';
  }

  @override
  String get nativeText95f9006c3ca3 => '选择演示模式';

  @override
  String nativeText7d245f59c7eb(String p0) {
    return '☀ 早晨    $p0';
  }

  @override
  String get nativeTextf64a4a15fb96 => '☾ 晚间    尚未记录';

  @override
  String get nativeTexte42579208480 => '全部记录';

  @override
  String get nativeText519d3ce7420d => '58 天';

  @override
  String get nativeText47ea31e020b5 => '剩余使用周期 · 已使用 32 天';

  @override
  String get nativeText2d9e5c0107ee => '管理设备';

  @override
  String get nativeTextac4f5930ccbd => 'V6 · 概念整机';

  @override
  String get nativeText88a3d894c833 => '儿童版调用 setAge(3)，筛选乳牙，并适配牙龈和菌斑可视化。本 APP 增加牙列选择、业务隔离与交互桥接。';

  @override
  String get nativeTextbae3bfd48320 => 'DentalVista / Three.js 完整许可';

  @override
  String get nativeText23da53a48395 => '许可读取失败，请重新打开；未将缺失内容标为已展示。';

  @override
  String get nativeText6f6ef5650ea3 => '正在读取离线许可…';

  @override
  String get nativeTexte2600434da36 => '本地模型初始化超时，请重试';

  @override
  String get nativeTextb8b9e40f8e41 => '当前系统 WebView 缺少模型所需的 JavaScript 或 WebGL2。请更新 Android System WebView 后重试；牙位数据仍可在下方查看。';

  @override
  String nativeText0cbbad9eed8c(String p0) {
    return '本地模型未能启动：$p0';
  }

  @override
  String get nativeTextf2dca15a0608 => '模型数据恢复失败，请重试；未将不支持牙位当作0%。';

  @override
  String get nativeTextd4ae4c89dc79 => '此平台尚无 WebView 实现。请在 Android App 或 Flutter Web 中查看本地真实 3D 模型。';

  @override
  String get nativeTextbb878215354e => '正在初始化本地真实 3D 模型…';

  @override
  String nativeText71d6d3149ae2(String p0) {
    return '$p0教学模型';
  }

  @override
  String get nativeText819da34da3d1 => '真实牙刷 GLB 模型';

  @override
  String nativeTextc63d6e9f3ca9(String p0) {
    return '本地模型加载失败：$p0';
  }

  @override
  String nativeText78a53ce83c66(String p0, String p1, String p2) {
    return '$p0 · $p1 岁 · $p2';
  }

  @override
  String get nativeTexteb2d755afe43 => 'AI 护牙精灵 V6 · 模拟连接';

  @override
  String get nativeText11dad921781a => '报告排版预览 UI';

  @override
  String get nativeTextbddce9b5ae59 => '简体中文（选择演示）';

  @override
  String get nativeTextbab1b19973cd => 'English（选择演示）';

  @override
  String get nativeText70ee1fd2b9dd => '关于此演示';

  @override
  String get nativeTextb761e98bb9e7 => '关于 AI 护牙精灵';

  @override
  String nativeTextbcf8d0459a18(String p0, String p1, String p2) {
    return '当前为 Stage 3D 演示版 $p0（$p1），对应网页 $p2。登录、设备、记录、检测与助手均为 Demo。牙齿仅在局部 WebView 展示，页面与导航由 Flutter 实现。';
  }

  @override
  String get nativeText2d6d1145e673 => '第三方许可';

  @override
  String get nativeTextc38aeb196941 => '返回演示登录页';

  @override
  String nativeText1f2cd39e3358(String p0, String p1) {
    return '$p0 岁 · $p1';
  }

  @override
  String get nativeText0d1b7cc25885 => '暂无演示检测记录';

  @override
  String get nativeText6788aa13f6ca => '独立的预置演示记录';

  @override
  String get nativeText0f2de34ddef8 => '成员记录按用户、牙位和时间分开。切换不会把另一位成员的数据带入当前视图。';

  @override
  String get nativeTextb88a3404706f => '添加家庭成员 · 表单示意';

  @override
  String get nativeTexta566c109f4be => '本阶段仅预览表单结构，提交不会新增或保存成员。';

  @override
  String get nativeText5ad6e920549f => '请填写称呼';

  @override
  String get nativeText5ea301aced72 => '提交反馈演示';

  @override
  String get nativeText6e04e58aa3da => '表单校验完成；未新增真实成员。';

  @override
  String get nativeTextc540895a21b4 => '语言选择状态演示';

  @override
  String get nativeTextc305365a97ef => '当前仅演示语言选择，本次会话内保留。不提供全站英文翻译；报告预览可独立切换中英文。';

  @override
  String get nativeText262150836f0a => '语言选择';

  @override
  String get nativeTextab6a52aa984a => '已保留本次演示的选中状态，全站翻译尚未实现。';

  @override
  String get nativeTextc9fece1f9489 => '让护理设备，随手可见';

  @override
  String get nativeText3c63accc70ab => '设备名称、连接、电量和刷头周期均为 Demo';

  @override
  String get nativeText89c782dede72 => 'AI 护牙精灵 V6';

  @override
  String get nativeTexte1e28fb7b645 => '模拟断开';

  @override
  String get nativeText4816b5feb170 => '返回设备列表';

  @override
  String get nativeText30c4a68f54e7 => '查看设备详情';

  @override
  String get nativeText58f3b914ff55 => '搜索演示设备';

  @override
  String get nativeTexte0eb0e0a6fcb => '未扫描蓝牙。V6-Demo 是固定演示设备。';

  @override
  String get nativeTextcf243b13b6ee => '按 90 天周期演示 · 已使用 32 天';

  @override
  String get nativeText342aa3bcf997 => '记录已更换 · 演示';

  @override
  String get nativeText48654bca4926 => '更换记录反馈';

  @override
  String get nativeTextb77c1847599c => '演示记录成功；固定样例周期未改变，未保存实际刷头记录。';

  @override
  String get nativeText2dafa7e4aad3 => '型号：V6 · 概念整机';

  @override
  String get nativeText7404cd4ff2d8 => '设备编号：V6-Demo';

  @override
  String get nativeTextbdbd1c6edced => '固件版本：Demo 1.0';

  @override
  String get nativeText921c46b2b7bf => '非真实蓝牙连接，未读取硬件状态。';

  @override
  String get nativeText2e61ede43cc4 => '此处只演示设备 UI。原始牙刷 GLB 为产品概念模型，不代表临床效果或量产状态。';

  @override
  String get nativeText34265d9a5a4e => '让每一次微笑，\n都被好好照顾';

  @override
  String get nativeTextf800a0d80799 => '仅供日常护理演示\n不用于医学诊断';

  @override
  String nativeText6d1de69c17c7(String p0) {
    return '牙刷电量 $p0%，Demo / 演示数据';
  }

  @override
  String get nativeText3fd47edce45b => '关闭';

  @override
  String get nativeTextbd2c427bd7f6 => '至少两个有效观测日期才显示变化曲线。缺失日期及全未观测记录不补零。';

  @override
  String get nativeText4ec37c86ef1a => '覆盖参数每日均值变化，0至100%。缺失日期留断点。';

  @override
  String get nativeText2b7f4d508f65 => '当前区间没有阳性牙位观测。未观测不表示0%。';

  @override
  String nativeTextdcb02f1de0fc(String p0, String p1, String p2, String p3, String p4) {
    return 'FDI $p0 · $p1 · $p2/$p3 次有效观测阳性 · $p4%';
  }

  @override
  String get nativeTextf1085de80ca5 => '频率 = 阳性次数 / 有效观测次数。未观测不计分母，不代表患病风险。';

  @override
  String get nativeTextb7b46922bb9a => '每日牙位观测比例；重复检测分别计数。轻≤12%，中≤24%，高>24%，仅演示分档，非临床严重程度。';

  @override
  String nativeText940e9deba922(String p0) {
    return '演示趋势：$p0';
  }

  @override
  String get preferenceFailure => '语言偏好未能保存，本次切换仍有效。';

  @override
  String get languageLoading => '正在读取语言偏好…';

  @override
  String get nativeStageLabel => 'Stage 6 · 本地 Mock 演示';

  @override
  String get nativeAbout => '当前为 Stage 6 原生演示版。登录、设备连接、检测和助手均为 Demo；仅模型区域使用 WebView。';

  @override
  String get dismissSelection => '关闭选项';

  @override
  String get emptySelection => '请选择';

  @override
  String get nativeExtra6e6d6ddbb7c1 => '成员';

  @override
  String get nativeExtra4fe106e78d8c => '报告时间范围';

  @override
  String get nativeExtra1ea63aebd76e => '检测次数 / 有效检测';

  @override
  String get nativeExtra9ee831fcb82d => '年龄';

  @override
  String get nativeExtra98fbeef2b1fc => '生成时间与时区';

  @override
  String get nativeExtra5a7339ebda62 => '无设备记录';

  @override
  String get nativeExtra1606e41cc4cf => '牙菌斑覆盖参数均值';

  @override
  String get nativeExtrab228f6acf45a => '对应最新记录';

  @override
  String get nativeExtra5965f3966044 => '设备历史未记录';

  @override
  String get nativeExtrafe349c38c30e => '未观测FDI';

  @override
  String get nativeExtra2c8119465116 => '无（本次全部有观测）';

  @override
  String get nativeExtra8cf6aff51b6e => '；牙列不明确，完整范围待核实';

  @override
  String get nativeExtra04bc5fac6219 => '模型内拖动旋转、双指缩放；在模型外滚动页面。清除仅影响显示，重载后恢复已存记录。';

  @override
  String get nativeExtra4a80946918c3 => '07:25 · 已完成';

  @override
  String nativeExtra341df7673348(String p0, String p1) {
    return 'FDI $p0 · $p1';
  }

  @override
  String nativeExtra5b039eebb5c9(String p0) {
    return '牙齿模型初始化失败：$p0';
  }

  @override
  String get nativeExtra822144bb4c4f => '模型操作失败，请重新加载';

  @override
  String nativeExtraa421222c4d22(String p0) {
    return '$p0 · 按年龄自动展示';
  }

  @override
  String nativeExtrab6ea3876b306(String p0) {
    return '$p0 · 按记录原牙列展示';
  }

  @override
  String nativeExtra48e6abd06b10(String p0) {
    return '$p0 · 已检测牙位均值';
  }

  @override
  String get nativeExtraac52d31dcfcc => '历史设备未记录';

  @override
  String nativeExtra75d1a28582b8(String p0) {
    return '$p0 · 暂无草稿';
  }

  @override
  String get nativeExtra2a7e885ab71d => '· 当前';
}
