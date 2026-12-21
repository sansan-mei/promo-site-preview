// Auto-playing demo: fictional lead, fictional dealership, no real data.
const STEPS = [
  { ic: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3"/></svg>', label: "Lead lands in your list", time: "19:12", ms: 4200,
    cap: "Lead read. Checking the contact details.",
    chat: [{ day: "Tuesday" }, { in: true, tag: "Web enquiry", name: "Alex Morgan · Electric SUV", text: "“Hi, what’s the range on the Long Range version? Happy to chat on WhatsApp.”", t: "19:12" }],
    ev: { ico: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3"/></svg>', title: "New lead", sub: "Alex Morgan · Electric SUV · Web form", run: 0 } },
  { ic: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>', label: "Contact checked", time: "19:12", ms: 3800,
    cap: "Postcode found. Mobile number looks valid.",
    chat: [{ draft: "forecourtflow. is drafting…" }],
    ev: { ico: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>', title: "Reachability grade A", sub: "Postcode exists · mobile format valid" } },
  { ic: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>', label: "First reply drafted", time: "19:13", ms: 4000,
    cap: "Reply drafted from your model table. Waiting for approval.",
    chat: [{ replaceDraft: true, out: true, text: "Hi Alex, thanks for getting in touch. The Long Range version is listed at 400 miles on the WLTP cycle. Would you like to see which of our showrooms is closest to you?", t: "19:13", pending: true }],
    ev: { ico: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>', title: "Reply drafted", sub: "Range figure from your model table" } },
  { ic: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>', label: "Sales approves it", time: "19:14", ms: 3600,
    cap: "Approved by the salesperson and sent on WhatsApp.",
    chat: [{ approve: true }],
    ev: { ico: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>', title: "Approved and sent", sub: "Sent on WhatsApp, 19:14" } },
  { ic: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01"/></svg>', label: "“Is there a test drive?”", time: "19:32", ms: 4200,
    cap: "Customer asks a question. Answer comes from the facts.",
    chat: [{ in: true, text: "Yes please. Is there a showroom near Coventry?", t: "19:31" }, { out: true, text: "Yes, the nearest is about 6 miles from CV3 1EJ. I can offer Thursday 17:30 or Saturday 10:00.", t: "19:32" }],
    ev: { ico: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01"/></svg>', title: "Question answered", sub: "Nearest dealer · two time slots offered" } },
  { ic: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>', label: "Test drive requested", time: "19:41", ms: 3800,
    cap: "Customer picks a slot. Nothing is booked until the dealer confirms.",
    chat: [{ in: true, text: "Thursday 17:30 works.", t: "19:41" }, { out: true, text: "Noted. I’ve passed your request to the showroom, they’ll confirm shortly.", t: "19:41" }],
    ev: { ico: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>', title: "Test drive requested", sub: "Thu 17:30 · awaiting dealer confirmation" } },
  { ic: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v12H4zM4 7l8 6 8-6"/></svg>', label: "Handed to sales", time: "19:41", ms: 4200,
    cap: "Warm buyer. Full conversation sent to the salesperson.",
    chat: [],
    ev: { ico: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v12H4zM4 7l8 6 8-6"/></svg>', title: "Handed to sales", sub: "High intent · conversation attached" } },
];

const $ = (s) => document.querySelector(s);
const stepsEl = $("#steps"), bars = $("#bars"), chat = $("#chat"), feed = $("#feed"), cap = $("#caption");
let cur = 0, timer = null, paused = false;

STEPS.forEach((s, i) => {
  const li = document.createElement("li");
  li.innerHTML = `<span class="ic">${s.ic}</span>${s.label}<time>${s.time}</time>`;
  li.onclick = () => play(i);
  stepsEl.appendChild(li);
  const b = document.createElement("i"); b.innerHTML = "<b></b>"; bars.appendChild(b);
});

function addMsg(m) {
  if (m.day) { chat.insertAdjacentHTML("beforeend", `<div class="day">${m.day}</div>`); return; }
  if (m.draft) { chat.insertAdjacentHTML("beforeend", `<div class="msg draft" data-draft>${m.draft}</div>`); return; }
  if (m.approve) {
    const p = chat.querySelector("[data-pending]");
    if (p) { p.removeAttribute("data-pending"); p.querySelector(".meta").textContent = m.t || "19:14 ✓✓"; }
    return;
  }
  if (m.replaceDraft) chat.querySelectorAll("[data-draft]").forEach((e) => e.remove());
  const cls = m.out ? "msg out" : "msg";
  const tag = m.tag ? `<span class="tag">${m.tag}</span>` : "";
  const name = m.name ? `<b>${m.name}</b><br>` : "";
  const meta = `<span class="meta">${m.pending ? "Waiting for approval" : m.t}</span>`;
  chat.insertAdjacentHTML("beforeend", `<div class="${cls}"${m.pending ? " data-pending" : ""}>${tag}${name}${m.text}${meta}</div>`);
}

function addEvent(e) {
  feed.querySelectorAll(".run").forEach((n) => n.classList.remove("run"));
  feed.insertAdjacentHTML("afterbegin", `<div class="card-ev run"><span class="ico">${e.ico}</span><div><div class="t">${e.title}<small>now</small></div><p>${e.sub}</p></div></div>`);
  while (feed.children.length > 4) feed.lastChild.remove();
}

function render(i) {
  chat.innerHTML = ""; feed.innerHTML = "";
  for (let k = 0; k <= i; k++) { STEPS[k].chat.forEach(addMsg); addEvent(STEPS[k].ev); }
  [...stepsEl.children].forEach((li, k) => li.classList.toggle("on", k === i));
  [...bars.children].forEach((b, k) => {
    b.className = k < i ? "done" : k === i ? "cur" : "";
    if (k === i) { b.style.setProperty("--d", STEPS[i].ms + "ms"); b.firstChild.style.animation = "none"; void b.offsetWidth; b.firstChild.style.animation = ""; }
  });
  cap.textContent = STEPS[i].cap;
}

function play(i) {
  clearTimeout(timer); cur = i; render(i);
  if (!paused) timer = setTimeout(() => play((cur + 1) % STEPS.length), STEPS[i].ms);
}

$("#pause").onclick = (e) => {
  paused = !paused; e.target.textContent = paused ? "▶" : "❚❚";
  if (paused) { clearTimeout(timer); bars.children[cur].firstChild.style.animationPlayState = "paused"; }
  else play(cur);
};
$("#yr").textContent = new Date().getFullYear();
play(0);
