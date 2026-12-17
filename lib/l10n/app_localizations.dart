import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:intl/intl.dart' as intl;

import 'app_localizations_en.dart';
import 'app_localizations_zh.dart';

// ignore_for_file: type=lint

/// Callers can lookup localized strings with an instance of AppLocalizations
/// returned by `AppLocalizations.of(context)`.
///
/// Applications need to include `AppLocalizations.delegate()` in their app's
/// `localizationDelegates` list, and the locales they support in the app's
/// `supportedLocales` list. For example:
///
/// ```dart
/// import 'l10n/app_localizations.dart';
///
/// return MaterialApp(
///   localizationsDelegates: AppLocalizations.localizationsDelegates,
///   supportedLocales: AppLocalizations.supportedLocales,
///   home: MyApplicationHome(),
/// );
/// ```
///
/// ## Update pubspec.yaml
///
/// Please make sure to update your pubspec.yaml to include the following
/// packages:
///
/// ```yaml
/// dependencies:
///   # Internationalization support.
///   flutter_localizations:
///     sdk: flutter
///   intl: any # Use the pinned version from flutter_localizations
///
///   # Rest of dependencies
/// ```
///
/// ## iOS Applications
///
/// iOS applications define key application metadata, including supported
/// locales, in an Info.plist file that is built into the application bundle.
/// To configure the locales supported by your app, you’ll need to edit this
/// file.
///
/// First, open your project’s ios/Runner.xcworkspace Xcode workspace file.
/// Then, in the Project Navigator, open the Info.plist file under the Runner
/// project’s Runner folder.
///
/// Next, select the Information Property List item, select Add Item from the
/// Editor menu, then select Localizations from the pop-up menu.
///
/// Select and expand the newly-created Localizations item then, for each
/// locale your application supports, add a new item and select the locale
/// you wish to add from the pop-up menu in the Value field. This list should
/// be consistent with the languages listed in the AppLocalizations.supportedLocales
/// property.
abstract class AppLocalizations {
  AppLocalizations(String locale) : localeName = intl.Intl.canonicalizedLocale(locale.toString());

  final String localeName;

  static AppLocalizations? of(BuildContext context) {
    return Localizations.of<AppLocalizations>(context, AppLocalizations);
  }

  static const LocalizationsDelegate<AppLocalizations> delegate = _AppLocalizationsDelegate();

  /// A list of this localizations delegate along with the default localizations
  /// delegates.
  ///
  /// Returns a list of localizations delegates containing this delegate along with
  /// GlobalMaterialLocalizations.delegate, GlobalCupertinoLocalizations.delegate,
  /// and GlobalWidgetsLocalizations.delegate.
  ///
  /// Additional delegates can be added by appending to this list in
  /// MaterialApp. This list does not have to be used at all if a custom list
  /// of delegates is preferred or required.
  static const List<LocalizationsDelegate<dynamic>> localizationsDelegates = <LocalizationsDelegate<dynamic>>[
    delegate,
    GlobalMaterialLocalizations.delegate,
    GlobalCupertinoLocalizations.delegate,
    GlobalWidgetsLocalizations.delegate,
  ];

  /// A list of this localizations delegate's supported locales.
  static const List<Locale> supportedLocales = <Locale>[
    Locale('en'),
    Locale('zh')
  ];

  /// No description provided for @assistantTitle.
  ///
  /// In zh, this message translates to:
  /// **'关于口腔护理，慢慢聊'**
  String get assistantTitle;

  /// Stage6 preview contract: assistantSubtitle
  ///
  /// In zh, this message translates to:
  /// **'为 {name} 留一点了解护理的时间'**
  String assistantSubtitle(String name);

  /// No description provided for @assistantDisclaimer.
  ///
  /// In zh, this message translates to:
  /// **'仅供参考，不替代专业牙医检查。当前为 Mock 预设回复，未接入真实 AI，不进行诊断。'**
  String get assistantDisclaimer;

  /// Stage6 preview contract: assistantWelcomeAdult
  ///
  /// In zh, this message translates to:
  /// **'你好，{name}。我可以解释演示指标，或帮你阅读当前成员的演示记录。选择一个问题开始吧。'**
  String assistantWelcomeAdult(String name);

  /// Stage6 preview contract: assistantWelcomeChild
  ///
  /// In zh, this message translates to:
  /// **'嗨，{name}！我是护牙小伙伴。一起认识牙齿上的小斑块和记录里的小问号吧！'**
  String assistantWelcomeChild(String name);

  /// No description provided for @assistantGreeting.
  ///
  /// In zh, this message translates to:
  /// **'Demo · 欢迎语'**
  String get assistantGreeting;

  /// No description provided for @assistantReply.
  ///
  /// In zh, this message translates to:
  /// **'Demo · 预设回复'**
  String get assistantReply;

  /// No description provided for @assistantUser.
  ///
  /// In zh, this message translates to:
  /// **'你的输入'**
  String get assistantUser;

  /// No description provided for @assistantTyping.
  ///
  /// In zh, this message translates to:
  /// **'正在准备演示回复…'**
  String get assistantTyping;

  /// No description provided for @assistantInput.
  ///
  /// In zh, this message translates to:
  /// **'输入想了解的护理问题'**
  String get assistantInput;

  /// No description provided for @assistantPlaceholder.
  ///
  /// In zh, this message translates to:
  /// **'例如：怎样理解未检测牙位？'**
  String get assistantPlaceholder;

  /// No description provided for @assistantSend.
  ///
  /// In zh, this message translates to:
  /// **'发送'**
  String get assistantSend;

  /// No description provided for @assistantRetry.
  ///
  /// In zh, this message translates to:
  /// **'重试'**
  String get assistantRetry;

  /// No description provided for @assistantFailed.
  ///
  /// In zh, this message translates to:
  /// **'演示回复暂时失败，请重试。你的输入已保留。'**
  String get assistantFailed;

  /// No description provided for @assistantCancelled.
  ///
  /// In zh, this message translates to:
  /// **'已取消上一条等待中的回复，可重试。'**
  String get assistantCancelled;

  /// No description provided for @assistantClear.
  ///
  /// In zh, this message translates to:
  /// **'清空本成员对话'**
  String get assistantClear;

  /// No description provided for @assistantClearTitle.
  ///
  /// In zh, this message translates to:
  /// **'清空演示对话？'**
  String get assistantClearTitle;

  /// No description provided for @assistantClearBody.
  ///
  /// In zh, this message translates to:
  /// **'仅清空当前成员的聊天和输入草稿，检测记录和其他成员的对话不受影响。'**
  String get assistantClearBody;

  /// No description provided for @assistantSessionNote.
  ///
  /// In zh, this message translates to:
  /// **'本次会话内按成员保留对话；刷新后清空。输入内容不会上传。'**
  String get assistantSessionNote;

  /// No description provided for @assistantMockLabel.
  ///
  /// In zh, this message translates to:
  /// **'本地 Mock 助手'**
  String get assistantMockLabel;

  /// No description provided for @assistantFaq.
  ///
  /// In zh, this message translates to:
  /// **'可以先问这些'**
  String get assistantFaq;

  /// No description provided for @assistantCurrentMember.
  ///
  /// In zh, this message translates to:
  /// **'当前成员'**
  String get assistantCurrentMember;

  /// No description provided for @assistantStyle.
  ///
  /// In zh, this message translates to:
  /// **'交流方式'**
  String get assistantStyle;

  /// No description provided for @assistantAdultStyle.
  ///
  /// In zh, this message translates to:
  /// **'成人 · 简明说明'**
  String get assistantAdultStyle;

  /// No description provided for @assistantChildStyle.
  ///
  /// In zh, this message translates to:
  /// **'儿童 · 友善陪伴'**
  String get assistantChildStyle;

  /// No description provided for @assistantDataSource.
  ///
  /// In zh, this message translates to:
  /// **'演示记录'**
  String get assistantDataSource;

  /// Stage6 preview contract: assistantRecordCount
  ///
  /// In zh, this message translates to:
  /// **'{count} 条 · 按成员隔离'**
  String assistantRecordCount(int count);

  /// No description provided for @assistantLatest.
  ///
  /// In zh, this message translates to:
  /// **'最近一次'**
  String get assistantLatest;

  /// No description provided for @assistantNoRecords.
  ///
  /// In zh, this message translates to:
  /// **'尚无演示记录'**
  String get assistantNoRecords;

  /// Stage6 preview contract: assistantCount
  ///
  /// In zh, this message translates to:
  /// **'{count} / 300 字符'**
  String assistantCount(int count);

  /// No description provided for @assistantInputHint.
  ///
  /// In zh, this message translates to:
  /// **'Enter 发送 · Shift+Enter 换行'**
  String get assistantInputHint;

  /// No description provided for @questionPlaque.
  ///
  /// In zh, this message translates to:
  /// **'怎样理解菌斑覆盖率？'**
  String get questionPlaque;

  /// No description provided for @questionUnknown.
  ///
  /// In zh, this message translates to:
  /// **'未检测和 0% 有什么不同？'**
  String get questionUnknown;

  /// No description provided for @questionRecords.
  ///
  /// In zh, this message translates to:
  /// **'解读我的演示记录'**
  String get questionRecords;

  /// No description provided for @questionBrushhead.
  ///
  /// In zh, this message translates to:
  /// **'刷头什么时候更换？'**
  String get questionBrushhead;

  /// No description provided for @replyPlaqueAdult.
  ///
  /// In zh, this message translates to:
  /// **'演示覆盖率是已观测牙位百分数的算术平均。未观测牙位不计入分母，已观测 0% 会计入；它不是全口实测面积，也不是龋齿或牙周炎诊断。模型颜色只是教学示意。'**
  String get replyPlaqueAdult;

  /// No description provided for @replyPlaqueChild.
  ///
  /// In zh, this message translates to:
  /// **'小斑块的数字，是演示记录里“看过的牙齿”的平均值。还没看过的牙齿要留着小问号，不能当成 0。紫红小斑块只是教学示意，不能判断有没有牙病哦。'**
  String get replyPlaqueChild;

  /// No description provided for @replyUnknownAdult.
  ///
  /// In zh, this message translates to:
  /// **'未检测表示缺少可判断的数据，不参与均值；已检测 0% 表示该演示牙位有观测，数值为零。正常牙色不能区分两者，请以牙位详情和数值表为准。'**
  String get replyUnknownAdult;

  /// No description provided for @replyUnknownChild.
  ///
  /// In zh, this message translates to:
  /// **'“未检测”就像还没打开的小盒子，里面是什么还不知道；“0%”表示这个演示小盒子已经看过，数字是零。我们一起看牙位详情，不靠牙齿颜色猜答案。'**
  String get replyUnknownChild;

  /// No description provided for @replyBrushheadAdult.
  ///
  /// In zh, this message translates to:
  /// **'首页的 90 天周期、已用 32 天和剩余 58 天都是固定提醒样例，不读取真实刷头磨损。实际更换请参考厂商说明和刷头状态。'**
  String get replyBrushheadAdult;

  /// No description provided for @replyBrushheadChild.
  ///
  /// In zh, this message translates to:
  /// **'首页的小日历只是演示：用了 32 天，还显示 58 天。它不知道真实刷头有没有磨损。可以和家长一起看看刷头，并按厂商说明决定什么时候更换。'**
  String get replyBrushheadChild;

  /// Stage6 preview contract: replyRecordsAdult
  ///
  /// In zh, this message translates to:
  /// **'{name}有 {count} 条演示记录。最近记录：{latest}；{observed}/{total} 个牙位已观测，均值 {coverage}。未知与 0 分开统计。这些是本地模拟数据，不是真实检测或诊断。'**
  String replyRecordsAdult(String name, int count, String latest, int observed, int total, String coverage);

  /// Stage6 preview contract: replyRecordsChild
  ///
  /// In zh, this message translates to:
  /// **'{name}的小记录本里有 {count} 条演示记录！最近一次是 {latest}，看过 {observed}/{total} 颗示意牙齿，平均数是 {coverage}。没看过的牙齿还留着小问号。这只是演示，不是牙医检查。'**
  String replyRecordsChild(String name, int count, String latest, int observed, int total, String coverage);

  /// Stage6 preview contract: replyEmptyAdult
  ///
  /// In zh, this message translates to:
  /// **'{name}暂时没有演示记录，无法计算覆盖率或判断牙位状态。可以先体验一次 Mock 检测并明确保存，再回到这里查看。'**
  String replyEmptyAdult(String name);

  /// Stage6 preview contract: replyEmptyChild
  ///
  /// In zh, this message translates to:
  /// **'{name}的小记录本还是空的呢！空白不是 0%，也不能说明牙齿健康。可以和家长一起体验演示检测，保存后再来看看。'**
  String replyEmptyChild(String name);

  /// No description provided for @replySymptomsAdult.
  ///
  /// In zh, this message translates to:
  /// **'这个 Mock 助手不能评估个人症状、诊断疾病或提供用药方案。涉及疼痛、出血等个人问题，请向专业牙医咨询。'**
  String get replySymptomsAdult;

  /// No description provided for @replySymptomsChild.
  ///
  /// In zh, this message translates to:
  /// **'小伙伴不能看病，也不能帮你选药。如果牙齿不舒服，请告诉家长，一起向专业牙医求助。'**
  String get replySymptomsChild;

  /// No description provided for @replyFallbackAdult.
  ///
  /// In zh, this message translates to:
  /// **'我目前只能用预设话术解释演示指标、未观测牙位、演示记录和刷头提醒。可以选择下方示例问题；这不是实时 AI 理解或多轮推理。'**
  String get replyFallbackAdult;

  /// No description provided for @replyFallbackChild.
  ///
  /// In zh, this message translates to:
  /// **'这个问题，小伙伴还不会回答呢。可以点一个下面的小问题，一起认识演示记录吧！我使用预设话术，不是真实 AI。'**
  String get replyFallbackChild;

  /// No description provided for @languageTitle.
  ///
  /// In zh, this message translates to:
  /// **'用熟悉的语言，开始护理'**
  String get languageTitle;

  /// No description provided for @languageSubtitle.
  ///
  /// In zh, this message translates to:
  /// **'中文 / English · 全站界面与演示助手'**
  String get languageSubtitle;

  /// No description provided for @languageNote.
  ///
  /// In zh, this message translates to:
  /// **'切换后保留当前成员、设备、历史记录和本次会话对话。用户输入、成员姓名、设备标识和许可原文保留原样。报告默认跟随界面语言，也可单独选择。'**
  String get languageNote;

  /// No description provided for @languageChinese.
  ///
  /// In zh, this message translates to:
  /// **'中文界面与演示回复'**
  String get languageChinese;

  /// No description provided for @languageEnglish.
  ///
  /// In zh, this message translates to:
  /// **'英文界面与演示回复'**
  String get languageEnglish;

  /// No description provided for @languageSaved.
  ///
  /// In zh, this message translates to:
  /// **'语言已保存；成员、设备与记录已保留'**
  String get languageSaved;

  /// No description provided for @languageStorageFailed.
  ///
  /// In zh, this message translates to:
  /// **'语言已切换，但浏览器未允许保存偏好'**
  String get languageStorageFailed;

  /// No description provided for @stage6Label.
  ///
  /// In zh, this message translates to:
  /// **'Stage 6 HTML · 待视觉验收'**
  String get stage6Label;

  /// No description provided for @oldApk.
  ///
  /// In zh, this message translates to:
  /// **'下载上一版 APK · Stage 5 · 0.5.3+19'**
  String get oldApk;

  /// No description provided for @cancel.
  ///
  /// In zh, this message translates to:
  /// **'取消'**
  String get cancel;

  /// No description provided for @clear.
  ///
  /// In zh, this message translates to:
  /// **'清空'**
  String get clear;

  /// No description provided for @languageToggle.
  ///
  /// In zh, this message translates to:
  /// **'切换到 English'**
  String get languageToggle;

  /// No description provided for @reportNote.
  ///
  /// In zh, this message translates to:
  /// **'HTML 报告原型可通过浏览器打印 / 另存为 PDF；当前 APK 仍为上一版 Stage 5，Stage 6 的 Flutter 国际化待本轮 HTML 确认后迁移。'**
  String get reportNote;

  /// No description provided for @stage6Note.
  ///
  /// In zh, this message translates to:
  /// **'Stage 6 HTML 原型。Mock 助手与双语开发检查完成后，等待本轮 HTML / Design System 确认，再迁移 Flutter。'**
  String get stage6Note;

  /// No description provided for @screenText453efefcf8c0.
  ///
  /// In zh, this message translates to:
  /// **'已演示'**
  String get screenText453efefcf8c0;

  /// No description provided for @screenText09009133d86c.
  ///
  /// In zh, this message translates to:
  /// **'播放分析动画'**
  String get screenText09009133d86c;

  /// No description provided for @screenText08378717bb2e.
  ///
  /// In zh, this message translates to:
  /// **'分析动画中…'**
  String get screenText08378717bb2e;

  /// No description provided for @screenTextf8b953570a34.
  ///
  /// In zh, this message translates to:
  /// **'查看检测结果'**
  String get screenTextf8b953570a34;

  /// No description provided for @screenText51a75f4634df.
  ///
  /// In zh, this message translates to:
  /// **'一'**
  String get screenText51a75f4634df;

  /// No description provided for @screenText084b42f6e95e.
  ///
  /// In zh, this message translates to:
  /// **'二'**
  String get screenText084b42f6e95e;

  /// No description provided for @screenTexta4c3313deb18.
  ///
  /// In zh, this message translates to:
  /// **'三'**
  String get screenTexta4c3313deb18;

  /// No description provided for @screenText754a9d5828d5.
  ///
  /// In zh, this message translates to:
  /// **'四'**
  String get screenText754a9d5828d5;

  /// No description provided for @screenTextc9b87f516a38.
  ///
  /// In zh, this message translates to:
  /// **'五'**
  String get screenTextc9b87f516a38;

  /// No description provided for @screenTextde07b5383874.
  ///
  /// In zh, this message translates to:
  /// **'六'**
  String get screenTextde07b5383874;

  /// No description provided for @screenText85217f7aff77.
  ///
  /// In zh, this message translates to:
  /// **'日'**
  String get screenText85217f7aff77;

  /// No description provided for @screenText9aa64abc364a.
  ///
  /// In zh, this message translates to:
  /// **'轻'**
  String get screenText9aa64abc364a;

  /// No description provided for @screenTexta567bdaa1136.
  ///
  /// In zh, this message translates to:
  /// **'中'**
  String get screenTexta567bdaa1136;

  /// No description provided for @screenTextb1c27820fec2.
  ///
  /// In zh, this message translates to:
  /// **'高'**
  String get screenTextb1c27820fec2;

  /// No description provided for @screenTextb70bb4acc048.
  ///
  /// In zh, this message translates to:
  /// **'我'**
  String get screenTextb70bb4acc048;

  /// No description provided for @screenText36e0911f0323.
  ///
  /// In zh, this message translates to:
  /// **'保存选择'**
  String get screenText36e0911f0323;

  /// No description provided for @screenText03d17cf37eba.
  ///
  /// In zh, this message translates to:
  /// **'切换界面语言'**
  String get screenText03d17cf37eba;

  /// No description provided for @screenTexte590e84f23a5.
  ///
  /// In zh, this message translates to:
  /// **'当前步骤'**
  String get screenTexte590e84f23a5;

  /// No description provided for @screenText58defefa065d.
  ///
  /// In zh, this message translates to:
  /// **'待演示'**
  String get screenText58defefa065d;

  /// No description provided for @screenTexta53760e8d549.
  ///
  /// In zh, this message translates to:
  /// **'继续演示'**
  String get screenTexta53760e8d549;

  /// No description provided for @screenTexteab9cf58dd17.
  ///
  /// In zh, this message translates to:
  /// **'Demo / 演示数据 · 本流程不采集照片、不筛选真实帧、不调用 AI。重新开始或切换成员会丢弃未保存草稿。'**
  String get screenTexteab9cf58dd17;

  /// No description provided for @screenText2a340dfaa1dc.
  ///
  /// In zh, this message translates to:
  /// **'Stage 6 HTML · 牙齿 3D 集成 · 完整平台原型 · Demo / 演示数据。HTML / CSS / 原生 JavaScript 页面与本地 3D 模块。真实牙刷 GLB + 原生 WebGL；恒牙使用本地 DentalVista 单文件 HTML + __lite 教学模型，乳牙使用约3岁完整乳牙列教学模型，混合牙列暂不支持。未接后端、真实登录、硬件、图像识别或 AI 服务。'**
  String get screenText2a340dfaa1dc;

  /// No description provided for @screenTextf4f16d00806f.
  ///
  /// In zh, this message translates to:
  /// **'当前版本 '**
  String get screenTextf4f16d00806f;

