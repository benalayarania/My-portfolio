/* Motion layer: GSAP + ScrollTrigger, Lenis smooth scroll (driven by the GSAP ticker).
   Skipped entirely when the visitor prefers reduced motion or the libraries fail to load;
   the page then falls back to the existing CSS/IntersectionObserver behaviour. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !window.gsap || !window.ScrollTrigger || !window.Lenis) return;
  var gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  var root = document.documentElement;
  root.classList.add("gsap-on");

  /* 1. Lenis smooth scroll, kept in step with GSAP's ticker */
  var lenis = new window.Lenis({ duration: 1.1, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
  window.__lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);

  // Keep the page still while the case-study dialog is open, and let it scroll natively.
  var dlg = document.getElementById("caseDialog");
  if (dlg) {
    dlg.setAttribute("data-lenis-prevent", "");
    new MutationObserver(function () { if (dlg.open) lenis.stop(); else lenis.start(); }).observe(dlg, { attributes: true, attributeFilter: ["open"] });
  }

  /* 2. Blur Text on the hero title (word by word) */
  var words = [];
  document.querySelectorAll(".hero-name .hero-line").forEach(function (line) {
    var parts = line.textContent.trim().split(/\s+/);
    line.textContent = "";
    parts.forEach(function (w, i) {
      var span = document.createElement("span");
      span.className = "bt-word"; span.setAttribute("aria-hidden", "true"); span.textContent = w;
      line.appendChild(span);
      if (i < parts.length - 1) line.appendChild(document.createTextNode(" "));
      words.push(span);
    });
  });
  if (words.length) {
    gsap.fromTo(words, { opacity: 0, filter: "blur(12px)", y: -36 },
      { keyframes: [{ opacity: 0.55, filter: "blur(5px)", y: 6, duration: 0.45 }, { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.45 }],
        stagger: 0.18, delay: 0.25, ease: "power2.out", clearProps: "filter,transform" });
  }

  /* 3. Hero light rays: slow sway, plus a gentle pointer follow on fine pointers */
  var rays = gsap.utils.toArray(".hero-rays .ray");
  rays.forEach(function (r, i) {
    gsap.fromTo(r, { rotation: i ? 5 : -5 }, { rotation: i ? -5 : 5, duration: 13 + i * 4, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.fromTo(r, { opacity: 0.55 }, { opacity: 1, duration: 6 + i * 2, ease: "sine.inOut", yoyo: true, repeat: -1 });
  });
  var hero = document.querySelector(".hero");
  if (hero && window.matchMedia("(pointer: fine)").matches) {
    var rx = gsap.quickTo(".hero-rays", "x", { duration: 1.4, ease: "power3.out" });
    hero.addEventListener("pointermove", function (e) { rx((e.clientX / window.innerWidth - 0.5) * 40); });
  }
  gsap.to(".hero-rays", { yPercent: 12, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });

  /* 4. Section reveals: soft fade-up, batched so neighbours stagger */
  var reveals = gsap.utils.toArray(".reveal");
  gsap.set(reveals, { autoAlpha: 0, y: 32 });
  ScrollTrigger.batch(reveals, {
    start: "top 88%", once: true,
    onEnter: function (batch) { gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true, clearProps: "transform" }); }
  });
  // Project cards are added by main.js before this script runs, so they are included above.
  var photo = document.querySelector(".about-photo img");
  if (photo) gsap.fromTo(photo, { yPercent: 4 }, { yPercent: -4, ease: "none", scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true } });

  /* 5. Count-up numbers: any element written as <span data-count="12" data-suffix="+">0</span> */
  gsap.utils.toArray("[data-count]").forEach(function (el) {
    var end = parseFloat(el.getAttribute("data-count")), suffix = el.getAttribute("data-suffix") || "", state = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: function () {
      gsap.to(state, { v: end, duration: 1.6, ease: "power2.out", onUpdate: function () { el.textContent = Math.round(state.v) + suffix; } });
    } });
  });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
