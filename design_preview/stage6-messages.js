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
    profileLocal:["资料保存在此浏览器。","Saved in this browser."],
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
    mockBindings:["账号与偏好","Account and preferences"],
    mobileBinding:["绑定手机","Linked phone"],
    wechatBinding:["绑定微信号","Linked WeChat"],
    prototypeVersion:["当前版本","Version"],
    signOut:["退出登录","Sign out"],
    sharedBrush:["家庭共用牙刷 · 显示当前使用成员","Shared brush · Current member shown"],
    renameDevice:["修改名称","Rename"],
    searchDevice:["搜索新设备","Search for new devices"],
    familyHint:["记录按成员和牙列分别展示。","records are shown by member and dentition."],
    historyAssistant:['口腔助手','Oral care assistant'],
    historyAssistantNote:['聊聊刷牙与口腔护理，了解你的记录。','Ask about brushing, oral care and your records.'],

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
    historyDataNote:["覆盖率取已检测牙位的平均值，计入 0%，排除未检测牙位。","Coverage averages observed teeth, including 0% and excluding unobserved teeth."],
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
    calDemo:["每天早晚各一次为达标。","Aim for one morning and one evening session."],
    homeFocus:['重点护理区域','Areas to focus on'],
    homeUpper:['上牙','Upper'], homeLower:['下牙','Lower'],
    homeArchLabel:['上下牙弓，左右按本人方向，紫色标出重点护理区域','Upper and lower arches, your left on the left. Purple marks focus areas.'],
    homeFocusNote:['菌斑覆盖率 · 各区最高值','plaque coverage · Peak per area'],
    homeZero:['已检测牙位的菌斑覆盖率均为 0%。','All observed teeth have 0% plaque coverage.'],
    homeUnseen:['暂无有效观测，完成并保存一次检测后查看。','No observations yet. Save a detection to see your results.'],
    homeURFront:['右上前牙区','Upper right front teeth'],
    homeURBack:['右上后牙区','Upper right back teeth'],
    homeULFront:['左上前牙区','Upper left front teeth'],
    homeULBack:['左上后牙区','Upper left back teeth'],
    homeLLFront:['左下前牙区','Lower left front teeth'],
    homeLLBack:['左下后牙区','Lower left back teeth'],
    homeLRFront:['右下前牙区','Lower right front teeth'],
    homeLRBack:['右下后牙区','Lower right back teeth'],
    orbSimStart:['模拟刷牙','Simulate brushing'],
    orbSimStop:['暂停模拟','Pause simulation'],
    orbSimResume:['继续模拟','Resume simulation'],
    orbSimPaused:['已暂停 · 2.5 秒内继续可累计时长','Paused · Resume within 2.5 seconds to continue'],
    demoPower:['模拟电量','Simulated battery'],
    demoLink:['模拟连接','Simulated connection'],
    powerCharging:['充电中','Charging'],
    powerGood:['电量足','Battery OK'],
    powerLow:['需充电','Charge now'],
    powerUnknown:['电量未知','Battery N/A'],
    powerLabel:['电量','Battery'],
    brushOnline:['已连接','Connected'],
    brushOffline:['未连接','Disconnected'],
    powerPreview:['模拟设备','Simulated device'],
    orbSimHint:['在上方切换刷牙、电量和连接状态','Use the controls above to simulate brushing, battery and connection'],
    orbSimComplete:['已完成 2 分钟刷牙 · 2.5 秒后同步','2 minutes complete · Syncing in 2.5 seconds'],
    orbSimShared:['累计满 30 秒，暂停 2.5 秒后计入模拟日历','Brush for 30 seconds or more, then pause for 2.5 seconds to log'],
    orbSimShort:['不足 30 秒，未计入模拟日历','Under 30 seconds · No session logged'],
    orbSimSaved:['已更新今日刷牙和模拟日历','Today’s brushing and simulated calendar updated'],
    orbSimTemporary:['模拟记录仅保留至刷新页面','Simulated session saved until reload'],
    calSimulated:['仅显示模拟记录','Simulated sessions only'],
    orbSimActive:['模拟刷牙中','Simulating brushing'],
    orbSimIdle:['模拟预览','Simulation'],
    orbIdle:['等待牙刷启动','Waiting for toothbrush'],
    orbRunning:['正在刷牙','Brushing'],
    orbEnded:['刷牙已结束','Brushing ended'],
    orbOffline:['牙刷状态暂不可用','Toothbrush status unavailable'],
    todayBrush:['今日刷牙','Today’s brushing'], brushTarget:['/ 2 次','/ 2 times'],
    homeMorning:['早晨','AM'], homeEvening:['晚间','PM'],
    homeMode:['当前模式','Mode'], homeHead:['刷头状态','Brush head'],
    homeDuration:['2 分钟','2 min'], homeLeft:['剩余 58 天','58 days left'],


    pinTooth:['转向牙位 {id}','Turn to tooth {id}'],
    pinAbove:['定位 / 超过 60%','Markers / Above 60%'],
    pinBelow:['定位 / ≤ 60%','Markers / ≤ 60%'],
    careRating:['健康评级','Overall rating'],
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

    assistantTitle:['关于口腔护理，慢慢聊','Let’s talk about oral care'],
    assistantSubtitle:['为 {name} 留一点了解护理的时间','A little time for {name} to explore oral care'],

    assistantWelcomeAdult:['你好，{name}。我可以解释指标，或帮你阅读当前成员的记录。选择一个问题开始吧。','Hello, {name}. I can explain metrics or read this member’s records. Choose a question to begin.'],
    assistantWelcomeChild:['嗨，{name}！我是护牙小伙伴。一起认识牙齿上的小斑块和记录里的小问号吧！','Hi, {name}! I’m your tooth-care buddy. Let’s explore little plaque patches and question marks in our records!'],
    assistantGreeting:["欢迎语","Welcome"],
    assistantReply:["口腔助手","Oral care assistant"],
    assistantUser:['你的输入','Your message'],
    assistantTyping:['正在准备回复…','Preparing a reply…'],
    assistantInput:['输入想了解的护理问题','Ask about oral care'],
    assistantPlaceholder:['例如：怎样理解未检测牙位？','For example: what does an unobserved tooth mean?'],
    assistantSend:['发送','Send'],
    assistantRetry:['重试','Retry'],
    assistantFailed:['回复暂时失败，请重试。你的输入已保留。','The reply failed. Your message is kept; try again.'],
    assistantCancelled:['已取消上一条等待中的回复，可重试。','The pending reply was cancelled. You can retry it.'],
    assistantClear:['清空本成员对话','Clear this member’s chat'],
    assistantClearTitle:['清空对话？','Clear chat?'],
    assistantClearBody:['仅清空当前成员的聊天和输入草稿，检测记录和其他成员的对话不受影响。','This clears only the current member’s chat and input draft. Detection records and other members’ chats are kept.'],
    assistantSessionNote:["对话按成员保存，刷新后清空。","Chats are separate for each member and clear on refresh."],
    assistantMockLabel:["口腔助手","Oral care assistant"],
    assistantFaq:['可以先问这些','Try asking'],
    assistantCurrentMember:['当前成员','Current member'],
    assistantStyle:['交流方式','Language style'],
    assistantAdultStyle:['成人 · 简明说明','Adult · Clear explanations'],
    assistantChildStyle:['儿童 · 友善陪伴','Child · Friendly guidance'],
    assistantDataSource:['记录','records'],
    assistantRecordCount:['{count} 条 · 按成员隔离','{count} records · Member-specific'],
    assistantLatest:['最近一次','Latest record'],
    assistantNoRecords:['尚无记录','No records yet'],
    assistantCount:['{count} / 300 字符','{count} / 300 characters'],
    assistantInputHint:['Enter 发送 · Shift+Enter 换行','Enter to send · Shift+Enter for a new line'],
    questionPlaque:['怎样理解菌斑覆盖率？','What does plaque coverage mean?'],
    questionUnknown:['未检测和 0% 有什么不同？','How is unobserved different from 0%?'],
    questionRecords:['解读我的记录','Explain my records'],
    questionBrushhead:['刷头什么时候更换？','When should a brush head be replaced?'],
    replyPlaqueAdult:["覆盖率是已观测牙位百分数的算术平均。未观测牙位不计入分母，已观测 0% 会计入。","Coverage averages observed tooth percentages, including 0% and excluding unobserved teeth."],
    replyPlaqueChild:["把看过的牙齿的数字加起来，再除以看过的牙齿数，就得到平均值啦。","Add the numbers for the teeth we checked and divide by the number of teeth we checked."],
    replyUnknownAdult:['未检测表示缺少可判断的数据，不参与均值；已检测 0% 表示该牙位有观测，数值为零。正常牙色不能区分两者，请以牙位详情和数值表为准。','Unobserved means there is no usable observation and is excluded from the mean. Observed 0% means an observation exists with a zero value. Normal tooth color cannot distinguish them; use the tooth details and numeric tables.'],
    replyUnknownChild:['“未检测”就像还没打开的小盒子，里面是什么还不知道；“0%”表示这个小盒子已经看过，数字是零。我们一起看牙位详情，不靠牙齿颜色猜答案。','“Unobserved” is like a box we haven’t opened yet; we don’t know what’s inside. “0%” means we’ve looked at that box and its number is zero. Let’s use tooth details instead of guessing from tooth color.'],
    replyBrushheadAdult:["首页按 90 天计算刷头更换周期。已使用 32 天，还剩 58 天。","The home page shows a 90-day brush head cycle, with 32 days used and 58 days left."],
    replyBrushheadChild:["刷头已经用了 32 天，小日历上还剩 58 天。","The calendar shows 32 days used and 58 days left."],
    replyRecordsAdult:["{name}有 {count} 条记录。最近一次在 {latest}，已观测 {observed}/{total} 个牙位，平均覆盖率为 {coverage}。","{name} has {count} records. Latest check on {latest}, with {observed}/{total} teeth observed and mean coverage of {coverage}."],
    replyRecordsChild:["{name}的小记录本里有 {count} 条记录！最近一次是 {latest}，看过 {observed}/{total} 颗牙齿，平均数是 {coverage}。","{name} has {count} records! Last time on {latest}, we checked {observed}/{total} teeth. The average was {coverage}."],
    replyEmptyAdult:["{name}还没有记录，完成检测并保存后再来查看。","No records for {name} yet. Save a check to see it here."],
    replyEmptyChild:["{name}的小记录本还是空的呢！和家长一起完成检测后，记得保存哦。","No entries yet for {name}! Save a check with a grown-up to get started."],
    replySymptomsAdult:["如果有疼痛、出血等症状，请咨询牙医。","Please ask a dentist about symptoms such as pain or bleeding."],
    replySymptomsChild:["如果牙齿不舒服，请告诉家长，一起向牙医求助。","If your teeth hurt, tell a grown-up and ask a dentist for help."],
    replyFallbackAdult:["可以问我覆盖率、未检测牙位、护理记录或刷头更换周期。","Ask me about coverage, unobserved teeth, records or brush head reminders."],
    replyFallbackChild:["点一下下面的小问题，一起看看牙齿记录吧！","Tap a question below to explore your records!"],
    languageTitle:['用熟悉的语言，开始护理','Care in a language you know'],
    languageSubtitle:['中文 / English · 全站界面与助手','中文 / English · Interface and assistant'],
    languageNote:['切换后保留当前成员、设备、历史记录和本次会话对话。用户输入、成员姓名、设备标识和许可原文保留原样。报告默认跟随界面语言，也可单独选择。','Switching keeps the current member, device, history, and session chats. Your messages, member names, device identifiers, and original licenses stay as entered. Reports follow the interface language by default and can also use a separate language.'],
    languageChinese:['中文界面与回复','Chinese interface and replies'],
    languageEnglish:['英文界面与回复','English interface and replies'],
    languageSaved:['语言已保存；成员、设备与记录已保留','Language saved; member, device, and records kept'],
    languageStorageFailed:['语言已切换，但浏览器未允许保存偏好','Language changed; this browser could not save the preference'],

    oldApk:['下载 APK · Stage 6 · 0.6.0+20','Download APK · Stage 6 · 0.6.0+20'],
    cancel:['取消','Cancel'],
    clear:['清空','Clear'],
    languageToggle:['切换到 English','Switch to 简体中文'],
    reportNote:["通过浏览器打印或另存为 PDF。","Print or save as PDF in your browser."],
    memberChanged:["已切换到{name}","Switched to {name}"]
  };
  // Source-language phrases are explicit resource entries, never translations of business values.
  const legacy = `
已完成|done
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
待开始|Pending
继续|Continue
当前版本 |Current version: 
AI 护牙精灵|AI Tooth Care Elf
让每一次微笑，都被好好照顾|Care for every smile
欢迎页|Welcome
登录|sign-in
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
查看护理提醒|View reminders
切换家庭成员，当前|Switch family member, current: 
，微笑从今天开始|, a smile starts today
2026 年 12 月 3 日 · 星期四|Thursday, December 3, 2026
日常护理伙伴|Your daily care companion
我的 AI 智能牙刷|My AI smart toothbrush
已连接|connected
未连接|disconnected
概念整机|Concept product
给每一次微笑，多一点照顾。|A little more care for every smile.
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
空白为无记录 / 尚未到来|Gaps: unrecorded / upcoming
最近菌斑摘要|Latest plaque summary
详情|Details
牙位已检测|positions observed
尚无检测记录|No detections yet
已检测牙位均值|Mean of observed positions
看看每一颗牙的状态|Explore each tooth’s status
聊一聊日常护理|Talk about daily care
家庭关怀|Family care
切换成员，分别查看|Switch members to view separately
当前刷牙模式|Current brushing mode
日常清洁|Daily cleaning
轻柔呵护|Gentle care
牙龈护理|Gum care
中档强度 · 2 分钟计时|Medium setting · 2-minute timer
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
首次加载约 77 MB|First model load: about 50 MB
牙刷三维模型，左右滑动或拖动旋转|3D toothbrush: swipe or drag left or right to rotate
牙刷三维模型，拖动旋转，滚轮或双指缩放，双击或双点复位，方向键旋转、加减号缩放、Home复位|3D toothbrush: drag or arrow keys to rotate; wheel, pinch or +/- to zoom; double-tap or Home to reset
牙刷 3D 模型暂时无法显示|The toothbrush 3D model is unavailable
请检查浏览器图形支持后重试。|Check browser graphics support and retry.
页面其他功能仍可使用。|Other features remain available.
趋势：|Trend:
无数据|No data
显示范围|View region
三维模型显示范围|3D model region
全口|All teeth
上颌|Upper
下颌|Lower
前牙|Anterior
后牙|Posterior
复位视角|Reset view
张口幅度|Jaw opening
张口程度|Jaw opening amount
截图预览|Capture preview
清除当前显示|Clear display
恢复记录|Restore record
适应尺寸|Fit view
查看截图|View captures
成人恒牙 32 颗|32 adult permanent teeth
紫红 / 有菌斑|Magenta / plaque
已检测 0%|Observed 0%
选择牙位查看详情|Choose a tooth for details
未检测|Unobserved
菌斑|plaque
友善的紫红菌斑提示伙伴|Friendly magenta plaque buddy
还没有记录，我们先认识每颗牙吧。|No records yet. Let’s explore the teeth.
这份记录没有发现菌斑，继续保持小习惯吧。|This record has no positive plaque values. Keep your little care routine.
一起看看 |Let’s explore 
 牙位吧！菌斑 |! plaque:
有较多小斑块|more little patches
有一些小斑块|some little patches
有少量小斑块|a few little patches
每一颗牙，都值得关心|Care for every tooth
乳牙|Primary teeth
恒牙|Permanent teeth
示意|Illustration
暂无记录|No records
返回档案|Back to records
牙菌斑分布|plaque distribution
部分牙位|Partial observation
全部牙位|All-position
牙齿模型|Model appearance
按年龄自动展示|Selected by age
模型来源与许可|Model source and licenses
拖动旋转 · 缩放与张口 · 点选牙齿查看详情|Drag to rotate · Zoom and open jaw · Select a tooth for details
此成员暂无检测记录；模型仅展示正常外观，不表示已检测或覆盖率为 0%。|This member has no detections. Normal model appearance does not imply observed teeth or 0% coverage.
成人与儿童保留相同的紫红菌斑；儿童另有同数据提示伙伴。|Adults and children use the same magenta plaque data; children also have a friendly companion.
护理摘要|Care summary
已检测 / 模板牙位|Observed / Template positions
发现菌斑牙位|Positions with plaque
未检测牙位|Unobserved positions
暂无记录牙位|Positions without records
下一步，轻松一点|Your next step
尚无记录，可以先体验检测流程。|No records yet. Try the detection flow.
体验一次检测|Try a detection
上牙定位 → 翻转 → 下牙定位|Upper positioning → Turn → Lower positioning
咨询口腔助手|Ask the assistant
查看变化趋势|View trends
只比较已记录的样本|Compare saved samples only
让设备，成为护理伙伴|A device for your care routine
设备状态与刷头管理|Device status and brush head
返回设备|Back to devices
电量|battery
刷头已用|Head usage
剩余周期|days remaining
断开连接|Disconnect
连接|Connect
查看牙刷详情|View toothbrush
设备设置|Device settings
刷牙模式|Brushing mode
共用设备，记录按成员区分|Shared device; records stay member-specific
刷头更换记录|Brush-head history
搜索新设备|Find a device
留两分钟，好好照顾自己|Two minutes for yourself
计时中|timer running
准备 / 已暂停|Ready / Paused
2 分钟倒计时|2-minute countdown
计时进度|timer progress
暂停|Pause
开始 / 继续|Start / Resume
结束并进入检测|Finish and detect
重置|Reset
设备状态检查|device check
检查连接状态和固定电量 86%，不访问蓝牙。|Checks the connection and fixed 86% battery; no Bluetooth access.
图像采集|Image capture
有效帧筛选|Frame selection
AI 分析动画|AI analysis animation
仅播放本地等待动画，不调用 AI 或图像识别服务。|Local waiting animation only; no AI or image recognition service.
展示检测结果|Show results
一步步，了解检测|Explore a detection
已连接 · 86% 电量|connected · 86% battery
未连接，请先连接后继续|disconnected. Connect the first.
正在…|in progress…
查看结果|View results
下一步|Next
重新开始|Start again
取消检测|Cancel detection
暂无待保存的检测结果|No result to save
请先完成检测流程|Complete a detection first
开始检测|Start detection
这一刻的牙齿护理摘要|Your detection at a glance
同一份记录的 3D 示意|3D illustration from the same record
已保存到本地档案|Saved to local records
牙菌斑覆盖率 · 已观测牙位算术平均|Plaque coverage · Mean of observed positions
有效观测牙位数|Observed positions
未观测牙位|Unobserved positions
已观测 0%|Observed 0%
整体覆盖率分档|Overall category
记录 ID：|Record ID: 
设备：|Device: 
观测状态：|Observation status: 
已保存|Saved
保存记录|Save record
查看健康档案|View records
本地保存成功，刷新后可在档案查看。|Saved locally. Records remain available after reload.
保存前仅为本次页面草稿；离开或刷新不会自动写入档案。|Unsaved page draft. Leaving or reloading does not save it to records.
可以在日常护理中留意 |In your routine, pay attention around positions 
 牙位周围的清洁习惯，保持轻柔并遵循设备说明。未观测牙位不能据此判断是否清洁。|. Be gentle and follow device instructions. Unobserved positions cannot be assessed as clean.
各个|all
牙位级数据 · 点击查看|Tooth-position values · Select to view
未观测|Unobserved
你好，每一天的护理伙伴|Your everyday care companion
个人与家庭设置|Personal and family settings
切换成员|Switch member
我的家庭|My family
3 位成员，分别查看记录|Three members with separate records
回看每一次检测|Revisit your detections
健康报告|Health report
HTML 排版与打印预览|HTML layout and print preview
关于护牙精灵|About this preview
退出登录|Leave
一起照顾，全家的微笑|Care for every family smile
选择成员，独立查看记录|Choose a member to view separate records
当前成员|Current member
正在查看|Viewing
切换到此成员|Switch to this member
添加成员|Add member preview
岁|years
模板|template
孩子|Child
家人|Family
照顾牙齿，|Care for your teeth,
也照顾每一个微笑。|care for every smile.
把日常刷牙、牙齿观察与家庭关怀，轻轻放在一起。|Bring daily brushing, tooth observations and family care together.
欢迎，开始今天的护理|Welcome to today’s care
你好，欢迎来到护牙精灵|Welcome to Tooth Care Elf
开始一段轻松的护理旅程。|Start a simple care routine.
昵称|nickname
填写任意昵称|Enter any nickname
登录|Enter
返回欢迎页|Back to welcome
开始体验|Get started
关闭弹层|Close dialog
当前成员和记录暂无截图，请先点击截图预览。网页截图在本次会话内保留，刷新后清除。|No capture for this member and record yet. Capture a preview first. Captures remain for this session and clear on reload.
保存 PNG|Save PNG
牙位 |Tooth 
详情|details
检测状态|Observation status
已检测 · 未发现菌斑|Observed · Zero plaque
已检测 · 有菌斑|Observed · plaque
覆盖率|coverage
未知 / 不计算|Unknown / Not calculated
所属成员|Member
观察范围|Illustrated observation scope
尚无记录|No records
预置可见表面|Preset visible surface
未检测与已检测 0% 不同；不能推断此牙位的菌斑状态。|Unobserved differs from observed 0%; no plaque status can be inferred for this position.
知道了|Got it
选择家庭成员|Choose a family member
管理家庭成员|Manage family members
当前|Current
选择刷牙模式|Choose brushing mode
已切换刷牙模式|mode changed
已更新连接状态|connection updated
发现设备|device found
没有调用蓝牙。下面是固定设备。|No Bluetooth used. This is a fixed device.
连接此设备|Connect this device
连接成功|connected
取消|Cancel
记录已更换|replacement confirmation
添加家庭成员|Add family member · Form preview
当前表单不保存信息。|This stage uses three fixed members. Form preview only; information is not saved.
称呼|Name
例如：家人|For example: Family
牙列模板|Dentition template
混合牙列|Mixed dentition
体验提交反馈|Preview submission
你的护理提醒|Your care reminders
查看刷头提醒|View brush-head reminder
已退出登录|exited
请先重试生成三张模型截图|Retry generating the three model views first
记录已保存到此浏览器|record saved in this browser
保存失败，草稿保留，请重试|Save failed. Draft kept; try again
保存失败：|Save failed: 
本地记录格式异常，未覆盖原数据|Local records are invalid; original data kept
记录校验失败|record validation failed
牙齿 3D 暂未加载。请确认浏览器支持 WebGL2；下方仍可查看牙位记录。|Dental 3D is unavailable. Check WebGL2 support; tooth records remain available below.
重新加载模型|Reload model
来源仓库|Source repository
完整许可（离线）|Full licenses (offline)
正在读取本地许可…|Reading local licenses…
许可读取失败|Could not read licenses
请通过本地预览服务重试。|Retry using the local preview service.
牙齿模型基于 DentalVista，来源：FreedomAI 自由动脉 / FreedomIntelligence。本 APP 使用经过本地适配的精简交互版本。|The dental model is based on DentalVista by FreedomAI / FreedomIntelligence. This app uses a locally adapted lite version.
儿童版调用 setAge(3)，具有乳牙筛选、牙龈适配及菌斑可视化等本地修改。本 APP 增加牙列切换、状态隔离与交互桥接。|The child version uses setAge(3), with local primary-tooth selection, gum adaptation and plaque visualization. The app adds dentition selection, isolated state and an interaction bridge.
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
覆盖率分档|category
重点区域（最高数值牙位）|Highest-value positions
查看详情|View details
零值|Zero
无阳性数值|No positive values
重点：|Focus: 
未观测与已观测 0% 分开统计。覆盖率是已观测牙位百分数的算术平均，不是全口牙面面积。|Unobserved and observed 0% are counted separately. Coverage averages observed tooth-position percentages, not whole-mouth surface area.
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
严重程度变化 · 覆盖率分档|Category trends bands
每日牙位覆盖率分档占比|Daily tooth-observation category proportions
此范围暂无记录。|No records in this period.
每根柱为当日牙位观测分档占比（重复检测分别计数），浅灰为未观测；无记录日期不绘制。|Bars show daily tooth-observation category proportions, counting repeated detections separately. Light gray is unobserved; dates without records are omitted.
高频残留牙位|Frequent positive positions
当前范围 · 按阳性次数 / 有效观测次数排序|Current period · Ranked by positive / observed counts
阳性 / 有效观测|Positive / Observed
暂无阳性观测；未观测牙位不计入分母。|No positive observations; unobserved positions are excluded.
一份客观的观测报告|An objective observation report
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
1440 × 900 电脑预览|1440 × 900 desktop preview
手机 App · |Mobile app · 
手机宽度|Phone width
手机高度|Phone height
手机预览|Mobile app preview
切换手机横屏预览|Switch to landscape
切换手机竖屏预览|Switch to portrait
横屏|Landscape
竖屏|Portrait
展开完整页面目录 · 19 个页面 + 牙位详情弹层 + 统一菌斑显示|All 19 pages + tooth details + shared plaque visualization
牙位详情：进入健康页后点任意牙齿|Tooth details: select a tooth on the dental health page
登录|Sign in
输入昵称继续|Enter your nickname to continue
开始使用|Get started
欢迎回来|Welcome back
设备状态|Device status
查看连接状态和电量。|Check the connection and battery level.
采集顺序|Capture order
先上牙，再下牙。|Upper teeth first, then lower teeth.
有效帧筛选|Frame selection
查看筛选步骤。|View the selection steps.
分析进度|Analysis progress
等待进度完成。|Wait for completion.
加载检测结果|Load results
查看当前成员的牙位数据。|View tooth data for this member.
在结果页点击保存，写入档案。|Save the results to your records.
检测流程|Check steps
重新开始或切换成员会丢弃未保存草稿。|Restarting or switching members discards unsaved results.
切换成员|Switch member
发现设备|Available devices
连接此设备|Connect this device
已完成|Complete
待开始|Pending
继续|Continue
牙菌斑分布|Plaque distribution
已连接|Connected
未连接|Disconnected
设备|Device
当前版本|Version
未检测牙位不计入均值。|Unobserved teeth are excluded from the mean.
各预览状态独立 · 可在视图内滚动|Independent previews · Scroll within each view
关于护牙精灵|About Tooth Care Elf
已退出登录|Signed out
已使用 32 天，剩余 58 天。|32 days used, 58 days remaining.
查看刷头使用周期|View brush head cycle
手机预览|Phone preview
1440 × 900 电脑预览|1440 × 900 desktop preview
未保存新成员|New member not saved
当前表单不保存信息。|This form does not save changes.
查看紫红色牙位的覆盖率。|View coverage for teeth marked in magenta.
了解刷牙与口腔护理|Learn about brushing and oral care
设备为共用，记录按成员区分|Shared device with separate member records
覆盖率分档变化|Coverage bands over time
浏览器打印 / 另存为 PDF|Print or save as PDF
预览表单|Preview form
开始分析|Start analysis
正在分析…|Analyzing…
断开连接|Disconnect
退出登录|Sign out
U 形刷头 / 深色手柄 · 家庭共用 · 型号 V6|U-shaped head / dark handle · Family brush · V6
均值 = 已检测牙位覆盖率算术平均；未检测项不计入分母。|Average coverage includes only observed teeth.
统计覆盖率大于 0% 的观测次数，乳牙和恒牙分别计算。|Counts observations above 0% separately for primary and permanent teeth.
未观测与已观测 0% 分开统计。覆盖率是已观测牙位百分数的算术平均。覆盖率分档：0% 零值；(0,12] 轻；(12,24] 中；(24,100] 高。未观测不分档。|Coverage averages observed teeth and includes 0%. Bands are zero (0%), low (0–12%, excluding zero), medium (over 12% to 24%) and high (over 24%). Unobserved teeth have no band.
`;
  window.Stage6Messages = { messages, legacy: legacy.trim().split('\n').map(row => row.split('|')) };
})();