  /// No description provided for @screenTextf2e31d7d5aa8.
  ///
  /// In zh, this message translates to:
  /// **'本轮原型与 Design System 待用户视觉验收；所有业务交互均为演示。'**
  String get screenTextf2e31d7d5aa8;

  /// No description provided for @screenTextf66b005d419b.
  ///
  /// In zh, this message translates to:
  /// **'AI 护牙精灵'**
  String get screenTextf66b005d419b;

  /// No description provided for @screenTextb8e9359dc42a.
  ///
  /// In zh, this message translates to:
  /// **'让每一次微笑，都被好好照顾'**
  String get screenTextb8e9359dc42a;

  /// No description provided for @screenText69d2841e286d.
  ///
  /// In zh, this message translates to:
  /// **'Demo / 演示数据'**
  String get screenText69d2841e286d;

  /// No description provided for @screenText9b69141a5d8e.
  ///
  /// In zh, this message translates to:
  /// **'启动与语言选择'**
  String get screenText9b69141a5d8e;

  /// No description provided for @screenTextd6f5bfc2acd8.
  ///
  /// In zh, this message translates to:
  /// **'演示登录'**
  String get screenTextd6f5bfc2acd8;

  /// No description provided for @screenText203c08e0d44a.
  ///
  /// In zh, this message translates to:
  /// **'首页'**
  String get screenText203c08e0d44a;

  /// No description provided for @screenTextf16b8271a7a7.
  ///
  /// In zh, this message translates to:
  /// **'牙齿健康'**
  String get screenTextf16b8271a7a7;

  /// No description provided for @screenText94b7d217fabd.
  ///
  /// In zh, this message translates to:
  /// **'健康档案'**
  String get screenText94b7d217fabd;

  /// No description provided for @screenText4cd8573c8d5a.
  ///
  /// In zh, this message translates to:
  /// **'单次检测详情'**
  String get screenText4cd8573c8d5a;

  /// No description provided for @screenText95b0287904cc.
  ///
  /// In zh, this message translates to:
  /// **'趋势分析'**
  String get screenText95b0287904cc;

  /// No description provided for @screenText7e708dd49f0a.
  ///
  /// In zh, this message translates to:
  /// **'设备管理'**
  String get screenText7e708dd49f0a;

  /// No description provided for @screenText1e624e211995.
  ///
  /// In zh, this message translates to:
  /// **'牙刷详情'**
  String get screenText1e624e211995;

  /// No description provided for @screenText8e013ca044e1.
  ///
  /// In zh, this message translates to:
  /// **'刷牙过程'**
  String get screenText8e013ca044e1;

  /// No description provided for @screenTextfdf6d4c27c9c.
  ///
  /// In zh, this message translates to:
  /// **'检测过程'**
  String get screenTextfdf6d4c27c9c;

  /// No description provided for @screenTexta63cd6a7f26f.
  ///
  /// In zh, this message translates to:
  /// **'检测结果'**
  String get screenTexta63cd6a7f26f;

  /// No description provided for @screenTexta0a9de3be45e.
  ///
  /// In zh, this message translates to:
  /// **'AI 口腔助手'**
  String get screenTexta0a9de3be45e;

  /// No description provided for @screenTextb88ea98cb1f7.
  ///
  /// In zh, this message translates to:
  /// **'口腔助手'**
  String get screenTextb88ea98cb1f7;

  /// No description provided for @screenText7f1d9dd04cd1.
  ///
  /// In zh, this message translates to:
  /// **'我的'**
  String get screenText7f1d9dd04cd1;

  /// No description provided for @screenText885d75c757df.
  ///
  /// In zh, this message translates to:
  /// **'家庭成员'**
  String get screenText885d75c757df;

  /// No description provided for @screenTextb054335218b9.
  ///
  /// In zh, this message translates to:
  /// **'语言设置'**
  String get screenTextb054335218b9;

  /// No description provided for @screenText285cc204db6f.
  ///
  /// In zh, this message translates to:
  /// **'PDF 健康报告预览'**
  String get screenText285cc204db6f;

  /// No description provided for @screenText9bae68040509.
  ///
  /// In zh, this message translates to:
  /// **'主导航'**
  String get screenText9bae68040509;

  /// No description provided for @screenText6bb29f763d65.
  ///
  /// In zh, this message translates to:
  /// **'手机主导航'**
  String get screenText6bb29f763d65;

  /// No description provided for @screenText0397e92f76df.
  ///
  /// In zh, this message translates to:
  /// **'我的护理空间'**
  String get screenText0397e92f76df;

  /// No description provided for @screenTextfe27c184bde4.
  ///
  /// In zh, this message translates to:
  /// **'每天一点，认真呵护'**
  String get screenTextfe27c184bde4;

  /// No description provided for @screenTextc37c51897fe2.
  ///
  /// In zh, this message translates to:
  /// **'这里的每一份记录，都是演示数据。'**
  String get screenTextc37c51897fe2;

  /// No description provided for @screenText8e88f5d5662e.
  ///
  /// In zh, this message translates to:
  /// **'仅供参考，不替代专业牙医检查'**
  String get screenText8e88f5d5662e;

  /// No description provided for @screenText75f0a57ff5ea.
  ///
  /// In zh, this message translates to:
  /// **'查看演示提醒'**
  String get screenText75f0a57ff5ea;

  /// No description provided for @screenTextb18a6c74e00c.
  ///
  /// In zh, this message translates to:
  /// **'切换家庭成员，当前'**
  String get screenTextb18a6c74e00c;

  /// No description provided for @screenText6e95909c646d.
  ///
  /// In zh, this message translates to:
  /// **'，微笑从今天开始'**
  String get screenText6e95909c646d;

  /// No description provided for @screenText376517274728.
  ///
  /// In zh, this message translates to:
  /// **'2026 年 12 月 3 日 · 星期四'**
  String get screenText376517274728;

  /// No description provided for @screenText98f133ce509b.
  ///
  /// In zh, this message translates to:
  /// **'日常护理伙伴'**
  String get screenText98f133ce509b;

  /// No description provided for @screenText598da4dc2d27.
  ///
  /// In zh, this message translates to:
  /// **'我的 AI 智能牙刷'**
  String get screenText598da4dc2d27;

  /// No description provided for @screenTextc46d0e39bf6e.
  ///
  /// In zh, this message translates to:
  /// **'模拟已连接'**
  String get screenTextc46d0e39bf6e;

  /// No description provided for @screenTextcf49cdb1cf00.
  ///
  /// In zh, this message translates to:
  /// **'模拟未连接'**
  String get screenTextcf49cdb1cf00;

  /// No description provided for @screenText1115501ff986.
  ///
  /// In zh, this message translates to:
  /// **'概念整机'**
  String get screenText1115501ff986;

  /// No description provided for @screenText4b2366ea2575.
  ///
  /// In zh, this message translates to:
  /// **'给每一次微笑，多一点照顾。'**
  String get screenText4b2366ea2575;

  /// No description provided for @screenTextc0eddaedb7bf.
  ///
  /// In zh, this message translates to:
  /// **'连接、电量与护理记录均为 Demo / 演示数据'**
  String get screenTextc0eddaedb7bf;

  /// No description provided for @screenTexte16d51ff8ce6.
  ///
  /// In zh, this message translates to:
  /// **'今天，也认真照顾自己'**
  String get screenTexte16d51ff8ce6;

  /// No description provided for @screenText2bb82de3a4d6.
  ///
  /// In zh, this message translates to:
  /// **'两分钟的日常，从一个小习惯开始。'**
  String get screenText2bb82de3a4d6;

  /// No description provided for @screenText0edf16c23520.
  ///
  /// In zh, this message translates to:
  /// **'开始刷牙'**
  String get screenText0edf16c23520;

  /// No description provided for @screenTextf58c77313de4.
  ///
  /// In zh, this message translates to:
  /// **'牙菌斑检测'**
  String get screenTextf58c77313de4;

  /// No description provided for @screenText6c08f42d5c5d.
  ///
  /// In zh, this message translates to:
  /// **'今日刷牙'**
  String get screenText6c08f42d5c5d;

  /// No description provided for @screenText106fead71d58.
  ///
  /// In zh, this message translates to:
  /// **'目标 2 次'**
  String get screenText106fead71d58;

  /// No description provided for @screenTexte6619c819af3.
  ///
  /// In zh, this message translates to:
  /// **'/ 2 次'**
  String get screenTexte6619c819af3;

  /// No description provided for @screenTextcedb624ca13d.
  ///
  /// In zh, this message translates to:
  /// **'早晨已完成，晚间继续加油'**
  String get screenTextcedb624ca13d;

  /// No description provided for @screenText3f6c3947fee7.
  ///
  /// In zh, this message translates to:
  /// **'今天的护理，从现在开始'**
  String get screenText3f6c3947fee7;

  /// No description provided for @screenText13dae241b5f8.
  ///
  /// In zh, this message translates to:
  /// **'今日进度'**
  String get screenText13dae241b5f8;

  /// No description provided for @screenText76704dbe9b64.
  ///
  /// In zh, this message translates to:
  /// **'本周刷牙趋势'**
  String get screenText76704dbe9b64;

  /// No description provided for @screenTextc5d064a73d27.
  ///
  /// In zh, this message translates to:
  /// **'达标 '**
  String get screenTextc5d064a73d27;

  /// No description provided for @screenText4ce3054e7c4d.
  ///
  /// In zh, this message translates to:
  /// **' 天'**
  String get screenText4ce3054e7c4d;

  /// No description provided for @screenText7238841788e9.
  ///
  /// In zh, this message translates to:
  /// **'每天 2 次 · Demo'**
  String get screenText7238841788e9;

  /// No description provided for @screenTexte9611912b35f.
  ///
  /// In zh, this message translates to:
  /// **'空白为无记录 / 尚未到来'**
  String get screenTexte9611912b35f;

  /// No description provided for @screenText452bbe4638e4.
  ///
  /// In zh, this message translates to:
  /// **'最近菌斑摘要'**
  String get screenText452bbe4638e4;

  /// No description provided for @screenText979a332955c8.
  ///
  /// In zh, this message translates to:
  /// **'详情'**
  String get screenText979a332955c8;

  /// No description provided for @screenText0cbed14ebafd.
  ///
  /// In zh, this message translates to:
  /// **'牙位已检测'**
  String get screenText0cbed14ebafd;

  /// No description provided for @screenText61884a2d5d2d.
  ///
  /// In zh, this message translates to:
  /// **'尚无演示检测记录'**
  String get screenText61884a2d5d2d;

  /// No description provided for @screenTexta244c1b6f5bd.
  ///
  /// In zh, this message translates to:
  /// **'已检测牙位均值'**
  String get screenTexta244c1b6f5bd;

  /// No description provided for @screenText7ea6e454433b.
  ///
  /// In zh, this message translates to:
  /// **'未检测不代表 0% 或健康'**
  String get screenText7ea6e454433b;

  /// No description provided for @screenText21bdd79099d2.
  ///
  /// In zh, this message translates to:
  /// **'看看每一颗牙的状态'**
  String get screenText21bdd79099d2;

  /// No description provided for @screenTexte1c98c0fbd0d.
  ///
  /// In zh, this message translates to:
  /// **'聊一聊日常护理'**
  String get screenTexte1c98c0fbd0d;

  /// No description provided for @screenText6579cdca3bb2.
  ///
  /// In zh, this message translates to:
  /// **'家庭关怀'**
  String get screenText6579cdca3bb2;

  /// No description provided for @screenText2cef8b5d379b.
  ///
  /// In zh, this message translates to:
  /// **'切换成员，分别查看'**
  String get screenText2cef8b5d379b;

  /// No description provided for @screenText5ef366af164c.
  ///
  /// In zh, this message translates to:
  /// **'当前刷牙模式'**
  String get screenText5ef366af164c;

  /// No description provided for @screenText776b17fc9c59.
  ///
  /// In zh, this message translates to:
  /// **'日常清洁'**
  String get screenText776b17fc9c59;

  /// No description provided for @screenText7e2928bf26f6.
  ///
  /// In zh, this message translates to:
  /// **'轻柔呵护'**
  String get screenText7e2928bf26f6;

  /// No description provided for @screenText2b62815be316.
  ///
  /// In zh, this message translates to:
  /// **'牙龈护理'**
  String get screenText2b62815be316;

  /// No description provided for @screenText5af369e280f9.
  ///
  /// In zh, this message translates to:
  /// **'中档强度 · 2 分钟演示计时'**
  String get screenText5af369e280f9;

  /// No description provided for @screenTextc5e8fe3d1aed.
  ///
  /// In zh, this message translates to:
  /// **'切换模式'**
  String get screenTextc5e8fe3d1aed;

  /// No description provided for @screenTextc3ec77ed9973.
  ///
  /// In zh, this message translates to:
  /// **'早晚刷牙日记'**
  String get screenTextc3ec77ed9973;

  /// No description provided for @screenText5c55a67935af.
  ///
  /// In zh, this message translates to:
  /// **'全部'**
  String get screenText5c55a67935af;

  /// No description provided for @screenText119af509ad07.
  ///
  /// In zh, this message translates to:
  /// **'早晨'**
  String get screenText119af509ad07;

  /// No description provided for @screenText9247ceaa21f8.
  ///
  /// In zh, this message translates to:
  /// **'晚间'**
  String get screenText9247ceaa21f8;

  /// No description provided for @screenTextf28461bb49c8.
  ///
  /// In zh, this message translates to:
  /// **'已完成'**
  String get screenTextf28461bb49c8;

  /// No description provided for @screenText7f750504c5ba.
  ///
  /// In zh, this message translates to:
  /// **'待完成'**
  String get screenText7f750504c5ba;

  /// No description provided for @screenText6c4c58df03dd.
  ///
  /// In zh, this message translates to:
  /// **'尚未记录'**
  String get screenText6c4c58df03dd;

  /// No description provided for @screenText919c29a91f32.
  ///
  /// In zh, this message translates to:
  /// **'展开最近使用'**
  String get screenText919c29a91f32;

  /// No description provided for @screenText64a7f4be9702.
  ///
  /// In zh, this message translates to:
  /// **'暂无使用记录'**
  String get screenText64a7f4be9702;

  /// No description provided for @screenTexta6fa3ad64a64.
  ///
  /// In zh, this message translates to:
  /// **'刷头更换提醒'**
  String get screenTexta6fa3ad64a64;

  /// No description provided for @screenTextbb6d995724f4.
  ///
  /// In zh, this message translates to:
  /// **'管理'**
  String get screenTextbb6d995724f4;

  /// No description provided for @screenTextacb3352a9fd3.
  ///
  /// In zh, this message translates to:
  /// **'已使用 32 天'**
  String get screenTextacb3352a9fd3;

  /// No description provided for @screenTexte84a5d2ec188.
  ///
  /// In zh, this message translates to:
  /// **'剩余 58 天'**
  String get screenTexte84a5d2ec188;

  /// No description provided for @screenTextf55c67f13dfa.
  ///
  /// In zh, this message translates to:
  /// **'按 90 天周期演示 · 请结合实际磨损'**
  String get screenTextf55c67f13dfa;

  /// No description provided for @screenText85f50a87fe52.
  ///
  /// In zh, this message translates to:
  /// **'正在加载本地真实 3D 模型…'**
  String get screenText85f50a87fe52;

  /// No description provided for @screenText1e4f34061014.
  ///
  /// In zh, this message translates to:
  /// **'首次加载约 77 MB'**
  String get screenText1e4f34061014;

  /// No description provided for @screenTextbcd28be885c8.
  ///
  /// In zh, this message translates to:
  /// **'牙刷三维模型，拖动旋转，滚轮或双指缩放，双击或双点复位，方向键旋转、加减号缩放、Home复位'**
  String get screenTextbcd28be885c8;

  /// No description provided for @screenText37fda5b1b854.
  ///
  /// In zh, this message translates to:
  /// **'牙刷 3D 模型暂时无法显示'**
  String get screenText37fda5b1b854;

  /// No description provided for @screenTextda600c730ae6.
  ///
  /// In zh, this message translates to:
  /// **'请检查浏览器图形支持后重试。'**
  String get screenTextda600c730ae6;

  /// No description provided for @screenText85d0bff0c841.
  ///
  /// In zh, this message translates to:
  /// **'页面其他演示功能仍可使用。'**
  String get screenText85d0bff0c841;

  /// No description provided for @screenText9aaf4f77e07f.
  ///
  /// In zh, this message translates to:
  /// **'演示趋势：'**
  String get screenText9aaf4f77e07f;

  /// No description provided for @screenTextab9ba6d10394.
  ///
  /// In zh, this message translates to:
  /// **'无数据'**
  String get screenTextab9ba6d10394;

  /// No description provided for @screenTextddba9bd90615.
  ///
  /// In zh, this message translates to:
  /// **'显示范围'**
  String get screenTextddba9bd90615;

  /// No description provided for @screenTextd655b9e861da.
  ///
  /// In zh, this message translates to:
  /// **'三维模型显示范围'**
  String get screenTextd655b9e861da;

  /// No description provided for @screenText3b6077b7a1f1.
  ///
  /// In zh, this message translates to:
  /// **'全口'**
  String get screenText3b6077b7a1f1;

  /// No description provided for @screenText7365651d8f14.
  ///
  /// In zh, this message translates to:
  /// **'上颌'**
  String get screenText7365651d8f14;

  /// No description provided for @screenText1fdf4c072f46.
  ///
  /// In zh, this message translates to:
  /// **'下颌'**
  String get screenText1fdf4c072f46;

  /// No description provided for @screenText3987df9f9906.
  ///
  /// In zh, this message translates to:
  /// **'前牙'**
  String get screenText3987df9f9906;

  /// No description provided for @screenText56267d7a3358.
  ///
  /// In zh, this message translates to:
  /// **'后牙'**
  String get screenText56267d7a3358;

  /// No description provided for @screenTexta0873110ac96.
  ///
  /// In zh, this message translates to:
  /// **'乳牙教学模型'**
  String get screenTexta0873110ac96;

  /// No description provided for @screenText5c4f4986562d.
  ///
  /// In zh, this message translates to:
  /// **'恒牙教学模型'**
  String get screenText5c4f4986562d;

  /// No description provided for @screenTextf6eebda700e5.
  ///
  /// In zh, this message translates to:
  /// **'正在载入真实牙齿与牙龈模型…'**
  String get screenTextf6eebda700e5;

  /// No description provided for @screenTextb0fe2a90aa51.
  ///
  /// In zh, this message translates to:
  /// **'复位视角'**
  String get screenTextb0fe2a90aa51;

  /// No description provided for @screenText838538801ceb.
  ///
  /// In zh, this message translates to:
  /// **'张口示意'**
  String get screenText838538801ceb;

  /// No description provided for @screenText1cc70125ead2.
  ///
  /// In zh, this message translates to:
  /// **'张口程度'**
  String get screenText1cc70125ead2;

  /// No description provided for @screenText5ac049d898a1.
  ///
  /// In zh, this message translates to:
  /// **'截图预览'**
  String get screenText5ac049d898a1;

  /// No description provided for @screenText6da56f160b45.
  ///
  /// In zh, this message translates to:
  /// **'清除当前显示'**
  String get screenText6da56f160b45;

  /// No description provided for @screenTextd6240c5f7436.
  ///
  /// In zh, this message translates to:
  /// **'恢复记录'**
  String get screenTextd6240c5f7436;

  /// No description provided for @screenText5bad2de7adfc.
  ///
  /// In zh, this message translates to:
  /// **'适应尺寸'**
  String get screenText5bad2de7adfc;

  /// No description provided for @screenTextae2581d4cfc7.
  ///
  /// In zh, this message translates to:
  /// **'查看截图'**
  String get screenTextae2581d4cfc7;

  /// No description provided for @screenTextc81c5c62a4d8.
  ///
  /// In zh, this message translates to:
  /// **'乳牙教学示意 20 颗'**
  String get screenTextc81c5c62a4d8;

  /// No description provided for @screenText7028fb37ae92.
  ///
  /// In zh, this message translates to:
  /// **'成人恒牙教学示意 32 颗'**
  String get screenText7028fb37ae92;

  /// No description provided for @screenTexta360d6db716d.
  ///
  /// In zh, this message translates to:
  /// **'成人恒牙 32 颗'**
  String get screenTexta360d6db716d;

  /// No description provided for @screenTexta38e5e9ce378.
  ///
  /// In zh, this message translates to:
  /// **'紫红 / 有菌斑'**
  String get screenTexta38e5e9ce378;

  /// No description provided for @screenTextb13481243052.
  ///
  /// In zh, this message translates to:
  /// **'已检测 0%'**
  String get screenTextb13481243052;

  /// No description provided for @screenTextd0b1628e2a92.
  ///
  /// In zh, this message translates to:
  /// **'选择牙位查看详情'**
  String get screenTextd0b1628e2a92;

