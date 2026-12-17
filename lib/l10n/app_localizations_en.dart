import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for English (`en`).
class AppLocalizationsEn extends AppLocalizations {
  AppLocalizationsEn([String locale = 'en']) : super(locale);

  @override
  String get assistantTitle => 'Let’s talk about oral care';

  @override
  String assistantSubtitle(String name) {
    return 'A little time for $name to explore oral care';
  }

  @override
  String get assistantDisclaimer => 'For reference only; not a substitute for a professional dental examination. Mock template replies; no live AI or diagnosis.';

  @override
  String assistantWelcomeAdult(String name) {
    return 'Hello, $name. I can explain demo metrics or read this member’s simulated records. Choose a question to begin.';
  }

  @override
  String assistantWelcomeChild(String name) {
    return 'Hi, $name! I’m your tooth-care buddy. Let’s explore little plaque patches and question marks in our demo records!';
  }

  @override
  String get assistantGreeting => 'Demo · Welcome';

  @override
  String get assistantReply => 'Demo · Template reply';

  @override
  String get assistantUser => 'Your message';

  @override
  String get assistantTyping => 'Preparing a demo reply…';

  @override
  String get assistantInput => 'Ask about oral care';

  @override
  String get assistantPlaceholder => 'For example: what does an unobserved tooth mean?';

  @override
  String get assistantSend => 'Send';

  @override
  String get assistantRetry => 'Retry';

  @override
  String get assistantFailed => 'The demo reply failed. Your message is kept; try again.';

  @override
  String get assistantCancelled => 'The pending reply was cancelled. You can retry it.';

  @override
  String get assistantClear => 'Clear this member’s chat';

  @override
  String get assistantClearTitle => 'Clear demo chat?';

  @override
  String get assistantClearBody => 'This clears only the current member’s chat and input draft. Detection records and other members’ chats are kept.';

  @override
  String get assistantSessionNote => 'Chats stay separate by member for this session and clear on reload. Messages are not uploaded.';

  @override
  String get assistantMockLabel => 'Local Mock assistant';

  @override
  String get assistantFaq => 'Try asking';

  @override
  String get assistantCurrentMember => 'Current member';

  @override
  String get assistantStyle => 'Language style';

  @override
  String get assistantAdultStyle => 'Adult · Clear explanations';

  @override
  String get assistantChildStyle => 'Child · Friendly guidance';

  @override
  String get assistantDataSource => 'Simulated records';

  @override
  String assistantRecordCount(int count) {
    return '$count records · Member-specific';
  }

  @override
  String get assistantLatest => 'Latest record';

  @override
  String get assistantNoRecords => 'No demo records yet';

  @override
  String assistantCount(int count) {
    return '$count / 300 characters';
  }

  @override
  String get assistantInputHint => 'Enter to send · Shift+Enter for a new line';

  @override
  String get questionPlaque => 'What does plaque coverage mean?';

  @override
  String get questionUnknown => 'How is unobserved different from 0%?';

  @override
  String get questionRecords => 'Explain my demo records';

  @override
  String get questionBrushhead => 'When should a brush head be replaced?';

  @override
  String get replyPlaqueAdult => 'Demo coverage is the arithmetic mean of observed tooth-position percentages. Unobserved positions are excluded; observed 0% is included. It is neither measured whole-mouth surface area nor a diagnosis of caries or periodontal disease. Model colors are teaching illustrations.';

  @override
  String get replyPlaqueChild => 'The plaque number averages the teeth we’ve observed in our demo. Teeth we haven’t observed keep a question mark; they aren’t zero. The little magenta patches are teaching illustrations and cannot tell whether a tooth has a disease.';

  @override
  String get replyUnknownAdult => 'Unobserved means there is no usable observation and is excluded from the mean. Observed 0% means an observation exists with a zero demo value. Normal tooth color cannot distinguish them; use the tooth details and numeric tables.';

  @override
  String get replyUnknownChild => '“Unobserved” is like a box we haven’t opened yet; we don’t know what’s inside. “0%” means we’ve looked at that demo box and its number is zero. Let’s use tooth details instead of guessing from tooth color.';

  @override
  String get replyBrushheadAdult => 'The home page’s 90-day cycle, 32 days used, and 58 days remaining are fixed reminder examples. This demo does not read brush-head wear. Refer to the manufacturer’s instructions and the actual brush-head condition.';

  @override
  String get replyBrushheadChild => 'The little home-page calendar is a demo: it shows 32 days used and 58 remaining. It doesn’t know whether a real brush head is worn. Ask a grown-up to check the brush head and follow the manufacturer’s instructions.';

  @override
  String replyRecordsAdult(String name, int count, String latest, int observed, int total, String coverage) {
    return '$name has $count demo records. Latest: $latest; $observed/$total positions observed, mean $coverage. Unknown and zero are counted separately. These are local simulated data, not real detections or diagnoses.';
  }

  @override
  String replyRecordsChild(String name, int count, String latest, int observed, int total, String coverage) {
    return '$name’s little notebook has $count demo records! The latest is $latest: $observed/$total illustrated teeth observed, with a mean of $coverage. Teeth we haven’t observed keep a question mark. This is a demo, not a dental examination.';
  }

  @override
  String replyEmptyAdult(String name) {
    return '$name has no demo records yet, so there is no coverage mean or tooth status to read. You can try a Mock detection and explicitly save it, then return here.';
  }

  @override
  String replyEmptyChild(String name) {
    return '$name’s little notebook is empty! Empty doesn’t mean 0% or healthy teeth. You can try a demo detection with a grown-up, save it, and come back.';
  }

  @override
  String get replySymptomsAdult => 'This Mock assistant cannot assess personal symptoms, diagnose conditions, or recommend medication. Ask a professional dentist about personal concerns such as pain or bleeding.';

  @override
  String get replySymptomsChild => 'Your tooth-care buddy cannot diagnose problems or choose medicine. If your teeth feel uncomfortable, tell a grown-up and ask a professional dentist for help.';

  @override
  String get replyFallbackAdult => 'I currently use templates to explain demo metrics, unobserved positions, demo records, and brush-head reminders. Try a suggested question. This is not live AI understanding or multi-turn reasoning.';

  @override
  String get replyFallbackChild => 'Your tooth-care buddy hasn’t learned that one yet. Tap a little question below and let’s explore demo records together! I use templates, not live AI.';

  @override
  String get languageTitle => 'Care in a language you know';

  @override
  String get languageSubtitle => '中文 / English · Interface and demo assistant';

  @override
  String get languageNote => 'Switching keeps the current member, device, history, and session chats. Your messages, member names, device identifiers, and original licenses stay as entered. Reports follow the interface language by default and can also use a separate language.';

  @override
  String get languageChinese => 'Chinese interface and demo replies';

  @override
  String get languageEnglish => 'English interface and demo replies';

  @override
  String get languageSaved => 'Language saved; member, device, and records kept';

  @override
  String get languageStorageFailed => 'Language changed; this browser could not save the preference';

  @override
  String get stage6Label => 'Stage 6 HTML · Awaiting visual review';

  @override
  String get oldApk => 'Download previous APK · Stage 5 · 0.5.3+19';

  @override
  String get cancel => 'Cancel';

  @override
  String get clear => 'Clear';

  @override
  String get languageToggle => 'Switch to 简体中文';

  @override
  String get reportNote => 'Print or save this HTML report as PDF in your browser. The current APK remains Stage 5; Stage 6 Flutter localization will follow confirmation of this HTML prototype.';

  @override
  String get stage6Note => 'Stage 6 HTML prototype. After Mock assistant and bilingual checks, confirm this HTML / Design System before Flutter migration.';

  @override
  String get screenText453efefcf8c0 => 'Demo done';

  @override
  String get screenText09009133d86c => 'Play analysis animation';

  @override
  String get screenText08378717bb2e => 'Analysis animation…';

  @override
  String get screenTextf8b953570a34 => 'View detection results';

  @override
  String get screenText51a75f4634df => 'Mon';

  @override
  String get screenText084b42f6e95e => 'Tue';

  @override
  String get screenTexta4c3313deb18 => 'Wed';

  @override
  String get screenText754a9d5828d5 => 'Thu';

  @override
  String get screenTextc9b87f516a38 => 'Fri';

  @override
  String get screenTextde07b5383874 => 'Sat';

  @override
  String get screenText85217f7aff77 => 'Sun';

  @override
  String get screenText9aa64abc364a => 'Low';

  @override
  String get screenTexta567bdaa1136 => 'Medium';

  @override
  String get screenTextb1c27820fec2 => 'High';

  @override
  String get screenTextb70bb4acc048 => 'Me';

  @override
  String get screenText36e0911f0323 => 'Save language';

  @override
  String get screenText03d17cf37eba => 'Switch interface language';

  @override
  String get screenTexte590e84f23a5 => 'Current step';

  @override
  String get screenText58defefa065d => 'Pending demo';

  @override
  String get screenTexta53760e8d549 => 'Continue demo';

  @override
  String get screenTexteab9cf58dd17 => 'Demo / Sample data · No photo capture, real frame selection or AI. Restarting or switching members discards the unsaved draft.';

  @override
  String get screenText2a340dfaa1dc => 'Stage 6 HTML · Local dental 3D integration · Demo / Sample data. HTML, CSS and vanilla JavaScript with local 3D modules. A real toothbrush GLB and offline DentalVista teaching models for permanent and primary teeth. Mixed dentition is unsupported. No backend, real login, hardware, image recognition or AI service.';

  @override
  String get screenTextf4f16d00806f => 'Current version: ';

  @override
  String get screenTextf2e31d7d5aa8 => 'This prototype and Design System await visual confirmation. All business interactions are simulated.';

  @override
  String get screenTextf66b005d419b => 'AI Tooth Care Elf';

  @override
  String get screenTextb8e9359dc42a => 'Care for every smile';

