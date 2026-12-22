// GSAP motion layer. Content stays visible if GSAP fails to load or the user prefers reduced motion.
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const q = (s) => document.querySelectorAll(s);
  const D = { ease: "power3.out" };

  // Intro: staggered hero entrance
  const intro = gsap.timeline({ defaults: D });
  intro
    .from(".nav-in > *", { y: -16, opacity: 0, duration: 0.6, stagger: 0.08 })
    .from(".hero h1", { y: 36, opacity: 0, duration: 0.9 }, "-=0.3")
    .from(".hero .lead", { y: 24, opacity: 0, duration: 0.7 }, "-=0.55")
    .fromTo(".steps li", { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.07 }, "-=0.4")
    .fromTo(".stage", { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 1 }, "-=1.1")
    .fromTo(".stage .tabs, .stage .pause", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, "-=0.4");
  // Safety net: whatever happens, the first screen ends fully visible.
  intro.eventCallback("onComplete", () => gsap.set(".steps li, .stage, .stage .tabs, .stage .pause", { clearProps: "opacity,transform" }));
  setTimeout(() => { if (intro.progress() < 1) intro.progress(1); }, 6000);

  // Underline dot in headings pulses once
  gsap.fromTo(".hero h1 .dot", { scale: 0.4, display: "inline-block" }, { scale: 1, duration: 0.7, ease: "back.out(3)", delay: 1.1 });

  // Nav gets a shadow after scrolling
  ScrollTrigger.create({ start: 40, onUpdate: (s) => gsap.to(".nav", { boxShadow: s.scroll() > 40 ? "0 6px 24px rgba(15,14,18,.08)" : "0 0 0 rgba(0,0,0,0)", duration: 0.25, overwrite: true }) });

  // Subtle parallax on the demo panel while leaving the first screen
  gsap.to(".stage", { y: -26, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 } });

  const reveal = (targets, vars = {}, trig) =>
    q(targets).length && gsap.from(targets, { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.12, ...vars,
      scrollTrigger: { trigger: trig || targets, start: "top 85%", once: true } });

  // Section headings
  q(".eyebrow, .band h2, .split h2, .faq h2").forEach((el) => {
    if (el.closest(".hero")) return;
    gsap.from(el, { y: 28, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });

  // Cards
  reveal(".grid3 .card", { y: 60, stagger: 0.15 }, ".grid3");
  q(".card .num").forEach((n) => gsap.from(n, { scale: 0, rotate: -20, duration: 0.6, ease: "back.out(2.5)", scrollTrigger: { trigger: n, start: "top 90%", once: true } }));

  // Facts section
  reveal(".split .muted, .ticks li", { y: 24, stagger: 0.1 }, ".split");
  gsap.from(".stats", { x: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".stats", start: "top 85%", once: true } });
  gsap.from(".stats div", { y: 20, opacity: 0, duration: 0.6, stagger: 0.14, delay: 0.25, ease: "power3.out", scrollTrigger: { trigger: ".stats", start: "top 85%", once: true } });

  // Dark band: big headline sweeps in, list follows
  gsap.from(".dark h2", { y: 70, opacity: 0, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".dark", start: "top 70%", once: true } });
  reveal(".dark-right p, .dark-right li", { y: 24, stagger: 0.12, delay: 0.2 }, ".dark");

  // FAQ and CTA
  reveal(".faq details", { y: 24, stagger: 0.1 }, ".faq");
  gsap.from(".cta h2, .cta p, .cta .btn", { y: 36, opacity: 0, duration: 0.8, stagger: 0.14, ease: "power3.out", scrollTrigger: { trigger: ".cta", start: "top 80%", once: true } });
  gsap.from(".foot > *", { opacity: 0, y: 12, duration: 0.6, stagger: 0.1, scrollTrigger: { trigger: ".foot", start: "top 98%", once: true } });

  // FAQ answer opens smoothly
  q(".faq details").forEach((d) => {
    const p = d.querySelector("p");
    d.addEventListener("toggle", () => d.open && gsap.fromTo(p, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.35, ease: "power2.out" }));
  });

  // Buttons: small magnetic pull
  if (matchMedia("(hover:hover)").matches) q(".btn").forEach((b) => {
    const x = gsap.quickTo(b, "x", { duration: 0.4, ease: "power3" }), y = gsap.quickTo(b, "y", { duration: 0.4, ease: "power3" });
    b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.25); y((e.clientY - r.top - r.height / 2) * 0.35); });
    b.addEventListener("mouseleave", () => { x(0); y(0); });
  });

  // Cards lift on hover
  q(".card").forEach((c) => { c.addEventListener("mouseenter", () => gsap.to(c, { y: -6, duration: 0.3 })); c.addEventListener("mouseleave", () => gsap.to(c, { y: 0, duration: 0.3 })); });

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