  /// No description provided for @screenText3acaa83343cf.
  ///
  /// In zh, this message translates to:
  /// **'未检测'**
  String get screenText3acaa83343cf;

  /// No description provided for @screenTextde8bcce39a89.
  ///
  /// In zh, this message translates to:
  /// **'演示菌斑'**
  String get screenTextde8bcce39a89;

  /// No description provided for @screenText20e15160d681.
  ///
  /// In zh, this message translates to:
  /// **'护牙小伙伴 · Demo'**
  String get screenText20e15160d681;

  /// No description provided for @screenText16b835abe665.
  ///
  /// In zh, this message translates to:
  /// **'友善的紫红菌斑提示伙伴'**
  String get screenText16b835abe665;

  /// No description provided for @screenText79c3c8c8081b.
  ///
  /// In zh, this message translates to:
  /// **'还没有记录，我们先认识每颗牙吧。'**
  String get screenText79c3c8c8081b;

  /// No description provided for @screenTextf1a16c2e4da2.
  ///
  /// In zh, this message translates to:
  /// **'这份演示记录没有发现菌斑，继续保持小习惯吧。'**
  String get screenTextf1a16c2e4da2;

  /// No description provided for @screenText58fc5908d002.
  ///
  /// In zh, this message translates to:
  /// **'一起看看 '**
  String get screenText58fc5908d002;

  /// No description provided for @screenText5373ef063b94.
  ///
  /// In zh, this message translates to:
  /// **' 牙位吧！演示菌斑 '**
  String get screenText5373ef063b94;

  /// No description provided for @screenTextc24374531891.
  ///
  /// In zh, this message translates to:
  /// **'有较多小斑块'**
  String get screenTextc24374531891;

  /// No description provided for @screenText210a6394e9c0.
  ///
  /// In zh, this message translates to:
  /// **'有一些小斑块'**
  String get screenText210a6394e9c0;

  /// No description provided for @screenTextec70bdd3412d.
  ///
  /// In zh, this message translates to:
  /// **'有少量小斑块'**
  String get screenTextec70bdd3412d;

  /// No description provided for @screenText02b3119c5bc6.
  ///
  /// In zh, this message translates to:
  /// **'关注程度仅为演示分档，不是诊断。乳牙为约3岁完整乳牙列教学示意。'**
  String get screenText02b3119c5bc6;

  /// No description provided for @screenText1a2156c64b14.
  ///
  /// In zh, this message translates to:
  /// **'每一颗牙，都值得关心'**
  String get screenText1a2156c64b14;

  /// No description provided for @screenText449e44ad9f13.
  ///
  /// In zh, this message translates to:
  /// **'乳牙'**
  String get screenText449e44ad9f13;

  /// No description provided for @screenText278d53f7ac88.
  ///
  /// In zh, this message translates to:
  /// **'恒牙'**
  String get screenText278d53f7ac88;

  /// No description provided for @screenText65c83dfb4727.
  ///
  /// In zh, this message translates to:
  /// **'示意'**
  String get screenText65c83dfb4727;

  /// No description provided for @screenText46ca86da52b3.
  ///
  /// In zh, this message translates to:
  /// **'暂无记录'**
  String get screenText46ca86da52b3;

  /// No description provided for @screenText1d98c9de027d.
  ///
  /// In zh, this message translates to:
  /// **'返回档案'**
  String get screenText1d98c9de027d;

  /// No description provided for @screenText06bd4d577c89.
  ///
  /// In zh, this message translates to:
  /// **'牙菌斑分布示意'**
  String get screenText06bd4d577c89;

  /// No description provided for @screenText608befad9e56.
  ///
  /// In zh, this message translates to:
  /// **'部分牙位演示'**
  String get screenText608befad9e56;

  /// No description provided for @screenTextc33aa2a31d36.
  ///
  /// In zh, this message translates to:
  /// **'全牙检测演示'**
  String get screenTextc33aa2a31d36;

  /// No description provided for @screenText72951885e5b5.
  ///
  /// In zh, this message translates to:
  /// **'模型外观演示'**
  String get screenText72951885e5b5;

  /// No description provided for @screenText1d8a7190bf0b.
  ///
  /// In zh, this message translates to:
  /// **'按年龄自动展示'**
  String get screenText1d8a7190bf0b;

  /// No description provided for @screenText485e93f102d9.
  ///
  /// In zh, this message translates to:
  /// **'乳牙教学示意（约3岁完整乳牙列）。暂不支持混合牙列；不代表个人实际牙齿状态。'**
  String get screenText485e93f102d9;

  /// No description provided for @screenText89396cec0d3e.
  ///
  /// In zh, this message translates to:
  /// **'6–12岁可能处于混合牙列。当前按年龄选择教学模型，不代表实际牙列；暂不支持混合牙列。'**
  String get screenText89396cec0d3e;

  /// No description provided for @screenText5bac58cf9371.
  ///
  /// In zh, this message translates to:
  /// **'教学示意，不用于临床诊断或治疗。'**
  String get screenText5bac58cf9371;

  /// No description provided for @screenText614c24b1d97e.
  ///
  /// In zh, this message translates to:
  /// **'模型来源与许可'**
  String get screenText614c24b1d97e;

  /// No description provided for @screenTextf6d319161275.
  ///
  /// In zh, this message translates to:
  /// **'拖动旋转 · 缩放与张口 · 点选牙齿查看详情'**
  String get screenTextf6d319161275;

  /// No description provided for @screenTextd3c4b4e0bc61.
  ///
  /// In zh, this message translates to:
  /// **'已接入当前牙列单文件教学模型。请以牙位详情确认检测状态；未检测项不计入均值，正常齿色不代表已检测。紫红 #a32178 为牙冠局部 Shader 模拟斑块，100% 参数仍可能保留白色牙尖，不是实测面积。'**
  String get screenTextd3c4b4e0bc61;

  /// No description provided for @screenTextbbf87bf7c565.
  ///
  /// In zh, this message translates to:
  /// **'此成员暂无检测记录；模型仅展示正常外观，不表示已检测或覆盖率为 0%。'**
  String get screenTextbbf87bf7c565;

  /// No description provided for @screenTextf8300dfb0bc5.
  ///
  /// In zh, this message translates to:
  /// **'成人与儿童保留相同的紫红菌斑；儿童另有同数据提示伙伴。'**
  String get screenTextf8300dfb0bc5;

  /// No description provided for @screenTexted122a4d032e.
  ///
  /// In zh, this message translates to:
  /// **'这一次的护理摘要'**
  String get screenTexted122a4d032e;

  /// No description provided for @screenText24ed08ae526d.
  ///
  /// In zh, this message translates to:
  /// **'已检测 / 模板牙位'**
  String get screenText24ed08ae526d;

  /// No description provided for @screenText524cf58a080d.
  ///
  /// In zh, this message translates to:
  /// **'发现演示菌斑牙位'**
  String get screenText524cf58a080d;

  /// No description provided for @screenText9f48e279e6d4.
  ///
  /// In zh, this message translates to:
  /// **'未检测牙位'**
  String get screenText9f48e279e6d4;

  /// No description provided for @screenTextc157c7531676.
  ///
  /// In zh, this message translates to:
  /// **'暂无记录牙位'**
  String get screenTextc157c7531676;

  /// No description provided for @screenTextd0896f427d81.
  ///
  /// In zh, this message translates to:
  /// **'均值 = 已检测牙位覆盖率算术平均；未检测项不计入分母。不是全口真实面积覆盖率。'**
  String get screenTextd0896f427d81;

  /// No description provided for @screenText66d0d1a3e542.
  ///
  /// In zh, this message translates to:
  /// **'下一步，轻松一点'**
  String get screenText66d0d1a3e542;

  /// No description provided for @screenText80665646f47f.
  ///
  /// In zh, this message translates to:
  /// **'查看紫红色牙位，了解局部演示数据。'**
  String get screenText80665646f47f;

  /// No description provided for @screenText0a2e32154132.
  ///
  /// In zh, this message translates to:
  /// **'尚无记录，可以先体验演示检测流程。'**
  String get screenText0a2e32154132;

  /// No description provided for @screenText7a99dad2a9d0.
  ///
  /// In zh, this message translates to:
  /// **'体验一次检测'**
  String get screenText7a99dad2a9d0;

  /// No description provided for @screenTextde9db0800da9.
  ///
  /// In zh, this message translates to:
  /// **'上牙定位 → 翻转 → 下牙定位'**
  String get screenTextde9db0800da9;

  /// No description provided for @screenText10d823617b0a.
  ///
  /// In zh, this message translates to:
  /// **'咨询口腔助手'**
  String get screenText10d823617b0a;

  /// No description provided for @screenTextaff117bc43f8.
  ///
  /// In zh, this message translates to:
  /// **'固定话术演示，非真实 AI'**
  String get screenTextaff117bc43f8;

  /// No description provided for @screenText5790a2b21925.
  ///
  /// In zh, this message translates to:
  /// **'查看变化趋势'**
  String get screenText5790a2b21925;

  /// No description provided for @screenText11237d26f492.
  ///
  /// In zh, this message translates to:
  /// **'只比较已记录的样本'**
  String get screenText11237d26f492;

  /// No description provided for @screenTextc61578f176a8.
  ///
  /// In zh, this message translates to:
  /// **'牙菌斑覆盖率不是龋齿、牙周炎等疾病诊断。未检测不能解释为未发现菌斑。仅供参考，不替代专业牙医检查。'**
  String get screenTextc61578f176a8;

  /// No description provided for @screenText89e168040ac9.
  ///
  /// In zh, this message translates to:
  /// **'让设备，成为护理伙伴'**
  String get screenText89e168040ac9;

  /// No description provided for @screenText142bda81d398.
  ///
  /// In zh, this message translates to:
  /// **'连接状态、电量与设备操作均为演示'**
  String get screenText142bda81d398;

  /// No description provided for @screenTextb13e5ff44462.
  ///
  /// In zh, this message translates to:
  /// **'返回设备'**
  String get screenTextb13e5ff44462;

  /// No description provided for @screenTextf186e97e5da6.
  ///
  /// In zh, this message translates to:
  /// **'U 形刷头 / 深色手柄 · 家庭演示设备 · 型号 V6-Demo'**
  String get screenTextf186e97e5da6;

  /// No description provided for @screenText043ca4ce32a7.
  ///
  /// In zh, this message translates to:
  /// **'演示电量'**
  String get screenText043ca4ce32a7;

  /// No description provided for @screenText756f8f583fd0.
  ///
  /// In zh, this message translates to:
  /// **'刷头已用'**
  String get screenText756f8f583fd0;

  /// No description provided for @screenTextac1dcdbdc124.
  ///
  /// In zh, this message translates to:
  /// **'演示剩余周期'**
  String get screenTextac1dcdbdc124;

  /// No description provided for @screenTextb949067fd473.
  ///
  /// In zh, this message translates to:
  /// **'模拟断开连接'**
  String get screenTextb949067fd473;

  /// No description provided for @screenTextfba099eb816f.
  ///
  /// In zh, this message translates to:
  /// **'模拟连接'**
  String get screenTextfba099eb816f;

  /// No description provided for @screenTexta52f40fb0eca.
  ///
  /// In zh, this message translates to:
  /// **'查看牙刷详情'**
  String get screenTexta52f40fb0eca;

  /// No description provided for @screenText21c4908f0697.
  ///
  /// In zh, this message translates to:
  /// **'设备设置'**
  String get screenText21c4908f0697;

  /// No description provided for @screenTextdeb50a139314.
  ///
  /// In zh, this message translates to:
  /// **'刷牙模式'**
  String get screenTextdeb50a139314;

  /// No description provided for @screenText653b60e62232.
  ///
  /// In zh, this message translates to:
  /// **'设备为共用演示，记录按成员区分'**
  String get screenText653b60e62232;

  /// No description provided for @screenTextebd5fd5e98fc.
  ///
  /// In zh, this message translates to:
  /// **'刷头更换记录'**
  String get screenTextebd5fd5e98fc;

  /// No description provided for @screenText62576abe4cb2.
  ///
  /// In zh, this message translates to:
  /// **'预览确认弹层，不写入真实设备'**
  String get screenText62576abe4cb2;

  /// No description provided for @screenText3acd5f680096.
  ///
  /// In zh, this message translates to:
  /// **'页面加载的是真实本地 GLB 网格。模型展示与模拟连接相互独立；此原型没有访问蓝牙、电池或硬件接口。'**
  String get screenText3acd5f680096;

  /// No description provided for @screenText784bf815c165.
  ///
  /// In zh, this message translates to:
  /// **'模拟搜索新设备'**
  String get screenText784bf815c165;

  /// No description provided for @screenText25aff3f0697c.
  ///
  /// In zh, this message translates to:
  /// **'留两分钟，好好照顾自己'**
  String get screenText25aff3f0697c;

  /// No description provided for @screenTextdd663d1ea59d.
  ///
  /// In zh, this message translates to:
  /// **'演示计时中'**
  String get screenTextdd663d1ea59d;

  /// No description provided for @screenText92ebd39bf226.
  ///
  /// In zh, this message translates to:
  /// **'准备 / 已暂停'**
  String get screenText92ebd39bf226;

  /// No description provided for @screenTextc5e0413c4cba.
  ///
  /// In zh, this message translates to:
  /// **'2 分钟演示倒计时'**
  String get screenTextc5e0413c4cba;

  /// No description provided for @screenText715cbde76873.
  ///
  /// In zh, this message translates to:
  /// **'演示清洁进度'**
  String get screenText715cbde76873;

  /// No description provided for @screenText14d844c9b7aa.
  ///
  /// In zh, this message translates to:
  /// **'进度仅按本地计时计算，不代表真实清洁效果。当前设备：V6-Demo · '**
  String get screenText14d844c9b7aa;

  /// No description provided for @screenText0d450810e15f.
  ///
  /// In zh, this message translates to:
  /// **'暂停演示'**
  String get screenText0d450810e15f;

  /// No description provided for @screenText4ea75d8aa6d5.
  ///
  /// In zh, this message translates to:
  /// **'开始 / 继续'**
  String get screenText4ea75d8aa6d5;

  /// No description provided for @screenTextf2d8a644fb95.
  ///
  /// In zh, this message translates to:
  /// **'结束并进入检测'**
  String get screenTextf2d8a644fb95;

  /// No description provided for @screenTextcb5d682bac3d.
  ///
  /// In zh, this message translates to:
  /// **'重置'**
  String get screenTextcb5d682bac3d;

  /// No description provided for @screenText347684be3df3.
  ///
  /// In zh, this message translates to:
  /// **'Demo / 演示数据 · 没有压力、姿态、清洁或硬件反馈。提前结束也可体验模拟检测。'**
  String get screenText347684be3df3;

  /// No description provided for @screenTextc9be8d441b49.
  ///
  /// In zh, this message translates to:
  /// **'模拟设备状态检查'**
  String get screenTextc9be8d441b49;

  /// No description provided for @screenText698a42ecadad.
  ///
  /// In zh, this message translates to:
  /// **'检查演示连接状态和固定电量 86%，不访问蓝牙。'**
  String get screenText698a42ecadad;

  /// No description provided for @screenText915508d0e88f.
  ///
  /// In zh, this message translates to:
  /// **'图像采集演示'**
  String get screenText915508d0e88f;

  /// No description provided for @screenText8c2c31c5e804.
  ///
  /// In zh, this message translates to:
  /// **'演示上、下牙采集顺序，不调用摄像头，不保存照片。'**
  String get screenText8c2c31c5e804;

  /// No description provided for @screenText9ac1760cbfe7.
  ///
  /// In zh, this message translates to:
  /// **'有效帧筛选演示'**
  String get screenText9ac1760cbfe7;

  /// No description provided for @screenText4cd1974f84a6.
  ///
  /// In zh, this message translates to:
  /// **'固定 Mock 样例：24 帧中选取 18 帧。不是实际图像质量评价。'**
  String get screenText4cd1974f84a6;

  /// No description provided for @screenTextec4f9a0bb671.
  ///
  /// In zh, this message translates to:
  /// **'AI 分析动画'**
  String get screenTextec4f9a0bb671;

  /// No description provided for @screenText4f7675a75b52.
  ///
  /// In zh, this message translates to:
  /// **'仅播放本地等待动画，不调用 AI 或图像识别服务。'**
  String get screenText4f7675a75b52;

  /// No description provided for @screenText2d746454b10b.
  ///
  /// In zh, this message translates to:
  /// **'加载 Mock 检测结果'**
  String get screenText2d746454b10b;

  /// No description provided for @screenTexta70be2bbca45.
  ///
  /// In zh, this message translates to:
  /// **'按当前成员教学牙列加载固定模拟模板；包含未观测和已观测 0%。'**
  String get screenTexta70be2bbca45;

  /// No description provided for @screenText842985afe1dd.
  ///
  /// In zh, this message translates to:
  /// **'展示检测结果'**
  String get screenText842985afe1dd;

  /// No description provided for @screenText42947cc6483a.
  ///
  /// In zh, this message translates to:
  /// **'Mock 草稿已生成，需在结果页点击保存才写入档案。'**
  String get screenText42947cc6483a;

  /// No description provided for @screenTexteb010075dd85.
  ///
  /// In zh, this message translates to:
  /// **'一步步，了解演示检测'**
  String get screenTexteb010075dd85;

  /// No description provided for @screenText9a7290e50c32.
  ///
  /// In zh, this message translates to:
  /// **'模拟已连接 · 86% 演示电量'**
  String get screenText9a7290e50c32;

  /// No description provided for @screenText64e41ef2b867.
  ///
  /// In zh, this message translates to:
  /// **'模拟未连接，请先模拟连接后继续'**
  String get screenText64e41ef2b867;

  /// No description provided for @screenText79e121e9aadc.
  ///
  /// In zh, this message translates to:
  /// **'正在演示…'**
  String get screenText79e121e9aadc;

  /// No description provided for @screenTextd06bc6efdd8c.
  ///
  /// In zh, this message translates to:
  /// **'查看结果'**
  String get screenTextd06bc6efdd8c;

  /// No description provided for @screenTextacfc4e74a650.
  ///
  /// In zh, this message translates to:
  /// **'下一步'**
  String get screenTextacfc4e74a650;

  /// No description provided for @screenTextcc92cb4b8980.
  ///
  /// In zh, this message translates to:
  /// **'重新开始'**
  String get screenTextcc92cb4b8980;

  /// No description provided for @screenTextcd5587e18127.
  ///
  /// In zh, this message translates to:
  /// **'取消检测'**
  String get screenTextcd5587e18127;

  /// No description provided for @screenText23dc3086a311.
  ///
  /// In zh, this message translates to:
  /// **'暂无待保存的检测结果'**
  String get screenText23dc3086a311;

  /// No description provided for @screenTextb4e629f517ed.
  ///
  /// In zh, this message translates to:
  /// **'请先完成演示检测流程'**
  String get screenTextb4e629f517ed;

  /// No description provided for @screenText0a4e11e0cde4.
  ///
  /// In zh, this message translates to:
  /// **'开始检测演示'**
  String get screenText0a4e11e0cde4;

  /// No description provided for @screenText1886bfe3d1ba.
  ///
  /// In zh, this message translates to:
  /// **'这一刻的牙齿护理摘要'**
  String get screenText1886bfe3d1ba;

  /// No description provided for @screenText33e0ad021331.
  ///
  /// In zh, this message translates to:
  /// **'同一份记录的 3D 示意'**
  String get screenText33e0ad021331;

  /// No description provided for @screenText2346895bb7f6.
  ///
  /// In zh, this message translates to:
  /// **'Shader 模拟，不代表实际牙面面积'**
  String get screenText2346895bb7f6;

  /// No description provided for @screenText1e91153f00a5.
  ///
  /// In zh, this message translates to:
  /// **'已保存到本地演示档案'**
  String get screenText1e91153f00a5;

  /// No description provided for @screenTextc9b378a9108d.
  ///
  /// In zh, this message translates to:
  /// **'Mock 结果 · 尚未保存'**
  String get screenTextc9b378a9108d;

  /// No description provided for @screenTextf3da3415aae7.
  ///
  /// In zh, this message translates to:
  /// **'牙菌斑覆盖率 · 已观测牙位算术平均'**
  String get screenTextf3da3415aae7;

  /// No description provided for @screenTexta52886c173fe.
  ///
  /// In zh, this message translates to:
  /// **'有效观测牙位数'**
  String get screenTexta52886c173fe;

  /// No description provided for @screenText106c27a45e66.
  ///
  /// In zh, this message translates to:
  /// **'未观测牙位'**
  String get screenText106c27a45e66;

  /// No description provided for @screenText884bf0e19fde.
  ///
  /// In zh, this message translates to:
  /// **'已观测 0%'**
  String get screenText884bf0e19fde;