  @override
  String get screenText69d2841e286d => 'Demo / Sample data';

  @override
  String get screenText9b69141a5d8e => 'Welcome and language';

  @override
  String get screenTextd6f5bfc2acd8 => 'Demo sign-in';

  @override
  String get screenText203c08e0d44a => 'Home';

  @override
  String get screenTextf16b8271a7a7 => 'Dental health';

  @override
  String get screenText94b7d217fabd => 'Health records';

  @override
  String get screenText4cd8573c8d5a => 'Detection details';

  @override
  String get screenText95b0287904cc => 'Trends';

  @override
  String get screenText7e708dd49f0a => 'Devices';

  @override
  String get screenText1e624e211995 => 'Toothbrush details';

  @override
  String get screenText8e013ca044e1 => 'Brushing';

  @override
  String get screenTextfdf6d4c27c9c => 'Detection';

  @override
  String get screenTexta63cd6a7f26f => 'Results';

  @override
  String get screenTexta0a9de3be45e => 'AI oral-care assistant';

  @override
  String get screenTextb88ea98cb1f7 => 'Oral-care assistant';

  @override
  String get screenText7f1d9dd04cd1 => 'Profile';

  @override
  String get screenText885d75c757df => 'Family members';

  @override
  String get screenTextb054335218b9 => 'Language';

  @override
  String get screenText285cc204db6f => 'PDF report preview';

  @override
  String get screenText9bae68040509 => 'Main navigation';

  @override
  String get screenText6bb29f763d65 => 'Mobile navigation';

  @override
  String get screenText0397e92f76df => 'My care space';

  @override
  String get screenTextfe27c184bde4 => 'A little care every day';

  @override
  String get screenTextc37c51897fe2 => 'Every record here is simulated.';

  @override
  String get screenText8e88f5d5662e => 'For reference only; not a substitute for a professional dental examination';

  @override
  String get screenText75f0a57ff5ea => 'View demo reminders';

  @override
  String get screenTextb18a6c74e00c => 'Switch family member, current: ';

  @override
  String get screenText6e95909c646d => ', a smile starts today';

  @override
  String get screenText376517274728 => 'Thursday, December 3, 2026';

  @override
  String get screenText98f133ce509b => 'Your daily care companion';

  @override
  String get screenText598da4dc2d27 => 'My AI smart toothbrush';

  @override
  String get screenTextc46d0e39bf6e => 'Demo connected';

  @override
  String get screenTextcf49cdb1cf00 => 'Demo disconnected';

  @override
  String get screenText1115501ff986 => 'Concept product';

  @override
  String get screenText4b2366ea2575 => 'A little more care for every smile.';

  @override
  String get screenTextc0eddaedb7bf => 'Connection, battery and care records are simulated';

  @override
  String get screenTexte16d51ff8ce6 => 'Make time for care today';

  @override
  String get screenText2bb82de3a4d6 => 'Two minutes, one small daily habit.';

  @override
  String get screenText0edf16c23520 => 'Start brushing';

  @override
  String get screenTextf58c77313de4 => 'Plaque detection';

  @override
  String get screenText6c08f42d5c5d => 'Today’s brushing';

  @override
  String get screenText106fead71d58 => 'Goal: 2 times';

  @override
  String get screenTexte6619c819af3 => '/ 2 times';

  @override
  String get screenTextcedb624ca13d => 'Morning done. See you this evening.';

  @override
  String get screenText3f6c3947fee7 => 'Start today’s care now';

  @override
  String get screenText13dae241b5f8 => 'Today’s progress';

  @override
  String get screenText76704dbe9b64 => 'This week’s brushing';

  @override
  String get screenTextc5d064a73d27 => 'Goal met: ';

  @override
  String get screenText4ce3054e7c4d => ' days';

  @override
  String get screenText7238841788e9 => 'Twice a day · Demo';

  @override
  String get screenTexte9611912b35f => 'Gaps: unrecorded / upcoming';

  @override
  String get screenText452bbe4638e4 => 'Latest plaque summary';

  @override
  String get screenText979a332955c8 => 'Details';

  @override
  String get screenText0cbed14ebafd => 'positions observed';

  @override
  String get screenText61884a2d5d2d => 'No demo detections yet';

  @override
  String get screenTexta244c1b6f5bd => 'Mean of observed positions';

  @override
  String get screenText7ea6e454433b => 'Unobserved does not mean 0% or healthy';

  @override
  String get screenText21bdd79099d2 => 'Explore each tooth’s status';

  @override
  String get screenTexte1c98c0fbd0d => 'Talk about daily care';

  @override
  String get screenText6579cdca3bb2 => 'Family care';

  @override
  String get screenText2cef8b5d379b => 'Switch members to view separately';

  @override
  String get screenText5ef366af164c => 'Current brushing mode';

  @override
  String get screenText776b17fc9c59 => 'Daily cleaning';

  @override
  String get screenText7e2928bf26f6 => 'Gentle care';

  @override
  String get screenText2b62815be316 => 'Gum care';

  @override
  String get screenText5af369e280f9 => 'Medium setting · 2-minute demo timer';

  @override
  String get screenTextc5e8fe3d1aed => 'Change mode';

  @override
  String get screenTextc3ec77ed9973 => 'Morning and evening diary';

  @override
  String get screenText5c55a67935af => 'View all';

  @override
  String get screenText119af509ad07 => 'Morning';

  @override
  String get screenText9247ceaa21f8 => 'Evening';

  @override
  String get screenTextf28461bb49c8 => 'Done';

  @override
  String get screenText7f750504c5ba => 'To do';

  @override
  String get screenText6c4c58df03dd => 'Not recorded';

  @override
  String get screenText919c29a91f32 => 'Recent activity';

  @override
  String get screenText64a7f4be9702 => 'No activity yet';

  @override
  String get screenTexta6fa3ad64a64 => 'Brush-head reminder';

  @override
  String get screenTextbb6d995724f4 => 'Manage';

  @override
  String get screenTextacb3352a9fd3 => '32 days used';

  @override
  String get screenTexte84a5d2ec188 => '58 days remaining';

  @override
  String get screenTextf55c67f13dfa => '90-day demo cycle · Check actual wear';

  @override
  String get screenText85f50a87fe52 => 'Loading the local 3D model…';

  @override
  String get screenText1e4f34061014 => 'First model load: about 50 MB';

  @override
  String get screenTextbcd28be885c8 => '3D toothbrush: drag or arrow keys to rotate; wheel, pinch or +/- to zoom; double-tap or Home to reset';

  @override
  String get screenText37fda5b1b854 => 'The toothbrush 3D model is unavailable';

  @override
  String get screenTextda600c730ae6 => 'Check browser graphics support and retry.';

  @override
  String get screenText85d0bff0c841 => 'Other demo features remain available.';

  @override
  String get screenText9aaf4f77e07f => 'Demo trend: ';

  @override
  String get screenTextab9ba6d10394 => 'No data';

  @override
  String get screenTextddba9bd90615 => 'View region';

  @override
  String get screenTextd655b9e861da => '3D model region';

  @override
  String get screenText3b6077b7a1f1 => 'All teeth';

  @override
  String get screenText7365651d8f14 => 'Upper';

  @override
  String get screenText1fdf4c072f46 => 'Lower';

  @override
  String get screenText3987df9f9906 => 'Anterior';

  @override
  String get screenText56267d7a3358 => 'Posterior';

  @override
  String get screenTexta0873110ac96 => 'Primary teaching model';

  @override
  String get screenText5c4f4986562d => 'Permanent teaching model';

  @override
  String get screenTextf6eebda700e5 => 'Loading the dental teaching model…';

  @override
  String get screenTextb0fe2a90aa51 => 'Reset view';

  @override
  String get screenText838538801ceb => 'Jaw opening';

  @override
  String get screenText1cc70125ead2 => 'Jaw opening amount';

  @override
  String get screenText5ac049d898a1 => 'Capture preview';

  @override
  String get screenText6da56f160b45 => 'Clear display';

  @override
  String get screenTextd6240c5f7436 => 'Restore record';

  @override
  String get screenText5bad2de7adfc => 'Fit view';

  @override
  String get screenTextae2581d4cfc7 => 'View captures';

  @override
  String get screenTextc81c5c62a4d8 => '20 primary teaching teeth';

  @override
  String get screenText7028fb37ae92 => '32 permanent teaching teeth';

  @override
  String get screenTexta360d6db716d => '32 adult permanent teeth';

  @override
  String get screenTexta38e5e9ce378 => 'Magenta / Simulated plaque';

  @override
  String get screenTextb13481243052 => 'Observed 0%';

  @override
  String get screenTextd0b1628e2a92 => 'Choose a tooth for details';

  @override
  String get screenText3acaa83343cf => 'Unobserved';

  @override
  String get screenTextde8bcce39a89 => 'Simulated plaque';

  @override
  String get screenText20e15160d681 => 'Tooth-care buddy · Demo';

  @override
  String get screenText16b835abe665 => 'Friendly magenta plaque buddy';

  @override
  String get screenText79c3c8c8081b => 'No records yet. Let’s explore the teeth.';

  @override
  String get screenTextf1a16c2e4da2 => 'This demo record has no positive plaque values. Keep your little care routine.';

  @override
  String get screenText58fc5908d002 => 'Let’s explore ';

  @override
  String get screenText5373ef063b94 => '! Simulated plaque: ';

  @override
  String get screenTextc24374531891 => 'more little patches';

  @override
  String get screenText210a6394e9c0 => 'some little patches';

  @override
  String get screenTextec70bdd3412d => 'a few little patches';

  @override
  String get screenText02b3119c5bc6 => 'Categories are for demonstration, not diagnosis. Primary teeth illustrate a complete dentition at about age 3.';

  @override
  String get screenText1a2156c64b14 => 'Care for every tooth';

  @override
  String get screenText449e44ad9f13 => 'Primary';

