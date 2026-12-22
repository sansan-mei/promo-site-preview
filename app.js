// Page works without this file's animation; all content is in the HTML.
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
$("#yr").textContent = new Date().getFullYear();
const still = matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("static");
const anim = !!(window.gsap && window.ScrollTrigger) && !still;

// Split-flap text on the lead board
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
function flap(el, text) {
  if (still) return (el.textContent = text);
  clearInterval(el._t);
  let n = 0;
  el._t = setInterval(() => {
    n += 0.6;
    el.textContent = [...text].map((c, i) => (i < n || c === " " ? c : ABC[Math.random() * ABC.length | 0])).join("");
    if (n >= text.length) clearInterval(el._t);
  }, 35);
}
const FLOW = ["New enquiry", "Checking", "Draft ready", "Replied", "Test drive asked", "With sales"];
const sts = $$(".st"), pos = [2, 3, 4, 5];
let k = 0;
if (!still) setInterval(() => { const i = k++ % sts.length; pos[i] = (pos[i] + 1) % FLOW.length; flap(sts[i], FLOW[pos[i]]); }, 1400);

// Price gate
const scanner = $(".scanner");
$$(".toggle button").forEach((b) => (b.onclick = () => {
  const bad = b.dataset.draft === "bad";
  $$(".toggle button").forEach((x) => x.classList.toggle("on", x === b));
  $("#money").textContent = bad ? "£19,999" : "£23,450";
  const done = () => {
    scanner.classList.toggle("bad", bad);
    $("tr[data-p]").classList.toggle("hit", !bad);
    $("#verdict").textContent = bad ? "Stopped: not in your table. Sent to a person." : "Passed: found in your table";
  };
  if (!anim) return done();
  scanner.classList.remove("bad"); $("tr[data-p]").classList.remove("hit"); $("#verdict").textContent = "Checking…";
  gsap.fromTo(".beam", { top: 0, opacity: 1 }, { top: "100%", duration: 0.8, ease: "power1.inOut", overwrite: true,
    onComplete: () => { gsap.set(".beam", { opacity: 0 }); done(); if (bad) gsap.fromTo(scanner, { x: -14 }, { x: 0, duration: 0.6, ease: "elastic.out(1,.25)" }); } });
}));
$("tr[data-p]").classList.add("hit");

if (anim) {
  gsap.registerPlugin(ScrollTrigger);
  // Headline letters flip up
  $$("h1 .line").forEach((line) => {
    const walk = (node) => [...node.childNodes].forEach((c) => {
      if (c.nodeType !== 3) return walk(c);
      const f = document.createDocumentFragment();
      [...c.textContent].forEach((ch) => {
        if (ch === " ") return f.append(" ");
        const s = document.createElement("span"); s.className = "ch"; s.textContent = ch; f.append(s);
      });
      c.replaceWith(f);
    });
    walk(line);
  });
  gsap.from("h1 .ch", { yPercent: 110, rotateX: -90, opacity: 0, stagger: 0.035, duration: 0.9, ease: "expo.out", transformPerspective: 700 });
  gsap.from(".board", { y: 80, rotateX: 18, opacity: 0, duration: 1.2, delay: 0.5, ease: "expo.out", transformPerspective: 1000 });

  // Statement lights up word by word
  const say = $("#say");
  say.innerHTML = say.textContent.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ");
  gsap.fromTo("#say .w", { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: ".statement", start: "top 65%", end: "bottom 80%", scrub: true } });

  // Pinned road: cards move left while the car drives
  gsap.matchMedia().add("(min-width: 901px)", () => {
    const dist = () => $("#track").scrollWidth - innerWidth;
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".road-pin", start: "top top", end: () => "+=" + dist() * 1.4, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    tl.to("#track", { x: () => -dist(), duration: 1 }, 0)
      .to("#car", { x: () => innerWidth * 0.9 - 150, duration: 1 }, 0)
      .to(".wheel", { rotation: 1440, svgOrigin: (i) => (i ? "124 47" : "38 47"), duration: 1 }, 0)
      .to(".lane", { backgroundPositionX: -900, duration: 1 }, 0)
      .fromTo(".stamp", { scale: 3.5, opacity: 0, rotation: 20 }, { scale: 1, opacity: 1, rotation: -8, duration: 0.07, ease: "power4.in" }, 0.45);
  });

  // Ribbon speeds up with scrolling
  const r = $("#ribbon"); r.innerHTML += r.innerHTML;
  const loop = gsap.to(r, { xPercent: -50, duration: 22, ease: "none", repeat: -1 });
  ScrollTrigger.create({ onUpdate: (s) => { gsap.to(loop, { timeScale: 1 + Math.min(Math.abs(s.getVelocity()) / 300, 6), duration: 0.15, overwrite: true, onComplete: () => gsap.to(loop, { timeScale: 1, duration: 0.8 }) }); } });

  gsap.from(".scanner", { rotate: 5, y: 90, ease: "none", scrollTrigger: { trigger: ".gate", start: "top 90%", end: "top 35%", scrub: true } });
  gsap.from(".plate", { scale: 0.3, rotate: -8, duration: 1, ease: "elastic.out(1,.5)", scrollTrigger: { trigger: ".cta", start: "top 65%" } });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