  /// No description provided for @screenTexteb5daa08b497.
  ///
  /// In zh, this message translates to:
  /// **'整体演示分档'**
  String get screenTexteb5daa08b497;

  /// No description provided for @screenTexte7b0cafb7040.
  ///
  /// In zh, this message translates to:
  /// **'演示分档：0% 为 none；(0,12] mild；(12,24] moderate；(24,100] severe。未观测不分档、不参与均值。不是医学严重程度。'**
  String get screenTexte7b0cafb7040;

  /// No description provided for @screenText1e73ee6e4acd.
  ///
  /// In zh, this message translates to:
  /// **'记录 ID：'**
  String get screenText1e73ee6e4acd;

  /// No description provided for @screenText3dbd64c13303.
  ///
  /// In zh, this message translates to:
  /// **'设备：'**
  String get screenText3dbd64c13303;

  /// No description provided for @screenText02e8dc4a864d.
  ///
  /// In zh, this message translates to:
  /// **'观测状态：'**
  String get screenText02e8dc4a864d;

  /// No description provided for @screenText1bd91a7d0c53.
  ///
  /// In zh, this message translates to:
  /// **'已保存'**
  String get screenText1bd91a7d0c53;

  /// No description provided for @screenTexta778105f1746.
  ///
  /// In zh, this message translates to:
  /// **'保存演示记录'**
  String get screenTexta778105f1746;

  /// No description provided for @screenText5b807728b6a3.
  ///
  /// In zh, this message translates to:
  /// **'查看健康档案'**
  String get screenText5b807728b6a3;

  /// No description provided for @screenText993b76d36e9e.
  ///
  /// In zh, this message translates to:
  /// **'本地保存成功，刷新后可在档案查看。'**
  String get screenText993b76d36e9e;

  /// No description provided for @screenText43b370bd0dd3.
  ///
  /// In zh, this message translates to:
  /// **'保存前仅为本次页面草稿；离开或刷新不会自动写入档案。'**
  String get screenText43b370bd0dd3;

  /// No description provided for @screenTexte083356d62c3.
  ///
  /// In zh, this message translates to:
  /// **'重点清洁建议 · Demo'**
  String get screenTexte083356d62c3;

  /// No description provided for @screenText1c37582e8b4c.
  ///
  /// In zh, this message translates to:
  /// **'可以在日常护理中留意 '**
  String get screenText1c37582e8b4c;

  /// No description provided for @screenText2efddef1efa1.
  ///
  /// In zh, this message translates to:
  /// **' 牙位周围的清洁习惯，保持轻柔并遵循设备说明。未观测牙位不能据此判断是否清洁。'**
  String get screenText2efddef1efa1;

  /// No description provided for @screenText391187daccde.
  ///
  /// In zh, this message translates to:
  /// **'各个'**
  String get screenText391187daccde;

  /// No description provided for @screenText1dfc2f9b242c.
  ///
  /// In zh, this message translates to:
  /// **'仅供参考，不替代专业牙医检查。牙菌斑覆盖率不是龋齿或牙周炎诊断。'**
  String get screenText1dfc2f9b242c;

  /// No description provided for @screenTextcc4bac62345f.
  ///
  /// In zh, this message translates to:
  /// **'牙位级数据 · 点击查看'**
  String get screenTextcc4bac62345f;

  /// No description provided for @screenText9fcc27fdfe3f.
  ///
  /// In zh, this message translates to:
  /// **'未观测'**
  String get screenText9fcc27fdfe3f;

  /// No description provided for @screenTextf23f2896c879.
  ///
  /// In zh, this message translates to:
  /// **'你好，每一天的护理伙伴'**
  String get screenTextf23f2896c879;

  /// No description provided for @screenText2ced44670912.
  ///
  /// In zh, this message translates to:
  /// **'个人与家庭设置'**
  String get screenText2ced44670912;

  /// No description provided for @screenText3dee8529f866.
  ///
  /// In zh, this message translates to:
  /// **'切换成员'**
  String get screenText3dee8529f866;

  /// No description provided for @screenTextd3964e1cf09c.
  ///
  /// In zh, this message translates to:
  /// **'我的家庭'**
  String get screenTextd3964e1cf09c;

  /// No description provided for @screenText370cfa871f48.
  ///
  /// In zh, this message translates to:
  /// **'3 位演示成员，分别查看记录'**
  String get screenText370cfa871f48;

  /// No description provided for @screenTextf24a5fff43bd.
  ///
  /// In zh, this message translates to:
  /// **'回看每一次演示检测'**
  String get screenTextf24a5fff43bd;

  /// No description provided for @screenText82e14d3d3780.
  ///
  /// In zh, this message translates to:
  /// **'健康报告'**
  String get screenText82e14d3d3780;

  /// No description provided for @screenTextaf11f21d4b62.
  ///
  /// In zh, this message translates to:
  /// **'HTML 排版与打印预览'**
  String get screenTextaf11f21d4b62;

  /// No description provided for @screenText0d044c2c515f.
  ///
  /// In zh, this message translates to:
  /// **'仅供参考，不替代牙医检查'**
  String get screenText0d044c2c515f;

  /// No description provided for @screenText2522b15b4c5a.
  ///
  /// In zh, this message translates to:
  /// **'关于此原型'**
  String get screenText2522b15b4c5a;

  /// No description provided for @screenText50a42a43c352.
  ///
  /// In zh, this message translates to:
  /// **'退出演示'**
  String get screenText50a42a43c352;

  /// No description provided for @screenText754d528931cd.
  ///
  /// In zh, this message translates to:
  /// **'一起照顾，全家的微笑'**
  String get screenText754d528931cd;

  /// No description provided for @screenText57c92d3e4740.
  ///
  /// In zh, this message translates to:
  /// **'选择成员，独立查看演示记录'**
  String get screenText57c92d3e4740;

  /// No description provided for @screenText928185acc1ca.
  ///
  /// In zh, this message translates to:
  /// **'当前成员'**
  String get screenText928185acc1ca;

  /// No description provided for @screenTextee04f93a02b7.
  ///
  /// In zh, this message translates to:
  /// **'正在查看'**
  String get screenTextee04f93a02b7;

  /// No description provided for @screenText1e045460c99d.
  ///
  /// In zh, this message translates to:
  /// **'切换到此成员'**
  String get screenText1e045460c99d;

  /// No description provided for @screenTextebb1305c2cff.
  ///
  /// In zh, this message translates to:
  /// **'家庭成员是固定演示样本。林沐、悠悠有各自的检测记录；陈宇暂无记录。切换不会将一位成员的数据带给另一位。成人与儿童统一使用紫红色菌斑显示，记录按成员独立保存。'**
  String get screenTextebb1305c2cff;

  /// No description provided for @screenText022dbc69f825.
  ///
  /// In zh, this message translates to:
  /// **'添加成员示意'**
  String get screenText022dbc69f825;

  /// No description provided for @screenText43e84a7a98a4.
  ///
  /// In zh, this message translates to:
  /// **'岁'**
  String get screenText43e84a7a98a4;

  /// No description provided for @screenText62b95daecb7f.
  ///
  /// In zh, this message translates to:
  /// **'模板'**
  String get screenText62b95daecb7f;

  /// No description provided for @screenText5f887419f463.
  ///
  /// In zh, this message translates to:
  /// **'孩子'**
  String get screenText5f887419f463;

  /// No description provided for @screenText9baff1803c0a.
  ///
  /// In zh, this message translates to:
  /// **'家人'**
  String get screenText9baff1803c0a;

  /// No description provided for @screenTextec29dd123363.
  ///
  /// In zh, this message translates to:
  /// **'照顾牙齿，'**
  String get screenTextec29dd123363;

  /// No description provided for @screenText02c3867f8ef2.
  ///
  /// In zh, this message translates to:
  /// **'也照顾每一个微笑。'**
  String get screenText02c3867f8ef2;

  /// No description provided for @screenTextd3c87085f017.
  ///
  /// In zh, this message translates to:
  /// **'把日常刷牙、牙齿观察与家庭关怀，轻轻放在一起。'**
  String get screenTextd3c87085f017;

  /// No description provided for @screenTextc3d2852c56e1.
  ///
  /// In zh, this message translates to:
  /// **'欢迎，开始今天的护理'**
  String get screenTextc3d2852c56e1;

  /// No description provided for @screenTextff5c15414433.
  ///
  /// In zh, this message translates to:
  /// **'你好，欢迎来到护牙精灵'**
  String get screenTextff5c15414433;

  /// No description provided for @screenText7d74cc3040ad.
  ///
  /// In zh, this message translates to:
  /// **'此页面仅模拟登录，无需真实手机号或密码。'**
  String get screenText7d74cc3040ad;

  /// No description provided for @screenTextde1a9fd4e4a4.
  ///
  /// In zh, this message translates to:
  /// **'选择你习惯的语言，开始一段轻松的护理旅程。'**
  String get screenTextde1a9fd4e4a4;

  /// No description provided for @screenText94cb938801f5.
  ///
  /// In zh, this message translates to:
  /// **'演示昵称'**
  String get screenText94cb938801f5;

  /// No description provided for @screenText686b6d6fd430.
  ///
  /// In zh, this message translates to:
  /// **'填写任意演示昵称'**
  String get screenText686b6d6fd430;

  /// No description provided for @screenTextfddecbe40055.
  ///
  /// In zh, this message translates to:
  /// **'我了解此为 Demo，不会创建真实账户，也不会上传个人数据。'**
  String get screenTextfddecbe40055;

  /// No description provided for @screenText157567dc3a4a.
  ///
  /// In zh, this message translates to:
  /// **'进入演示'**
  String get screenText157567dc3a4a;

  /// No description provided for @screenText25248da2f7b0.
  ///
  /// In zh, this message translates to:
  /// **'返回语言选择'**
  String get screenText25248da2f7b0;

  /// No description provided for @screenTexte07d14e12aaf.
  ///
  /// In zh, this message translates to:
  /// **'开始体验'**
  String get screenTexte07d14e12aaf;

  /// No description provided for @screenText75ecc0706f19.
  ///
  /// In zh, this message translates to:
  /// **'所有连接、检测和助手回复均为 Demo / 演示数据'**
  String get screenText75ecc0706f19;

  /// No description provided for @screenTextc6e4a84c7334.
  ///
  /// In zh, this message translates to:
  /// **'关闭弹层'**
  String get screenTextc6e4a84c7334;

  /// No description provided for @screenText588cc5c848b5.
  ///
  /// In zh, this message translates to:
  /// **'当前成员和记录暂无截图，请先点击截图预览。网页截图在本次会话内保留，刷新后清除。'**
  String get screenText588cc5c848b5;

  /// No description provided for @screenText373b31d4e3a8.
  ///
  /// In zh, this message translates to:
  /// **'查看截图 · Demo'**
  String get screenText373b31d4e3a8;

  /// No description provided for @screenText0a8f87ef6e0f.
  ///
  /// In zh, this message translates to:
  /// **'模型当前截图 · Demo'**
  String get screenText0a8f87ef6e0f;

  /// No description provided for @screenText79bfbc759b59.
  ///
  /// In zh, this message translates to:
  /// **'当前成员牙齿教学模型截图'**
  String get screenText79bfbc759b59;

  /// No description provided for @screenText06062fd2aeee.
  ///
  /// In zh, this message translates to:
  /// **'截图仅保存模型画面，不代表真实检测结果。网页按成员、牙列和记录在本次会话内保留截图，刷新后清除；可下载PNG。'**
  String get screenText06062fd2aeee;

  /// No description provided for @screenText6a240287dbe7.
  ///
  /// In zh, this message translates to:
  /// **'保存 PNG'**
  String get screenText6a240287dbe7;

  /// No description provided for @screenTextdc11e03c1fe0.
  ///
  /// In zh, this message translates to:
  /// **'牙位 '**
  String get screenTextdc11e03c1fe0;

  /// No description provided for @screenText14a14eff03ca.
  ///
  /// In zh, this message translates to:
  /// **'演示详情'**
  String get screenText14a14eff03ca;

  /// No description provided for @screenText3c6ede8e1ad1.
  ///
  /// In zh, this message translates to:
  /// **'检测状态'**
  String get screenText3c6ede8e1ad1;

  /// No description provided for @screenTextbdce2a8d84d1.
  ///
  /// In zh, this message translates to:
  /// **'已检测 · 未发现菌斑'**
  String get screenTextbdce2a8d84d1;

  /// No description provided for @screenTextb5d5c2295d5e.
  ///
  /// In zh, this message translates to:
  /// **'已检测 · 有演示菌斑'**
  String get screenTextb5d5c2295d5e;

  /// No description provided for @screenTextec8eaed6034d.
  ///
  /// In zh, this message translates to:
  /// **'演示覆盖率'**
  String get screenTextec8eaed6034d;

  /// No description provided for @screenTextceb1ba34e3ac.
  ///
  /// In zh, this message translates to:
  /// **'未知 / 不计算'**
  String get screenTextceb1ba34e3ac;

  /// No description provided for @screenText2ff5ad68176b.
  ///
  /// In zh, this message translates to:
  /// **'所属成员'**
  String get screenText2ff5ad68176b;

  /// No description provided for @screenText968b56baa310.
  ///
  /// In zh, this message translates to:
  /// **'示意观察范围'**
  String get screenText968b56baa310;

  /// No description provided for @screenText0c3abdcfbfc4.
  ///
  /// In zh, this message translates to:
  /// **'尚无记录'**
  String get screenText0c3abdcfbfc4;

  /// No description provided for @screenText00210a3fd2b7.
  ///
  /// In zh, this message translates to:
  /// **'预置可见表面'**
  String get screenText00210a3fd2b7;

  /// No description provided for @screenText3e77096587f6.
  ///
  /// In zh, this message translates to:
  /// **'未检测与已检测 0% 不同；不能推断此牙位的菌斑状态。'**
  String get screenText3e77096587f6;

  /// No description provided for @screenTextfb678dafa012.
  ///
  /// In zh, this message translates to:
  /// **'覆盖率是固定演示值，不是真实识别或疾病诊断；色块形状不对应实际位置。'**
  String get screenTextfb678dafa012;

  /// No description provided for @screenTextde32e20193ad.
  ///
  /// In zh, this message translates to:
  /// **'知道了'**
  String get screenTextde32e20193ad;

  /// No description provided for @screenText1aef350e4b48.
  ///
  /// In zh, this message translates to:
  /// **'选择家庭成员'**
  String get screenText1aef350e4b48;

  /// No description provided for @screenTextd2c85de13e6c.
  ///
  /// In zh, this message translates to:
  /// **'管理家庭成员'**
  String get screenTextd2c85de13e6c;

  /// No description provided for @screenTextcb62ebd689ee.
  ///
  /// In zh, this message translates to:
  /// **'当前'**
  String get screenTextcb62ebd689ee;

  /// No description provided for @screenTextf3cb065e2192.
  ///
  /// In zh, this message translates to:
  /// **'选择刷牙模式'**
  String get screenTextf3cb065e2192;

  /// No description provided for @screenTexte8eb99d3c972.
  ///
  /// In zh, this message translates to:
  /// **'只切换演示标签，不设置真实牙刷。'**
  String get screenTexte8eb99d3c972;

  /// No description provided for @screenTextf624aba46bf0.
  ///
  /// In zh, this message translates to:
  /// **'已切换演示模式'**
  String get screenTextf624aba46bf0;

  /// No description provided for @screenText252282ea83a0.
  ///
  /// In zh, this message translates to:
  /// **'已更新模拟连接状态'**
  String get screenText252282ea83a0;

  /// No description provided for @screenText90f3c69827e5.
  ///
  /// In zh, this message translates to:
  /// **'发现演示设备'**
  String get screenText90f3c69827e5;

  /// No description provided for @screenTextaeb8cfed4f7c.
  ///
  /// In zh, this message translates to:
  /// **'没有调用蓝牙。下面是固定演示设备。'**
  String get screenTextaeb8cfed4f7c;

  /// No description provided for @screenText8f01cdc539a7.
  ///
  /// In zh, this message translates to:
  /// **'模拟连接此设备'**
  String get screenText8f01cdc539a7;

  /// No description provided for @screenText16555c479391.
  ///
  /// In zh, this message translates to:
  /// **'模拟连接成功'**
  String get screenText16555c479391;

  /// No description provided for @screenText98c9b37e98e8.
  ///
  /// In zh, this message translates to:
  /// **'当前为已使用 32 天、剩余 58 天的固定示例。点击下方按钮只预览记录成功的反馈。'**
  String get screenText98c9b37e98e8;

  /// No description provided for @screenText2cd0f3be8738.
  ///
  /// In zh, this message translates to:
  /// **'取消'**
  String get screenText2cd0f3be8738;

  /// No description provided for @screenTextfed7fa5a6c37.
  ///
  /// In zh, this message translates to:
  /// **'演示记录已更换'**
  String get screenTextfed7fa5a6c37;

  /// No description provided for @screenTextd2b0fe9642c9.
  ///
  /// In zh, this message translates to:
  /// **'已展示更换成功反馈，样例周期未改变'**
  String get screenTextd2b0fe9642c9;

  /// No description provided for @screenTextc260e404c00c.
  ///
  /// In zh, this message translates to:
  /// **'添加家庭成员 · 结构示意'**
  String get screenTextc260e404c00c;

  /// No description provided for @screenTextf14e10891cd6.
  ///
  /// In zh, this message translates to:
  /// **'本阶段使用固定三位成员。这里预览表单结构，信息不保存。'**
  String get screenTextf14e10891cd6;

  /// No description provided for @screenText27521b16c728.
  ///
  /// In zh, this message translates to:
  /// **'称呼'**
  String get screenText27521b16c728;

  /// No description provided for @screenText50e47c4704da.
  ///
  /// In zh, this message translates to:
  /// **'例如：家人'**
  String get screenText50e47c4704da;

  /// No description provided for @screenText377295e9f64a.
  ///
  /// In zh, this message translates to:
  /// **'牙列模板'**
  String get screenText377295e9f64a;

  /// No description provided for @screenText6bf2de94e494.
  ///
  /// In zh, this message translates to:
  /// **'混合牙列'**
  String get screenText6bf2de94e494;

  /// No description provided for @screenText98f8d0578c67.
  ///
  /// In zh, this message translates to:
  /// **'体验提交反馈'**
  String get screenText98f8d0578c67;

  /// No description provided for @screenTextf82c76cbc8fc.
  ///
  /// In zh, this message translates to:
  /// **'你的护理提醒'**
  String get screenTextf82c76cbc8fc;

  /// No description provided for @screenText209fd443fd3c.
  ///
  /// In zh, this message translates to:
  /// **'今晚记得留一点时间照顾牙齿。刷头更换周期仅为固定提醒样例，不读取真实使用状态。'**
  String get screenText209fd443fd3c;

  /// No description provided for @screenText51616c6dceaa.
  ///
  /// In zh, this message translates to:
  /// **'查看刷头提醒'**
  String get screenText51616c6dceaa;

  /// No description provided for @screenTextf61504951eb1.
  ///
  /// In zh, this message translates to:
  /// **'已退出演示'**
  String get screenTextf61504951eb1;

  /// No description provided for @screenText6c63abd3be2a.
  ///
  /// In zh, this message translates to:
  /// **'已进入 Demo，未创建真实账户'**
  String get screenText6c63abd3be2a;

  /// No description provided for @screenTextf190a4e50786.
  ///
  /// In zh, this message translates to:
  /// **'提交反馈演示完成；未添加真实成员'**
  String get screenTextf190a4e50786;

  /// No description provided for @screenTextc1ef2693f907.
  ///
  /// In zh, this message translates to:
  /// **'请先重试生成三张模型截图'**
  String get screenTextc1ef2693f907;

  /// No description provided for @screenText4358b445c692.
  ///
  /// In zh, this message translates to:
  /// **'演示记录已保存到此浏览器'**
  String get screenText4358b445c692;

  /// No description provided for @screenText81d98936b2c5.
  ///
  /// In zh, this message translates to:
  /// **'保存失败，草稿保留，请重试'**
  String get screenText81d98936b2c5;

  /// No description provided for @screenText6ade7baf8737.
  ///
  /// In zh, this message translates to:
  /// **'保存失败：'**
  String get screenText6ade7baf8737;

  /// No description provided for @screenTextf218b44e591a.
  ///
  /// In zh, this message translates to:
  /// **'本地演示记录格式异常，未覆盖原数据'**
  String get screenTextf218b44e591a;

  /// No description provided for @screenText7730150e365f.
  ///
  /// In zh, this message translates to:
  /// **'演示记录校验失败'**
  String get screenText7730150e365f;