  @override
  String get screenText278d53f7ac88 => 'Permanent';

  @override
  String get screenText65c83dfb4727 => 'Illustration';

  @override
  String get screenText46ca86da52b3 => 'No records';

  @override
  String get screenText1d98c9de027d => 'Back to records';

  @override
  String get screenText06bd4d577c89 => 'Simulated plaque distribution';

  @override
  String get screenText608befad9e56 => 'Partial observation demo';

  @override
  String get screenTextc33aa2a31d36 => 'All-position demo';

  @override
  String get screenText72951885e5b5 => 'Model appearance demo';

  @override
  String get screenText1d8a7190bf0b => 'Teaching view chosen by age';

  @override
  String get screenText485e93f102d9 => 'Primary teaching model (complete dentition at about age 3). Mixed dentition is unsupported; this is not a personal tooth scan.';

  @override
  String get screenText89396cec0d3e => 'Ages 6–12 may have mixed dentition. Age selects a teaching model, not actual dentition. Mixed dentition is unsupported.';

  @override
  String get screenText5bac58cf9371 => 'Teaching illustration; not for clinical diagnosis or treatment.';

  @override
  String get screenText614c24b1d97e => 'Model source and licenses';

  @override
  String get screenTextf6d319161275 => 'Drag to rotate · Zoom and open jaw · Select a tooth for details';

  @override
  String get screenTextd3c4b4e0bc61 => 'This local teaching model uses the current dentition. Check tooth details for observation status. Unobserved values are excluded from means; normal tooth color does not mean observed. Magenta #a32178 shader patches are simulated; even 100% may leave white tips and is not measured area.';

  @override
  String get screenTextbbf87bf7c565 => 'This member has no detections. Normal model appearance does not imply observed teeth or 0% coverage.';

  @override
  String get screenTextf8300dfb0bc5 => 'Adults and children use the same magenta plaque data; children also have a friendly companion.';

  @override
  String get screenTexted122a4d032e => 'This record at a glance';

  @override
  String get screenText24ed08ae526d => 'Observed / Template positions';

  @override
  String get screenText524cf58a080d => 'Positions with simulated plaque';

  @override
  String get screenText9f48e279e6d4 => 'Unobserved positions';

  @override
  String get screenTextc157c7531676 => 'Positions without records';

  @override
  String get screenTextd0896f427d81 => 'Mean = arithmetic mean of observed position percentages. Unobserved positions are excluded. This is not measured whole-mouth surface coverage.';

  @override
  String get screenText66d0d1a3e542 => 'Your next step';

  @override
  String get screenText80665646f47f => 'Select magenta positions to explore local demo values.';

  @override
  String get screenText0a2e32154132 => 'No records yet. Try the demo detection flow.';

  @override
  String get screenText7a99dad2a9d0 => 'Try a detection';

  @override
  String get screenTextde9db0800da9 => 'Upper positioning → Turn → Lower positioning';

  @override
  String get screenText10d823617b0a => 'Ask the assistant';

  @override
  String get screenTextaff117bc43f8 => 'Mock template replies, no live AI';

  @override
  String get screenText5790a2b21925 => 'View trends';

  @override
  String get screenText11237d26f492 => 'Compare saved samples only';

  @override
  String get screenTextc61578f176a8 => 'Plaque coverage does not diagnose caries or periodontal disease. Unobserved does not mean no plaque. For reference only; not a substitute for a professional dental examination.';

  @override
  String get screenText89e168040ac9 => 'A device for your care routine';

  @override
  String get screenText142bda81d398 => 'Connection, battery and device controls are simulated';

  @override
  String get screenTextb13e5ff44462 => 'Back to devices';

  @override
  String get screenTextf186e97e5da6 => 'U-shaped head / Dark handle · Shared demo device · V6-Demo';

  @override
  String get screenText043ca4ce32a7 => 'Demo battery';

  @override
  String get screenText756f8f583fd0 => 'Head usage';

  @override
  String get screenTextac1dcdbdc124 => 'Demo days remaining';

  @override
  String get screenTextb949067fd473 => 'Disconnect demo';

  @override
  String get screenTextfba099eb816f => 'Connect demo';

  @override
  String get screenTexta52f40fb0eca => 'View toothbrush';

  @override
  String get screenText21c4908f0697 => 'Device settings';

  @override
  String get screenTextdeb50a139314 => 'Brushing mode';

  @override
  String get screenText653b60e62232 => 'Shared demo device; records stay member-specific';

  @override
  String get screenTextebd5fd5e98fc => 'Brush-head history';

  @override
  String get screenText62576abe4cb2 => 'Preview confirmation only; no hardware changes';

  @override
  String get screenText3acd5f680096 => 'This is a real local GLB mesh. Model rendering is independent of the simulated connection. No Bluetooth, battery or hardware interfaces are accessed.';

  @override
  String get screenText784bf815c165 => 'Find a demo device';

  @override
  String get screenText25aff3f0697c => 'Two minutes for yourself';

  @override
  String get screenTextdd663d1ea59d => 'Demo timer running';

  @override
  String get screenText92ebd39bf226 => 'Ready / Paused';

  @override
  String get screenTextc5e0413c4cba => '2-minute demo countdown';

  @override
  String get screenText715cbde76873 => 'Demo timer progress';

  @override
  String get screenText14d844c9b7aa => 'Progress uses only the local timer, not measured cleaning. Device: V6-Demo · ';

  @override
  String get screenText0d450810e15f => 'Pause demo';

  @override
  String get screenText4ea75d8aa6d5 => 'Start / Resume';

  @override
  String get screenTextf2d8a644fb95 => 'Finish and detect';

  @override
  String get screenTextcb5d682bac3d => 'Reset';

  @override
  String get screenText347684be3df3 => 'Demo / Sample data · No pressure, posture, cleaning or hardware feedback. You can finish early to try a simulated detection.';

  @override
  String get screenTextc9be8d441b49 => 'Demo device check';

  @override
  String get screenText698a42ecadad => 'Checks the demo connection and fixed 86% battery; no Bluetooth access.';

  @override
  String get screenText915508d0e88f => 'Image capture demo';

  @override
  String get screenText8c2c31c5e804 => 'Demonstrates upper/lower capture order; no camera or photos.';

  @override
  String get screenText9ac1760cbfe7 => 'Frame selection demo';

  @override
  String get screenText4cd1974f84a6 => 'Fixed Mock example: 18 of 24 frames selected. No real image quality assessment.';

  @override
  String get screenTextec4f9a0bb671 => 'AI analysis animation';

  @override
  String get screenText4f7675a75b52 => 'Local waiting animation only; no AI or image recognition service.';

  @override
  String get screenText2d746454b10b => 'Load Mock results';

  @override
  String get screenTexta70be2bbca45 => 'Loads a fixed simulated template for this member’s teaching dentition, including unobserved and observed 0% positions.';

  @override
  String get screenText842985afe1dd => 'Show results';

  @override
  String get screenText42947cc6483a => 'Mock draft ready. Explicitly save it on the results page to add it to records.';

  @override
  String get screenTexteb010075dd85 => 'Explore a demo detection';

  @override
  String get screenText9a7290e50c32 => 'Demo connected · 86% demo battery';

  @override
  String get screenText64e41ef2b867 => 'Demo disconnected. Connect the demo first.';

  @override
  String get screenText79e121e9aadc => 'Demo in progress…';

  @override
  String get screenTextd06bc6efdd8c => 'View results';

  @override
  String get screenTextacfc4e74a650 => 'Next';

  @override
  String get screenTextcc92cb4b8980 => 'Start again';

  @override
  String get screenTextcd5587e18127 => 'Cancel detection';

  @override
  String get screenText23dc3086a311 => 'No result to save';

  @override
  String get screenTextb4e629f517ed => 'Complete a demo detection first';

  @override
  String get screenText0a4e11e0cde4 => 'Start demo detection';

  @override
  String get screenText1886bfe3d1ba => 'Your detection at a glance';

  @override
  String get screenText33e0ad021331 => '3D illustration from the same record';

  @override
  String get screenText2346895bb7f6 => 'Shader simulation, not measured tooth surface area';

  @override
  String get screenText1e91153f00a5 => 'Saved to local demo records';

  @override
  String get screenTextc9b378a9108d => 'Mock result · Unsaved';

  @override
  String get screenTextf3da3415aae7 => 'Plaque coverage · Mean of observed positions';

  @override
  String get screenTexta52886c173fe => 'Observed positions';

  @override
  String get screenText106c27a45e66 => 'Unobserved positions';

  @override
  String get screenText884bf0e19fde => 'Observed 0%';

  @override
  String get screenTexteb5daa08b497 => 'Overall demo category';

  @override
  String get screenTexte7b0cafb7040 => 'Demo bands: 0% none; (0,12] mild; (12,24] moderate; (24,100] severe. Unobserved values are uncategorized and excluded from means. These are not clinical severity levels.';

  @override
  String get screenText1e73ee6e4acd => 'Record ID: ';

  @override
  String get screenText3dbd64c13303 => 'Device: ';

  @override
  String get screenText02e8dc4a864d => 'Observation status: ';

  @override
  String get screenText1bd91a7d0c53 => 'Saved';

  @override
  String get screenTexta778105f1746 => 'Save demo record';

  @override
  String get screenText5b807728b6a3 => 'View records';

  @override
  String get screenText993b76d36e9e => 'Saved locally. Records remain available after reload.';

  @override
  String get screenText43b370bd0dd3 => 'Unsaved page draft. Leaving or reloading does not save it to records.';

  @override
  String get screenTexte083356d62c3 => 'Care note · Demo';

  @override
  String get screenText1c37582e8b4c => 'In your routine, pay attention around positions ';

  @override
  String get screenText2efddef1efa1 => '. Be gentle and follow device instructions. Unobserved positions cannot be assessed as clean.';

