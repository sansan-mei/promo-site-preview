// Auto-playing demo (WhatsApp / Email tabs). Fictional lead and dealership, no real data.
const I = (d) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC = {
  in: I('<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3"/>'),
  ok: I('<path d="M5 12l5 5 9-10"/>'),
  ai: I('<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'),
  me: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
  q: I('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01"/>'),
  cal: I('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'),
  mail: I('<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>'),
};

const G = {
  back: I('<path d="M15 5l-7 7 7 7"/>'), arch: I('<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10h14V9M10 13h4"/>'),
  del: I('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'), read: I('<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>'),
  reply: I('<path d="M10 8L4 13l6 5M4 13h10a6 6 0 016 6"/>'), fwd: I('<path d="M14 8l6 5-6 5M20 13H10a6 6 0 00-6 6"/>'),
  star: I('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
};
const AVC = { "Alex Morgan": "#7b5ea7", "Demo Motors": "#1a73e8" };
const WA = { view: "wa", steps: [
  { ic: IC.in, label: "Lead lands in your list", time: "19:12", ms: 4200, cap: "Lead read. Checking the contact details.",
    msgs: [{ day: "Tuesday" }, { in: 1, tag: "Web enquiry", name: "Alex Morgan · Electric SUV", text: "“Hi, what’s the range on the Long Range version? Happy to chat on WhatsApp.”", t: "19:12" }],
    ev: { ico: IC.in, title: "New lead", sub: "Alex Morgan · Electric SUV · Web form" } },
  { ic: IC.ok, label: "Contact checked", time: "19:12", ms: 3800, cap: "Postcode found. Mobile number looks valid.",
    msgs: [{ draft: "forecourtflow. is drafting…" }],
    ev: { ico: IC.ok, title: "Reachability grade A", sub: "Postcode exists · mobile format valid" } },
  { ic: IC.ai, label: "First reply drafted", time: "19:13", ms: 4000, cap: "Reply drafted from your model table. Waiting for approval.",
    msgs: [{ replaceDraft: 1, out: 1, text: "Hi Alex, thanks for getting in touch. The Long Range version is listed at 400 miles on the WLTP cycle. Would you like to see which of our showrooms is closest to you?", pending: 1 }],
    ev: { ico: IC.ai, title: "Reply drafted", sub: "Range figure from your model table" } },
  { ic: IC.me, label: "Sales approves it", time: "19:14", ms: 3600, cap: "Approved by the salesperson and sent on WhatsApp.",
    msgs: [{ approve: "19:14 ✓✓" }],
    ev: { ico: IC.me, title: "Approved and sent", sub: "Sent on WhatsApp, 19:14" } },
  { ic: IC.q, label: "“Is there a showroom near me?”", time: "19:32", ms: 4200, cap: "Customer asks a question. The answer comes from the facts.",
    msgs: [{ in: 1, text: "Yes please. Is there a showroom near Coventry?", t: "19:31" }, { out: 1, text: "Yes, the nearest is about 6 miles from CV3 1EJ. I can offer Thursday 17:30 or Saturday 10:00.", t: "19:32" }],
    ev: { ico: IC.q, title: "Question answered", sub: "Nearest dealer · two time slots offered" } },
  { ic: IC.cal, label: "Test drive requested", time: "19:41", ms: 3800, cap: "Customer picks a slot. Nothing is booked until the dealer confirms.",
    msgs: [{ in: 1, text: "Thursday 17:30 works.", t: "19:41" }, { out: 1, text: "Noted. I’ve passed your request to the showroom, they’ll confirm shortly.", t: "19:41" }],
    ev: { ico: IC.cal, title: "Test drive requested", sub: "Thu 17:30 · awaiting dealer confirmation" } },
  { ic: IC.mail, label: "Handed to sales", time: "19:41", ms: 4200, cap: "Warm buyer. The full conversation goes to the salesperson.",
    msgs: [],
    ev: { ico: IC.mail, title: "Handed to sales", sub: "High intent · conversation attached" } },
]};

const EM = { view: "em", steps: [
  { ic: IC.in, label: "Enquiry arrives", time: "09:03", ms: 4000, cap: "Lead read from the dealer’s enquiry form.",
    msgs: [{ subj: "Re: Electric SUV enquiry", from: "Alex Morgan", to: "to Demo Motors", t: "09:03", text: "Hello, could you tell me the range of the Long Range version, and whether I can test drive one this week?" }],
    ev: { ico: IC.in, title: "New lead", sub: "Alex Morgan · Electric SUV · Email" } },
  { ic: IC.ok, label: "Address checked", time: "09:03", ms: 3800, cap: "Email domain has mail servers. Postcode exists.",
    msgs: [{ draft: 1 }],
    ev: { ico: IC.ok, title: "Reachability grade A", sub: "Domain has MX records · postcode found" } },
  { ic: IC.ai, label: "Reply drafted", time: "09:04", ms: 4200, cap: "Drafted from your model table. Held for approval.",
    msgs: [{ replaceDraft: 1, out: 1, from: "Demo Motors", to: "to Alex Morgan", text: "Hi Alex, thanks for your message. The Long Range version is listed at 400 miles on the WLTP cycle. I can offer a test drive on Thursday at 17:30 or Saturday at 10:00. Which suits you?<br><br>Demo Motors Sales", status: "Waiting for approval" }],
    ev: { ico: IC.ai, title: "Reply drafted", sub: "Range from your table · two slots offered" } },
  { ic: IC.me, label: "Sales approves it", time: "09:06", ms: 3600, cap: "Approved and sent from the dealer’s own address, with an unsubscribe line.",
    msgs: [{ approve: "Sent 09:06 · unsubscribe link included" }],
    ev: { ico: IC.me, title: "Approved and sent", sub: "Sent by email, 09:06" } },
  { ic: IC.q, label: "Customer replies", time: "09:41", ms: 4000, cap: "A reply goes straight into the same conversation.",
    msgs: [{ from: "Alex Morgan", to: "to Demo Motors", t: "09:41", text: "Thursday at 17:30 please." }],
    ev: { ico: IC.q, title: "Customer replied", sub: "Slot chosen · Thu 17:30" } },
  { ic: IC.cal, label: "Handed to sales", time: "09:42", ms: 4200, cap: "Auto-replies and unsubscribes stop the sequence. This one is warm, so it goes to a person.",
    msgs: [],
    ev: { ico: IC.cal, title: "Handed to sales", sub: "Test drive request · conversation attached" } },
]};

const $ = (s) => document.querySelector(s);
const stepsEl = $("#steps"), bars = $("#bars"), chan = $("#chan"), feed = $("#feed"), cap = $("#caption");
let scen = WA, cur = 0, timer = null, paused = false;

function mount() {
  stepsEl.innerHTML = ""; bars.innerHTML = ""; stepsEl.style.setProperty("--n", scen.steps.length); bars.style.setProperty("--n", scen.steps.length);
  scen.steps.forEach((s, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="ic">${s.ic}</span>${s.label}<time>${s.time}</time>`;
    li.onclick = () => play(i);
    stepsEl.appendChild(li);
    const b = document.createElement("i"); b.innerHTML = "<b></b>"; bars.appendChild(b);
  });
  chan.innerHTML = scen.view === "wa"
    ? `<div class="phone"><div class="phone-head"><div class="av">D</div><div><b>Demo Motors</b> <i class="tick">✔</i><small>Business account</small></div></div><div class="chat" id="list"></div></div>`
    : `<div class="mail">
        <div class="gm-top"><span class="gm-m">M</span><span class="gm-search">Search mail</span><span class="gm-av">D</span></div>
        <div class="gm-tools"><span>${G.back}</span><span>${G.arch}</span><span>${G.del}</span><span>${G.read}</span><i class="gm-sp"></i><span class="gm-cnt">1 of 24</span></div>
        <div class="gsubj" id="gsubj"></div><div class="gm-body" id="list"></div>
        <div class="gm-reply"><span class="gm-btn">${G.reply} Reply</span><span class="gm-btn">${G.fwd} Forward</span></div>
      </div>`;
}

function addWA(list, m) {
  if (m.day) return list.insertAdjacentHTML("beforeend", `<div class="day">${m.day}</div>`);
  if (m.draft) return list.insertAdjacentHTML("beforeend", `<div class="msg draft" data-draft>${m.draft}</div>`);
  if (m.approve) { const p = list.querySelector("[data-pending]"); if (p) { p.removeAttribute("data-pending"); p.classList.remove("draft"); p.querySelector(".meta").textContent = m.approve; } return; }
  if (m.replaceDraft) list.querySelectorAll("[data-draft]").forEach((e) => e.remove());
  const tag = m.tag ? `<span class="tag">${m.tag}</span>` : "", name = m.name ? `<b>${m.name}</b><br>` : "";
  list.insertAdjacentHTML("beforeend", `<div class="msg${m.out ? " out" : ""}${m.pending ? " draft" : ""}"${m.pending ? " data-pending" : ""}>${tag}${name}${m.text}<span class="meta">${m.pending ? "Waiting for approval" : m.t}</span></div>`);
}

function addEM(list, m) {
  const mk = (cls, name, to, time, body, extra = "") => `<div class="gmsg ${cls}"><div class="gav" style="background:${AVC[name] || "#5f6368"}">${name[0]}</div><div class="gcol"><div class="ghd"><b>${name}</b><span class="gto">${to}</span><span class="gtime">${time}</span><span class="gstar">${G.star}</span></div><div class="gtxt">${body}</div>${extra}</div></div>`;
  if (m.draft) return list.insertAdjacentHTML("beforeend", mk("gdraft", "Demo Motors", "to Alex Morgan", '<em class="red">Draft</em>', "forecourtflow. is writing a reply…") .replace("data-x", "") .replace('class="gmsg', 'data-draft class="gmsg'));
  if (m.approve) { const p = list.querySelector("[data-pending]"); if (p) { p.removeAttribute("data-pending"); p.classList.remove("gdraft"); p.querySelector(".gtime").textContent = "09:06"; const b = p.querySelector(".gchip"); b.textContent = "Sent"; b.classList.add("ok"); p.querySelector(".gnote").textContent = m.approve; } return; }
  if (m.replaceDraft) list.querySelectorAll("[data-draft]").forEach((x) => x.remove());
  if (m.subj) document.getElementById("gsubj").innerHTML = `<h4>${m.subj}</h4><span class="gin">Inbox</span>`;
  const extra = m.status ? `<div class="gfoot"><span class="gchip">${m.status}</span><span class="gnote"></span></div>` : "";
  const html = mk(m.out ? "gdraft" : "", m.from, m.to, m.out ? '<em class="red">Draft</em>' : m.t, m.text, extra);
  list.insertAdjacentHTML("beforeend", m.out ? html.replace('class="gmsg', 'data-pending class="gmsg') : html);
}

function addEvent(e) {
  feed.querySelectorAll(".run").forEach((n) => n.classList.remove("run"));
  feed.insertAdjacentHTML("afterbegin", `<div class="card-ev run"><span class="ico">${e.ico}</span><div><div class="t">${e.title}<small>now</small></div><p>${e.sub}</p></div></div>`);
  while (feed.children.length > 4) feed.lastChild.remove();
}

function render(i) {
  const list = $("#list"); list.innerHTML = ""; feed.innerHTML = "";
  const add = scen.view === "wa" ? addWA : addEM;
  for (let k = 0; k <= i; k++) { scen.steps[k].msgs.forEach((m) => add(list, m)); addEvent(scen.steps[k].ev); }
  [...stepsEl.children].forEach((li, k) => li.classList.toggle("on", k === i));
  [...bars.children].forEach((b, k) => {
    b.className = k < i ? "done" : k === i ? "cur" : "";
    if (k === i) { b.style.setProperty("--d", scen.steps[i].ms + "ms"); b.firstChild.style.animation = "none"; void b.offsetWidth; b.firstChild.style.animation = ""; }
  });
  cap.textContent = scen.steps[i].cap;
}

function play(i) {
  clearTimeout(timer); cur = i; render(i);
  if (!paused) timer = setTimeout(() => play((cur + 1) % scen.steps.length), scen.steps[i].ms);
}

document.querySelectorAll(".tab").forEach((t) => t.onclick = () => {
  document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("on", x === t));
  scen = t.dataset.ch === "wa" ? WA : EM; mount(); play(0);
});
$("#pause").onclick = (e) => {
  paused = !paused; e.target.textContent = paused ? "▶" : "❚❚";
  if (paused) { clearTimeout(timer); bars.children[cur].firstChild.style.animationPlayState = "paused"; } else play(cur);
};
$("#yr").textContent = new Date().getFullYear();
mount(); play(0);