  /// No description provided for @screenText2ce2cf40d0e4.
  ///
  /// In zh, this message translates to:
  /// **'牙齿 3D 暂未加载。请确认浏览器支持 WebGL2；下方仍可查看牙位记录。'**
  String get screenText2ce2cf40d0e4;

  /// No description provided for @screenText428538c451f3.
  ///
  /// In zh, this message translates to:
  /// **'重新加载模型'**
  String get screenText428538c451f3;

  /// No description provided for @screenTextf43284b82073.
  ///
  /// In zh, this message translates to:
  /// **'来源仓库'**
  String get screenTextf43284b82073;

  /// No description provided for @screenTextc1cb75bc158e.
  ///
  /// In zh, this message translates to:
  /// **'完整许可（离线）'**
  String get screenTextc1cb75bc158e;

  /// No description provided for @screenText9576b2f91b45.
  ///
  /// In zh, this message translates to:
  /// **'正在读取本地许可…'**
  String get screenText9576b2f91b45;

  /// No description provided for @screenText40e9764d6399.
  ///
  /// In zh, this message translates to:
  /// **'许可读取失败'**
  String get screenText40e9764d6399;

  /// No description provided for @screenText9971ccfa0363.
  ///
  /// In zh, this message translates to:
  /// **'请通过本地预览服务重试。'**
  String get screenText9971ccfa0363;

  /// No description provided for @screenText5cafcd72421e.
  ///
  /// In zh, this message translates to:
  /// **'牙齿模型基于 DentalVista，来源：FreedomAI 自由动脉 / FreedomIntelligence。本 APP 使用经过本地适配的精简交互版本。'**
  String get screenText5cafcd72421e;

  /// No description provided for @screenTextdd74caa8b01a.
  ///
  /// In zh, this message translates to:
  /// **'儿童版调用 setAge(3)，具有乳牙筛选、牙龈适配及菌斑可视化等本地修改。本 APP 增加牙列切换、状态隔离与交互桥接。'**
  String get screenTextdd74caa8b01a;

  /// No description provided for @screenText555e502b9fc2.
  ///
  /// In zh, this message translates to:
  /// **'模型基于平均尺寸，仅供教学示意，不是个人扫描，不得用于临床诊断或治疗。来源署名不表示 FreedomAI / DentalVista 对本 APP 的背书。'**
  String get screenText555e502b9fc2;

  /// No description provided for @screenText7aa3fafd7aa8.
  ///
  /// In zh, this message translates to:
  /// **'把每一次观测，留成记录'**
  String get screenText7aa3fafd7aa8;

  /// No description provided for @screenText60b388aaa58b.
  ///
  /// In zh, this message translates to:
  /// **'的健康档案'**
  String get screenText60b388aaa58b;

  /// No description provided for @screenText832a12cf7434.
  ///
  /// In zh, this message translates to:
  /// **'报告预览'**
  String get screenText832a12cf7434;

  /// No description provided for @screenTextc95ff6b50078.
  ///
  /// In zh, this message translates to:
  /// **'日期范围'**
  String get screenTextc95ff6b50078;

  /// No description provided for @screenText4bbd69a6004f.
  ///
  /// In zh, this message translates to:
  /// **'最近 '**
  String get screenText4bbd69a6004f;

  /// No description provided for @screenText28278affac5e.
  ///
  /// In zh, this message translates to:
  /// **'查看趋势分析'**
  String get screenText28278affac5e;

  /// No description provided for @screenText33b9a642c0cc.
  ///
  /// In zh, this message translates to:
  /// **'检测记录'**
  String get screenText33b9a642c0cc;

  /// No description provided for @screenTextab151e3f5e9b.
  ///
  /// In zh, this message translates to:
  /// **' 次 · 时间倒序'**
  String get screenTextab151e3f5e9b;

  /// No description provided for @screenText057023df9d31.
  ///
  /// In zh, this message translates to:
  /// **'检测时间'**
  String get screenText057023df9d31;

  /// No description provided for @screenTexte0f6599cd742.
  ///
  /// In zh, this message translates to:
  /// **'覆盖率均值'**
  String get screenTexte0f6599cd742;

  /// No description provided for @screenTexteda4d82bfb4d.
  ///
  /// In zh, this message translates to:
  /// **'有效观测'**
  String get screenTexteda4d82bfb4d;

  /// No description provided for @screenText2a459db620da.
  ///
  /// In zh, this message translates to:
  /// **'演示严重程度'**
  String get screenText2a459db620da;

  /// No description provided for @screenText15b5446cd217.
  ///
  /// In zh, this message translates to:
  /// **'重点区域（最高数值牙位）'**
  String get screenText15b5446cd217;

  /// No description provided for @screenTexta748cc074f78.
  ///
  /// In zh, this message translates to:
  /// **'查看详情'**
  String get screenTexta748cc074f78;

  /// No description provided for @screenText477ef47a9e6e.
  ///
  /// In zh, this message translates to:
  /// **'零值'**
  String get screenText477ef47a9e6e;

  /// No description provided for @screenTextac9726d4dfa8.
  ///
  /// In zh, this message translates to:
  /// **'无阳性数值'**
  String get screenTextac9726d4dfa8;

  /// No description provided for @screenText3d0541d64ac0.
  ///
  /// In zh, this message translates to:
  /// **'重点：'**
  String get screenText3d0541d64ac0;

  /// No description provided for @screenText69e24fcc5fd7.
  ///
  /// In zh, this message translates to:
  /// **'档 · Demo'**
  String get screenText69e24fcc5fd7;

  /// No description provided for @screenText3cb4022ca340.
  ///
  /// In zh, this message translates to:
  /// **'此范围暂无检测记录。可切换范围或成员；无记录不代表 0%。'**
  String get screenText3cb4022ca340;

  /// No description provided for @screenText235b30c276d8.
  ///
  /// In zh, this message translates to:
  /// **'未观测与已观测 0% 分开统计。覆盖率是已观测牙位百分数的算术平均，不是全口牙面面积。'**
  String get screenText235b30c276d8;

  /// No description provided for @screenTextacfe40f91453.
  ///
  /// In zh, this message translates to:
  /// **'演示分档：0% 零值；(0,12] 轻；(12,24] 中；(24,100] 高。未观测不分档。这是数值分组，不是医学严重程度。'**
  String get screenTextacfe40f91453;

  /// No description provided for @screenTexta224c6f9ead0.
  ///
  /// In zh, this message translates to:
  /// **'让变化有据可查'**
  String get screenTexta224c6f9ead0;

  /// No description provided for @screenText6fac70218774.
  ///
  /// In zh, this message translates to:
  /// **'趋势时间范围'**
  String get screenText6fac70218774;

  /// No description provided for @screenText810e561fd1d9.
  ///
  /// In zh, this message translates to:
  /// **'记录列表'**
  String get screenText810e561fd1d9;

  /// No description provided for @screenText0a81d5e819ef.
  ///
  /// In zh, this message translates to:
  /// **'覆盖率变化'**
  String get screenText0a81d5e819ef;

  /// No description provided for @screenText1c00870f31bb.
  ///
  /// In zh, this message translates to:
  /// **' 次检测 / '**
  String get screenText1c00870f31bb;

  /// No description provided for @screenTexteec85dda60fc.
  ///
  /// In zh, this message translates to:
  /// **' 次有效'**
  String get screenTexteec85dda60fc;

  /// No description provided for @screenText36529374f891.
  ///
  /// In zh, this message translates to:
  /// **'至少需要两个日期的有效观测，才能展示变化趋势。'**
  String get screenText36529374f891;

  /// No description provided for @screenText2eaed7305435.
  ///
  /// In zh, this message translates to:
  /// **'每日覆盖率趋势，缺测日期保留断点'**
  String get screenText2eaed7305435;

  /// No description provided for @screenTextcb19c0c012d9.
  ///
  /// In zh, this message translates to:
  /// **'每日点为当日有效检测均值的算术平均。纵轴固定 0–100%；缺测日期或全未观测记录留空，不跨缺口连线。'**
  String get screenTextcb19c0c012d9;

  /// No description provided for @screenTextcb189fda5311.
  ///
  /// In zh, this message translates to:
  /// **'查看每日数值与观测分档'**
  String get screenTextcb189fda5311;

  /// No description provided for @screenText70d0c1b33626.
  ///
  /// In zh, this message translates to:
  /// **'日期'**
  String get screenText70d0c1b33626;

  /// No description provided for @screenText05c518eb94a0.
  ///
  /// In zh, this message translates to:
  /// **'次数'**
  String get screenText05c518eb94a0;

  /// No description provided for @screenText7111163972a2.
  ///
  /// In zh, this message translates to:
  /// **'均值'**
  String get screenText7111163972a2;

  /// No description provided for @screenText8543d1ed52ef.
  ///
  /// In zh, this message translates to:
  /// **'分档牙位数'**
  String get screenText8543d1ed52ef;

  /// No description provided for @screenText7fd69c5d930f.
  ///
  /// In zh, this message translates to:
  /// **'严重程度变化 · 演示分档'**
  String get screenText7fd69c5d930f;

  /// No description provided for @screenText1eff95ccffb6.
  ///
  /// In zh, this message translates to:
  /// **'每日牙位演示分档占比'**
  String get screenText1eff95ccffb6;

  /// No description provided for @screenText99b3d01ee4c5.
  ///
  /// In zh, this message translates to:
  /// **'此范围暂无记录。'**
  String get screenText99b3d01ee4c5;

  /// No description provided for @screenTextdb20926a1ff5.
  ///
  /// In zh, this message translates to:
  /// **'每根柱为当日牙位观测分档占比（重复检测分别计数），浅灰为未观测；无记录日期不绘制。'**
  String get screenTextdb20926a1ff5;

  /// No description provided for @screenText070ca3557680.
  ///
  /// In zh, this message translates to:
  /// **'高频残留牙位'**
  String get screenText070ca3557680;

  /// No description provided for @screenTextb2860f93216e.
  ///
  /// In zh, this message translates to:
  /// **'当前范围 · 按阳性次数 / 有效观测次数排序'**
  String get screenTextb2860f93216e;

  /// No description provided for @screenTextf2fd1722d390.
  ///
  /// In zh, this message translates to:
  /// **'阳性 / 有效观测'**
  String get screenTextf2fd1722d390;

  /// No description provided for @screenText81ebac10fb76.
  ///
  /// In zh, this message translates to:
  /// **'暂无阳性观测；未观测牙位不计入分母。'**
  String get screenText81ebac10fb76;

  /// No description provided for @screenText5703e0a57c1f.
  ///
  /// In zh, this message translates to:
  /// **'覆盖率 > 0% 记为一次阳性。仅统计被观测牙位，乳牙与恒牙分别计算；样本很少时比例可能偏高，不代表风险预测。'**
  String get screenText5703e0a57c1f;

  /// No description provided for @screenTextc043bb6d8fec.
  ///
  /// In zh, this message translates to:
  /// **'一份客观的观测报告'**
  String get screenTextc043bb6d8fec;

  /// No description provided for @screenText3a3d5b4a0e60.
  ///
  /// In zh, this message translates to:
  /// **'HTML 报告原型 · 浏览器打印 / 另存为 PDF'**
  String get screenText3a3d5b4a0e60;

  /// No description provided for @screenTexte9ff345866f5.
  ///
  /// In zh, this message translates to:
  /// **'打印 / 另存为 PDF'**
  String get screenTexte9ff345866f5;

  /// No description provided for @screenText3e9a3f2ab5ba.
  ///
  /// In zh, this message translates to:
  /// **'报告成员'**
  String get screenText3e9a3f2ab5ba;

  /// No description provided for @screenText4ee378e305e4.
  ///
  /// In zh, this message translates to:
  /// **'报告范围'**
  String get screenText4ee378e305e4;

  /// No description provided for @screenText5455ecec4cb4.
  ///
  /// In zh, this message translates to:
  /// **'报告语言'**
  String get screenText5455ecec4cb4;

  /// No description provided for @screenText0458fcd32244.
  ///
  /// In zh, this message translates to:
  /// **'电脑预览'**
  String get screenText0458fcd32244;

  /// No description provided for @screenTextb825cf536be6.
  ///
  /// In zh, this message translates to:
  /// **'手机预览'**
  String get screenTextb825cf536be6;

  /// No description provided for @screenText6cb5d6f6889b.
  ///
  /// In zh, this message translates to:
  /// **'并排展示'**
  String get screenText6cb5d6f6889b;

  /// No description provided for @screenText9c0b2deac3ad.
  ///
  /// In zh, this message translates to:
  /// **'预览尺寸'**
  String get screenText9c0b2deac3ad;

  /// No description provided for @screenText452c7b10d57a.
  ///
  /// In zh, this message translates to:
  /// **'页面'**
  String get screenText452c7b10d57a;

  /// No description provided for @screenText1c0911435efb.
  ///
  /// In zh, this message translates to:
  /// **'各预览状态独立 · 可在视图内滚动'**
  String get screenText1c0911435efb;

  /// No description provided for @screenTextf27f2ec6027d.
  ///
  /// In zh, this message translates to:
  /// **'打开独立自适应预览 ↗'**
  String get screenTextf27f2ec6027d;

  /// No description provided for @screenTextf76bcc9fc4d9.
  ///
  /// In zh, this message translates to:
  /// **'电脑网页 · 1440 × 900'**
  String get screenTextf76bcc9fc4d9;

  /// No description provided for @screenTextc84604d8eede.
  ///
  /// In zh, this message translates to:
  /// **'适合窗口 · 点击切换 1:1'**
  String get screenTextc84604d8eede;

  /// No description provided for @screenText20afc3db02c8.
  ///
  /// In zh, this message translates to:
  /// **'1:1 原尺寸 · 点击适合窗口'**
  String get screenText20afc3db02c8;

  /// No description provided for @screenText115d21bab5ef.
  ///
  /// In zh, this message translates to:
  /// **'1440 × 900 电脑原型'**
  String get screenText115d21bab5ef;

  /// No description provided for @screenText5a0d998fc121.
  ///
  /// In zh, this message translates to:
  /// **'手机 App · '**
  String get screenText5a0d998fc121;

  /// No description provided for @screenTextc51e9b3762f3.
  ///
  /// In zh, this message translates to:
  /// **'手机宽度'**
  String get screenTextc51e9b3762f3;

  /// No description provided for @screenText6740bb18b6f2.
  ///
  /// In zh, this message translates to:
  /// **'手机高度'**
  String get screenText6740bb18b6f2;

  /// No description provided for @screenTexta5282e654e58.
  ///
  /// In zh, this message translates to:
  /// **'手机 App 原型'**
  String get screenTexta5282e654e58;

  /// No description provided for @screenText3769a85ea312.
  ///
  /// In zh, this message translates to:
  /// **'切换手机横屏预览'**
  String get screenText3769a85ea312;

  /// No description provided for @screenText25e5ba959fdf.
  ///
  /// In zh, this message translates to:
  /// **'切换手机竖屏预览'**
  String get screenText25e5ba959fdf;

  /// No description provided for @screenText055a6b3a3de7.
  ///
  /// In zh, this message translates to:
  /// **'横屏'**
  String get screenText055a6b3a3de7;

  /// No description provided for @screenTextc35bd83b94b4.
  ///
  /// In zh, this message translates to:
  /// **'竖屏'**
  String get screenTextc35bd83b94b4;

  /// No description provided for @screenTextaab5363164f5.
  ///
  /// In zh, this message translates to:
  /// **'展开完整页面目录 · 17 个页面 + 牙位详情弹层 + 统一菌斑显示'**
  String get screenTextaab5363164f5;

  /// No description provided for @screenTextf5f7d2342b41.
  ///
  /// In zh, this message translates to:
  /// **'牙位详情：进入健康页后点任意牙齿'**
  String get screenTextf5f7d2342b41;

  /// No description provided for @screenTextfc389310909c.
  ///
  /// In zh, this message translates to:
  /// **'直接打开可看页面；真实 3D 需本地 HTTP。请运行 start-preview.cmd。'**
  String get screenTextfc389310909c;

  /// No description provided for @screenTextb37b0dd6cbb2.
  ///
  /// In zh, this message translates to:
  /// **'正前'**
  String get screenTextb37b0dd6cbb2;

  /// No description provided for @screenText2a2f89fd2402.
  ///
  /// In zh, this message translates to:
  /// **'左前 60°'**
  String get screenText2a2f89fd2402;

  /// No description provided for @screenTextb3ab11da52fd.
  ///
  /// In zh, this message translates to:
  /// **'右前 60°'**
  String get screenTextb3ab11da52fd;

  /// No description provided for @screenText52c6d59d5fdc.
  ///
  /// In zh, this message translates to:
  /// **'牙齿模型截图'**
  String get screenText52c6d59d5fdc;

  /// No description provided for @screenText26ba01753d27.
  ///
  /// In zh, this message translates to:
  /// **'本范围最新检测'**
  String get screenText26ba01753d27;

  /// No description provided for @screenText6cddc9fdd01f.
  ///
  /// In zh, this message translates to:
  /// **'乳牙示意'**
  String get screenText6cddc9fdd01f;

  /// No description provided for @screenText58fc0652158d.
  ///
  /// In zh, this message translates to:
  /// **'恒牙示意'**
  String get screenText58fc0652158d;

  /// No description provided for @screenTexte91f98200a72.
  ///
  /// In zh, this message translates to:
  /// **'本范围无检测记录，不生成模型截图。'**
  String get screenTexte91f98200a72;

  /// No description provided for @screenTextd5638d161f8f.
  ///
  /// In zh, this message translates to:
  /// **'尚未生成'**
  String get screenTextd5638d161f8f;

  /// No description provided for @screenText689987fa7783.
  ///
  /// In zh, this message translates to:
  /// **'牙齿教学模型：'**
  String get screenText689987fa7783;

  /// No description provided for @screenTexta98960f839cd.
  ///
  /// In zh, this message translates to:
  /// **'正在准备模型截图…'**
  String get screenTexta98960f839cd;

  /// No description provided for @screenText87c22c13de5c.
  ///
  /// In zh, this message translates to:
  /// **'无记录，未生成。'**
  String get screenText87c22c13de5c;

  /// No description provided for @screenText83bbc69314de.
  ///
  /// In zh, this message translates to:
  /// **'重试生成截图'**
  String get screenText83bbc69314de;

  /// No description provided for @screenText44c1fbc4ea0e.
  ///
  /// In zh, this message translates to:
  /// **'三图来自同一条记录，左右按模型自身方向标注。紫红色为模拟菌斑；默认牙色不能区分未观测与已观测 0%，请以数据表为准。模型为教学示意，不是个人口腔扫描或检测原图。'**
  String get screenText44c1fbc4ea0e;

  /// No description provided for @screenText110a2a3601a5.
  ///
  /// In zh, this message translates to:
  /// **'牙菌斑观测数据报告'**
  String get screenText110a2a3601a5;

  /// No description provided for @screenTextba4e5e15247e.
  ///
  /// In zh, this message translates to:
  /// **'基本信息与范围'**
  String get screenTextba4e5e15247e;

  /// No description provided for @screenTextfb08423827ec.
  ///
  /// In zh, this message translates to:
  /// **'成员 / 年龄'**
  String get screenTextfb08423827ec;

  /// No description provided for @screenTextb6e766581589.
  ///
  /// In zh, this message translates to:
  /// **'日期范围（含首尾日）'**
  String get screenTextb6e766581589;

  /// No description provided for @screenText0959354c58f1.
  ///
  /// In zh, this message translates to:
  /// **'生成时间 / 时区'**
  String get screenText0959354c58f1;

  /// No description provided for @screenText6c07bb6fd4b6.
  ///
  /// In zh, this message translates to:
  /// **'设备信息'**
  String get screenText6c07bb6fd4b6;

  /// No description provided for @screenTextb09a62e14a88.
  ///
  /// In zh, this message translates to:
  /// **'历史样例未记录设备标识'**
  String get screenTextb09a62e14a88;

  /// No description provided for @screenText6844838dbf7a.
  ///
  /// In zh, this message translates to:
  /// **'无记录，无设备数据'**
  String get screenText6844838dbf7a;

  /// No description provided for @screenText6e89737a00e1.
  ///
  /// In zh, this message translates to:
  /// **'数据来源'**
  String get screenText6e89737a00e1;

  /// No description provided for @screenTextb61f96c2a169.
  ///
  /// In zh, this message translates to:
  /// **'演示数据（固定样例及本地保存的 Mock 记录）'**
  String get screenTextb61f96c2a169;

  /// No description provided for @screenText26b7f57d2739.
  ///
  /// In zh, this message translates to:
  /// **'检测次数'**
  String get screenText26b7f57d2739;

  /// No description provided for @screenText47b400ce3bbc.
  ///
  /// In zh, this message translates to:
  /// **'含有效观测的次数'**
  String get screenText47b400ce3bbc;