  @override
  String get screenText391187daccde => 'all';

  @override
  String get screenText1dfc2f9b242c => 'For reference only; not a substitute for a professional dental examination. Plaque coverage does not diagnose caries or periodontal disease.';

  @override
  String get screenTextcc4bac62345f => 'Tooth-position values · Select to view';

  @override
  String get screenText9fcc27fdfe3f => 'Unobserved';

  @override
  String get screenTextf23f2896c879 => 'Your everyday care companion';

  @override
  String get screenText2ced44670912 => 'Personal and family settings';

  @override
  String get screenText3dee8529f866 => 'Switch member';

  @override
  String get screenTextd3964e1cf09c => 'My family';

  @override
  String get screenText370cfa871f48 => 'Three demo members with separate records';

  @override
  String get screenTextf24a5fff43bd => 'Revisit your demo detections';

  @override
  String get screenText82e14d3d3780 => 'Health report';

  @override
  String get screenTextaf11f21d4b62 => 'HTML layout and print preview';

  @override
  String get screenText0d044c2c515f => 'For reference only; not a substitute for a dental examination';

  @override
  String get screenText2522b15b4c5a => 'About this prototype';

  @override
  String get screenText50a42a43c352 => 'Leave demo';

  @override
  String get screenText754d528931cd => 'Care for every family smile';

  @override
  String get screenText57c92d3e4740 => 'Choose a member to view separate records';

  @override
  String get screenText928185acc1ca => 'Current member';

  @override
  String get screenTextee04f93a02b7 => 'Viewing';

  @override
  String get screenText1e045460c99d => 'Switch to this member';

  @override
  String get screenTextebb1305c2cff => 'These are fixed demo members. 林沐 and 悠悠 have separate records; 陈宇 has none. Switching never transfers records between members. Adults and children share the same magenta plaque visualization with separate records.';

  @override
  String get screenText022dbc69f825 => 'Add member preview';

  @override
  String get screenText43e84a7a98a4 => 'years';

  @override
  String get screenText62b95daecb7f => 'template';

  @override
  String get screenText5f887419f463 => 'Child';

  @override
  String get screenText9baff1803c0a => 'Family';

  @override
  String get screenTextec29dd123363 => 'Care for your teeth,';

  @override
  String get screenText02c3867f8ef2 => 'care for every smile.';

  @override
  String get screenTextd3c87085f017 => 'Bring daily brushing, tooth observations and family care together.';

  @override
  String get screenTextc3d2852c56e1 => 'Welcome to today’s care';

  @override
  String get screenTextff5c15414433 => 'Welcome to Tooth Care Elf';

  @override
  String get screenText7d74cc3040ad => 'Demo sign-in only. No real phone number or password needed.';

  @override
  String get screenTextde1a9fd4e4a4 => 'Choose your language to begin a simple care routine.';

  @override
  String get screenText94cb938801f5 => 'Demo nickname';

  @override
  String get screenText686b6d6fd430 => 'Enter any demo nickname';

  @override
  String get screenTextfddecbe40055 => 'I understand this is a demo. No real account is created and no personal data is uploaded.';

  @override
  String get screenText157567dc3a4a => 'Enter demo';

  @override
  String get screenText25248da2f7b0 => 'Back to languages';

  @override
  String get screenTexte07d14e12aaf => 'Get started';

  @override
  String get screenText75ecc0706f19 => 'All connections, detections and assistant replies are simulated';

  @override
  String get screenTextc6e4a84c7334 => 'Close dialog';

  @override
  String get screenText588cc5c848b5 => 'No capture for this member and record yet. Capture a preview first. Captures remain for this session and clear on reload.';

  @override
  String get screenText373b31d4e3a8 => 'View captures · Demo';

  @override
  String get screenText0a8f87ef6e0f => 'Current model capture · Demo';

  @override
  String get screenText79bfbc759b59 => 'Current member’s teaching-model capture';

  @override
  String get screenText06062fd2aeee => 'Captures contain model views, not real detection results. They remain separate by member, dentition and record for this session, clear on reload, and can be downloaded as PNG.';

  @override
  String get screenText6a240287dbe7 => 'Save PNG';

  @override
  String get screenTextdc11e03c1fe0 => 'Tooth ';

  @override
  String get screenText14a14eff03ca => 'Demo details';

  @override
  String get screenText3c6ede8e1ad1 => 'Observation status';

  @override
  String get screenTextbdce2a8d84d1 => 'Observed · Zero demo plaque';

  @override
  String get screenTextb5d5c2295d5e => 'Observed · Simulated plaque';

  @override
  String get screenTextec8eaed6034d => 'Demo coverage';

  @override
  String get screenTextceb1ba34e3ac => 'Unknown / Not calculated';

  @override
  String get screenText2ff5ad68176b => 'Member';

  @override
  String get screenText968b56baa310 => 'Illustrated observation scope';

  @override
  String get screenText0c3abdcfbfc4 => 'No records';

  @override
  String get screenText00210a3fd2b7 => 'Preset visible surface';

  @override
  String get screenText3e77096587f6 => 'Unobserved differs from observed 0%; no plaque status can be inferred for this position.';

  @override
  String get screenTextfb678dafa012 => 'Coverage is a fixed demo value, not real recognition or diagnosis. Patches do not represent real locations.';

  @override
  String get screenTextde32e20193ad => 'Got it';

  @override
  String get screenText1aef350e4b48 => 'Choose a family member';

  @override
  String get screenTextd2c85de13e6c => 'Manage family members';

  @override
  String get screenTextcb62ebd689ee => 'Current';

  @override
  String get screenTextf3cb065e2192 => 'Choose brushing mode';

  @override
  String get screenTexte8eb99d3c972 => 'Changes only the demo label, not a real toothbrush.';

  @override
  String get screenTextf624aba46bf0 => 'Demo mode changed';

  @override
  String get screenText252282ea83a0 => 'Demo connection updated';

  @override
  String get screenText90f3c69827e5 => 'Demo device found';

  @override
  String get screenTextaeb8cfed4f7c => 'No Bluetooth used. This is a fixed demo device.';

  @override
  String get screenText8f01cdc539a7 => 'Connect this demo device';

  @override
  String get screenText16555c479391 => 'Demo connected';

  @override
  String get screenText98c9b37e98e8 => 'Fixed example: 32 days used, 58 remaining. The button previews confirmation feedback only.';

  @override
  String get screenText2cd0f3be8738 => 'Cancel';

  @override
  String get screenTextfed7fa5a6c37 => 'Demo replacement confirmation';

  @override
  String get screenTextd2b0fe9642c9 => 'Confirmation shown; example cycle kept';

  @override
  String get screenTextc260e404c00c => 'Add family member · Form preview';

  @override
  String get screenTextf14e10891cd6 => 'This stage uses three fixed demo members. Form preview only; information is not saved.';

  @override
  String get screenText27521b16c728 => 'Name';

  @override
  String get screenText50e47c4704da => 'For example: Family';

  @override
  String get screenText377295e9f64a => 'Dentition template';

  @override
  String get screenText6bf2de94e494 => 'Mixed dentition';

  @override
  String get screenText98f8d0578c67 => 'Preview submission';

  @override
  String get screenTextf82c76cbc8fc => 'Your care reminders';

  @override
  String get screenText209fd443fd3c => 'Make a little time for tooth care tonight. The brush-head cycle is a fixed reminder example and does not read actual usage.';

  @override
  String get screenText51616c6dceaa => 'View brush-head reminder';

  @override
  String get screenTextf61504951eb1 => 'Demo exited';

  @override
  String get screenText6c63abd3be2a => 'Demo started; no real account created';

  @override
  String get screenTextf190a4e50786 => 'Submission preview complete; no member added';

  @override
  String get screenTextc1ef2693f907 => 'Retry generating the three model views first';

  @override
  String get screenText4358b445c692 => 'Demo record saved in this browser';

  @override
  String get screenText81d98936b2c5 => 'Save failed. Draft kept; try again';

  @override
  String get screenText6ade7baf8737 => 'Save failed: ';

  @override
  String get screenTextf218b44e591a => 'Local demo records are invalid; original data kept';

  @override
  String get screenText7730150e365f => 'Demo record validation failed';

  @override
  String get screenText2ce2cf40d0e4 => 'Dental 3D is unavailable. Check WebGL2 support; tooth records remain available below.';

  @override
  String get screenText428538c451f3 => 'Reload model';

  @override
  String get screenTextf43284b82073 => 'Source repository';

  @override
  String get screenTextc1cb75bc158e => 'Full licenses (offline)';

  @override
  String get screenText9576b2f91b45 => 'Reading local licenses…';

  @override
  String get screenText40e9764d6399 => 'Could not read licenses';

  @override
  String get screenText9971ccfa0363 => 'Retry using the local preview service.';

  @override
  String get screenText5cafcd72421e => 'The dental model is based on DentalVista by FreedomAI / FreedomIntelligence. This app uses a locally adapted lite version.';

  @override
  String get screenTextdd74caa8b01a => 'The child version uses setAge(3), with local primary-tooth selection, gum adaptation and plaque visualization. The app adds dentition selection, isolated state and an interaction bridge.';

  @override
  String get screenText555e502b9fc2 => 'The model uses average dimensions for teaching, not a personal scan, diagnosis or treatment. Attribution does not imply endorsement by FreedomAI / DentalVista.';

  @override
  String get screenText7aa3fafd7aa8 => 'Keep a record of each observation';

  @override
  String get screenText60b388aaa58b => '’s health records';

  @override
  String get screenText832a12cf7434 => 'Report preview';

  @override
  String get screenTextc95ff6b50078 => 'Date range';

  @override
  String get screenText4bbd69a6004f => 'Last ';

  @override
  String get screenText28278affac5e => 'View trends';

  @override
  String get screenText33b9a642c0cc => 'Detection records';

  @override
  String get screenTextab151e3f5e9b => ' records · Newest first';

