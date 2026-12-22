// Page works without this file's animation; all content is in the HTML.
(() => {
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
$("#yr").textContent = new Date().getFullYear();
const still = matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("static");
const anim = !!(window.gsap && window.ScrollTrigger) && !still;

// Price gate
const scanner = $(".scanner");
$$(".toggle button").forEach((b) => (b.onclick = () => {
  const bad = b.dataset.draft === "bad";
  $$(".toggle button").forEach((x) => x.classList.toggle("on", x === b));
  $("#money").textContent = bad ? "£19,999" : "£23,450";
  const done = () => {
    scanner.classList.toggle("bad", bad);
    $("tr[data-p]").classList.toggle("hit", !bad);
    $("#verdict").textContent = bad ? t("Stopped: not in your table. Sent to a person.") : t("Passed: found in your table");
  };
  if (!anim) return done();
  scanner.classList.remove("bad"); $("tr[data-p]").classList.remove("hit"); $("#verdict").textContent = t("Checking…");
  gsap.fromTo(".beam", { top: 0, opacity: 1 }, { top: "100%", duration: 0.8, ease: "power1.inOut", overwrite: true,
    onComplete: () => { gsap.set(".beam", { opacity: 0 }); done(); if (bad) gsap.fromTo(scanner, { x: -14 }, { x: 0, duration: 0.6, ease: "elastic.out(1,.25)" }); } });
}));
$("tr[data-p]").classList.add("hit");

if (anim) {
  gsap.registerPlugin(ScrollTrigger);
  // Hero entrance
  gsap.from(".hero-copy > h1, .hero-copy > .lead", { y: 36, opacity: 0, duration: 0.9, stagger: 0.12, ease: "expo.out" });
  gsap.from(".stage", { y: 60, opacity: 0, duration: 1, delay: 0.2, ease: "expo.out" });

  // Statement lights up word by word
  const say = $("#say");
  say.innerHTML = say.textContent.split(document.documentElement.lang === "zh" ? "" : " ").map((w) => `<span class="w">${w}</span>`).join(document.documentElement.lang === "zh" ? "" : " ");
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
})();