  /// No description provided for @screenText18ff6b3426c4.
  ///
  /// In zh, this message translates to:
  /// **'有效检测均值的平均'**
  String get screenText18ff6b3426c4;

  /// No description provided for @screenText64e80bc9e86c.
  ///
  /// In zh, this message translates to:
  /// **'覆盖率与严重程度变化'**
  String get screenText64e80bc9e86c;

  /// No description provided for @screenTextd2400a6da1a8.
  ///
  /// In zh, this message translates to:
  /// **'每日点为当日有效检测均值的平均。缺测不补零，不跨缺口连线。'**
  String get screenTextd2400a6da1a8;

  /// No description provided for @screenTextd67803c28d57.
  ///
  /// In zh, this message translates to:
  /// **'柱形表示当日牙位观测分档比例；重复检测分别计数，灰色为未观测。'**
  String get screenTextd67803c28d57;

  /// No description provided for @screenTextd862d498377b.
  ///
  /// In zh, this message translates to:
  /// **'检测历史（时间倒序）'**
  String get screenTextd862d498377b;

  /// No description provided for @screenText8b6ff498515b.
  ///
  /// In zh, this message translates to:
  /// **'时间'**
  String get screenText8b6ff498515b;

  /// No description provided for @screenText76535e25acdd.
  ///
  /// In zh, this message translates to:
  /// **'有效 / 总数'**
  String get screenText76535e25acdd;

  /// No description provided for @screenText751b037a1e6b.
  ///
  /// In zh, this message translates to:
  /// **'分档'**
  String get screenText751b037a1e6b;

  /// No description provided for @screenText146084d6b3ab.
  ///
  /// In zh, this message translates to:
  /// **'重点区域'**
  String get screenText146084d6b3ab;

  /// No description provided for @screenText2edee2fa78eb.
  ///
  /// In zh, this message translates to:
  /// **'此范围无记录。无数据不代表 0%。'**
  String get screenText2edee2fa78eb;

  /// No description provided for @screenText229a98bcf2f2.
  ///
  /// In zh, this message translates to:
  /// **'牙位分布与严重程度'**
  String get screenText229a98bcf2f2;

  /// No description provided for @screenText5af3d35f8030.
  ///
  /// In zh, this message translates to:
  /// **'每行汇总同一牙列、同一 FDI 牙位；分档基于该牙位的有效观测均值。'**
  String get screenText5af3d35f8030;

  /// No description provided for @screenText93381ccc918c.
  ///
  /// In zh, this message translates to:
  /// **'牙列'**
  String get screenText93381ccc918c;

  /// No description provided for @screenTexta8024f7d83fa.
  ///
  /// In zh, this message translates to:
  /// **'有效 / 记录数'**
  String get screenTexta8024f7d83fa;

  /// No description provided for @screenText30c3383fe33b.
  ///
  /// In zh, this message translates to:
  /// **'无牙位数据。'**
  String get screenText30c3383fe33b;

  /// No description provided for @screenText2a33f4d271ea.
  ///
  /// In zh, this message translates to:
  /// **'未观测区域说明'**
  String get screenText2a33f4d271ea;

  /// No description provided for @screenText147b08fc4559.
  ///
  /// In zh, this message translates to:
  /// **'以下逐次列出未观测牙位；已观测 0% 不在此列。不同牙列按记录自身牙位集合统计，不按当前年龄改写。'**
  String get screenText147b08fc4559;

  /// No description provided for @screenText28ca9f4f9af0.
  ///
  /// In zh, this message translates to:
  /// **'未观测 / 总数'**
  String get screenText28ca9f4f9af0;

  /// No description provided for @screenTextc1efa819aa80.
  ///
  /// In zh, this message translates to:
  /// **'未观测 FDI'**
  String get screenTextc1efa819aa80;

  /// No description provided for @screenText484d55613910.
  ///
  /// In zh, this message translates to:
  /// **'无'**
  String get screenText484d55613910;

  /// No description provided for @screenText6f69becbf775.
  ///
  /// In zh, this message translates to:
  /// **'无检测记录，不能判断任何牙位状态。'**
  String get screenText6f69becbf775;

  /// No description provided for @screenText51f97ef99a86.
  ///
  /// In zh, this message translates to:
  /// **'统计口径与数据边界'**
  String get screenText51f97ef99a86;

  /// No description provided for @screenText70c89c8e1b67.
  ///
  /// In zh, this message translates to:
  /// **'单次覆盖率为已观测牙位百分数的算术平均；未观测排除，0% 保留。报告均值对有效检测等权；没有有效观测时显示 —。这些数值不是实测全口牙面面积。'**
  String get screenText70c89c8e1b67;

  /// No description provided for @screenTextbb2d7f55e64b.
  ///
  /// In zh, this message translates to:
  /// **'菌斑覆盖率不是龋齿、牙周炎等疾病诊断。报告仅列客观演示数据，不生成护理建议或诊断。'**
  String get screenTextbb2d7f55e64b;

  /// No description provided for @screenText738da94059ef.
  ///
  /// In zh, this message translates to:
  /// **'演示数据 · 仅供参考，不替代专业牙医检查。'**
  String get screenText738da94059ef;

  /// No description provided for @appTitle.
  ///
  /// In zh, this message translates to:
  /// **'AI 护牙精灵'**
  String get appTitle;

  /// No description provided for @stageZeroTitle.
  ///
  /// In zh, this message translates to:
  /// **'项目基础结构已就绪'**
  String get stageZeroTitle;

  /// No description provided for @stageZeroNote.
  ///
  /// In zh, this message translates to:
  /// **'页面设计请先查看 HTML 原型。'**
  String get stageZeroNote;

  /// No description provided for @demoLabel.
  ///
  /// In zh, this message translates to:
  /// **'Demo / 演示数据'**
  String get demoLabel;

  /// No description provided for @nativeTextdb15eddf19ba.
  ///
  /// In zh, this message translates to:
  /// **'展示偏好读取失败，当前使用预设示意。'**
  String get nativeTextdb15eddf19ba;

  /// No description provided for @nativeTexte9b758d4cd55.
  ///
  /// In zh, this message translates to:
  /// **'展示偏好未能保存，下次启动可能恢复默认。'**
  String get nativeTexte9b758d4cd55;

  /// No description provided for @nativeText152e5e94af87.
  ///
  /// In zh, this message translates to:
  /// **'恒牙演示记录'**
  String get nativeText152e5e94af87;

  /// No description provided for @nativeText13bb315b437b.
  ///
  /// In zh, this message translates to:
  /// **'乳牙演示记录'**
  String get nativeText13bb315b437b;

  /// No description provided for @nativeText2dac7468b231.
  ///
  /// In zh, this message translates to:
  /// **'历史未记录 / Legacy unrecorded'**
  String get nativeText2dac7468b231;

  /// No description provided for @nativeText985101c42d5f.
  ///
  /// In zh, this message translates to:
  /// **'无阳性观测；未观测另列'**
  String get nativeText985101c42d5f;

  /// No description provided for @nativeText7944e2f356fc.
  ///
  /// In zh, this message translates to:
  /// **'看看护理的每一点变化'**
  String get nativeText7944e2f356fc;

  /// No description provided for @nativeText8bb188d37c68.
  ///
  /// In zh, this message translates to:
  /// **'把日常护理，慢慢积累'**
  String get nativeText8bb188d37c68;

  /// No description provided for @nativeTextb0469efe46f9.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · 本地演示历史，不代表真实检测'**
  String nativeTextb0469efe46f9(String p0);

  /// No description provided for @nativeText5e39467702c3.
  ///
  /// In zh, this message translates to:
  /// **'最近 {p0} 天'**
  String nativeText5e39467702c3(String p0);

  /// No description provided for @nativeText621e17c543bc.
  ///
  /// In zh, this message translates to:
  /// **'刷新记录'**
  String get nativeText621e17c543bc;

  /// No description provided for @nativeText2763f32b005c.
  ///
  /// In zh, this message translates to:
  /// **'读取本地演示档案…'**
  String get nativeText2763f32b005c;

  /// No description provided for @nativeText7723f05f0d7e.
  ///
  /// In zh, this message translates to:
  /// **'读取失败，原数据保留；未将错误当作无菌斑。'**
  String get nativeText7723f05f0d7e;

  /// No description provided for @nativeText4db17adea7ac.
  ///
  /// In zh, this message translates to:
  /// **'当前区间暂无记录。可选择90天查看旧样例，或完成一次检测演示并保存。未观测不代表0%。'**
  String get nativeText4db17adea7ac;

  /// No description provided for @nativeText5877724f96e4.
  ///
  /// In zh, this message translates to:
  /// **'演示检测'**
  String get nativeText5877724f96e4;

  /// No description provided for @nativeText8025c91e91f2.
  ///
  /// In zh, this message translates to:
  /// **'{p0} 次'**
  String nativeText8025c91e91f2(String p0);

  /// No description provided for @nativeText46aa670d9131.
  ///
  /// In zh, this message translates to:
  /// **'有效数据 {p0} 次'**
  String nativeText46aa670d9131(String p0);

  /// No description provided for @nativeTextb01b4749120c.
  ///
  /// In zh, this message translates to:
  /// **'区间均值'**
  String get nativeTextb01b4749120c;

  /// No description provided for @nativeText1373278cf178.
  ///
  /// In zh, this message translates to:
  /// **'各次有效牙位均值等权平均'**
  String get nativeText1373278cf178;

  /// No description provided for @nativeTexta4c95aa09722.
  ///
  /// In zh, this message translates to:
  /// **'最近观测'**
  String get nativeTexta4c95aa09722;

  /// No description provided for @nativeText111278956620.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · 最近一次'**
  String nativeText111278956620(String p0);

  /// No description provided for @nativeText82158b209817.
  ///
  /// In zh, this message translates to:
  /// **'覆盖参数变化 · Demo'**
  String get nativeText82158b209817;

  /// No description provided for @nativeTextc101c9f67ed5.
  ///
  /// In zh, this message translates to:
  /// **'高频残留牙位 · Demo'**
  String get nativeTextc101c9f67ed5;

  /// No description provided for @nativeTextb7ef2c0a32ef.
  ///
  /// In zh, this message translates to:
  /// **'演示分档变化'**
  String get nativeTextb7ef2c0a32ef;

  /// No description provided for @nativeText42661457f802.
  ///
  /// In zh, this message translates to:
  /// **'检测记录 · 按时间倒序'**
  String get nativeText42661457f802;

  /// No description provided for @nativeText9a820b5f64de.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · 有效观测 {p1}/{p2}\n演示分档：{p3} · 重点：{p4}\n{p5} · Demo'**
  String nativeText9a820b5f64de(String p0, String p1, String p2, String p3, String p4, String p5);

  /// No description provided for @nativeTextf3698ba92ea3.
  ///
  /// In zh, this message translates to:
  /// **'图表只计算有效观测；缺日和全未观测留断点，已观测0%保留。旧样例日期不自动变成今日。覆盖参数不等于临床检测或疾病诊断。'**
  String get nativeTextf3698ba92ea3;

  /// No description provided for @nativeText28d4a1c555df.
  ///
  /// In zh, this message translates to:
  /// **'左前60°'**
  String get nativeText28d4a1c555df;

  /// No description provided for @nativeText62646507eb07.
  ///
  /// In zh, this message translates to:
  /// **'右前60°'**
  String get nativeText62646507eb07;

  /// No description provided for @nativeText63655d5426ef.
  ///
  /// In zh, this message translates to:
  /// **'模型截图尚未就绪，请检查WebView后重试。报告数值仍可查看。'**
  String get nativeText63655d5426ef;

  /// No description provided for @nativeTextbfbd374d9a2d.
  ///
  /// In zh, this message translates to:
  /// **'无法生成模型截图，请重新进入报告重试。'**
  String get nativeTextbfbd374d9a2d;

  /// No description provided for @nativeText10ce79c4e630.
  ///
  /// In zh, this message translates to:
  /// **'最新记录 {p0} · {p1}'**
  String nativeText10ce79c4e630(String p0, String p1);

  /// No description provided for @nativeText6852607bbee2.
  ///
  /// In zh, this message translates to:
  /// **'正在生成三视角截图（{p0}/3）…'**
  String nativeText6852607bbee2(String p0);

  /// No description provided for @nativeText25a634b8c935.
  ///
  /// In zh, this message translates to:
  /// **'重试截图'**
  String get nativeText25a634b8c935;

  /// No description provided for @nativeTextf4abc1fdfb8e.
  ///
  /// In zh, this message translates to:
  /// **'三图来自所选范围最新记录的独立教学模型，左右按模型自身方向。未观测和已观测0%均可能显示白色，以数值表为准。不是个人扫描或检测原图。'**
  String get nativeTextf4abc1fdfb8e;

  /// No description provided for @nativeText1eb05d311508.
  ///
  /// In zh, this message translates to:
  /// **'关闭预览'**
  String get nativeText1eb05d311508;

  /// No description provided for @nativeTextbf065059d965.
  ///
  /// In zh, this message translates to:
  /// **'PDF生成或系统操作失败，请重试。未声称已保存或打印成功。'**
  String get nativeTextbf065059d965;

  /// No description provided for @nativeText98ec9cfa31f9.
  ///
  /// In zh, this message translates to:
  /// **'一份可以回看的护理摘要'**
  String get nativeText98ec9cfa31f9;

  /// No description provided for @nativeText49b697f23634.
  ///
  /// In zh, this message translates to:
  /// **'客观数据报告 · Demo / 演示数据 · 不生成护理建议或诊断'**
  String get nativeText49b697f23634;

  /// No description provided for @nativeText6a31b23b4698.
  ///
  /// In zh, this message translates to:
  /// **'读取报告记录…'**
  String get nativeText6a31b23b4698;

  /// No description provided for @nativeText437b6fa3d8f2.
  ///
  /// In zh, this message translates to:
  /// **'记录读取失败，未生成报告；原数据保留。'**
  String get nativeText437b6fa3d8f2;

  /// No description provided for @nativeText08483da37a07.
  ///
  /// In zh, this message translates to:
  /// **'口腔护理数据报告'**
  String get nativeText08483da37a07;

  /// No description provided for @nativeText776a03c815c2.
  ///
  /// In zh, this message translates to:
  /// **'有效记录均值的等权平均'**
  String get nativeText776a03c815c2;

  /// No description provided for @nativeText3d8d52e8ad4c.
  ///
  /// In zh, this message translates to:
  /// **'当前范围暂无记录，不生成模型图。未观测不代表0%。'**
  String get nativeText3d8d52e8ad4c;

  /// No description provided for @nativeText5f800c1ca8c6.
  ///
  /// In zh, this message translates to:
  /// **'最新记录牙列待核实，模型截图不可生成；不按当前年龄补号。'**
  String get nativeText5f800c1ca8c6;

  /// No description provided for @nativeTextd93c146b6714.
  ///
  /// In zh, this message translates to:
  /// **'PDF包含全部所选记录的逐牙位数值、演示分档、趋势、未观测区域和Demo边界；不生成护理建议或诊断。'**
  String get nativeTextd93c146b6714;

  /// No description provided for @nativeText00acecfa977e.
  ///
  /// In zh, this message translates to:
  /// **'牙齿模型三视角'**
  String get nativeText00acecfa977e;

  /// No description provided for @nativeTextd4002b35356b.
  ///
  /// In zh, this message translates to:
  /// **'正在生成报告或等待系统操作，请稍候…'**
  String get nativeTextd4002b35356b;

  /// No description provided for @nativeText7eda4ddd15d1.
  ///
  /// In zh, this message translates to:
  /// **'预览 PDF'**
  String get nativeText7eda4ddd15d1;

  /// No description provided for @nativeText26d24440d8fd.
  ///
  /// In zh, this message translates to:
  /// **'分享 / 保存 PDF'**
  String get nativeText26d24440d8fd;

  /// No description provided for @nativeText230698262cef.
  ///
  /// In zh, this message translates to:
  /// **'打印 PDF'**
  String get nativeText230698262cef;

  /// No description provided for @nativeText18ad16b54aa5.
  ///
  /// In zh, this message translates to:
  /// **'分享后通过系统选择保存位置或目标应用；取消操作不代表已保存。仅供参考，不替代专业牙医检查。'**
  String get nativeText18ad16b54aa5;

  /// No description provided for @nativeText1dad7d07dd26.
  ///
  /// In zh, this message translates to:
  /// **'三张模型截图全部就绪后才能导出。截图失败时请重新进入报告重试；数值仍可查看。'**
  String get nativeText1dad7d07dd26;

  /// No description provided for @nativeText77bdedd4df22.
  ///
  /// In zh, this message translates to:
  /// **'用户基本信息'**
  String get nativeText77bdedd4df22;

  /// No description provided for @nativeText6cbea76707b0.
  ///
  /// In zh, this message translates to:
  /// **'口径：各次有效牙位均值等权平均；未观测不进入分母。覆盖参数不是实测牙面面积或疾病诊断。'**
  String get nativeText6cbea76707b0;

  /// No description provided for @nativeTextb566da5fef99.
  ///
  /// In zh, this message translates to:
  /// **'历史设备元数据未保存时如实标为“历史未记录”；不按当前设备回填。'**
  String get nativeTextb566da5fef99;

  /// No description provided for @nativeTexte2c8c16118aa.
  ///
  /// In zh, this message translates to:
  /// **'检测历史'**
  String get nativeTexte2c8c16118aa;

  /// No description provided for @nativeText108d670a8103.
  ///
  /// In zh, this message translates to:
  /// **'当前范围暂无记录。未检测不代表0%或健康。'**
  String get nativeText108d670a8103;

  /// No description provided for @nativeText9ae070046a0c.
  ///
  /// In zh, this message translates to:
  /// **'覆盖率'**
  String get nativeText9ae070046a0c;

  /// No description provided for @nativeText839571ad3561.
  ///
  /// In zh, this message translates to:
  /// **'演示分档'**
  String get nativeText839571ad3561;

  /// No description provided for @nativeTextccf9206892f8.
  ///
  /// In zh, this message translates to:
  /// **'待核实'**
  String get nativeTextccf9206892f8;

  /// No description provided for @nativeText063dc8c4fc6c.
  ///
  /// In zh, this message translates to:
  /// **'20乳牙'**
  String get nativeText063dc8c4fc6c;

  /// No description provided for @nativeText65e9f79aa316.
  ///
  /// In zh, this message translates to:
  /// **'32恒牙'**
  String get nativeText65e9f79aa316;

  /// No description provided for @nativeText1dbaf926b82f.
  ///
  /// In zh, this message translates to:
  /// **'趋势图与每日数据'**
  String get nativeText1dbaf926b82f;

  /// No description provided for @nativeTextdf22bf6d8600.
  ///
  /// In zh, this message translates to:
  /// **'按当地日历聚合，每日点是当日有效记录均值的等权平均；缺失日期留断点。'**
  String get nativeTextdf22bf6d8600;

  /// No description provided for @nativeText069fe4c291b5.
  ///
  /// In zh, this message translates to:
  /// **'至少两个有效观测日期才绘制变化图；当前数据不足。'**
  String get nativeText069fe4c291b5;

  /// No description provided for @nativeTextc1b0d98f1701.
  ///
  /// In zh, this message translates to:
  /// **'0 / 轻 / 中 / 高 / 未观测'**
  String get nativeTextc1b0d98f1701;

  /// No description provided for @nativeText1566a7f98fe7.
  ///
  /// In zh, this message translates to:
  /// **'频率=阳性次数/有效观测次数，未观测不计分母。乳牙和恒牙分开；这是演示统计，不是疾病风险。'**
  String get nativeText1566a7f98fe7;

  /// No description provided for @nativeTextddec15be331d.
  ///
  /// In zh, this message translates to:
  /// **'无阳性观测记录。未观测另列。'**
  String get nativeTextddec15be331d;

  /// No description provided for @nativeTextc97477e3f333.
  ///
  /// In zh, this message translates to:
  /// **'阳性 / 观测'**
  String get nativeTextc97477e3f333;

  /// No description provided for @nativeText98cbdc548557.
  ///
  /// In zh, this message translates to:
  /// **'频率'**
  String get nativeText98cbdc548557;

  /// No description provided for @nativeText2f8f2094347f.
  ///
  /// In zh, this message translates to:
  /// **'无可确认牙列的最新记录，不生成模型截图。'**
  String get nativeText2f8f2094347f;

  /// No description provided for @nativeTexte47054c8f06e.
  ///
  /// In zh, this message translates to:
  /// **'左右按模型自身方向；三图同距离、俯仰与缩放。教学示意并非个人扫描。默认白色不能区分未观测和已观测0%，以表格为准。'**
  String get nativeTexte47054c8f06e;

  /// No description provided for @nativeText0b1ee8bcc839.
  ///
  /// In zh, this message translates to:
  /// **'牙位分布与严重程度（演示分档）'**
  String get nativeText0b1ee8bcc839;