  @override
  String get screenText057023df9d31 => 'Detection time';

  @override
  String get screenTexte0f6599cd742 => 'Coverage mean';

  @override
  String get screenTexteda4d82bfb4d => 'observed';

  @override
  String get screenText2a459db620da => 'Demo category';

  @override
  String get screenText15b5446cd217 => 'Highest-value positions';

  @override
  String get screenTexta748cc074f78 => 'View details';

  @override
  String get screenText477ef47a9e6e => 'Zero';

  @override
  String get screenTextac9726d4dfa8 => 'No positive values';

  @override
  String get screenText3d0541d64ac0 => 'Focus: ';

  @override
  String get screenText69e24fcc5fd7 => 'band · Demo';

  @override
  String get screenText3cb4022ca340 => 'No detections in this period. Change period or member; no records does not mean 0%.';

  @override
  String get screenText235b30c276d8 => 'Unobserved and observed 0% are counted separately. Coverage averages observed tooth-position percentages, not whole-mouth surface area.';

  @override
  String get screenTextacfe40f91453 => 'Demo bands: 0% zero; (0,12] low; (12,24] medium; (24,100] high. Unobserved is uncategorized. These are numeric groups, not clinical severity.';

  @override
  String get screenTexta224c6f9ead0 => 'Follow changes in your records';

  @override
  String get screenText6fac70218774 => 'Trend period';

  @override
  String get screenText810e561fd1d9 => 'Record list';

  @override
  String get screenText0a81d5e819ef => 'Coverage trend';

  @override
  String get screenText1c00870f31bb => ' detections / ';

  @override
  String get screenTexteec85dda60fc => ' valid';

  @override
  String get screenText36529374f891 => 'A trend needs valid observations on at least two dates.';

  @override
  String get screenText2eaed7305435 => 'Daily coverage trend; missing dates stay as gaps';

  @override
  String get screenTextcb19c0c012d9 => 'Daily points average valid detection means. Axis: 0–100%. Missing dates and entirely unobserved records stay blank, with no lines across gaps.';

  @override
  String get screenTextcb189fda5311 => 'View daily values and categories';

  @override
  String get screenText70d0c1b33626 => 'Date';

  @override
  String get screenText05c518eb94a0 => 'Count';

  @override
  String get screenText7111163972a2 => 'Mean';

  @override
  String get screenText8543d1ed52ef => 'Positions per category';

  @override
  String get screenText7fd69c5d930f => 'Category trends · Demo bands';

  @override
  String get screenText1eff95ccffb6 => 'Daily tooth-observation category proportions';

  @override
  String get screenText99b3d01ee4c5 => 'No records in this period.';

  @override
  String get screenTextdb20926a1ff5 => 'Bars show daily tooth-observation category proportions, counting repeated detections separately. Light gray is unobserved; dates without records are omitted.';

  @override
  String get screenText070ca3557680 => 'Frequent positive positions';

  @override
  String get screenTextb2860f93216e => 'Current period · Ranked by positive / observed counts';

  @override
  String get screenTextf2fd1722d390 => 'Positive / Observed';

  @override
  String get screenText81ebac10fb76 => 'No positive observations; unobserved positions are excluded.';

  @override
  String get screenText5703e0a57c1f => 'Coverage > 0% counts as positive. Only observed positions count; primary and permanent teeth stay separate. Small samples may give high proportions; this is not a risk prediction.';

  @override
  String get screenTextc043bb6d8fec => 'An objective observation report';

  @override
  String get screenText3a3d5b4a0e60 => 'HTML report prototype · Print / Save as PDF';

  @override
  String get screenTexte9ff345866f5 => 'Print / Save as PDF';

  @override
  String get screenText3e9a3f2ab5ba => 'Report member';

  @override
  String get screenText4ee378e305e4 => 'Report period';

  @override
  String get screenText5455ecec4cb4 => 'Report language';

  @override
  String get screenText0458fcd32244 => 'Desktop';

  @override
  String get screenTextb825cf536be6 => 'Mobile';

  @override
  String get screenText6cb5d6f6889b => 'Side by side';

  @override
  String get screenText9c0b2deac3ad => 'Preview size';

  @override
  String get screenText452c7b10d57a => 'Page';

  @override
  String get screenText1c0911435efb => 'Independent preview state · Scroll within each view';

  @override
  String get screenTextf27f2ec6027d => 'Open responsive preview ↗';

  @override
  String get screenTextf76bcc9fc4d9 => 'Desktop · 1440 × 900';

  @override
  String get screenTextc84604d8eede => 'Fit window · Click for 1:1';

  @override
  String get screenText20afc3db02c8 => '1:1 size · Click to fit';

  @override
  String get screenText115d21bab5ef => '1440 × 900 desktop prototype';

  @override
  String get screenText5a0d998fc121 => 'Mobile app · ';

  @override
  String get screenTextc51e9b3762f3 => 'Phone width';

  @override
  String get screenText6740bb18b6f2 => 'Phone height';

  @override
  String get screenTexta5282e654e58 => 'Mobile app prototype';

  @override
  String get screenText3769a85ea312 => 'Switch to landscape';

  @override
  String get screenText25e5ba959fdf => 'Switch to portrait';

  @override
  String get screenText055a6b3a3de7 => 'Landscape';

  @override
  String get screenTextc35bd83b94b4 => 'Portrait';

  @override
  String get screenTextaab5363164f5 => 'All 17 pages + tooth details + shared plaque visualization';

  @override
  String get screenTextf5f7d2342b41 => 'Tooth details: select a tooth on the dental health page';

  @override
  String get screenTextfc389310909c => 'Pages can open directly; 3D needs local HTTP. Run start-preview.cmd.';

  @override
  String get screenTextb37b0dd6cbb2 => 'Front';

  @override
  String get screenText2a2f89fd2402 => 'Left-front 60°';

  @override
  String get screenTextb3ab11da52fd => 'Right-front 60°';

  @override
  String get screenText52c6d59d5fdc => 'Dental model views';

  @override
  String get screenText26ba01753d27 => 'Latest detection in this period';

  @override
  String get screenText6cddc9fdd01f => 'Primary illustration';

  @override
  String get screenText58fc0652158d => 'Permanent illustration';

  @override
  String get screenTexte91f98200a72 => 'No detections in this period; model views are not generated.';

  @override
  String get screenTextd5638d161f8f => 'Not generated';

  @override
  String get screenText689987fa7783 => 'Dental teaching model: ';

  @override
  String get screenTexta98960f839cd => 'Preparing model views…';

  @override
  String get screenText87c22c13de5c => 'No records; not generated.';

  @override
  String get screenText83bbc69314de => 'Retry model views';

  @override
  String get screenText44c1fbc4ea0e => 'All views use the same detection; left/right follow the model’s own orientation. Magenta indicates simulated plaque. Default tooth color does not distinguish unobserved positions from observed 0%; use the tables. This teaching model is not a personal scan or a captured detection image.';

  @override
  String get screenText110a2a3601a5 => 'Plaque observation report';

  @override
  String get screenTextba4e5e15247e => 'Member and reporting period';

  @override
  String get screenTextfb08423827ec => 'Member / Age';

  @override
  String get screenTextb6e766581589 => 'Period (inclusive dates)';

  @override
  String get screenText0959354c58f1 => 'Generated / Time zone';

  @override
  String get screenText6c07bb6fd4b6 => 'Devices';

  @override
  String get screenTextb09a62e14a88 => 'Device identifier not recorded in legacy fixtures';

  @override
  String get screenText6844838dbf7a => 'No records or device data';

  @override
  String get screenText6e89737a00e1 => 'Data source';

  @override
  String get screenTextb61f96c2a169 => 'Simulated fixtures and locally saved Mock records';

  @override
  String get screenText26b7f57d2739 => 'Detections';

  @override
  String get screenText47b400ce3bbc => 'Valid detections';

  @override
  String get screenText18ff6b3426c4 => 'Mean of valid detection means';

  @override
  String get screenText64e80bc9e86c => 'Coverage and category trends';

  @override
  String get screenTextd2400a6da1a8 => 'Each daily point averages valid detection means. Missing dates remain gaps; no zero filling or lines across gaps.';

  @override
  String get screenTextd67803c28d57 => 'Bars show daily tooth-observation category proportions. Repeated detections are counted separately; gray means unobserved.';

  @override
  String get screenTextd862d498377b => 'Detection history (newest first)';

  @override
  String get screenText8b6ff498515b => 'Time';

  @override
  String get screenText76535e25acdd => 'Observed / Total';

  @override
  String get screenText751b037a1e6b => 'Band';

  @override
  String get screenText146084d6b3ab => 'Highest values';

  @override
  String get screenText2edee2fa78eb => 'No records in this period. Missing data is not zero.';

  @override
  String get screenText229a98bcf2f2 => 'Tooth distribution and categories';

  @override
  String get screenText5af3d35f8030 => 'Each row aggregates one dentition and FDI position. Categories use its mean of valid observations.';

  @override
  String get screenText93381ccc918c => 'Dentition';

  @override
  String get screenTexta8024f7d83fa => 'Observed / Records';

  @override
  String get screenText30c3383fe33b => 'No tooth observations.';

  @override
  String get screenText2a33f4d271ea => 'Unobserved regions';

  @override
  String get screenText147b08fc4559 => 'Unobserved FDI positions are listed per detection below. Observed 0% values are excluded. Each record retains its own dentition inventory.';

  @override
  String get screenText28ca9f4f9af0 => 'Unobserved / Total';

  @override
  String get screenTextc1efa819aa80 => 'Unobserved FDI';

  @override
  String get screenText484d55613910 => 'None';

  @override
  String get screenText6f69becbf775 => 'No records; no position can be assessed.';

  @override
  String get screenText51f97ef99a86 => 'Calculation notes and limitations';

