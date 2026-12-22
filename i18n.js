// EN/中文 switch. English lives in the markup; Chinese is looked up by the English text.
// Switching reloads the page so split text and scroll animations rebuild cleanly.
(function () {
  const Q = new URLSearchParams(location.search).get("lang");
  let lang = Q;
  try { lang = Q || localStorage.getItem("lang"); } catch (e) {}
  if (!lang) lang = "en";
  const btn = document.getElementById("lang");
  btn.querySelector("span").textContent = lang === "zh" ? "EN" : "中";
  btn.title = btn.ariaLabel = lang === "zh" ? "Switch to English" : "切换到中文";
  btn.onclick = () => {
    const next = lang === "zh" ? "en" : "zh";
    try { localStorage.setItem("lang", next); } catch (e) {}
    const u = new URL(location.href); u.searchParams.set("lang", next); location.replace(u);
  };
  window.t = (s) => s;
  if (lang !== "zh") return;

  const ZH = {
    // nav, hero
    "The route": "线索路线", "Price gate": "价格关卡", "Questions": "常见问题", "Talk to us": "联系我们",
    "Answer while they’re": "趁他还在看车，", "still looking.": "回复已经到了。",
    "replies in minutes with your own prices, keeps the chat going, and hands your salesperson a buyer who wants to drive.": "几分钟内用你的价格回复，一路跟到客户想试驾，再交给你的销售。",
    "picks up website enquiries and lead lists, drafts a reply from your own price table, and sends it by WhatsApp or email once your salesperson says yes.": "接住官网咨询和线索名单，按你的价格表起草回复，销售点头后经 WhatsApp 或邮件发出。",
    "See the route ↓": "看完整流程 ↓",
    "Sample data": "示例数据",
    "Electric SUV · Long Range": "电动 SUV · 长续航版",
    "Source": "来源",
    "Website form": "官网表单",
    "Postcode": "邮编",
    "Prefers": "偏好渠道",
    "Email": "邮件",
    "Owner": "负责销售",
    "New": "新",
    "Warm": "有意向",
    "Hot": "高意向",
    "Activity log": "处理记录",
    "What came in": "收到了什么",
    "Asked about": "询问内容",
    "Range": "续航",
    "Range, test drive": "续航、试驾",
    "Channel": "渠道",
    "WhatsApp is fine": "可用 WhatsApp",
    "Arrived": "到达时间",
    "Tue 19:12": "周二 19:12",
    "Tue 09:03": "周二 09:03",
    "Contact check": "联系方式核对",
    "Found": "存在",
    "Mobile": "手机号",
    "Format valid": "格式有效",
    "Takes mail": "能收信",
    "Domain": "域名",
    "Address": "地址",
    "Where the number came from": "数字从哪来",
    "Your price table": "你的价格表",
    "Electric SUV Long Range": "电动 SUV 长续航版",
    "Electric SUV Standard": "电动 SUV 标准版",
    "Family hatchback": "家用两厢车",
    "Approval": "审批",
    "Approved by": "批准人",
    "Price check": "价格核对",
    "Passed": "通过",
    "Unsubscribe line": "退订说明",
    "Added": "已附",
    "Nearest showroom": "最近展厅",
    "From CV3 1EJ": "距 CV3 1EJ",
    "About 6 miles": "约 6 英里",
    "Test drive slot": "试驾时段",
    "Sat 10:00": "周六 10:00",
    "Status": "状态",
    "Handover to Sam": "交给 Sam",
    "Interest": "意向",
    "High": "高",
    "Wants": "需求",
    "Long Range test drive": "试驾长续航版",
    "Time": "时间",
    "Attached": "附带",
    "Full conversation": "完整对话",
    // demo
    "What forecourtflow. is doing": "forecourtflow. 正在做什么", "● Live": "● 实时", "now": "刚刚", "Business account": "企业账号", "Message": "输入消息", "Tuesday": "星期二",
    "Messages are end-to-end encrypted": "消息已端到端加密", "Draft": "草稿", "Approve and send": "批准并发送", "Edit": "修改", "Waiting for the salesperson to approve": "等待销售批准",
    "Search mail": "搜索邮件", "Reply": "回复", "Forward": "转发", "Inbox": "收件箱", "1 of 24": "第 1 封，共 24 封",
    "Lead lands in your list": "线索进入名单", "Contact checked": "联系方式已核对", "First reply drafted": "首次回复已起草", "Sales approves it": "销售批准", "“Is there a showroom near me?”": "“附近有展厅吗？”", "Test drive requested": "申请试驾", "Handed to sales": "转给销售",
    "Lead read. Checking the contact details.": "已读取线索，正在核对联系方式。", "Web enquiry": "官网咨询", "Alex Morgan · Electric SUV": "Alex Morgan · 电动 SUV",
    "“Hi, what’s the range on the Long Range version? Happy to chat on WhatsApp.”": "“你好，长续航版能跑多远？可以用 WhatsApp 聊。”",
    "New lead": "新线索", "Alex Morgan · Electric SUV · Web form": "Alex Morgan · 电动 SUV · 网页表单",
    "Postcode found. Mobile number looks valid.": "邮编存在，手机号格式有效。", "Reachability grade A": "可达等级 A", "Postcode exists · mobile format valid": "邮编存在 · 手机号格式有效",
    "Reply drafted from your model table. Waiting for approval.": "按你的车型表起草了回复，等待批准。",
    "Hi Alex, thanks for getting in touch. The Long Range version is listed at 400 miles on the WLTP cycle. Would you like to see which of our showrooms is closest to you?": "Alex 你好，感谢咨询。长续航版标称 WLTP 续航 400 英里。要帮你看看离你最近的展厅吗？",
    "Reply drafted": "回复已起草", "Range figure from your model table": "续航数字来自你的车型表",
    "Approved by the salesperson and sent on WhatsApp.": "销售批准后通过 WhatsApp 发出。", "Approved and sent": "已批准并发送", "Sent on WhatsApp, 19:14": "19:14 通过 WhatsApp 发送",
    "Customer asks a question. The answer comes from the facts.": "客户提问，回答来自真实数据。", "Yes please. Is there a showroom near Coventry?": "好的。Coventry 附近有展厅吗？",
    "Yes, the nearest is about 6 miles from CV3 1EJ. I can offer Thursday 17:30 or Saturday 10:00.": "有，最近的一家距 CV3 1EJ 约 6 英里。周四 17:30 或周六 10:00 可以安排。",
    "Question answered": "问题已回答", "Nearest dealer · two time slots offered": "最近门店 · 给出两个时段",
    "Customer picks a slot. Nothing is booked until the dealer confirms.": "客户选好时段，门店确认后才算预约成功。", "Thursday 17:30 works.": "周四 17:30 可以。",
    "Noted. I’ve passed your request to the showroom, they’ll confirm shortly.": "收到，已转给展厅，他们会尽快确认。", "Thu 17:30 · awaiting dealer confirmation": "周四 17:30 · 等待门店确认",
    "Warm buyer. The full conversation goes to the salesperson.": "意向明确的客户，完整对话转给销售。", "High intent · conversation attached": "高意向 · 附完整对话",
    "Enquiry arrives": "收到咨询", "Address checked": "邮箱已核对", "Customer replies": "客户回复",
    "Lead read from the dealer’s enquiry form.": "从经销商的咨询表单读取线索。", "Electric SUV enquiry": "电动 SUV 咨询", "to Demo Motors": "发给 Demo Motors", "to Alex Morgan": "发给 Alex Morgan",
    "Hello, could you tell me the range of the Long Range version, and whether I can test drive one this week?": "你好，请问长续航版续航多少？这周能试驾吗？",
    "Alex Morgan · Electric SUV · Email": "Alex Morgan · 电动 SUV · 邮件", "Email domain has mail servers. Postcode exists.": "邮箱域名能收信，邮编存在。", "Domain has MX records · postcode found": "域名有 MX 记录 · 邮编存在",
    "forecourtflow. is writing a reply…": "forecourtflow. 正在写回复…", "Drafted from your model table. Held for approval.": "按你的车型表起草，暂存等待批准。",
    "Hi Alex, thanks for your message. The Long Range version is listed at 400 miles on the WLTP cycle. I can offer a test drive on Thursday at 17:30 or Saturday at 10:00. Which suits you?": "Alex 你好，感谢来信。长续航版标称 WLTP 续航 400 英里。周四 17:30 或周六 10:00 可以试驾，哪个方便？",
    "Demo Motors Sales": "Demo Motors 销售部", "Waiting for approval": "等待批准", "Range from your table · two slots offered": "续航取自你的数据表 · 给出两个时段",
    "Approved and sent from the dealer’s own address, with an unsubscribe line.": "批准后用经销商自己的邮箱发出，附退订说明。", "Sent": "已发送", "Sent 09:06 · unsubscribe link included": "09:06 已发送 · 含退订链接", "Sent by email, 09:06": "09:06 通过邮件发送",
    "A reply goes straight into the same conversation.": "客户回复直接进入同一段对话。", "Thursday at 17:30 please.": "周四 17:30 吧。", "Customer replied": "客户已回复", "Slot chosen · Thu 17:30": "已选时段 · 周四 17:30",
    "Auto-replies and unsubscribes stop the sequence. This one is warm, so it goes to a person.": "自动回复和退订会终止跟进。这位有意向，转给真人。", "Test drive request · conversation attached": "试驾申请 · 附完整对话",
    // statement, road
    "They asked at nine at night. By morning they’ve messaged two other showrooms. Be the one who already answered.": "他晚上九点问的价。到早上，已经又问了两家。做那个早就回了他的店。",
    "From “just asking” to “see you Thursday”.": "从“随便问问”到“周四见”。", "Follow one enquiry all the way to your salesperson.": "跟着一条咨询，一路走到销售手里。",
    "Tidy the row": "整理数据", "Messy entries are cleaned and the original is kept beside each change.": "清理杂乱录入，每处改动旁保留原始值。",
    "Check it can be reached": "核对能否联系上", "Postcode found": "邮编存在", "Mobile format valid": "手机号格式有效", "Email domain takes mail": "邮箱域名能收信",
    "Every lead gets a grade from A to D, so the team knows where to spend time.": "每条线索评 A 到 D 级，团队知道时间该花在哪。",
    "Draft the answer": "起草回复", "Hi Alex, the Long Range version is listed at 400 miles WLTP. Would a test drive near Coventry help?": "Alex 你好，长续航版标称 WLTP 续航 400 英里。在 Coventry 附近安排试驾可以吗？",
    "Written from your model and dealer tables, by email or WhatsApp.": "依据你的车型表和门店表撰写，走邮件或 WhatsApp。",
    "You give the nod": "你点头放行", "Approved": "已批准", "by sales · 19:14": "销售 · 19:14", "Review mode holds each draft until a person approves it.": "审核模式下，每条草稿都要人批准。",
    "Hand over the keys": "交钥匙", "Test drive request": "试驾申请", "Thu 17:30": "周四 17:30", "Conversation attached": "附完整对话", "Dealer to confirm": "待门店确认",
    "A person takes it from here. Nothing counts as booked until the dealer says so.": "之后由真人接手，门店确认前都不算预约。",
    // price gate
    "Every price it quotes is your price.": "报出去的每个价，都是你的价。",
    "Each pound figure in a draft is checked in code against your price table. If one isn't there, the draft is stopped and flagged for a person.": "草稿里的每个英镑数字都由代码对照价目表。查不到就拦下，交给人处理。",
    "Listed price": "表内价格", "Made-up price": "编造价格", "The entry model starts from": "入门车型落地价", "on the road.": "起。",
    "Sample price table": "示例价目表", "Entry hatchback": "入门两厢车", "Family SUV": "家用 SUV", "Saloon": "三厢轿车",
    "Passed: found in your table": "通过：价目表中有", "Stopped: not in your table. Sent to a person.": "已拦截：价目表中没有，转人工。", "Checking…": "核对中…",
    // ribbon, faq, cta, footer
    "Email replies": "邮件回复", "Nearest dealer by postcode": "按邮编找最近门店", "STOP means stop": "回 STOP 就停", "Shadow mode": "影子模式", "Honest when asked “is this a bot?”": "问是不是机器人，如实回答",
    "Asked at the desk": "经销商常问", "Does it message customers without my say-so?": "会不经我同意就给客户发消息吗？", "Only if you turn that on. In review mode, drafts wait for your team.": "只有你开启后才会。审核模式下草稿等团队批准。",
    "Where do prices and stock facts come from?": "价格和库存数据从哪来？", "From files you give us. This first version does not connect to your DMS.": "来自你提供的文件。第一版不对接 DMS。",
    "Can it start WhatsApp conversations?": "能主动发起 WhatsApp 对话吗？", "Messages you start on WhatsApp need a Meta-approved template, and Meta limits how many you can send. Free-text replies are possible for 24 hours after the customer writes.": "主动发起需要 Meta 审核过的模板，且有数量限制。客户来信后 24 小时内可以自由回复。",
    "How is customer data handled?": "客户数据怎么处理？", "Placeholder: data terms and privacy notice to be confirmed by the company before launch.": "占位：数据条款和隐私声明待公司上线前确认。",
    "How many enquiries went quiet last month?": "上个月有多少咨询没了下文？", "Send us a few, anonymised. We’ll show you what we would have said.": "脱敏后发几条过来，看看换我们会怎么回。",
    "Privacy": "隐私政策", "Terms": "使用条款", "Company name, registered address ·": "公司名称、注册地址 ·",
  };

  document.documentElement.lang = "zh";
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  window.t = (s) => ZH[norm(s)] || s;
  const text = (n) => { const k = norm(n.nodeValue); if (ZH[k]) n.nodeValue = ZH[k]; };
  const walk = (root) => {
    if (root.nodeType === 3) return text(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) text(w.currentNode);
  };
  walk(document.body);
  document.title = "forecourtflow — 趁他还在看车，回复已经到了";
  // Demo content is injected later; translate it as it arrives.
  new MutationObserver((list) => list.forEach((m) => (m.type === "characterData" ? text(m.target) : m.addedNodes.forEach(walk))))
    .observe(document.body, { childList: true, subtree: true, characterData: true });
})();