  /// No description provided for @nativeText399fcc1086e4.
  ///
  /// In zh, this message translates to:
  /// **'分档：0%=零；(0,12]%轻；(12,24]%中；>24%高。仅客观演示分类，不是临床严重程度。'**
  String get nativeText399fcc1086e4;

  /// No description provided for @nativeTextff7c67278c8f.
  ///
  /// In zh, this message translates to:
  /// **'观测状态'**
  String get nativeTextff7c67278c8f;

  /// No description provided for @nativeText2aecd93622a9.
  ///
  /// In zh, this message translates to:
  /// **'已观测'**
  String get nativeText2aecd93622a9;

  /// No description provided for @nativeTextf6ce7ba761f9.
  ///
  /// In zh, this message translates to:
  /// **'未观测不计入覆盖参数均值，不能解释为0%或健康。未观测与已观测0%分别保存。'**
  String get nativeTextf6ce7ba761f9;

  /// No description provided for @nativeTextd6ade47b5869.
  ///
  /// In zh, this message translates to:
  /// **'数据边界'**
  String get nativeTextd6ade47b5869;

  /// No description provided for @nativeTextd0d47a5c37be.
  ///
  /// In zh, this message translates to:
  /// **'Demo / 演示数据。未调用摄像头、真实设备、后端或AI服务，不生成护理建议或诊断。模型是程序化教学示意；菌斑Shader为视觉模拟，不持久化业务数据。儿童教学模型为约3岁完整20乳牙，不代表所有儿童，暂不支持混合牙列。'**
  String get nativeTextd0d47a5c37be;

  /// No description provided for @nativeText75b34dc71ca0.
  ///
  /// In zh, this message translates to:
  /// **'仅供参考，不替代专业牙医检查。'**
  String get nativeText75b34dc71ca0;

  /// No description provided for @nativeText9d735468b6aa.
  ///
  /// In zh, this message translates to:
  /// **'AI Tooth Elf | Demo / 演示数据'**
  String get nativeText9d735468b6aa;

  /// No description provided for @nativeText2e29846fa090.
  ///
  /// In zh, this message translates to:
  /// **'照顾牙齿，\n也照顾每一个微笑。'**
  String get nativeText2e29846fa090;

  /// No description provided for @nativeText74433f419691.
  ///
  /// In zh, this message translates to:
  /// **'请输入任意演示昵称'**
  String get nativeText74433f419691;

  /// No description provided for @nativeText951fee8a3a15.
  ///
  /// In zh, this message translates to:
  /// **'请确认演示说明'**
  String get nativeText951fee8a3a15;

  /// No description provided for @nativeText8708e2f3788d.
  ///
  /// In zh, this message translates to:
  /// **'请先勾选确认，了解此为 Demo。'**
  String get nativeText8708e2f3788d;

  /// No description provided for @nativeTextd964a6fe8905.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · {p1} · 安卓验收演示\n所有连接、检测和助手回复均为 Demo / 演示数据'**
  String nativeTextd964a6fe8905(String p0, String p1);

  /// No description provided for @nativeText91979aec64bd.
  ///
  /// In zh, this message translates to:
  /// **'中文界面预览'**
  String get nativeText91979aec64bd;

  /// No description provided for @nativeText1f610986649b.
  ///
  /// In zh, this message translates to:
  /// **'语言选中状态演示'**
  String get nativeText1f610986649b;

  /// No description provided for @nativeText6d72714bb76d.
  ///
  /// In zh, this message translates to:
  /// **'两分钟，认真照顾自己'**
  String get nativeText6d72714bb76d;

  /// No description provided for @nativeTextca6037005117.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · {p1} · 本地演示计时'**
  String nativeTextca6037005117(String p0, String p1);

  /// No description provided for @nativeText40d50e640bef.
  ///
  /// In zh, this message translates to:
  /// **'演示已结束'**
  String get nativeText40d50e640bef;

  /// No description provided for @nativeTextb82867b6214e.
  ///
  /// In zh, this message translates to:
  /// **'正在计时'**
  String get nativeTextb82867b6214e;

  /// No description provided for @nativeTextc1e032f6be9a.
  ///
  /// In zh, this message translates to:
  /// **'准备开始'**
  String get nativeTextc1e032f6be9a;

  /// No description provided for @nativeTextb553d5839f2f.
  ///
  /// In zh, this message translates to:
  /// **'轻轻移动，让每一侧都被照顾'**
  String get nativeTextb553d5839f2f;

  /// No description provided for @nativeText8d12fc0d4eb2.
  ///
  /// In zh, this message translates to:
  /// **'暂停'**
  String get nativeText8d12fc0d4eb2;

  /// No description provided for @nativeTextd2bb025a2e51.
  ///
  /// In zh, this message translates to:
  /// **'开始'**
  String get nativeTextd2bb025a2e51;

  /// No description provided for @nativeText824d777753c6.
  ///
  /// In zh, this message translates to:
  /// **'结束演示'**
  String get nativeText824d777753c6;

  /// No description provided for @nativeText2c32d5e5e52f.
  ///
  /// In zh, this message translates to:
  /// **'进入检测演示'**
  String get nativeText2c32d5e5e52f;

  /// No description provided for @nativeText44a7aa1cd214.
  ///
  /// In zh, this message translates to:
  /// **'未控制真实牙刷，不读取刷牙姿态，不生成刷牙质量评分，也不写入真实刷牙记录。离开此页或进入后台会暂停计时。'**
  String get nativeText44a7aa1cd214;

  /// No description provided for @nativeTextaf844d0d210e.
  ///
  /// In zh, this message translates to:
  /// **'模拟连接与固定电量86%，不访问蓝牙。'**
  String get nativeTextaf844d0d210e;

  /// No description provided for @nativeTexta6077871c6e1.
  ///
  /// In zh, this message translates to:
  /// **'上牙定位 → 取出翻转 → 下牙定位；不调用摄像头或保存照片。'**
  String get nativeTexta6077871c6e1;

  /// No description provided for @nativeText06fe742db95d.
  ///
  /// In zh, this message translates to:
  /// **'固定 Mock：24帧选18帧，不是实际图像质量评价。'**
  String get nativeText06fe742db95d;

  /// No description provided for @nativeText28543f1b6ea2.
  ///
  /// In zh, this message translates to:
  /// **'仅播放本地等待动画，不调用 AI 或图像识别。'**
  String get nativeText28543f1b6ea2;

  /// No description provided for @nativeTexta0dff6605c7e.
  ///
  /// In zh, this message translates to:
  /// **'按会话成员牙列加载固定模板，包含未观测与已观测0%。'**
  String get nativeTexta0dff6605c7e;

  /// No description provided for @nativeTextf9fe3ce7bf06.
  ///
  /// In zh, this message translates to:
  /// **'草稿已生成，在结果页显式保存才写入档案。'**
  String get nativeTextf9fe3ce7bf06;

  /// No description provided for @nativeTextfe2313137cb3.
  ///
  /// In zh, this message translates to:
  /// **'了解自己的牙齿，从这里开始'**
  String get nativeTextfe2313137cb3;

  /// No description provided for @nativeText0daaffaaf7a5.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · 检测流程演示'**
  String nativeText0daaffaaf7a5(String p0);

  /// No description provided for @nativeText4e84401b9042.
  ///
  /// In zh, this message translates to:
  /// **'第 {p0} / 6 步'**
  String nativeText4e84401b9042(String p0);

  /// No description provided for @nativeTexte1506406a5bd.
  ///
  /// In zh, this message translates to:
  /// **'设备'**
  String get nativeTexte1506406a5bd;

  /// No description provided for @nativeText6a0ae77f8d9c.
  ///
  /// In zh, this message translates to:
  /// **'采集'**
  String get nativeText6a0ae77f8d9c;

  /// No description provided for @nativeText275a3a6a92e5.
  ///
  /// In zh, this message translates to:
  /// **'筛帧'**
  String get nativeText275a3a6a92e5;

  /// No description provided for @nativeText2af437d328db.
  ///
  /// In zh, this message translates to:
  /// **'分析'**
  String get nativeText2af437d328db;

  /// No description provided for @nativeTextbb7ef73495dd.
  ///
  /// In zh, this message translates to:
  /// **'结果'**
  String get nativeTextbb7ef73495dd;

  /// No description provided for @nativeText9e1811e6e6ec.
  ///
  /// In zh, this message translates to:
  /// **'Demo / 演示数据 · 不采集照片、不调用 AI；切换成员或重新开始会丢弃未保存草稿。覆盖率不是疾病诊断。'**
  String get nativeText9e1811e6e6ec;

  /// No description provided for @nativeText73803c918b43.
  ///
  /// In zh, this message translates to:
  /// **'保存失败，草稿仍保留；未覆盖损坏的历史数据，请检查存储后重试。'**
  String get nativeText73803c918b43;

  /// No description provided for @nativeTextc76616ef48cb.
  ///
  /// In zh, this message translates to:
  /// **'暂无当前成员的检测草稿。请先完成六步演示，未检测不代表0%。'**
  String get nativeTextc76616ef48cb;

  /// No description provided for @nativeTextbd9f7978a51d.
  ///
  /// In zh, this message translates to:
  /// **'牙位分布 · Demo'**
  String get nativeTextbd9f7978a51d;

  /// No description provided for @nativeText3f829e67b83c.
  ///
  /// In zh, this message translates to:
  /// **'检测摘要'**
  String get nativeText3f829e67b83c;

  /// No description provided for @nativeTextea98c6954bbb.
  ///
  /// In zh, this message translates to:
  /// **'已保存到本地档案'**
  String get nativeTextea98c6954bbb;

  /// No description provided for @nativeText5d22d3bcb03c.
  ///
  /// In zh, this message translates to:
  /// **'未保存草稿'**
  String get nativeText5d22d3bcb03c;

  /// No description provided for @nativeTextd1b9fbd7e262.
  ///
  /// In zh, this message translates to:
  /// **'有效观测牙位覆盖参数均值'**
  String get nativeTextd1b9fbd7e262;

  /// No description provided for @nativeText649bc2e7fd01.
  ///
  /// In zh, this message translates to:
  /// **'已观测 {p0} / {p1} 牙位；未观测 {p2}'**
  String nativeText649bc2e7fd01(String p0, String p1, String p2);

  /// No description provided for @nativeText6bdb4435095e.
  ///
  /// In zh, this message translates to:
  /// **'正在保存…'**
  String get nativeText6bdb4435095e;

  /// No description provided for @nativeText471dbd37585d.
  ///
  /// In zh, this message translates to:
  /// **'查看牙位详情'**
  String get nativeText471dbd37585d;

  /// No description provided for @nativeText8c9cc4450397.
  ///
  /// In zh, this message translates to:
  /// **'Demo / 演示数据 · 未保存草稿不会进入档案或趋势。模型为教学示意，覆盖参数不是实测面积或疾病诊断。'**
  String get nativeText8c9cc4450397;

  /// No description provided for @nativeText427b523b41ea.
  ///
  /// In zh, this message translates to:
  /// **'正在读取本地演示记录…'**
  String get nativeText427b523b41ea;

  /// No description provided for @nativeText7155b389f1e6.
  ///
  /// In zh, this message translates to:
  /// **'本地演示记录读取失败，未将错误当作无菌斑。'**
  String get nativeText7155b389f1e6;

  /// No description provided for @nativeText1133d6759e10.
  ///
  /// In zh, this message translates to:
  /// **'重试读取'**
  String get nativeText1133d6759e10;

  /// No description provided for @nativeText574e39cab33f.
  ///
  /// In zh, this message translates to:
  /// **'该记录牙列待核实：仅展示空教学模板，不向模型写入记录；原始数值保留在下方。'**
  String get nativeText574e39cab33f;

  /// No description provided for @nativeTextfabc845ca065.
  ///
  /// In zh, this message translates to:
  /// **'乳牙教学示意（约3岁完整乳牙列）· 20颗乳牙。暂不支持混合牙列；不代表个人实际牙齿状态。'**
  String get nativeTextfabc845ca065;

  /// No description provided for @nativeTextc2a45fa93e3c.
  ///
  /// In zh, this message translates to:
  /// **'存在牙列待核实的历史记录，未向模型写入。'**
  String get nativeTextc2a45fa93e3c;

  /// No description provided for @nativeTextfda2fe18c5f9.
  ///
  /// In zh, this message translates to:
  /// **'当前牙列/记录暂无匹配数据；其他牙列记录保留，未改号或转为0%。'**
  String get nativeTextfda2fe18c5f9;

  /// No description provided for @nativeText0e4568e534de.
  ///
  /// In zh, this message translates to:
  /// **'牙齿护理摘要'**
  String get nativeText0e4568e534de;

  /// No description provided for @nativeTextd506c8d3558f.
  ///
  /// In zh, this message translates to:
  /// **'已检测牙位覆盖参数均值'**
  String get nativeTextd506c8d3558f;

  /// No description provided for @nativeTextaa4fa71dcdf5.
  ///
  /// In zh, this message translates to:
  /// **'有效观测 {p0} 牙位 · 完整牙列范围待核实'**
  String nativeTextaa4fa71dcdf5(String p0);

  /// No description provided for @nativeText3c68d690eba0.
  ///
  /// In zh, this message translates to:
  /// **'已检测 {p0} / {p1} 牙位'**
  String nativeText3c68d690eba0(String p0, String p1);

  /// No description provided for @nativeText96ee78ce2ac9.
  ///
  /// In zh, this message translates to:
  /// **'有演示菌斑 {p0} 牙位；不推算完整未观测数'**
  String nativeText96ee78ce2ac9(String p0);

  /// No description provided for @nativeTextbc66e6a19432.
  ///
  /// In zh, this message translates to:
  /// **'有演示菌斑 {p0} 牙位 · 未检测 {p1} 牙位'**
  String nativeTextbc66e6a19432(String p0, String p1);

  /// No description provided for @nativeTextdef2ea02d273.
  ///
  /// In zh, this message translates to:
  /// **'菌斑覆盖参数属于模拟指标，不是龋齿、牙周炎等疾病诊断。未检测牙位与已检测 0% 分别记录，不能从模型颜色反推数值。'**
  String get nativeTextdef2ea02d273;

  /// No description provided for @nativeText73e3eeb6e9ee.
  ///
  /// In zh, this message translates to:
  /// **'原记录数值 · 牙列待核实'**
  String get nativeText73e3eeb6e9ee;

  /// No description provided for @nativeTextfef975d63fdf.
  ///
  /// In zh, this message translates to:
  /// **'模型为程序化教学示意，不是个体口腔扫描。紫红色 #a32178 为牙冠局部模拟斑块，100% 参数仍可能保留白色牙尖；覆盖参数不等于真实牙面面积。'**
  String get nativeTextfef975d63fdf;

  /// No description provided for @nativeText057088340ecb.
  ///
  /// In zh, this message translates to:
  /// **'FDI {p0} · 牙位详情'**
  String nativeText057088340ecb(String p0);

  /// No description provided for @nativeText144f97adbe53.
  ///
  /// In zh, this message translates to:
  /// **'有演示菌斑'**
  String get nativeText144f97adbe53;

  /// No description provided for @nativeText11bae0cd4c7d.
  ///
  /// In zh, this message translates to:
  /// **'该牙位演示覆盖参数'**
  String get nativeText11bae0cd4c7d;

  /// No description provided for @nativeTextbbecad8a1a3a.
  ///
  /// In zh, this message translates to:
  /// **'数据来自当前成员、当前记录。未检测不代表 0% 或健康；本信息不是医学诊断。'**
  String get nativeTextbbecad8a1a3a;

  /// No description provided for @nativeTexte4b623175064.
  ///
  /// In zh, this message translates to:
  /// **'截图已保存 · Demo'**
  String get nativeTexte4b623175064;

  /// No description provided for @nativeTextb89089c3d6aa.
  ///
  /// In zh, this message translates to:
  /// **'已保存到应用本地存储，关联当前成员和记录。'**
  String get nativeTextb89089c3d6aa;

  /// No description provided for @nativeText802d8859c6ff.
  ///
  /// In zh, this message translates to:
  /// **'截图保存失败'**
  String get nativeText802d8859c6ff;

  /// No description provided for @nativeTextf1a11d59289f.
  ///
  /// In zh, this message translates to:
  /// **'本地存储不可用或空间不足，未声称保存成功。请重试。'**
  String get nativeTextf1a11d59289f;

  /// No description provided for @nativeTexte435180af20d.
  ///
  /// In zh, this message translates to:
  /// **'已保存的模型截图'**
  String get nativeTexte435180af20d;

  /// No description provided for @nativeText829267ec798d.
  ///
  /// In zh, this message translates to:
  /// **'当前成员、当前记录还没有已保存截图。'**
  String get nativeText829267ec798d;

  /// No description provided for @nativeText6aa27f14bff1.
  ///
  /// In zh, this message translates to:
  /// **'读取失败'**
  String get nativeText6aa27f14bff1;

  /// No description provided for @nativeTextf6a3810d1957.
  ///
  /// In zh, this message translates to:
  /// **'无法读取本地截图，请检查存储后重试。'**
  String get nativeTextf6a3810d1957;

  /// No description provided for @nativeText1ba6b9f7a8d5.
  ///
  /// In zh, this message translates to:
  /// **'记录包含当前牙列模型不支持的牙位；这些牙位没有按 0% 写入模型。'**
  String get nativeText1ba6b9f7a8d5;

  /// No description provided for @nativeText796a53389700.
  ///
  /// In zh, this message translates to:
  /// **'Demo / 演示数据 · {p0} · 模型内拖动旋转、双指缩放；在模型外滚动页面。清除仅影响显示，重载后恢复已存记录。'**
  String nativeText796a53389700(String p0);

  /// No description provided for @nativeText2c706d6a3f7b.
  ///
  /// In zh, this message translates to:
  /// **'当前是 20 乳牙位二维模板，非儿童真实 3D 牙列。成人 32 恒牙模型未用于冒充乳牙。'**
  String get nativeText2c706d6a3f7b;

  /// No description provided for @nativeTextebf787368532.
  ///
  /// In zh, this message translates to:
  /// **'牙位 {p0}'**
  String nativeTextebf787368532(String p0);

  /// No description provided for @nativeText965c659c9543.
  ///
  /// In zh, this message translates to:
  /// **'护理小伙伴：还没有演示检测记录。'**
  String get nativeText965c659c9543;

  /// No description provided for @nativeText667e9fd5b078.
  ///
  /// In zh, this message translates to:
  /// **'护理小伙伴：最高演示参数为 {p0}，一起看看需要关注的牙位吧。分档不代表临床严重程度。'**
  String nativeText667e9fd5b078(String p0);

  /// No description provided for @nativeTextcc339931c2b3.
  ///
  /// In zh, this message translates to:
  /// **'{p0}，微笑从今天开始'**
  String nativeTextcc339931c2b3(String p0);

  /// No description provided for @nativeText7345c9b59710.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · 本地演示数据'**
  String nativeText7345c9b59710(String p0);

  /// No description provided for @nativeTexta04289bdb61e.
  ///
  /// In zh, this message translates to:
  /// **'{p0} / 2 次'**
  String nativeTexta04289bdb61e(String p0);

  /// No description provided for @nativeText1714be773bc6.
  ///
  /// In zh, this message translates to:
  /// **'目标 2 次 · Demo'**
  String get nativeText1714be773bc6;

  /// No description provided for @nativeText864675cf2035.
  ///
  /// In zh, this message translates to:
  /// **'每天 2 次 · 空白为无记录'**
  String get nativeText864675cf2035;

  /// No description provided for @nativeText0ab0e74b8d44.
  ///
  /// In zh, this message translates to:
  /// **'{p0} / {p1} 牙位已检测\n{p2}'**
  String nativeText0ab0e74b8d44(String p0, String p1, String p2);

  /// No description provided for @nativeText95f9006c3ca3.
  ///
  /// In zh, this message translates to:
  /// **'选择演示模式'**
  String get nativeText95f9006c3ca3;

  /// No description provided for @nativeText7d245f59c7eb.
  ///
  /// In zh, this message translates to:
  /// **'☀ 早晨    {p0}'**
  String nativeText7d245f59c7eb(String p0);

  /// No description provided for @nativeTextf64a4a15fb96.
  ///
  /// In zh, this message translates to:
  /// **'☾ 晚间    尚未记录'**
  String get nativeTextf64a4a15fb96;

  /// No description provided for @nativeTexte42579208480.
  ///
  /// In zh, this message translates to:
  /// **'全部记录'**
  String get nativeTexte42579208480;

  /// No description provided for @nativeText519d3ce7420d.
  ///
  /// In zh, this message translates to:
  /// **'58 天'**
  String get nativeText519d3ce7420d;