  @override
  String get screenText70c89c8e1b67 => 'Each detection averages observed tooth-position percentages, excluding missing values and retaining 0%. The report mean weights valid detections equally; no valid observations is shown as —. Values are not measured whole-mouth surface area.';

  @override
  String get screenTextbb2d7f55e64b => 'Plaque coverage is not a diagnosis of caries or periodontal disease. This report contains objective simulated data only, with no care recommendations or diagnoses.';

  @override
  String get screenText738da94059ef => 'Simulated data · For reference only; not a substitute for a professional dental examination.';

  @override
  String get appTitle => 'AI Tooth Care Elf';

  @override
  String get stageZeroTitle => 'Project scaffold is ready';

  @override
  String get stageZeroNote => 'Review the HTML prototype before page design moves to Flutter.';

  @override
  String get demoLabel => 'Demo / Sample data';

  @override
  String get nativeTextdb15eddf19ba => 'Display preferences could not be read; using the teaching default.';

  @override
  String get nativeTexte9b758d4cd55 => 'Display preferences could not be saved; the default may return on restart.';

  @override
  String get nativeText152e5e94af87 => 'Permanent-teeth demo record';

  @override
  String get nativeText13bb315b437b => 'Primary-teeth demo record';

  @override
  String get nativeText2dac7468b231 => 'Legacy unrecorded';

  @override
  String get nativeText985101c42d5f => 'No positive observations; unobserved positions are listed separately.';

  @override
  String get nativeText7944e2f356fc => 'See each change in care';

  @override
  String get nativeText8bb188d37c68 => 'Build a little care into every day';

  @override
  String nativeTextb0469efe46f9(String p0) {
    return '$p0 · Local demo history, not real detections';
  }

  @override
  String nativeText5e39467702c3(String p0) {
    return 'Last $p0 days';
  }

  @override
  String get nativeText621e17c543bc => 'Refresh records';

  @override
  String get nativeText2763f32b005c => 'Reading local demo records…';

  @override
  String get nativeText7723f05f0d7e => 'Records could not be read. Original data is kept; an error is not a zero-plaque result.';

  @override
  String get nativeText4db17adea7ac => 'No records in this period. Try 90 days for older examples, or save a demo detection. Unknown does not mean zero.';

  @override
  String get nativeText5877724f96e4 => 'Demo detection';

  @override
  String nativeText8025c91e91f2(String p0) {
    return '$p0 records';
  }

  @override
  String nativeText46aa670d9131(String p0) {
    return '$p0 valid records';
  }

  @override
  String get nativeTextb01b4749120c => 'Period mean';

  @override
  String get nativeText1373278cf178 => 'Equal-weight mean of valid detection means';

  @override
  String get nativeTexta4c95aa09722 => 'Latest observation';

  @override
  String nativeText111278956620(String p0) {
    return '$p0 · Latest';
  }

  @override
  String get nativeText82158b209817 => 'Coverage parameter trends · Demo';

  @override
  String get nativeTextc101c9f67ed5 => 'Frequently positive positions · Demo';

  @override
  String get nativeTextb7ef2c0a32ef => 'Demo category trends';

  @override
  String get nativeText42661457f802 => 'Detection history · Newest first';

  @override
  String nativeText9a820b5f64de(String p0, String p1, String p2, String p3, String p4, String p5) {
    return '$p0 · Observed $p1/$p2\nDemo band: $p3 · Highest values: $p4\n$p5 · Demo';
  }

  @override
  String get nativeTextf3698ba92ea3 => 'Charts use valid observations only. Missing dates and entirely unobserved records remain gaps; observed 0% is kept. Fixture dates are not moved to today. Parameters are not clinical measurements or diagnoses.';

  @override
  String get nativeText28d4a1c555df => 'Left-front 60°';

  @override
  String get nativeText62646507eb07 => 'Right-front 60°';

  @override
  String get nativeText63655d5426ef => 'Model views are not ready. Check WebView and retry; numeric report data remains available.';

  @override
  String get nativeTextbfbd374d9a2d => 'Model views could not be generated. Reopen the report to retry.';

  @override
  String nativeText10ce79c4e630(String p0, String p1) {
    return 'Latest record $p0 · $p1';
  }

  @override
  String nativeText6852607bbee2(String p0) {
    return 'Generating three model views ($p0/3)…';
  }

  @override
  String get nativeText25a634b8c935 => 'Retry views';

  @override
  String get nativeTextf4abc1fdfb8e => 'All views use the latest record in the chosen period and an independent teaching model. Left/right follow the model. White can mean unknown or observed 0%; use the numbers. These are not personal scans or detection images.';

  @override
  String get nativeText1eb05d311508 => 'Close preview';

  @override
  String get nativeTextbf065059d965 => 'PDF generation or the system action failed. Retry; saving or printing has not been confirmed.';

  @override
  String get nativeText98ec9cfa31f9 => 'A care summary to revisit';

  @override
  String get nativeText49b697f23634 => 'Objective data report · Demo / Sample data · No care recommendations or diagnosis';

  @override
  String get nativeText6a31b23b4698 => 'Reading report records…';

  @override
  String get nativeText437b6fa3d8f2 => 'Records could not be read; no report was generated. Original data is kept.';

  @override
  String get nativeText08483da37a07 => 'Oral care data report';

  @override
  String get nativeText776a03c815c2 => 'Equal-weight mean of valid record means';

  @override
  String get nativeText3d8d52e8ad4c => 'No records in this period; no model views are generated. Unknown does not mean zero.';

  @override
  String get nativeText5f800c1ca8c6 => 'The latest record’s dentition is unverified. No model views are generated and no positions are inferred from current age.';

  @override
  String get nativeTextd93c146b6714 => 'The PDF includes all selected records, tooth values, demo bands, trends, unknown regions, and demo limitations. It generates no care recommendations or diagnoses.';

  @override
  String get nativeText00acecfa977e => 'Three dental model views';

  @override
  String get nativeTextd4002b35356b => 'Preparing the report or waiting for a system action…';

  @override
  String get nativeText7eda4ddd15d1 => 'Preview PDF';

  @override
  String get nativeText26d24440d8fd => 'Share / save PDF';

  @override
  String get nativeText230698262cef => 'Print PDF';

  @override
  String get nativeText18ad16b54aa5 => 'Choose a destination or app in the system share sheet. Cancelling does not mean saved. For reference only; not a substitute for a professional dental examination.';

  @override
  String get nativeText1dad7d07dd26 => 'All three model views must be ready before export. If capture fails, reopen the report to retry. Numeric values remain available.';

  @override
  String get nativeText77bdedd4df22 => 'Member information';

  @override
  String get nativeText6cbea76707b0 => 'Calculation: equal-weight mean of valid detection means; unknown positions are excluded. Parameters are not measured tooth-surface area or a diagnosis.';

  @override
  String get nativeTextb566da5fef99 => 'Missing historical device metadata is marked as legacy unrecorded; it is not filled from the current device.';

  @override
  String get nativeTexte2c8c16118aa => 'Detection history';

  @override
  String get nativeText108d670a8103 => 'No records in this period. Untested does not mean zero or healthy.';

  @override
  String get nativeText9ae070046a0c => 'Coverage';

  @override
  String get nativeText839571ad3561 => 'Demo band';

  @override
  String get nativeTextccf9206892f8 => 'Unverified';

  @override
  String get nativeText063dc8c4fc6c => '20 primary teeth';

  @override
  String get nativeText65e9f79aa316 => '32 permanent teeth';

  @override
  String get nativeText1dbaf926b82f => 'Trends and daily data';

  @override
  String get nativeTextdf22bf6d8600 => 'Grouped by local calendar date. Daily points average valid record means; missing dates remain gaps.';

  @override
  String get nativeText069fe4c291b5 => 'A trend needs at least two dates with valid observations. There is not enough data yet.';

  @override
  String get nativeTextc1b0d98f1701 => 'Zero / Low / Medium / High / Unknown';

  @override
  String get nativeText1566a7f98fe7 => 'Frequency = positive / observed. Unknown positions are excluded; primary and permanent teeth are separate. This is demo statistics, not disease risk.';

  @override
  String get nativeTextddec15be331d => 'No positive observations. Unknown positions are listed separately.';

  @override
  String get nativeTextc97477e3f333 => 'Positive / Observed';

  @override
  String get nativeText98cbdc548557 => 'Frequency';

  @override
  String get nativeText2f8f2094347f => 'The latest record has no verified dentition; no model views are generated.';

  @override
  String get nativeTexte47054c8f06e => 'Left/right follow the model. All three views share distance, pitch, and zoom. Teaching illustrations are not personal scans. White cannot distinguish unknown from observed 0%; use the tables.';

  @override
  String get nativeText0b1ee8bcc839 => 'Tooth distribution and severity (demo bands)';

  @override
  String get nativeText399fcc1086e4 => 'Bands: 0% zero; (0,12]% low; (12,24]% medium; >24% high. These are objective demo categories, not clinical severity.';

  @override
  String get nativeTextff7c67278c8f => 'Observation status';

  @override
  String get nativeText2aecd93622a9 => 'Observed';

  @override
  String get nativeTextf6ce7ba761f9 => 'Unknown positions are excluded from the mean; they do not mean zero or healthy. Unknown and observed 0% are stored separately.';

  @override
  String get nativeTextd6ade47b5869 => 'Data limitations';

  @override
  String get nativeTextd0d47a5c37be => 'Demo / Sample data. No camera, real device, backend, or AI service. No care recommendations or diagnoses are generated. Models are procedural teaching illustrations; plaque shading is a visual simulation and does not persist records. The child model illustrates a complete primary dentition at about age three, not every child. Mixed dentition is unsupported.';

  @override
  String get nativeText75b34dc71ca0 => 'For reference only; not a substitute for a professional dental examination.';

  @override
  String get nativeText9d735468b6aa => 'AI Tooth Elf | Demo / Sample data';

