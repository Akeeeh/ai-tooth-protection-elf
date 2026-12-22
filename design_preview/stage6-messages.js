/* Single source for preview strings and the exported gen-l10n ARB contract.
 * Legacy entries keep Stage1–5 templates stable; new UI uses semantic keys. */
(() => {
  const messages = {
    editProfile:["编辑资料","Edit profile"],
    settings:["设置","Settings"],
    female:["女","Female"],
    male:["男","Male"],
    unspecified:["未设置","Not set"],
    archiveHint:["查看检测记录、趋势与报告","Records, trends and reports"],
    deviceHint:["查看牙刷与连接状态","Brush and connection"],
    settingsHint:["账号绑定、语言与版本","Account, language and version"],
    profileLocal:["资料仅保存在此浏览器，请使用演示信息。","Saved in this browser only. Use demo information."],
    choosePhoto:["选择头像","Choose photo"],
    resetPhoto:["恢复默认","Reset"],
    userName:["用户名","Username"],
    ageLabel:["年龄","Age"],
    genderLabel:["性别","Gender"],
    ageHint:["未满 12 岁展示乳牙，满 12 岁展示恒牙。","Primary teeth under age 12, permanent teeth from age 12."],
    saveProfile:["保存修改","Save changes"],
    invalidName:["名称限 1–24 个字，可用文字、数字、空格和 . _ · -","Use 1–24 letters, digits, spaces or . _ · -"],
    photoError:["请选择 8 MB 以内的 JPG、PNG 或 WebP 图片","Choose a JPG, PNG or WebP up to 8 MB"],
    profileStorageError:["浏览器无法保存，请检查存储空间与权限","Cannot save. Check browser storage and permissions."],
    mockBindings:["以下为演示账号，未绑定真实账户。","Demo details only. No real account is linked."],
    mobileBinding:["绑定手机","Linked phone"],
    wechatBinding:["绑定微信号","Linked WeChat"],
    prototypeVersion:["当前原型版本","Prototype version"],
    signOut:["退出登录","Sign out"],
    sharedBrush:["家庭共用牙刷 · 显示当前使用成员","Shared brush · Current member shown"],
    renameDevice:["修改名称","Rename"],
    searchDevice:["搜索新设备","Search for new devices"],
    familyHint:["演示记录按成员和牙列分别展示。","Demo records are shown by member and dentition."],
    historyAssistant:['口腔助手','Oral care assistant'],
    historyAssistantNote:['聊聊刷牙与口腔护理，了解你的演示记录。','Ask about brushing, oral care and your demo records.'],
    historyAssistantDemo:['本地对话 · 演示回复','Local chat · Demo replies'],
    historyTitle:['健康历史','Health history'],
    historyWeek:['近 7 天 · 牙菌斑平均覆盖率','Last 7 days · Mean plaque coverage'],
    historyOpen:['查看近一个月的覆盖率变化与检测记录','View monthly coverage and recent detections'],
    historyCoverage:['覆盖率变化','Coverage trend'],
    historyMonth:['近一个月的覆盖率','Coverage over the last 30 days'],
    historyBack:['返回牙齿健康','Back to dental health'],
    historyPrimary:['乳牙记录','Primary teeth records'],
    historyPermanent:['恒牙记录','Permanent teeth records'],
    historyMean:['有效检测平均覆盖率','Mean of valid detections'],
    historyChange:['首末有效日期变化','First-to-last observed day'],
    historyPoints:['{n} 个百分点','{n} percentage points'],
    historyValid:['有效检测次数','Valid detections'],
    historyChartNote:['每日点为当日有效检测均值的平均。纵轴 0–100%，未观测与缺测留空，不跨缺口连线。','Daily points average valid detection means. Axis: 0–100%. Unobserved and missing dates remain gaps; lines do not cross gaps.'],
    historyOneDay:['当前仅有一个有效日期，先显示数据点，暂不计算变化。','Only one observed date is available. Its point is shown; change is not calculated yet.'],
    historyDaily:['查看每日覆盖率数值','View daily coverage values'],
    historySamples:['{n} 次检测','{n} detections'],
    historyRecent:['最近检测','Recent detections'],
    historyRecentNote:['近 30 天，最多展示最近 5 次检测。','Up to the 5 latest detections in the last 30 days.'],
    historyObserved:['有效观测 {n} / {total} 颗','Observed {n} / {total} teeth'],
    historyEmpty:['此时段暂无有效检测数据','No valid observations in this period'],
    historyEmptyNote:['完成并保存检测后查看；无数据不代表 0%。','Save a detection to see it here. No data does not mean 0%.'],
    historyDataNote:['Demo / 演示数据。包含当前成员和牙列的每日模拟检测与本地保存记录。单次覆盖率为已观测牙位的算术平均，保留 0%，排除未观测；不是全口真实牙面面积。','Demo data. Includes daily demo checks and locally saved records for this member and dentition. Each detection averages observed tooth positions, retaining 0% and excluding unobserved positions; this is not measured whole-mouth surface area.'],
    calTitle:["刷牙日历","Brushing calendar"],
    calWeek:["周","Week"],
    calMonth:["月","Month"],
    calPrev:["上一周期","Previous period"],
    calNext:["下一周期","Next period"],
    calToday:["回到今天","Today"],
    calBack:["返回首页","Back to home"],
    calMiss:["未完成","Missed"],
    calUnknown:["无记录","No data"],
    calTotal:["总计","Total"],
    calUnit:["次","sessions"],
    calGoal:["有 {n} 天刷牙次数达标。","Daily goal met on {n} days."],
    calEmpty:["此时段暂无刷牙记录","No brushing records for this period"],
    calEarly:["最早刷牙时间","Earliest morning"],
    calLate:["最晚刷牙时间","Latest evening"],
    calVsWeek:["比上周 {n} 次","vs. last week: {n}"],
    calVsMonth:["比上月 {n} 次","vs. last month: {n}"],
    calNoCompare:["无对比数据","No comparison available"],
    calWeekCount:["本周刷牙次数","Weekly brushing"],
    calMonthCount:["本月刷牙次数","Monthly brushing"],
    calAccum:["累计","Total"],
    calDemo:["演示数据 · 每天早晚各一次为达标，时间为模拟示例。","Demo · The goal is one morning and one evening session. Times are simulated."],
    homeFocus:['重点护理区域','Areas to focus on'],
    homeUpper:['上牙','Upper'], homeLower:['下牙','Lower'],
    homeArchLabel:['上下牙弓，左右按本人方向，紫色标出重点护理区域','Upper and lower arches, your left on the left. Purple marks focus areas.'],
    homeFocusNote:['演示菌斑覆盖率 · 各区最高值','Demo plaque coverage · Peak per area'],
    homeZero:['已检测牙位的演示菌斑覆盖率均为 0%。','All observed teeth have 0% demo plaque coverage.'],
    homeUnseen:['暂无有效观测，完成并保存一次检测后查看。','No observations yet. Save a detection to see your results.'],
    homeURFront:['右上前牙区','Upper right front teeth'],
    homeURBack:['右上后牙区','Upper right back teeth'],
    homeULFront:['左上前牙区','Upper left front teeth'],
    homeULBack:['左上后牙区','Upper left back teeth'],
    homeLLFront:['左下前牙区','Lower left front teeth'],
    homeLLBack:['左下后牙区','Lower left back teeth'],
    homeLRFront:['右下前牙区','Lower right front teeth'],
    homeLRBack:['右下后牙区','Lower right back teeth'],
    homeMorning:['早晨','AM'], homeEvening:['晚间','PM'],
    homeMode:['当前模式','Mode'], homeHead:['刷头状态','Brush head'],
    homeDuration:['2 分钟','2 min'], homeLeft:['剩余 58 天','58 days left'],


    pinTooth:['转向牙位 {id}','Turn to tooth {id}'],
    pinAbove:['定位 / 超过 60%','Markers / Above 60%'],
    pinPeak:['定位 / 本次最高','Markers / Highest recorded'],
    careRating:['健康评级','Overall rating · Demo'],
    careExcellent:['优秀','Excellent'],
    careGood:['良好','Good'],
    carePass:['合格','Pass'],
    careVisit:['需就医','See a dentist'],
    careUnrated:['未评级','Not rated'],
    careMean:['牙菌斑覆盖率均值','Mean plaque coverage'],
    careCount:['发现菌斑牙齿数量','Teeth with plaque'],
    careRegions:['重点护理区域','Focus areas'],
    careLimit:['牙位覆盖率 > 60%','Tooth coverage > 60%'],
    careNone:['暂无超过 60% 的牙位','No observed teeth above 60%'],
    careUnknown:['暂无观测数据','No observations'],
    careUR:['右上','Upper right'],careUL:['左上','Upper left'],
    careLL:['左下','Lower left'],careLR:['右下','Lower right'],
    careFront:['前牙','front teeth'],careBack:['后牙','back teeth'],
    careDisclaimer:['当前展示模型仅做演示，不代表具体牙菌斑分布或医学诊断','This demo model does not show actual plaque distribution or provide a medical diagnosis.'],
    assistantTitle:['关于口腔护理，慢慢聊','Let’s talk about oral care'],
    assistantSubtitle:['为 {name} 留一点了解护理的时间','A little time for {name} to explore oral care'],
    assistantDisclaimer:['仅供参考，不替代专业牙医检查。当前为 Mock 预设回复，未接入真实 AI，不进行诊断。','For reference only; not a substitute for a professional dental examination. Mock template replies; no live AI or diagnosis.'],
    assistantWelcomeAdult:['你好，{name}。我可以解释演示指标，或帮你阅读当前成员的演示记录。选择一个问题开始吧。','Hello, {name}. I can explain demo metrics or read this member’s simulated records. Choose a question to begin.'],
    assistantWelcomeChild:['嗨，{name}！我是护牙小伙伴。一起认识牙齿上的小斑块和记录里的小问号吧！','Hi, {name}! I’m your tooth-care buddy. Let’s explore little plaque patches and question marks in our demo records!'],
    assistantGreeting:['Demo · 欢迎语','Demo · Welcome'],
    assistantReply:['Demo · 预设回复','Demo · Template reply'],
    assistantUser:['你的输入','Your message'],
    assistantTyping:['正在准备演示回复…','Preparing a demo reply…'],
    assistantInput:['输入想了解的护理问题','Ask about oral care'],
    assistantPlaceholder:['例如：怎样理解未检测牙位？','For example: what does an unobserved tooth mean?'],
    assistantSend:['发送','Send'],
    assistantRetry:['重试','Retry'],
    assistantFailed:['演示回复暂时失败，请重试。你的输入已保留。','The demo reply failed. Your message is kept; try again.'],
    assistantCancelled:['已取消上一条等待中的回复，可重试。','The pending reply was cancelled. You can retry it.'],
    assistantClear:['清空本成员对话','Clear this member’s chat'],
    assistantClearTitle:['清空演示对话？','Clear demo chat?'],
    assistantClearBody:['仅清空当前成员的聊天和输入草稿，检测记录和其他成员的对话不受影响。','This clears only the current member’s chat and input draft. Detection records and other members’ chats are kept.'],
    assistantSessionNote:['本次会话内按成员保留对话；刷新后清空。输入内容不会上传。','Chats stay separate by member for this session and clear on reload. Messages are not uploaded.'],
    assistantMockLabel:['本地 Mock 助手','Local Mock assistant'],
    assistantFaq:['可以先问这些','Try asking'],
    assistantCurrentMember:['当前成员','Current member'],
    assistantStyle:['交流方式','Language style'],
    assistantAdultStyle:['成人 · 简明说明','Adult · Clear explanations'],
    assistantChildStyle:['儿童 · 友善陪伴','Child · Friendly guidance'],
    assistantDataSource:['演示记录','Simulated records'],
    assistantRecordCount:['{count} 条 · 按成员隔离','{count} records · Member-specific'],
    assistantLatest:['最近一次','Latest record'],
    assistantNoRecords:['尚无演示记录','No demo records yet'],
    assistantCount:['{count} / 300 字符','{count} / 300 characters'],
    assistantInputHint:['Enter 发送 · Shift+Enter 换行','Enter to send · Shift+Enter for a new line'],
    questionPlaque:['怎样理解菌斑覆盖率？','What does plaque coverage mean?'],
    questionUnknown:['未检测和 0% 有什么不同？','How is unobserved different from 0%?'],
    questionRecords:['解读我的演示记录','Explain my demo records'],
    questionBrushhead:['刷头什么时候更换？','When should a brush head be replaced?'],
    replyPlaqueAdult:['演示覆盖率是已观测牙位百分数的算术平均。未观测牙位不计入分母，已观测 0% 会计入；它不是全口实测面积，也不是龋齿或牙周炎诊断。模型颜色只是教学示意。','Demo coverage is the arithmetic mean of observed tooth-position percentages. Unobserved positions are excluded; observed 0% is included. It is neither measured whole-mouth surface area nor a diagnosis of caries or periodontal disease. Model colors are teaching illustrations.'],
    replyPlaqueChild:['小斑块的数字，是演示记录里“看过的牙齿”的平均值。还没看过的牙齿要留着小问号，不能当成 0。紫红小斑块只是教学示意，不能判断有没有牙病哦。','The plaque number averages the teeth we’ve observed in our demo. Teeth we haven’t observed keep a question mark; they aren’t zero. The little magenta patches are teaching illustrations and cannot tell whether a tooth has a disease.'],
    replyUnknownAdult:['未检测表示缺少可判断的数据，不参与均值；已检测 0% 表示该演示牙位有观测，数值为零。正常牙色不能区分两者，请以牙位详情和数值表为准。','Unobserved means there is no usable observation and is excluded from the mean. Observed 0% means an observation exists with a zero demo value. Normal tooth color cannot distinguish them; use the tooth details and numeric tables.'],
    replyUnknownChild:['“未检测”就像还没打开的小盒子，里面是什么还不知道；“0%”表示这个演示小盒子已经看过，数字是零。我们一起看牙位详情，不靠牙齿颜色猜答案。','“Unobserved” is like a box we haven’t opened yet; we don’t know what’s inside. “0%” means we’ve looked at that demo box and its number is zero. Let’s use tooth details instead of guessing from tooth color.'],
    replyBrushheadAdult:['首页的 90 天周期、已用 32 天和剩余 58 天都是固定提醒样例，不读取真实刷头磨损。实际更换请参考厂商说明和刷头状态。','The home page’s 90-day cycle, 32 days used, and 58 days remaining are fixed reminder examples. This demo does not read brush-head wear. Refer to the manufacturer’s instructions and the actual brush-head condition.'],
    replyBrushheadChild:['首页的小日历只是演示：用了 32 天，还显示 58 天。它不知道真实刷头有没有磨损。可以和家长一起看看刷头，并按厂商说明决定什么时候更换。','The little home-page calendar is a demo: it shows 32 days used and 58 remaining. It doesn’t know whether a real brush head is worn. Ask a grown-up to check the brush head and follow the manufacturer’s instructions.'],
    replyRecordsAdult:['{name}有 {count} 条演示记录。最近记录：{latest}；{observed}/{total} 个牙位已观测，均值 {coverage}。未知与 0 分开统计。这些是本地模拟数据，不是真实检测或诊断。','{name} has {count} demo records. Latest: {latest}; {observed}/{total} positions observed, mean {coverage}. Unknown and zero are counted separately. These are local simulated data, not real detections or diagnoses.'],
    replyRecordsChild:['{name}的小记录本里有 {count} 条演示记录！最近一次是 {latest}，看过 {observed}/{total} 颗示意牙齿，平均数是 {coverage}。没看过的牙齿还留着小问号。这只是演示，不是牙医检查。','{name}’s little notebook has {count} demo records! The latest is {latest}: {observed}/{total} illustrated teeth observed, with a mean of {coverage}. Teeth we haven’t observed keep a question mark. This is a demo, not a dental examination.'],
    replyEmptyAdult:['{name}暂时没有演示记录，无法计算覆盖率或判断牙位状态。可以先体验一次 Mock 检测并明确保存，再回到这里查看。','{name} has no demo records yet, so there is no coverage mean or tooth status to read. You can try a Mock detection and explicitly save it, then return here.'],
    replyEmptyChild:['{name}的小记录本还是空的呢！空白不是 0%，也不能说明牙齿健康。可以和家长一起体验演示检测，保存后再来看看。','{name}’s little notebook is empty! Empty doesn’t mean 0% or healthy teeth. You can try a demo detection with a grown-up, save it, and come back.'],
    replySymptomsAdult:['这个 Mock 助手不能评估个人症状、诊断疾病或提供用药方案。涉及疼痛、出血等个人问题，请向专业牙医咨询。','This Mock assistant cannot assess personal symptoms, diagnose conditions, or recommend medication. Ask a professional dentist about personal concerns such as pain or bleeding.'],
    replySymptomsChild:['小伙伴不能看病，也不能帮你选药。如果牙齿不舒服，请告诉家长，一起向专业牙医求助。','Your tooth-care buddy cannot diagnose problems or choose medicine. If your teeth feel uncomfortable, tell a grown-up and ask a professional dentist for help.'],
    replyFallbackAdult:['我目前只能用预设话术解释演示指标、未观测牙位、演示记录和刷头提醒。可以选择下方示例问题；这不是实时 AI 理解或多轮推理。','I currently use templates to explain demo metrics, unobserved positions, demo records, and brush-head reminders. Try a suggested question. This is not live AI understanding or multi-turn reasoning.'],
    replyFallbackChild:['这个问题，小伙伴还不会回答呢。可以点一个下面的小问题，一起认识演示记录吧！我使用预设话术，不是真实 AI。','Your tooth-care buddy hasn’t learned that one yet. Tap a little question below and let’s explore demo records together! I use templates, not live AI.'],
    languageTitle:['用熟悉的语言，开始护理','Care in a language you know'],
    languageSubtitle:['中文 / English · 全站界面与演示助手','中文 / English · Interface and demo assistant'],
    languageNote:['切换后保留当前成员、设备、历史记录和本次会话对话。用户输入、成员姓名、设备标识和许可原文保留原样。报告默认跟随界面语言，也可单独选择。','Switching keeps the current member, device, history, and session chats. Your messages, member names, device identifiers, and original licenses stay as entered. Reports follow the interface language by default and can also use a separate language.'],
    languageChinese:['中文界面与演示回复','Chinese interface and demo replies'],
    languageEnglish:['英文界面与演示回复','English interface and demo replies'],
    languageSaved:['语言已保存；成员、设备与记录已保留','Language saved; member, device, and records kept'],
    languageStorageFailed:['语言已切换，但浏览器未允许保存偏好','Language changed; this browser could not save the preference'],
    stage6Label:['五卡首页 · 已验收','Home screen · Approved'],
    oldApk:['下载 APK · Stage 6 · 0.6.0+20','Download APK · Stage 6 · 0.6.0+20'],
    cancel:['取消','Cancel'],
    clear:['清空','Clear'],
    languageToggle:['切换到 English','Switch to 简体中文'],
    reportNote:['HTML 报告通过浏览器打印 / 另存为 PDF；Stage 6 APK 使用原生 pdf / printing 并支持中英报告。手机系统打印与分享待实机验收。','Print or save the HTML report as PDF in your browser. The Stage 6 APK uses native pdf / printing with Chinese and English reports. Phone print and share dialogs await device testing.'],
    stage6Note:['HTML 五卡首页已验收。Flutter APK 0.6.0+20 仍使用上一版首页。','The five-card HTML home screen has been approved. Flutter APK 0.6.0+20 still uses the previous home screen.']
  };
  // Source-language phrases are explicit resource entries, never translations of business values.
  const legacy = `
已演示|Demo done
播放分析动画|Play analysis animation
分析动画中…|Analysis animation…
查看检测结果|View detection results
一|Mon
二|Tue
三|Wed
四|Thu
五|Fri
六|Sat
日|Sun
轻|Low
中|Medium
高|High
我|Me
保存选择|Save language
切换界面语言|Switch interface language
当前步骤|Current step
待演示|Pending demo
继续演示|Continue demo
Demo / 演示数据 · 本流程不采集照片、不筛选真实帧、不调用 AI。重新开始或切换成员会丢弃未保存草稿。|Demo / Sample data · No photo capture, real frame selection or AI. Restarting or switching members discards the unsaved draft.
Stage 6 HTML · 牙齿 3D 集成 · 完整平台原型 · Demo / 演示数据。HTML / CSS / 原生 JavaScript 页面与本地 3D 模块。真实牙刷 GLB + 原生 WebGL；恒牙使用本地 DentalVista 单文件 HTML + __lite 教学模型，乳牙使用约3岁完整乳牙列教学模型，混合牙列暂不支持。未接后端、真实登录、硬件、图像识别或 AI 服务。|Stage 6 HTML · Local dental 3D integration · Demo / Sample data. HTML, CSS and vanilla JavaScript with local 3D modules. A real toothbrush GLB and offline DentalVista teaching models for permanent and primary teeth. Mixed dentition is unsupported. No backend, real login, hardware, image recognition or AI service.
当前版本 |Current version: 
五卡首页已验收，所有业务交互均为演示。|The five-card home screen has been approved. All interactions are simulated.
AI 护牙精灵|AI Tooth Care Elf
让每一次微笑，都被好好照顾|Care for every smile
Demo / 演示数据|Demo / Sample data
启动与语言选择|Welcome and language
演示登录|Demo sign-in
首页|Home
牙齿健康|Dental health
健康档案|Health records
单次检测详情|Detection details
趋势分析|Trends
设备管理|Devices
牙刷详情|Toothbrush details
刷牙过程|Brushing
检测过程|Detection
检测结果|Results
AI 口腔助手|AI oral-care assistant
口腔助手|Oral-care assistant
我的|Profile
家庭成员|Family members
语言设置|Language
PDF 健康报告预览|PDF report preview
主导航|Main navigation
手机主导航|Mobile navigation
我的护理空间|My care space
每天一点，认真呵护|A little care every day
这里的每一份记录，都是演示数据。|Every record here is simulated.
仅供参考，不替代专业牙医检查|For reference only; not a substitute for a professional dental examination
查看演示提醒|View demo reminders
切换家庭成员，当前|Switch family member, current: 
，微笑从今天开始|, a smile starts today
2026 年 12 月 3 日 · 星期四|Thursday, December 3, 2026
日常护理伙伴|Your daily care companion
我的 AI 智能牙刷|My AI smart toothbrush
模拟已连接|Demo connected
模拟未连接|Demo disconnected
概念整机|Concept product
给每一次微笑，多一点照顾。|A little more care for every smile.
连接、电量与护理记录均为 Demo / 演示数据|Connection, battery and care records are simulated
今天，也认真照顾自己|Make time for care today
两分钟的日常，从一个小习惯开始。|Two minutes, one small daily habit.
开始刷牙|Start brushing
牙菌斑检测|Plaque detection
今日刷牙|Today’s brushing
目标 2 次|Goal: 2 times
/ 2 次|/ 2 times
早晨已完成，晚间继续加油|Morning done. See you this evening.
今天的护理，从现在开始|Start today’s care now
今日进度|Today’s progress
本周刷牙趋势|This week’s brushing
达标 |Goal met: 
 天| days
每天 2 次 · Demo|Twice a day · Demo
空白为无记录 / 尚未到来|Gaps: unrecorded / upcoming
最近菌斑摘要|Latest plaque summary
详情|Details
牙位已检测|positions observed
尚无演示检测记录|No demo detections yet
已检测牙位均值|Mean of observed positions
未检测不代表 0% 或健康|Unobserved does not mean 0% or healthy
看看每一颗牙的状态|Explore each tooth’s status
聊一聊日常护理|Talk about daily care
家庭关怀|Family care
切换成员，分别查看|Switch members to view separately
当前刷牙模式|Current brushing mode
日常清洁|Daily cleaning
轻柔呵护|Gentle care
牙龈护理|Gum care
中档强度 · 2 分钟演示计时|Medium setting · 2-minute demo timer
切换模式|Change mode
早晚刷牙日记|Morning and evening diary
全部|View all
早晨|Morning
晚间|Evening
已完成|Done
待完成|To do
尚未记录|Not recorded
展开最近使用|Recent activity
暂无使用记录|No activity yet
刷头更换提醒|Brush-head reminder
管理|Manage
已使用 32 天|32 days used
剩余 58 天|58 days remaining
按 90 天周期演示 · 请结合实际磨损|90-day demo cycle · Check actual wear
正在加载本地真实 3D 模型…|Loading the local 3D model…
首次加载约 77 MB|First model load: about 50 MB
牙刷三维模型，拖动旋转，滚轮或双指缩放，双击或双点复位，方向键旋转、加减号缩放、Home复位|3D toothbrush: drag or arrow keys to rotate; wheel, pinch or +/- to zoom; double-tap or Home to reset
牙刷 3D 模型暂时无法显示|The toothbrush 3D model is unavailable
请检查浏览器图形支持后重试。|Check browser graphics support and retry.
页面其他演示功能仍可使用。|Other demo features remain available.
演示趋势：|Demo trend: 
无数据|No data
显示范围|View region
三维模型显示范围|3D model region
全口|All teeth
上颌|Upper
下颌|Lower
前牙|Anterior
后牙|Posterior
乳牙教学模型|Primary teaching model
恒牙教学模型|Permanent teaching model
正在载入真实牙齿与牙龈模型…|Loading the dental teaching model…
复位视角|Reset view
张口示意|Jaw opening
张口程度|Jaw opening amount
截图预览|Capture preview
清除当前显示|Clear display
恢复记录|Restore record
适应尺寸|Fit view
查看截图|View captures
乳牙教学示意 20 颗|20 primary teaching teeth
成人恒牙教学示意 32 颗|32 permanent teaching teeth
成人恒牙 32 颗|32 adult permanent teeth
紫红 / 有菌斑|Magenta / Simulated plaque
已检测 0%|Observed 0%
选择牙位查看详情|Choose a tooth for details
未检测|Unobserved
演示菌斑|Simulated plaque
护牙小伙伴 · Demo|Tooth-care buddy · Demo
友善的紫红菌斑提示伙伴|Friendly magenta plaque buddy
还没有记录，我们先认识每颗牙吧。|No records yet. Let’s explore the teeth.
这份演示记录没有发现菌斑，继续保持小习惯吧。|This demo record has no positive plaque values. Keep your little care routine.
一起看看 |Let’s explore 
 牙位吧！演示菌斑 |! Simulated plaque: 
有较多小斑块|more little patches
有一些小斑块|some little patches
有少量小斑块|a few little patches
关注程度仅为演示分档，不是诊断。乳牙为约3岁完整乳牙列教学示意。|Categories are for demonstration, not diagnosis. Primary teeth illustrate a complete dentition at about age 3.
每一颗牙，都值得关心|Care for every tooth
乳牙|Primary teeth
恒牙|Permanent teeth
示意|Illustration
暂无记录|No records
返回档案|Back to records
牙菌斑分布示意|Simulated plaque distribution
部分牙位演示|Partial observation demo
全牙检测演示|All-position demo
模型外观演示|Model appearance demo
按年龄自动展示|Teaching view chosen by age
乳牙教学示意（约3岁完整乳牙列）。暂不支持混合牙列；不代表个人实际牙齿状态。|Primary teaching model (complete dentition at about age 3). Mixed dentition is unsupported; this is not a personal tooth scan.
6–12岁可能处于混合牙列。当前按年龄选择教学模型，不代表实际牙列；暂不支持混合牙列。|Ages 6–12 may have mixed dentition. Age selects a teaching model, not actual dentition. Mixed dentition is unsupported.
教学示意，不用于临床诊断或治疗。|Teaching illustration; not for clinical diagnosis or treatment.
模型来源与许可|Model source and licenses
拖动旋转 · 缩放与张口 · 点选牙齿查看详情|Drag to rotate · Zoom and open jaw · Select a tooth for details
已接入当前牙列单文件教学模型。请以牙位详情确认检测状态；未检测项不计入均值，正常齿色不代表已检测。紫红 #a32178 为牙冠局部 Shader 模拟斑块，100% 参数仍可能保留白色牙尖，不是实测面积。|This local teaching model uses the current dentition. Check tooth details for observation status. Unobserved values are excluded from means; normal tooth color does not mean observed. Magenta #a32178 shader patches are simulated; even 100% may leave white tips and is not measured area.
此成员暂无检测记录；模型仅展示正常外观，不表示已检测或覆盖率为 0%。|This member has no detections. Normal model appearance does not imply observed teeth or 0% coverage.
成人与儿童保留相同的紫红菌斑；儿童另有同数据提示伙伴。|Adults and children use the same magenta plaque data; children also have a friendly companion.
这一次的护理摘要|This record at a glance
已检测 / 模板牙位|Observed / Template positions
发现演示菌斑牙位|Positions with simulated plaque
未检测牙位|Unobserved positions
暂无记录牙位|Positions without records
均值 = 已检测牙位覆盖率算术平均；未检测项不计入分母。不是全口真实面积覆盖率。|Mean = arithmetic mean of observed position percentages. Unobserved positions are excluded. This is not measured whole-mouth surface coverage.
下一步，轻松一点|Your next step
查看紫红色牙位，了解局部演示数据。|Select magenta positions to explore local demo values.
尚无记录，可以先体验演示检测流程。|No records yet. Try the demo detection flow.
体验一次检测|Try a detection
上牙定位 → 翻转 → 下牙定位|Upper positioning → Turn → Lower positioning
咨询口腔助手|Ask the assistant
固定话术演示，非真实 AI|Mock template replies, no live AI
查看变化趋势|View trends
只比较已记录的样本|Compare saved samples only
牙菌斑覆盖率不是龋齿、牙周炎等疾病诊断。未检测不能解释为未发现菌斑。仅供参考，不替代专业牙医检查。|Plaque coverage does not diagnose caries or periodontal disease. Unobserved does not mean no plaque. For reference only; not a substitute for a professional dental examination.
让设备，成为护理伙伴|A device for your care routine
连接状态、电量与设备操作均为演示|Connection, battery and device controls are simulated
返回设备|Back to devices
U 形刷头 / 深色手柄 · 家庭演示设备 · 型号 V6-Demo|U-shaped head / Dark handle · Shared demo device · V6-Demo
演示电量|Demo battery
刷头已用|Head usage
演示剩余周期|Demo days remaining
模拟断开连接|Disconnect demo
模拟连接|Connect demo
查看牙刷详情|View toothbrush
设备设置|Device settings
刷牙模式|Brushing mode
设备为共用演示，记录按成员区分|Shared demo device; records stay member-specific
刷头更换记录|Brush-head history
预览确认弹层，不写入真实设备|Preview confirmation only; no hardware changes
页面加载的是真实本地 GLB 网格。模型展示与模拟连接相互独立；此原型没有访问蓝牙、电池或硬件接口。|This is a real local GLB mesh. Model rendering is independent of the simulated connection. No Bluetooth, battery or hardware interfaces are accessed.
模拟搜索新设备|Find a demo device
留两分钟，好好照顾自己|Two minutes for yourself
演示计时中|Demo timer running
准备 / 已暂停|Ready / Paused
2 分钟演示倒计时|2-minute demo countdown
演示清洁进度|Demo timer progress
进度仅按本地计时计算，不代表真实清洁效果。当前设备：V6-Demo · |Progress uses only the local timer, not measured cleaning. Device: V6-Demo · 
暂停演示|Pause demo
开始 / 继续|Start / Resume
结束并进入检测|Finish and detect
重置|Reset
Demo / 演示数据 · 没有压力、姿态、清洁或硬件反馈。提前结束也可体验模拟检测。|Demo / Sample data · No pressure, posture, cleaning or hardware feedback. You can finish early to try a simulated detection.
模拟设备状态检查|Demo device check
检查演示连接状态和固定电量 86%，不访问蓝牙。|Checks the demo connection and fixed 86% battery; no Bluetooth access.
图像采集演示|Image capture demo
演示上、下牙采集顺序，不调用摄像头，不保存照片。|Demonstrates upper/lower capture order; no camera or photos.
有效帧筛选演示|Frame selection demo
固定 Mock 样例：24 帧中选取 18 帧。不是实际图像质量评价。|Fixed Mock example: 18 of 24 frames selected. No real image quality assessment.
AI 分析动画|AI analysis animation
仅播放本地等待动画，不调用 AI 或图像识别服务。|Local waiting animation only; no AI or image recognition service.
加载 Mock 检测结果|Load Mock results
按当前成员教学牙列加载固定模拟模板；包含未观测和已观测 0%。|Loads a fixed simulated template for this member’s teaching dentition, including unobserved and observed 0% positions.
展示检测结果|Show results
Mock 草稿已生成，需在结果页点击保存才写入档案。|Mock draft ready. Explicitly save it on the results page to add it to records.
一步步，了解演示检测|Explore a demo detection
模拟已连接 · 86% 演示电量|Demo connected · 86% demo battery
模拟未连接，请先模拟连接后继续|Demo disconnected. Connect the demo first.
正在演示…|Demo in progress…
查看结果|View results
下一步|Next
重新开始|Start again
取消检测|Cancel detection
暂无待保存的检测结果|No result to save
请先完成演示检测流程|Complete a demo detection first
开始检测演示|Start demo detection
这一刻的牙齿护理摘要|Your detection at a glance
同一份记录的 3D 示意|3D illustration from the same record
Shader 模拟，不代表实际牙面面积|Shader simulation, not measured tooth surface area
已保存到本地演示档案|Saved to local demo records
Mock 结果 · 尚未保存|Mock result · Unsaved
牙菌斑覆盖率 · 已观测牙位算术平均|Plaque coverage · Mean of observed positions
有效观测牙位数|Observed positions
未观测牙位|Unobserved positions
已观测 0%|Observed 0%
整体演示分档|Overall demo category
演示分档：0% 为 none；(0,12] mild；(12,24] moderate；(24,100] severe。未观测不分档、不参与均值。不是医学严重程度。|Demo bands: 0% none; (0,12] mild; (12,24] moderate; (24,100] severe. Unobserved values are uncategorized and excluded from means. These are not clinical severity levels.
记录 ID：|Record ID: 
设备：|Device: 
观测状态：|Observation status: 
已保存|Saved
保存演示记录|Save demo record
查看健康档案|View records
本地保存成功，刷新后可在档案查看。|Saved locally. Records remain available after reload.
保存前仅为本次页面草稿；离开或刷新不会自动写入档案。|Unsaved page draft. Leaving or reloading does not save it to records.
重点清洁建议 · Demo|Care note · Demo
可以在日常护理中留意 |In your routine, pay attention around positions 
 牙位周围的清洁习惯，保持轻柔并遵循设备说明。未观测牙位不能据此判断是否清洁。|. Be gentle and follow device instructions. Unobserved positions cannot be assessed as clean.
各个|all
仅供参考，不替代专业牙医检查。牙菌斑覆盖率不是龋齿或牙周炎诊断。|For reference only; not a substitute for a professional dental examination. Plaque coverage does not diagnose caries or periodontal disease.
牙位级数据 · 点击查看|Tooth-position values · Select to view
未观测|Unobserved
你好，每一天的护理伙伴|Your everyday care companion
个人与家庭设置|Personal and family settings
切换成员|Switch member
我的家庭|My family
3 位演示成员，分别查看记录|Three demo members with separate records
回看每一次演示检测|Revisit your demo detections
健康报告|Health report
HTML 排版与打印预览|HTML layout and print preview
仅供参考，不替代牙医检查|For reference only; not a substitute for a dental examination
关于此原型|About this prototype
退出演示|Leave demo
一起照顾，全家的微笑|Care for every family smile
选择成员，独立查看演示记录|Choose a member to view separate records
当前成员|Current member
正在查看|Viewing
切换到此成员|Switch to this member
家庭成员是固定演示样本。林沐、悠悠有各自的检测记录；陈宇暂无记录。切换不会将一位成员的数据带给另一位。成人与儿童统一使用紫红色菌斑显示，记录按成员独立保存。|These are fixed demo members. 林沐 and 悠悠 have separate records; 陈宇 has none. Switching never transfers records between members. Adults and children share the same magenta plaque visualization with separate records.
添加成员示意|Add member preview
岁|years
模板|template
孩子|Child
家人|Family
照顾牙齿，|Care for your teeth,
也照顾每一个微笑。|care for every smile.
把日常刷牙、牙齿观察与家庭关怀，轻轻放在一起。|Bring daily brushing, tooth observations and family care together.
欢迎，开始今天的护理|Welcome to today’s care
你好，欢迎来到护牙精灵|Welcome to Tooth Care Elf
此页面仅模拟登录，无需真实手机号或密码。|Demo sign-in only. No real phone number or password needed.
选择你习惯的语言，开始一段轻松的护理旅程。|Choose your language to begin a simple care routine.
演示昵称|Demo nickname
填写任意演示昵称|Enter any demo nickname
我了解此为 Demo，不会创建真实账户，也不会上传个人数据。|I understand this is a demo. No real account is created and no personal data is uploaded.
进入演示|Enter demo
返回语言选择|Back to languages
开始体验|Get started
所有连接、检测和助手回复均为 Demo / 演示数据|All connections, detections and assistant replies are simulated
关闭弹层|Close dialog
当前成员和记录暂无截图，请先点击截图预览。网页截图在本次会话内保留，刷新后清除。|No capture for this member and record yet. Capture a preview first. Captures remain for this session and clear on reload.
查看截图 · Demo|View captures · Demo
模型当前截图 · Demo|Current model capture · Demo
当前成员牙齿教学模型截图|Current member’s teaching-model capture
截图仅保存模型画面，不代表真实检测结果。网页按成员、牙列和记录在本次会话内保留截图，刷新后清除；可下载PNG。|Captures contain model views, not real detection results. They remain separate by member, dentition and record for this session, clear on reload, and can be downloaded as PNG.
保存 PNG|Save PNG
牙位 |Tooth 
演示详情|Demo details
检测状态|Observation status
已检测 · 未发现菌斑|Observed · Zero demo plaque
已检测 · 有演示菌斑|Observed · Simulated plaque
演示覆盖率|Demo coverage
未知 / 不计算|Unknown / Not calculated
所属成员|Member
示意观察范围|Illustrated observation scope
尚无记录|No records
预置可见表面|Preset visible surface
未检测与已检测 0% 不同；不能推断此牙位的菌斑状态。|Unobserved differs from observed 0%; no plaque status can be inferred for this position.
覆盖率是固定演示值，不是真实识别或疾病诊断；色块形状不对应实际位置。|Coverage is a fixed demo value, not real recognition or diagnosis. Patches do not represent real locations.
知道了|Got it
选择家庭成员|Choose a family member
管理家庭成员|Manage family members
当前|Current
选择刷牙模式|Choose brushing mode
只切换演示标签，不设置真实牙刷。|Changes only the demo label, not a real toothbrush.
已切换演示模式|Demo mode changed
已更新模拟连接状态|Demo connection updated
发现演示设备|Demo device found
没有调用蓝牙。下面是固定演示设备。|No Bluetooth used. This is a fixed demo device.
模拟连接此设备|Connect this demo device
模拟连接成功|Demo connected
当前为已使用 32 天、剩余 58 天的固定示例。点击下方按钮只预览记录成功的反馈。|Fixed example: 32 days used, 58 remaining. The button previews confirmation feedback only.
取消|Cancel
演示记录已更换|Demo replacement confirmation
已展示更换成功反馈，样例周期未改变|Confirmation shown; example cycle kept
添加家庭成员 · 结构示意|Add family member · Form preview
本阶段使用固定三位成员。这里预览表单结构，信息不保存。|This stage uses three fixed demo members. Form preview only; information is not saved.
称呼|Name
例如：家人|For example: Family
牙列模板|Dentition template
混合牙列|Mixed dentition
体验提交反馈|Preview submission
你的护理提醒|Your care reminders
今晚记得留一点时间照顾牙齿。刷头更换周期仅为固定提醒样例，不读取真实使用状态。|Make a little time for tooth care tonight. The brush-head cycle is a fixed reminder example and does not read actual usage.
查看刷头提醒|View brush-head reminder
已退出演示|Demo exited
已进入 Demo，未创建真实账户|Demo started; no real account created
提交反馈演示完成；未添加真实成员|Submission preview complete; no member added
请先重试生成三张模型截图|Retry generating the three model views first
演示记录已保存到此浏览器|Demo record saved in this browser
保存失败，草稿保留，请重试|Save failed. Draft kept; try again
保存失败：|Save failed: 
本地演示记录格式异常，未覆盖原数据|Local demo records are invalid; original data kept
演示记录校验失败|Demo record validation failed
牙齿 3D 暂未加载。请确认浏览器支持 WebGL2；下方仍可查看牙位记录。|Dental 3D is unavailable. Check WebGL2 support; tooth records remain available below.
重新加载模型|Reload model
来源仓库|Source repository
完整许可（离线）|Full licenses (offline)
正在读取本地许可…|Reading local licenses…
许可读取失败|Could not read licenses
请通过本地预览服务重试。|Retry using the local preview service.
牙齿模型基于 DentalVista，来源：FreedomAI 自由动脉 / FreedomIntelligence。本 APP 使用经过本地适配的精简交互版本。|The dental model is based on DentalVista by FreedomAI / FreedomIntelligence. This app uses a locally adapted lite version.
儿童版调用 setAge(3)，具有乳牙筛选、牙龈适配及菌斑可视化等本地修改。本 APP 增加牙列切换、状态隔离与交互桥接。|The child version uses setAge(3), with local primary-tooth selection, gum adaptation and plaque visualization. The app adds dentition selection, isolated state and an interaction bridge.
模型基于平均尺寸，仅供教学示意，不是个人扫描，不得用于临床诊断或治疗。来源署名不表示 FreedomAI / DentalVista 对本 APP 的背书。|The model uses average dimensions for teaching, not a personal scan, diagnosis or treatment. Attribution does not imply endorsement by FreedomAI / DentalVista.
把每一次观测，留成记录|Keep a record of each observation
的健康档案|’s health records
报告预览|Report preview
日期范围|Date range
最近 |Last 
查看趋势分析|View trends
检测记录|Detection records
 次 · 时间倒序| records · Newest first
检测时间|Detection time
覆盖率均值|Coverage mean
有效观测|Observed
演示严重程度|Demo category
重点区域（最高数值牙位）|Highest-value positions
查看详情|View details
零值|Zero
无阳性数值|No positive values
重点：|Focus: 
档 · Demo|band · Demo
此范围暂无检测记录。可切换范围或成员；无记录不代表 0%。|No detections in this period. Change period or member; no records does not mean 0%.
未观测与已观测 0% 分开统计。覆盖率是已观测牙位百分数的算术平均，不是全口牙面面积。|Unobserved and observed 0% are counted separately. Coverage averages observed tooth-position percentages, not whole-mouth surface area.
演示分档：0% 零值；(0,12] 轻；(12,24] 中；(24,100] 高。未观测不分档。这是数值分组，不是医学严重程度。|Demo bands: 0% zero; (0,12] low; (12,24] medium; (24,100] high. Unobserved is uncategorized. These are numeric groups, not clinical severity.
让变化有据可查|Follow changes in your records
趋势时间范围|Trend period
记录列表|Record list
覆盖率变化|Coverage trend
 次检测 / | detections / 
 次有效| valid
至少需要两个日期的有效观测，才能展示变化趋势。|A trend needs valid observations on at least two dates.
每日覆盖率趋势，缺测日期保留断点|Daily coverage trend; missing dates stay as gaps
每日点为当日有效检测均值的算术平均。纵轴固定 0–100%；缺测日期或全未观测记录留空，不跨缺口连线。|Daily points average valid detection means. Axis: 0–100%. Missing dates and entirely unobserved records stay blank, with no lines across gaps.
查看每日数值与观测分档|View daily values and categories
日期|Date
次数|Count
均值|Mean
分档牙位数|Positions per category
严重程度变化 · 演示分档|Category trends · Demo bands
每日牙位演示分档占比|Daily tooth-observation category proportions
此范围暂无记录。|No records in this period.
每根柱为当日牙位观测分档占比（重复检测分别计数），浅灰为未观测；无记录日期不绘制。|Bars show daily tooth-observation category proportions, counting repeated detections separately. Light gray is unobserved; dates without records are omitted.
高频残留牙位|Frequent positive positions
当前范围 · 按阳性次数 / 有效观测次数排序|Current period · Ranked by positive / observed counts
阳性 / 有效观测|Positive / Observed
暂无阳性观测；未观测牙位不计入分母。|No positive observations; unobserved positions are excluded.
覆盖率 > 0% 记为一次阳性。仅统计被观测牙位，乳牙与恒牙分别计算；样本很少时比例可能偏高，不代表风险预测。|Coverage > 0% counts as positive. Only observed positions count; primary and permanent teeth stay separate. Small samples may give high proportions; this is not a risk prediction.
一份客观的观测报告|An objective observation report
HTML 报告原型 · 浏览器打印 / 另存为 PDF|HTML report prototype · Print / Save as PDF
打印 / 另存为 PDF|Print / Save as PDF
报告成员|Report member
报告范围|Report period
报告语言|Report language
电脑预览|Desktop
手机预览|Mobile
并排展示|Side by side
预览尺寸|Preview size
页面|Page
各预览状态独立 · 可在视图内滚动|Independent preview state · Scroll within each view
打开独立自适应预览 ↗|Open responsive preview ↗
电脑网页 · 1440 × 900|Desktop · 1440 × 900
适合窗口 · 点击切换 1:1|Fit window · Click for 1:1
1:1 原尺寸 · 点击适合窗口|1:1 size · Click to fit
1440 × 900 电脑原型|1440 × 900 desktop prototype
手机 App · |Mobile app · 
手机宽度|Phone width
手机高度|Phone height
手机 App 原型|Mobile app prototype
切换手机横屏预览|Switch to landscape
切换手机竖屏预览|Switch to portrait
横屏|Landscape
竖屏|Portrait
展开完整页面目录 · 19 个页面 + 牙位详情弹层 + 统一菌斑显示|All 19 pages + tooth details + shared plaque visualization
牙位详情：进入健康页后点任意牙齿|Tooth details: select a tooth on the dental health page
直接打开可看页面；真实 3D 需本地 HTTP。请运行 start-preview.cmd。|Pages can open directly; 3D needs local HTTP. Run start-preview.cmd.
`;
  window.Stage6Messages = { messages, legacy: legacy.trim().split('\n').map(row => row.split('|')) };
})();