  /// No description provided for @nativeText47ea31e020b5.
  ///
  /// In zh, this message translates to:
  /// **'剩余使用周期 · 已使用 32 天'**
  String get nativeText47ea31e020b5;

  /// No description provided for @nativeText2d9e5c0107ee.
  ///
  /// In zh, this message translates to:
  /// **'管理设备'**
  String get nativeText2d9e5c0107ee;

  /// No description provided for @nativeTextac4f5930ccbd.
  ///
  /// In zh, this message translates to:
  /// **'V6 · 概念整机'**
  String get nativeTextac4f5930ccbd;

  /// No description provided for @nativeText88a3d894c833.
  ///
  /// In zh, this message translates to:
  /// **'儿童版调用 setAge(3)，筛选乳牙，并适配牙龈和菌斑可视化。本 APP 增加牙列选择、业务隔离与交互桥接。'**
  String get nativeText88a3d894c833;

  /// No description provided for @nativeTextbae3bfd48320.
  ///
  /// In zh, this message translates to:
  /// **'DentalVista / Three.js 完整许可'**
  String get nativeTextbae3bfd48320;

  /// No description provided for @nativeText23da53a48395.
  ///
  /// In zh, this message translates to:
  /// **'许可读取失败，请重新打开；未将缺失内容标为已展示。'**
  String get nativeText23da53a48395;

  /// No description provided for @nativeText6f6ef5650ea3.
  ///
  /// In zh, this message translates to:
  /// **'正在读取离线许可…'**
  String get nativeText6f6ef5650ea3;

  /// No description provided for @nativeTexte2600434da36.
  ///
  /// In zh, this message translates to:
  /// **'本地模型初始化超时，请重试'**
  String get nativeTexte2600434da36;

  /// No description provided for @nativeTextb8b9e40f8e41.
  ///
  /// In zh, this message translates to:
  /// **'当前系统 WebView 缺少模型所需的 JavaScript 或 WebGL2。请更新 Android System WebView 后重试；牙位数据仍可在下方查看。'**
  String get nativeTextb8b9e40f8e41;

  /// No description provided for @nativeText0cbbad9eed8c.
  ///
  /// In zh, this message translates to:
  /// **'本地模型未能启动：{p0}'**
  String nativeText0cbbad9eed8c(String p0);

  /// No description provided for @nativeTextf2dca15a0608.
  ///
  /// In zh, this message translates to:
  /// **'模型数据恢复失败，请重试；未将不支持牙位当作0%。'**
  String get nativeTextf2dca15a0608;

  /// No description provided for @nativeTextd4ae4c89dc79.
  ///
  /// In zh, this message translates to:
  /// **'此平台尚无 WebView 实现。请在 Android App 或 Flutter Web 中查看本地真实 3D 模型。'**
  String get nativeTextd4ae4c89dc79;

  /// No description provided for @nativeTextbb878215354e.
  ///
  /// In zh, this message translates to:
  /// **'正在初始化本地真实 3D 模型…'**
  String get nativeTextbb878215354e;

  /// No description provided for @nativeText71d6d3149ae2.
  ///
  /// In zh, this message translates to:
  /// **'{p0}教学模型'**
  String nativeText71d6d3149ae2(String p0);

  /// No description provided for @nativeText819da34da3d1.
  ///
  /// In zh, this message translates to:
  /// **'真实牙刷 GLB 模型'**
  String get nativeText819da34da3d1;

  /// No description provided for @nativeTextc63d6e9f3ca9.
  ///
  /// In zh, this message translates to:
  /// **'本地模型加载失败：{p0}'**
  String nativeTextc63d6e9f3ca9(String p0);

  /// No description provided for @nativeText78a53ce83c66.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · {p1} 岁 · {p2}'**
  String nativeText78a53ce83c66(String p0, String p1, String p2);

  /// No description provided for @nativeTexteb2d755afe43.
  ///
  /// In zh, this message translates to:
  /// **'AI 护牙精灵 V6 · 模拟连接'**
  String get nativeTexteb2d755afe43;

  /// No description provided for @nativeText11dad921781a.
  ///
  /// In zh, this message translates to:
  /// **'报告排版预览 UI'**
  String get nativeText11dad921781a;

  /// No description provided for @nativeTextbddce9b5ae59.
  ///
  /// In zh, this message translates to:
  /// **'简体中文（选择演示）'**
  String get nativeTextbddce9b5ae59;

  /// No description provided for @nativeTextbab1b19973cd.
  ///
  /// In zh, this message translates to:
  /// **'English（选择演示）'**
  String get nativeTextbab1b19973cd;

  /// No description provided for @nativeText70ee1fd2b9dd.
  ///
  /// In zh, this message translates to:
  /// **'关于此演示'**
  String get nativeText70ee1fd2b9dd;

  /// No description provided for @nativeTextb761e98bb9e7.
  ///
  /// In zh, this message translates to:
  /// **'关于 AI 护牙精灵'**
  String get nativeTextb761e98bb9e7;

  /// No description provided for @nativeTextbcf8d0459a18.
  ///
  /// In zh, this message translates to:
  /// **'当前为 Stage 3D 演示版 {p0}（{p1}），对应网页 {p2}。登录、设备、记录、检测与助手均为 Demo。牙齿仅在局部 WebView 展示，页面与导航由 Flutter 实现。'**
  String nativeTextbcf8d0459a18(String p0, String p1, String p2);

  /// No description provided for @nativeText2d6d1145e673.
  ///
  /// In zh, this message translates to:
  /// **'第三方许可'**
  String get nativeText2d6d1145e673;

  /// No description provided for @nativeTextc38aeb196941.
  ///
  /// In zh, this message translates to:
  /// **'返回演示登录页'**
  String get nativeTextc38aeb196941;

  /// No description provided for @nativeText1f2cd39e3358.
  ///
  /// In zh, this message translates to:
  /// **'{p0} 岁 · {p1}'**
  String nativeText1f2cd39e3358(String p0, String p1);

  /// No description provided for @nativeText0d1b7cc25885.
  ///
  /// In zh, this message translates to:
  /// **'暂无演示检测记录'**
  String get nativeText0d1b7cc25885;

  /// No description provided for @nativeText6788aa13f6ca.
  ///
  /// In zh, this message translates to:
  /// **'独立的预置演示记录'**
  String get nativeText6788aa13f6ca;

  /// No description provided for @nativeText0f2de34ddef8.
  ///
  /// In zh, this message translates to:
  /// **'成员记录按用户、牙位和时间分开。切换不会把另一位成员的数据带入当前视图。'**
  String get nativeText0f2de34ddef8;

  /// No description provided for @nativeTextb88a3404706f.
  ///
  /// In zh, this message translates to:
  /// **'添加家庭成员 · 表单示意'**
  String get nativeTextb88a3404706f;

  /// No description provided for @nativeTexta566c109f4be.
  ///
  /// In zh, this message translates to:
  /// **'本阶段仅预览表单结构，提交不会新增或保存成员。'**
  String get nativeTexta566c109f4be;

  /// No description provided for @nativeText5ad6e920549f.
  ///
  /// In zh, this message translates to:
  /// **'请填写称呼'**
  String get nativeText5ad6e920549f;

  /// No description provided for @nativeText5ea301aced72.
  ///
  /// In zh, this message translates to:
  /// **'提交反馈演示'**
  String get nativeText5ea301aced72;

  /// No description provided for @nativeText6e04e58aa3da.
  ///
  /// In zh, this message translates to:
  /// **'表单校验完成；未新增真实成员。'**
  String get nativeText6e04e58aa3da;

  /// No description provided for @nativeTextc540895a21b4.
  ///
  /// In zh, this message translates to:
  /// **'语言选择状态演示'**
  String get nativeTextc540895a21b4;

  /// No description provided for @nativeTextc305365a97ef.
  ///
  /// In zh, this message translates to:
  /// **'当前仅演示语言选择，本次会话内保留。不提供全站英文翻译；报告预览可独立切换中英文。'**
  String get nativeTextc305365a97ef;

  /// No description provided for @nativeText262150836f0a.
  ///
  /// In zh, this message translates to:
  /// **'语言选择'**
  String get nativeText262150836f0a;

  /// No description provided for @nativeTextab6a52aa984a.
  ///
  /// In zh, this message translates to:
  /// **'已保留本次演示的选中状态，全站翻译尚未实现。'**
  String get nativeTextab6a52aa984a;

  /// No description provided for @nativeTextc9fece1f9489.
  ///
  /// In zh, this message translates to:
  /// **'让护理设备，随手可见'**
  String get nativeTextc9fece1f9489;

  /// No description provided for @nativeText3c63accc70ab.
  ///
  /// In zh, this message translates to:
  /// **'设备名称、连接、电量和刷头周期均为 Demo'**
  String get nativeText3c63accc70ab;

  /// No description provided for @nativeText89c782dede72.
  ///
  /// In zh, this message translates to:
  /// **'AI 护牙精灵 V6'**
  String get nativeText89c782dede72;

  /// No description provided for @nativeTexte1e28fb7b645.
  ///
  /// In zh, this message translates to:
  /// **'模拟断开'**
  String get nativeTexte1e28fb7b645;

  /// No description provided for @nativeText4816b5feb170.
  ///
  /// In zh, this message translates to:
  /// **'返回设备列表'**
  String get nativeText4816b5feb170;

  /// No description provided for @nativeText30c4a68f54e7.
  ///
  /// In zh, this message translates to:
  /// **'查看设备详情'**
  String get nativeText30c4a68f54e7;

  /// No description provided for @nativeText58f3b914ff55.
  ///
  /// In zh, this message translates to:
  /// **'搜索演示设备'**
  String get nativeText58f3b914ff55;

  /// No description provided for @nativeTexte0eb0e0a6fcb.
  ///
  /// In zh, this message translates to:
  /// **'未扫描蓝牙。V6-Demo 是固定演示设备。'**
  String get nativeTexte0eb0e0a6fcb;

  /// No description provided for @nativeTextcf243b13b6ee.
  ///
  /// In zh, this message translates to:
  /// **'按 90 天周期演示 · 已使用 32 天'**
  String get nativeTextcf243b13b6ee;

  /// No description provided for @nativeText342aa3bcf997.
  ///
  /// In zh, this message translates to:
  /// **'记录已更换 · 演示'**
  String get nativeText342aa3bcf997;

  /// No description provided for @nativeText48654bca4926.
  ///
  /// In zh, this message translates to:
  /// **'更换记录反馈'**
  String get nativeText48654bca4926;

  /// No description provided for @nativeTextb77c1847599c.
  ///
  /// In zh, this message translates to:
  /// **'演示记录成功；固定样例周期未改变，未保存实际刷头记录。'**
  String get nativeTextb77c1847599c;

  /// No description provided for @nativeText2dafa7e4aad3.
  ///
  /// In zh, this message translates to:
  /// **'型号：V6 · 概念整机'**
  String get nativeText2dafa7e4aad3;

  /// No description provided for @nativeText7404cd4ff2d8.
  ///
  /// In zh, this message translates to:
  /// **'设备编号：V6-Demo'**
  String get nativeText7404cd4ff2d8;

  /// No description provided for @nativeTextbdbd1c6edced.
  ///
  /// In zh, this message translates to:
  /// **'固件版本：Demo 1.0'**
  String get nativeTextbdbd1c6edced;

  /// No description provided for @nativeText921c46b2b7bf.
  ///
  /// In zh, this message translates to:
  /// **'非真实蓝牙连接，未读取硬件状态。'**
  String get nativeText921c46b2b7bf;

  /// No description provided for @nativeText2e61ede43cc4.
  ///
  /// In zh, this message translates to:
  /// **'此处只演示设备 UI。原始牙刷 GLB 为产品概念模型，不代表临床效果或量产状态。'**
  String get nativeText2e61ede43cc4;

  /// No description provided for @nativeText34265d9a5a4e.
  ///
  /// In zh, this message translates to:
  /// **'让每一次微笑，\n都被好好照顾'**
  String get nativeText34265d9a5a4e;

  /// No description provided for @nativeTextf800a0d80799.
  ///
  /// In zh, this message translates to:
  /// **'仅供日常护理演示\n不用于医学诊断'**
  String get nativeTextf800a0d80799;

  /// No description provided for @nativeText6d1de69c17c7.
  ///
  /// In zh, this message translates to:
  /// **'牙刷电量 {p0}%，Demo / 演示数据'**
  String nativeText6d1de69c17c7(String p0);

  /// No description provided for @nativeText3fd47edce45b.
  ///
  /// In zh, this message translates to:
  /// **'关闭'**
  String get nativeText3fd47edce45b;

  /// No description provided for @nativeTextbd2c427bd7f6.
  ///
  /// In zh, this message translates to:
  /// **'至少两个有效观测日期才显示变化曲线。缺失日期及全未观测记录不补零。'**
  String get nativeTextbd2c427bd7f6;

  /// No description provided for @nativeText4ec37c86ef1a.
  ///
  /// In zh, this message translates to:
  /// **'覆盖参数每日均值变化，0至100%。缺失日期留断点。'**
  String get nativeText4ec37c86ef1a;

  /// No description provided for @nativeText2b7f4d508f65.
  ///
  /// In zh, this message translates to:
  /// **'当前区间没有阳性牙位观测。未观测不表示0%。'**
  String get nativeText2b7f4d508f65;

  /// No description provided for @nativeTextdcb02f1de0fc.
  ///
  /// In zh, this message translates to:
  /// **'FDI {p0} · {p1} · {p2}/{p3} 次有效观测阳性 · {p4}%'**
  String nativeTextdcb02f1de0fc(String p0, String p1, String p2, String p3, String p4);

  /// No description provided for @nativeTextf1085de80ca5.
  ///
  /// In zh, this message translates to:
  /// **'频率 = 阳性次数 / 有效观测次数。未观测不计分母，不代表患病风险。'**
  String get nativeTextf1085de80ca5;

  /// No description provided for @nativeTextb7b46922bb9a.
  ///
  /// In zh, this message translates to:
  /// **'每日牙位观测比例；重复检测分别计数。轻≤12%，中≤24%，高>24%，仅演示分档，非临床严重程度。'**
  String get nativeTextb7b46922bb9a;

  /// No description provided for @nativeText940e9deba922.
  ///
  /// In zh, this message translates to:
  /// **'演示趋势：{p0}'**
  String nativeText940e9deba922(String p0);

  /// No description provided for @preferenceFailure.
  ///
  /// In zh, this message translates to:
  /// **'语言偏好未能保存，本次切换仍有效。'**
  String get preferenceFailure;

  /// No description provided for @languageLoading.
  ///
  /// In zh, this message translates to:
  /// **'正在读取语言偏好…'**
  String get languageLoading;

  /// No description provided for @nativeStageLabel.
  ///
  /// In zh, this message translates to:
  /// **'Stage 6 · 本地 Mock 演示'**
  String get nativeStageLabel;

  /// No description provided for @nativeAbout.
  ///
  /// In zh, this message translates to:
  /// **'当前为 Stage 6 原生演示版。登录、设备连接、检测和助手均为 Demo；仅模型区域使用 WebView。'**
  String get nativeAbout;

  /// No description provided for @dismissSelection.
  ///
  /// In zh, this message translates to:
  /// **'关闭选项'**
  String get dismissSelection;

  /// No description provided for @emptySelection.
  ///
  /// In zh, this message translates to:
  /// **'请选择'**
  String get emptySelection;

  /// No description provided for @nativeExtra6e6d6ddbb7c1.
  ///
  /// In zh, this message translates to:
  /// **'成员'**
  String get nativeExtra6e6d6ddbb7c1;

  /// No description provided for @nativeExtra4fe106e78d8c.
  ///
  /// In zh, this message translates to:
  /// **'报告时间范围'**
  String get nativeExtra4fe106e78d8c;

  /// No description provided for @nativeExtra1ea63aebd76e.
  ///
  /// In zh, this message translates to:
  /// **'检测次数 / 有效检测'**
  String get nativeExtra1ea63aebd76e;

  /// No description provided for @nativeExtra9ee831fcb82d.
  ///
  /// In zh, this message translates to:
  /// **'年龄'**
  String get nativeExtra9ee831fcb82d;

  /// No description provided for @nativeExtra98fbeef2b1fc.
  ///
  /// In zh, this message translates to:
  /// **'生成时间与时区'**
  String get nativeExtra98fbeef2b1fc;

  /// No description provided for @nativeExtra5a7339ebda62.
  ///
  /// In zh, this message translates to:
  /// **'无设备记录'**
  String get nativeExtra5a7339ebda62;

  /// No description provided for @nativeExtra1606e41cc4cf.
  ///
  /// In zh, this message translates to:
  /// **'牙菌斑覆盖参数均值'**
  String get nativeExtra1606e41cc4cf;

  /// No description provided for @nativeExtrab228f6acf45a.
  ///
  /// In zh, this message translates to:
  /// **'对应最新记录'**
  String get nativeExtrab228f6acf45a;

  /// No description provided for @nativeExtra5965f3966044.
  ///
  /// In zh, this message translates to:
  /// **'设备历史未记录'**
  String get nativeExtra5965f3966044;

  /// No description provided for @nativeExtrafe349c38c30e.
  ///
  /// In zh, this message translates to:
  /// **'未观测FDI'**
  String get nativeExtrafe349c38c30e;

  /// No description provided for @nativeExtra2c8119465116.
  ///
  /// In zh, this message translates to:
  /// **'无（本次全部有观测）'**
  String get nativeExtra2c8119465116;

  /// No description provided for @nativeExtra8cf6aff51b6e.
  ///
  /// In zh, this message translates to:
  /// **'；牙列不明确，完整范围待核实'**
  String get nativeExtra8cf6aff51b6e;

  /// No description provided for @nativeExtra04bc5fac6219.
  ///
  /// In zh, this message translates to:
  /// **'模型内拖动旋转、双指缩放；在模型外滚动页面。清除仅影响显示，重载后恢复已存记录。'**
  String get nativeExtra04bc5fac6219;

  /// No description provided for @nativeExtra4a80946918c3.
  ///
  /// In zh, this message translates to:
  /// **'07:25 · 已完成'**
  String get nativeExtra4a80946918c3;

  /// No description provided for @nativeExtra341df7673348.
  ///
  /// In zh, this message translates to:
  /// **'FDI {p0} · {p1}'**
  String nativeExtra341df7673348(String p0, String p1);

  /// No description provided for @nativeExtra5b039eebb5c9.
  ///
  /// In zh, this message translates to:
  /// **'牙齿模型初始化失败：{p0}'**
  String nativeExtra5b039eebb5c9(String p0);

  /// No description provided for @nativeExtra822144bb4c4f.
  ///
  /// In zh, this message translates to:
  /// **'模型操作失败，请重新加载'**
  String get nativeExtra822144bb4c4f;

  /// No description provided for @nativeExtraa421222c4d22.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · 按年龄自动展示'**
  String nativeExtraa421222c4d22(String p0);

  /// No description provided for @nativeExtrab6ea3876b306.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · 按记录原牙列展示'**
  String nativeExtrab6ea3876b306(String p0);

  /// No description provided for @nativeExtra48e6abd06b10.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · 已检测牙位均值'**
  String nativeExtra48e6abd06b10(String p0);

  /// No description provided for @nativeExtraac52d31dcfcc.
  ///
  /// In zh, this message translates to:
  /// **'历史设备未记录'**
  String get nativeExtraac52d31dcfcc;

  /// No description provided for @nativeExtra75d1a28582b8.
  ///
  /// In zh, this message translates to:
  /// **'{p0} · 暂无草稿'**
  String nativeExtra75d1a28582b8(String p0);

  /// No description provided for @nativeExtra2a7e885ab71d.
  ///
  /// In zh, this message translates to:
  /// **'· 当前'**
  String get nativeExtra2a7e885ab71d;
}

class _AppLocalizationsDelegate extends LocalizationsDelegate<AppLocalizations> {
  const _AppLocalizationsDelegate();

  @override
  Future<AppLocalizations> load(Locale locale) {
    return SynchronousFuture<AppLocalizations>(lookupAppLocalizations(locale));
  }

  @override
  bool isSupported(Locale locale) => <String>['en', 'zh'].contains(locale.languageCode);

  @override
  bool shouldReload(_AppLocalizationsDelegate old) => false;
}

AppLocalizations lookupAppLocalizations(Locale locale) {


  // Lookup logic when only language code is specified.
  switch (locale.languageCode) {
    case 'en': return AppLocalizationsEn();
    case 'zh': return AppLocalizationsZh();
  }

  throw FlutterError(
    'AppLocalizations.delegate failed to load unsupported locale "$locale". This is likely '
    'an issue with the localizations generation tool. Please file an issue '
    'on GitHub with a reproducible sample app and the gen-l10n configuration '
    'that was used.'
  );
}