  @override
  String get nativeText2e29846fa090 => 'Care for teeth,\nand every smile.';

  @override
  String get nativeText74433f419691 => 'Enter any demo nickname';

  @override
  String get nativeText951fee8a3a15 => 'Confirm the demo notice';

  @override
  String get nativeText8708e2f3788d => 'Please tick the confirmation to acknowledge this is a demo.';

  @override
  String nativeTextd964a6fe8905(String p0, String p1) {
    return '$p0 · $p1 · Android demo\nConnection, detection and assistant replies are all simulated';
  }

  @override
  String get nativeText91979aec64bd => 'Chinese interface preview';

  @override
  String get nativeText1f610986649b => 'English interface and demo replies';

  @override
  String get nativeText6d72714bb76d => 'Two minutes of care';

  @override
  String nativeTextca6037005117(String p0, String p1) {
    return '$p0 · $p1 · Local demo timer';
  }

  @override
  String get nativeText40d50e640bef => 'Demo finished';

  @override
  String get nativeTextb82867b6214e => 'Timer running';

  @override
  String get nativeTextc1e032f6be9a => 'Ready to begin';

  @override
  String get nativeTextb553d5839f2f => 'Move gently and care for each side';

  @override
  String get nativeText8d12fc0d4eb2 => 'Pause';

  @override
  String get nativeTextd2bb025a2e51 => 'Start';

  @override
  String get nativeText824d777753c6 => 'Finish demo';

  @override
  String get nativeText2c32d5e5e52f => 'Try a detection';

  @override
  String get nativeText44a7aa1cd214 => 'No real toothbrush control or posture sensing, quality score, or real brushing record. The timer pauses when you leave or the app enters the background.';

  @override
  String get nativeTextaf844d0d210e => 'Simulated connection and a fixed 86% battery. Bluetooth is not accessed.';

  @override
  String get nativeTexta6077871c6e1 => 'Upper positioning → Turn over → Lower positioning. No camera use or photos are saved.';

  @override
  String get nativeText06fe742db95d => 'Fixed Mock: 18 of 24 frames. This is not an image-quality evaluation.';

  @override
  String get nativeText28543f1b6ea2 => 'Only a local waiting animation; no AI or image recognition.';

  @override
  String get nativeTexta0dff6605c7e => 'Uses the session member’s fixed dentition template, including unknown and observed 0%.';

  @override
  String get nativeTextf9fe3ce7bf06 => 'Draft ready. It enters the archive only when explicitly saved on the result page.';

  @override
  String get nativeTextfe2313137cb3 => 'Start getting to know your teeth';

  @override
  String nativeText0daaffaaf7a5(String p0) {
    return '$p0 · Demo detection flow';
  }

  @override
  String nativeText4e84401b9042(String p0) {
    return 'Step $p0 / 6';
  }

  @override
  String get nativeTexte1506406a5bd => 'Device';

  @override
  String get nativeText6a0ae77f8d9c => 'Capture';

  @override
  String get nativeText275a3a6a92e5 => 'Frames';

  @override
  String get nativeText2af437d328db => 'Analysis';

  @override
  String get nativeTextbb7ef73495dd => 'Result';

  @override
  String get nativeText9e1811e6e6ec => 'Demo / Sample data · No photos or AI. Switching members or restarting discards the unsaved draft. Coverage is not a diagnosis.';

  @override
  String get nativeText73803c918b43 => 'Saving failed; the draft is kept. Damaged history was not overwritten. Check storage and retry.';

  @override
  String get nativeTextc76616ef48cb => 'This member has no detection draft. Complete the six demo steps first. Unknown does not mean zero.';

  @override
  String get nativeTextbd9f7978a51d => 'Tooth distribution · Demo';

  @override
  String get nativeText3f829e67b83c => 'Detection summary';

  @override
  String get nativeTextea98c6954bbb => 'Saved to the local archive';

  @override
  String get nativeText5d22d3bcb03c => 'Unsaved draft';

  @override
  String get nativeTextd1b9fbd7e262 => 'Mean coverage parameter of observed positions';

  @override
  String nativeText649bc2e7fd01(String p0, String p1, String p2) {
    return 'Observed $p0 / $p1 positions; unknown $p2';
  }

  @override
  String get nativeText6bdb4435095e => 'Saving…';

  @override
  String get nativeText471dbd37585d => 'View tooth details';

  @override
  String get nativeText8c9cc4450397 => 'Demo / Sample data · Unsaved drafts do not enter history or trends. The model is for teaching; coverage is not measured surface area or a diagnosis.';

  @override
  String get nativeText427b523b41ea => 'Reading local demo records…';

  @override
  String get nativeText7155b389f1e6 => 'Local records could not be read. An error is not a zero-plaque result.';

  @override
  String get nativeText1133d6759e10 => 'Retry reading';

  @override
  String get nativeText574e39cab33f => 'This record’s dentition is unverified. An empty teaching model is shown; the record is not sent to the model. Original values remain below.';

  @override
  String get nativeTextfabc845ca065 => 'Primary teaching illustration at about age three: 20 primary teeth. Mixed dentition is unsupported. This does not represent an individual’s teeth.';

  @override
  String get nativeTextc2a45fa93e3c => 'Some historical records have unverified dentition and are not sent to the model.';

  @override
  String get nativeTextfda2fe18c5f9 => 'No data matches this dentition or record. Other dentition records are kept without renumbering or zero filling.';

  @override
  String get nativeText0e4568e534de => 'Dental care summary';

  @override
  String get nativeTextd506c8d3558f => 'Mean coverage parameter of observed positions';

  @override
  String nativeTextaa4fa71dcdf5(String p0) {
    return '$p0 observed positions · Complete dentition unverified';
  }

  @override
  String nativeText3c68d690eba0(String p0, String p1) {
    return 'Observed $p0 / $p1 positions';
  }

  @override
  String nativeText96ee78ce2ac9(String p0) {
    return '$p0 demo-positive positions; complete unknown count is not inferred';
  }

  @override
  String nativeTextbc66e6a19432(String p0, String p1) {
    return '$p0 demo-positive positions · $p1 untested positions';
  }

  @override
  String get nativeTextdef2ea02d273 => 'Coverage parameters are simulated, not a diagnosis of caries or periodontal disease. Unknown and observed 0% are separate; model colors cannot determine numeric values.';

  @override
  String get nativeText73e3eeb6e9ee => 'Original values · Dentition unverified';

  @override
  String get nativeTextfef975d63fdf => 'Procedural teaching model, not a personal scan. Magenta #a32178 patches simulate plaque on crowns; even 100% can retain white tips. The parameter is not real surface area.';

  @override
  String nativeText057088340ecb(String p0) {
    return 'FDI $p0 · Tooth details';
  }

  @override
  String get nativeText144f97adbe53 => 'Demo plaque present';

  @override
  String get nativeText11bae0cd4c7d => 'Demo coverage parameter for this position';

  @override
  String get nativeTextbbecad8a1a3a => 'Values belong to the current member and record. Untested does not mean zero or healthy. This is not medical diagnosis.';

  @override
  String get nativeTexte4b623175064 => 'Capture saved · Demo';

  @override
  String get nativeTextb89089c3d6aa => 'Saved in local app storage, linked to this member and record.';

  @override
  String get nativeText802d8859c6ff => 'Capture could not be saved';

  @override
  String get nativeTextf1a11d59289f => 'Storage is unavailable or full. Saving has not been confirmed; retry.';

  @override
  String get nativeTexte435180af20d => 'Saved model captures';

  @override
  String get nativeText829267ec798d => 'This member and record have no saved captures yet.';

  @override
  String get nativeText6aa27f14bff1 => 'Could not read data';

  @override
  String get nativeTextf6a3810d1957 => 'Local captures could not be read. Check storage and retry.';

  @override
  String get nativeText1ba6b9f7a8d5 => 'The record contains positions unsupported by this model. They were not sent as zero.';

  @override
  String nativeText796a53389700(String p0) {
    return 'Demo / Sample data · $p0 · Drag the model to rotate and pinch to zoom; scroll outside it. Clear affects the view only; reloading restores saved records.';
  }

  @override
  String get nativeText2c706d6a3f7b => 'This is a 2D template of 20 primary positions, not a child’s real 3D dentition. The 32-permanent-tooth model is not presented as primary teeth.';

  @override
  String nativeTextebf787368532(String p0) {
    return 'Tooth $p0';
  }

  @override
  String get nativeText965c659c9543 => 'Care buddy: no demo detection records yet.';

  @override
  String nativeText667e9fd5b078(String p0) {
    return 'Care buddy: the highest demo parameter is $p0. Let’s look at the highlighted positions. Bands do not represent clinical severity.';
  }

  @override
  String nativeTextcc339931c2b3(String p0) {
    return '$p0, let your smile start today';
  }

  @override
  String nativeText7345c9b59710(String p0) {
    return '$p0 · Local demo data';
  }

  @override
  String nativeTexta04289bdb61e(String p0) {
    return '$p0 / 2 times';
  }

  @override
  String get nativeText1714be773bc6 => 'Goal: twice · Demo';

  @override
  String get nativeText864675cf2035 => 'Twice daily · Blank means no record';

  @override
  String nativeText0ab0e74b8d44(String p0, String p1, String p2) {
    return '$p0 / $p1 positions observed\n$p2';
  }

  @override
  String get nativeText95f9006c3ca3 => 'Choose a demo mode';

  @override
  String nativeText7d245f59c7eb(String p0) {
    return '☀ Morning    $p0';
  }

  @override
  String get nativeTextf64a4a15fb96 => '☾ Evening    Not recorded yet';

  @override
  String get nativeTexte42579208480 => 'All records';

  @override
  String get nativeText519d3ce7420d => '58 days';

  @override
  String get nativeText47ea31e020b5 => 'Remaining example period · 32 days used';

  @override
  String get nativeText2d9e5c0107ee => 'Manage device';

  @override
  String get nativeTextac4f5930ccbd => 'V6 · Concept model';

  @override
  String get nativeText88a3d894c833 => 'The child version calls setAge(3), selects primary teeth, and adapts gums and plaque visualization. This app adds dentition selection, record isolation, and an interaction bridge.';

  @override
  String get nativeTextbae3bfd48320 => 'DentalVista / Three.js full licenses';

  @override
  String get nativeText23da53a48395 => 'The license could not be read. Reopen it; missing text has not been presented as complete.';

  @override
  String get nativeText6f6ef5650ea3 => 'Reading offline licenses…';

  @override
  String get nativeTexte2600434da36 => 'Local model initialization timed out; retry.';

  @override
  String get nativeTextb8b9e40f8e41 => 'This system WebView lacks the JavaScript or WebGL2 features needed by the model. Update Android System WebView and retry; tooth values remain available below.';

  @override
  String nativeText0cbbad9eed8c(String p0) {
    return 'The local model could not start: $p0';
  }

  @override
  String get nativeTextf2dca15a0608 => 'Model data could not be restored. Retry; unsupported positions were not treated as zero.';

  @override
  String get nativeTextd4ae4c89dc79 => 'This platform has no WebView implementation. Use the Android app or Flutter Web for the local 3D model.';

  @override
  String get nativeTextbb878215354e => 'Initializing the local 3D model…';

  @override
  String nativeText71d6d3149ae2(String p0) {
    return '$p0 teaching model';
  }

  @override
  String get nativeText819da34da3d1 => 'Real toothbrush GLB model';

  @override
  String nativeTextc63d6e9f3ca9(String p0) {
    return 'Local model loading failed: $p0';
  }

  @override
  String nativeText78a53ce83c66(String p0, String p1, String p2) {
    return '$p0 · Age $p1 · $p2';
  }

  @override
  String get nativeTexteb2d755afe43 => 'AI Tooth Care Elf V6 · Simulated connection';

  @override
  String get nativeText11dad921781a => 'Report layout preview';

  @override
  String get nativeTextbddce9b5ae59 => '简体中文';

  @override
  String get nativeTextbab1b19973cd => 'English';

  @override
  String get nativeText70ee1fd2b9dd => 'About this demo';

  @override
  String get nativeTextb761e98bb9e7 => 'About AI Tooth Care Elf';

  @override
  String nativeTextbcf8d0459a18(String p0, String p1, String p2) {
    return 'Stage 6 demo $p0 ($p1), based on HTML $p2. Sign-in, device, records, detection, and assistant are simulated. Only the local 3D model uses WebView; pages and navigation are native Flutter.';
  }

  @override
  String get nativeText2d6d1145e673 => 'Third-party licenses';

  @override
  String get nativeTextc38aeb196941 => 'Return to demo sign-in';

  @override
  String nativeText1f2cd39e3358(String p0, String p1) {
    return 'Age $p0 · $p1';
  }

  @override
  String get nativeText0d1b7cc25885 => 'No demo detection records yet';

  @override
  String get nativeText6788aa13f6ca => 'Separate preset demo records';

  @override
  String get nativeText0f2de34ddef8 => 'Records are separate by member, position, and time. Switching never brings another member’s data into this view.';

  @override
  String get nativeTextb88a3404706f => 'Add family member · Form demo';

  @override
  String get nativeTexta566c109f4be => 'This form is a preview. Submitting does not add or save a member.';

  @override
  String get nativeText5ad6e920549f => 'Enter a name';

  @override
  String get nativeText5ea301aced72 => 'Demo submission feedback';

  @override
  String get nativeText6e04e58aa3da => 'Form validated; no real member was added.';

  @override
  String get nativeTextc540895a21b4 => 'Choose your interface language';

  @override
  String get nativeTextc305365a97ef => 'Switching language keeps members, devices, history, and session chats. Reports can use their own language.';

  @override
  String get nativeText262150836f0a => 'Language';

  @override
  String get nativeTextab6a52aa984a => 'Language saved; member, device, and records are kept.';

  @override
  String get nativeTextc9fece1f9489 => 'Keep your care device close';

  @override
  String get nativeText3c63accc70ab => 'Device name, connection, battery, and brush-head cycle are simulated';

  @override
  String get nativeText89c782dede72 => 'AI Tooth Care Elf V6';

  @override
  String get nativeTexte1e28fb7b645 => 'Simulate disconnect';

  @override
  String get nativeText4816b5feb170 => 'Back to devices';

  @override
  String get nativeText30c4a68f54e7 => 'Device details';

  @override
  String get nativeText58f3b914ff55 => 'Find demo device';

  @override
  String get nativeTexte0eb0e0a6fcb => 'Bluetooth was not scanned. V6-Demo is a fixed demo device.';

  @override
  String get nativeTextcf243b13b6ee => '90-day example cycle · 32 days used';

  @override
  String get nativeText342aa3bcf997 => 'Mark replaced · Demo';

  @override
  String get nativeText48654bca4926 => 'Replacement feedback';

  @override
  String get nativeTextb77c1847599c => 'Demo feedback shown. The fixed example cycle is unchanged; no real replacement record was saved.';

  @override
  String get nativeText2dafa7e4aad3 => 'Model: V6 · Concept model';

  @override
  String get nativeText7404cd4ff2d8 => 'Device ID: V6-Demo';

  @override
  String get nativeTextbdbd1c6edced => 'Firmware: Demo 1.0';

  @override
  String get nativeText921c46b2b7bf => 'No real Bluetooth connection or hardware state.';

  @override
  String get nativeText2e61ede43cc4 => 'Device UI demo only. The original toothbrush GLB is a concept product, with no clinical or production claims.';

  @override
  String get nativeText34265d9a5a4e => 'Care for every smile';

  @override
  String get nativeTextf800a0d80799 => 'Everyday care demo only\nNot for medical diagnosis';

  @override
  String nativeText6d1de69c17c7(String p0) {
    return 'Toothbrush battery $p0%, Demo / Sample data';
  }

  @override
  String get nativeText3fd47edce45b => 'Close';

  @override
  String get nativeTextbd2c427bd7f6 => 'A trend needs two valid observation dates. Missing dates and entirely unknown records are not filled with zero.';

  @override
  String get nativeText4ec37c86ef1a => 'Daily mean coverage parameter, 0–100%. Missing dates remain gaps.';

  @override
  String get nativeText2b7f4d508f65 => 'No positive observations in this period. Unknown does not mean zero.';

  @override
  String nativeTextdcb02f1de0fc(String p0, String p1, String p2, String p3, String p4) {
    return 'FDI $p0 · $p1 · Positive in $p2/$p3 observations · $p4%';
  }

  @override
  String get nativeTextf1085de80ca5 => 'Frequency = positive / observed. Unknown positions are excluded. This is not disease risk.';

  @override
  String get nativeTextb7b46922bb9a => 'Daily tooth-observation proportions; repeated detections count separately. Low ≤12%, medium ≤24%, high >24% are demo bands, not clinical severity.';

  @override
  String nativeText940e9deba922(String p0) {
    return 'Demo trend: $p0';
  }

  @override
  String get preferenceFailure => 'Language preference could not be saved; the current switch still applies.';

  @override
  String get languageLoading => 'Reading language preference…';

  @override
  String get nativeStageLabel => 'Stage 6 · Local Mock demo';

  @override
  String get nativeAbout => 'Stage 6 native demo. Sign-in, device connection, detection, and assistant replies are simulated; only models use WebView.';

  @override
  String get dismissSelection => 'Dismiss options';

  @override
  String get emptySelection => 'Choose an option';

  @override
  String get nativeExtra6e6d6ddbb7c1 => 'Member';

  @override
  String get nativeExtra4fe106e78d8c => 'Report period';

  @override
  String get nativeExtra1ea63aebd76e => 'Records / valid records';

  @override
  String get nativeExtra9ee831fcb82d => 'Age';

  @override
  String get nativeExtra98fbeef2b1fc => 'Generated / timezone';

  @override
  String get nativeExtra5a7339ebda62 => 'No device record';

  @override
  String get nativeExtra1606e41cc4cf => 'Plaque coverage parameter mean';

  @override
  String get nativeExtrab228f6acf45a => 'Latest record';

  @override
  String get nativeExtra5965f3966044 => 'Legacy device unrecorded';

  @override
  String get nativeExtrafe349c38c30e => 'Unobserved FDI';

  @override
  String get nativeExtra2c8119465116 => 'None (all observed in this record)';

  @override
  String get nativeExtra8cf6aff51b6e => '; dentition unknown, full inventory unconfirmed';

  @override
  String get nativeExtra04bc5fac6219 => 'Drag the model to rotate and pinch to zoom; scroll outside it. Clear changes the view only; reload restores saved records.';

  @override
  String get nativeExtra4a80946918c3 => '07:25 · Done';

  @override
  String nativeExtra341df7673348(String p0, String p1) {
    return 'FDI $p0 · $p1';
  }

  @override
  String nativeExtra5b039eebb5c9(String p0) {
    return 'Dental model initialization failed: $p0';
  }

  @override
  String get nativeExtra822144bb4c4f => 'The model action failed; reload and retry.';

  @override
  String nativeExtraa421222c4d22(String p0) {
    return '$p0 · Teaching view chosen by age';
  }

  @override
  String nativeExtrab6ea3876b306(String p0) {
    return '$p0 · Original recorded dentition';
  }

  @override
  String nativeExtra48e6abd06b10(String p0) {
    return '$p0 · Mean of observed positions';
  }

  @override
  String get nativeExtraac52d31dcfcc => 'Legacy device unrecorded';

  @override
  String nativeExtra75d1a28582b8(String p0) {
    return '$p0 · No draft yet';
  }

  @override
  String get nativeExtra2a7e885ab71d => '· Current';
}
