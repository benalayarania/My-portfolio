(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function esc(v) { return String(v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------------- Data (taken from CV and public repositories) ---------------- */
  var SKILLS = [
    ["Frontend", ["HTML5", "CSS3", "JavaScript ES6+", "TypeScript", "React.js", "Next.js", "Three.js"]],
    ["Backend", ["Node.js", "Express.js", "PHP", "REST APIs"]],
    ["Programming", ["Python", "Java", "C#", "C++"]],
    ["Databases", ["MySQL", "SQL"]],
    ["IoT & Embedded", ["Arduino", "Raspberry Pi", "C++", "Connected systems"]],
    ["AI & Computer Vision", ["OpenCV", "MediaPipe", "Machine learning", "OpenAI API", "Anthropic API", "n8n workflows"]],
    ["Cloud & Tools", ["AWS Cloud Foundations", "Git", "GitHub", "Agile methods", "Cybersecurity fundamentals"]]
  ];

  var PROJECTS = [
    {
      id: "cambridge", shot: "img/cambridge.webp", shotAlt: "Cambridge Middle East homepage hero with navigation and service cards", title: "Cambridge Middle East website", year: "2026",
      summary: "Bilingual (English / Arabic RTL) site for an education consultancy in Doha.",
      tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router"],
      role: "Front-end implementation of the website from a Figma design.",
      features: ["33 routes in English and in Arabic (right-to-left, mirrored layout)", "Per-page titles and descriptions, language switcher that keeps the current page", "Validated consultation form with accessible error messages", "Hand-written motion (carousel, reveal effects) that respects reduced-motion settings", "Chat assistant that answers from the site's own content in English, French and Arabic, in the browser or through a Node.js server", "Automated build and deployment to GitHub Pages"],
      note: "Portfolio copy of a client site, marked noindex. Some page text is draft content and the contact form has no endpoint, so it does not send messages on this demo.",
      code: "https://github.com/benalayarania/cambridge-middle-east", live: "https://benalayarania.github.io/cambridge-middle-east/"
    },
    {
      id: "liv", shot: "img/liv.webp", shotAlt: "LIV Coffee Shop homepage with a green hero and a drink selector", title: "LIV Coffee Shop", year: "2026",
      summary: "Trilingual (FR / EN / AR) website for a speciality café in Paris.",
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"],
      role: "Developed the website for LIV Coffee Shop, Paris.",
      features: ["Home, menu, story, gallery and visit pages in French, English and Arabic (right-to-left)", "Animated hero with a drink selector (GSAP, Lenis, React Three Fiber)", "Menu, texts and café details kept in editable data files", "Optional Google ratings and contact form that say plainly when they are not connected"],
      note: "The GitHub Pages copy is a static build without the contact form or live Google data.",
      code: "https://github.com/benalayarania/liv-coffee-shop", live: "https://benalayarania.github.io/liv-coffee-shop/en/"
    },
    {
      id: "fatigue", shot: "img/fatigue.webp", shotAlt: "Driver Fatigue Monitor showing a critical alert in its simulation mode", title: "Driver Fatigue Detection", year: "2025–2026",
      summary: "Desktop app that detects signs of drowsiness from a webcam.",
      tech: ["Python", "MediaPipe", "OpenCV", "Qt (PySide6)", "pytest"],
      role: "Designed and built as a computer-vision project.",
      features: ["Eye closure, blink rate and PERCLOS from the Eye Aspect Ratio (EAR)", "Yawn detection (MAR) and head position in degrees", "Four alert levels with reasons, advice and sound", "Personal calibration and adjustable thresholds", "Webcam, video file or built-in simulation", "68 automated tests", "Browser demo with the same detection rules"],
      note: "Educational project, not a certified safety system. Accuracy has not been measured on a labelled dataset.",
      code: "https://github.com/benalayarania/Driver-Fatigue-Detection-System", live: "https://benalayarania.github.io/Driver-Fatigue-Detection-System/"
    },
    {
      id: "mask", shot: "img/mask.webp", shotAlt: "Face mask detection dashboard with detected faces outlined in a crowd", title: "Face Mask Detection", year: "2026",
      summary: "YOLOv8 model that checks whether faces wear a mask, live in the browser.",
      tech: ["Python", "YOLOv8", "PyTorch", "OpenCV", "ONNX Runtime Web", "D3.js"],
      role: "Trained the model, then built a desktop app and a web dashboard around it.",
      features: ["Three classes: with mask, without mask, mask worn incorrectly", "136 of 150 faces labelled correctly on 42 unseen test photos", "Try it on a sample, your own photo or a webcam; nothing is uploaded", "Interactive confidence threshold with precision, recall and error table", "OpenCV desktop app with live counts, screenshots and recording"],
      note: "Demonstration, not a safety or medical device. The test set has only 4 incorrectly worn masks, so results for that class are a rough indication.",
      code: "https://github.com/benalayarania/Face-mask-detection", live: "https://benalayarania.github.io/Face-mask-detection/"
    },
    {
      id: "fraud", shot: "img/fraud.webp", shotAlt: "Credit card fraud detection dashboard with fraud rate charts and model metrics", title: "Credit Card Fraud Detection", year: "2026",
      summary: "Machine-learning model and dashboard on 284,807 real card transactions.",
      tech: ["Python", "Logistic regression", "D3.js", "JavaScript"],
      role: "Analysed the data, trained the model and built the dashboard.",
      features: ["Class-weighted logistic regression for very rare fraud (0.17% of transactions)", "Tested on later, unseen transactions: ROC-AUC 0.98", "Alert-threshold control that updates the error table and precision–recall point", "Charts of when fraud happens and what it looks like"],
      note: "At a 0.5 threshold it catches 88 of 108 frauds in the test period with 92 false alarms.",
      code: "https://github.com/benalayarania/credit-card-fraud-detection", live: "https://benalayarania.github.io/credit-card-fraud-detection/"
    },
    {
      id: "expense", shot: "img/expense.webp", shotAlt: "Telegram Expense Agent demo with a chat, weekly totals by category and tool calls", title: "Telegram Expense Agent", year: "2026",
      summary: "Telegram bot that records spending from plain messages and totals it by week.",
      tech: ["n8n", "OpenAI API", "Telegram Bot API", "JavaScript"],
      role: "Designed and built the n8n workflow, its tools and the browser demo.",
      features: ["Understands messages such as “coffee 4.5 and taxi 12”", "Amounts, dates and totals checked by tested code, not by the AI model", "Weekly report by category, sent every Monday", "Separate totals per currency; each chat sees only its own expenses"],
      note: "The browser demo has no AI model: simple rules read short messages instead. The real bot needs n8n, a Telegram token and an OpenAI key.",
      code: "https://github.com/benalayarania/telegram-expense-agent", live: "https://benalayarania.github.io/telegram-expense-agent/"
    },
    {
      id: "medicare", shot: "img/medicare.webp", shotAlt: "Medi-Care dashboard with today's appointments and a revenue chart", title: "Medi-Care (demo)", year: "2026",
      summary: "Clinic manager, front-end demo in French.",
      tech: ["React", "TypeScript", "Vite", "Vitest"],
      role: "Published demo that illustrates the clinic-management idea behind my graduation project (ISMAIK, graded “Excellent”). It is a separate, simplified front-end; the graduation project's code is not public.",
      features: ["Week calendar that refuses overlapping appointments", "Patient files, medical records and multi-line invoices that can be printed", "Doctor, secretary and patient roles with permission checks", "Search, sorting, filters, pagination and undo", "40 automated tests"],
      note: "No server or real authentication; demo data is fictitious and stored in the browser.",
      code: "https://github.com/benalayarania/Medi-care", live: "https://benalayarania.github.io/Medi-care/"
    },
    {
      id: "coffee", shot: "img/coffee.png", shotAlt: "Coffee House homepage hero", title: "Coffee Website", year: "2026",
      summary: "Responsive, accessible café website.",
      tech: ["HTML", "CSS", "JavaScript"],
      role: "Designed and built as a front-end project.",
      features: ["Tabbed menu with six categories", "Accessible testimonial carousel and lightbox gallery", "Validated contact form with an error summary", "Reduced-motion support and keyboard navigation"],
      code: "https://github.com/benalayarania/coffee-website", live: "https://benalayarania.github.io/coffee-website/"
    },
    {
      id: "money", shot: "img/money.webp", shotAlt: "Money-Track overview with balance, six-month chart and budgets", title: "Money-Track", year: "2026",
      summary: "Personal finance tracker that works entirely in the browser.",
      tech: ["React", "TypeScript", "Vite", "Vitest"],
      role: "Designed and built as a front-end project.",
      features: ["Monthly budgets with warnings", "Statistics by month and year", "Custom categories, search and filters", "Backup and spreadsheet export, import with checks", "Light and dark themes", "59 automated tests"],
      note: "No account, server or bank connection. Data stays in the browser.",
      code: "https://github.com/benalayarania/Money-Track", live: "https://benalayarania.github.io/Money-Track/"
    },
    {
      id: "taskfolio", shot: "img/taskfolio.webp", shotAlt: "Taskfolio day view with progress, tasks and the week ahead", title: "TASKFOLIO", year: "2026",
      summary: "Study and work planner.",
      tech: ["React", "TypeScript", "dnd-kit", "Vite", "Vitest"],
      role: "Designed and built as a front-end project.",
      features: ["One-line quick add with date, priority, tag and list", "Day view, board and calendar", "Drag and drop by mouse, touch or keyboard", "Progress statistics", "Light and dark themes", "36 automated tests"],
      note: "Tasks are saved in the browser; there is no synchronisation between devices.",
      code: "https://github.com/benalayarania/To-do-list", live: "https://benalayarania.github.io/To-do-list/"
    },
    {
      id: "basalte", shot: "img/basalte.webp", shotAlt: "Unofficial Basalte redesign concept with a 3D field of basalt columns", title: "Basalte redesign (unofficial concept)", year: "2026",
      summary: "Personal redesign exercise for a smart-home brand’s website, in French.",
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Three.js"],
      role: "Designed and built as a personal exercise, not for the company.",
      features: ["3D hero of basalt columns that reacts to the pointer", "3D product viewer with a finish selector", "Animated page transitions that respect reduced-motion settings", "Product and project filters, keyboard-friendly gallery", "More than 90 static pages"],
      note: "Unofficial: not affiliated with or approved by Basalte. Visuals are original illustrations, and the contact form sends nothing. The source code is not public.",
      live: "https://benalayarania.github.io/basalte-redesign-concept/"
    },
    {
      id: "threadmark", shot: "img/threadmark.webp", shotAlt: "Threadmark homepage with a rust-orange bomber jacket", title: "THREADMARK", year: "2026",
      summary: "Fashion store front-end demo.",
      tech: ["React", "TypeScript", "Vite", "Vitest"],
      role: "Designed and built as a front-end project.",
      features: ["Catalogue with search, filters and shareable addresses", "Product pages with sizes and enlarged pictures", "Saved pieces and shopping bag", "Clearly marked demo checkout", "24 automated tests"],
      note: "Front-end demo only: no payments, orders or backend.",
      code: "https://github.com/benalayarania/shop", live: "https://benalayarania.github.io/shop/"
    }
  ];

  /* ---------------- Navigation ---------------- */
  var toggle = $("#navToggle"), links = $("#navLinks");
  function closeMenu() { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && links.classList.contains("open")) { closeMenu(); toggle.focus(); } });

  var navAnchors = $$("a", links);
  var sectionIds = ["home", "about", "skills", "projects", "experience", "reviews", "contact"];
  var sections = sectionIds.map(function (id) { return document.getElementById(id); });
  function setActive(id) {
    navAnchors.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + id); });
  }

  /* ---------------- Scroll: progress, active link, timeline ---------------- */
  var progress = $("#progress"), timeline = $("#timeline");
  var ticking = false;
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (h > 0 ? window.scrollY / h : 0) + ")";
    var mid = window.innerHeight * 0.4, cur = "home";
    sections.forEach(function (s) { if (s && s.getBoundingClientRect().top <= mid) cur = s.id; });
    setActive(cur);
    if (timeline) {
      var r = timeline.getBoundingClientRect();
      var pct = Math.max(0, Math.min(1, (window.innerHeight * 0.6 - r.top) / r.height));
      timeline.style.setProperty("--tl", (pct * 100).toFixed(1) + "%");
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();


  /* ---------------- Eased smooth scrolling for in-page links ---------------- */
  var scrollAnim = 0;
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function smoothTo(y) {
    var root = document.documentElement, start = window.scrollY, dist = y - start;
    if (reduce || Math.abs(dist) < 2) { window.scrollTo(0, y); return; }
    var dur = Math.min(1100, 450 + Math.abs(dist) * 0.25), t0 = null;
    cancelAnimationFrame(scrollAnim);
    root.style.scrollBehavior = "auto";
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur);
      window.scrollTo(0, start + dist * easeInOut(k));
      if (k < 1) scrollAnim = requestAnimationFrame(step); else root.style.scrollBehavior = "";
    }
    scrollAnim = requestAnimationFrame(step);
  }
  ["wheel", "touchstart", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { cancelAnimationFrame(scrollAnim); document.documentElement.style.scrollBehavior = ""; }, { passive: true });
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var id = a.getAttribute("href").slice(1), target = id ? document.getElementById(id) : document.body;
    if (!target) return;
    e.preventDefault();
    var offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    var dest = id ? target.getBoundingClientRect().top + window.scrollY - offset : 0;
    if (window.__lenis) window.__lenis.scrollTo(dest, { duration: 1.2 }); else smoothTo(dest);
    if (history.pushState) history.pushState(null, "", id ? "#" + id : location.pathname + location.search);
    if (id) { target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true }); }
  });

  /* ---------------- Reveal on scroll ---------------- */
  var reveals = $$(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  }

  /* ---------------- Hero rotating words ---------------- */
  var rot = $("#rotator");
  if (rot && !reduce) {
    var words = ["Code.", "Create.", "Innovate.", "Transform."], wi = 0;
    setInterval(function () {
      wi = (wi + 1) % words.length;
      rot.style.opacity = 0;
      setTimeout(function () { rot.textContent = words[wi]; rot.style.opacity = 1; }, 250);
    }, 1800);
    rot.style.transition = "opacity .25s";
  } else if (rot) { rot.textContent = "Code. Create. Innovate. Transform."; }

  /* ---------------- Cursor glow + magnetic buttons (fine pointers only) ---------------- */
  var fine = window.matchMedia("(pointer: fine)").matches;
  var glow = $("#cursorGlow");
  if (fine && !reduce) {
    window.addEventListener("pointermove", function (e) {
      glow.classList.add("on");
      glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    }, { passive: true });
    $$(".magnetic").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.18) + "px," + ((e.clientY - r.top - r.height / 2) * 0.28) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------------- Skills (tabs) ---------------- */
  var tabs = $("#skillTabs"), panel = $("#skillPanel");
  SKILLS.forEach(function (cat, i) {
    var b = document.createElement("button");
    b.type = "button"; b.id = "tab-" + i; b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "skillPanel"); b.textContent = cat[0];
    tabs.appendChild(b);
  });
  function selectSkill(i, focus) {
    $$("button", tabs).forEach(function (b, j) { b.setAttribute("aria-selected", j === i ? "true" : "false"); b.tabIndex = j === i ? 0 : -1; if (j === i && focus) b.focus(); });
    panel.setAttribute("aria-labelledby", "tab-" + i);
    panel.innerHTML = SKILLS[i][1].map(function (s, k) { return '<span class="skill" style="animation-delay:' + (k * 60) + "ms," + (k * 300) + 'ms">' + esc(s) + "</span>"; }).join("");
  }
  tabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) selectSkill($$("button", tabs).indexOf(b)); });
  tabs.addEventListener("keydown", function (e) {
    var n = SKILLS.length, cur = $$("button", tabs).findIndex(function (b) { return b.getAttribute("aria-selected") === "true"; });
    var k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (k) { e.preventDefault(); selectSkill((cur + k + n) % n, true); }
    else if (e.key === "Home") { e.preventDefault(); selectSkill(0, true); }
    else if (e.key === "End") { e.preventDefault(); selectSkill(n - 1, true); }
  });
  selectSkill(0);

  /* ---------------- Projects + case study dialog ---------------- */
  var grid = $("#projectGrid"), dlg = $("#caseDialog"), body = $("#caseBody"), lastFocus = null;
  grid.innerHTML = PROJECTS.map(function (p, i) {
    return '<button type="button" class="p-card reveal" data-id="' + p.id + '" aria-haspopup="dialog">' +
      (p.shot ? '<span class="p-shot"><img src="' + esc(p.shot) + '" alt="' + esc(p.shotAlt) + '" loading="lazy" width="1280" height="800"></span>' : '<span class="p-shot p-noshot" aria-hidden="true"><b>Python</b><small>Desktop app · no web preview</small></span>') +
      '<span class="p-num" aria-hidden="true">' + String(i + 1).padStart(2, "0") + "</span>" +
      '<span class="p-body"><h3>' + esc(p.title) + "</h3><p>" + esc(p.summary) + "</p></span>" +
      '<ul class="p-tags">' + p.tech.slice(0, 4).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      '<span class="p-more">View case study →</span></button>';
  }).join("");
  if (reduce || !("IntersectionObserver" in window)) $$(".p-card").forEach(function (c) { c.classList.add("in"); });
  else $$(".p-card").forEach(function (c, i) { c.style.transitionDelay = (i % 3) * 90 + "ms"; io.observe(c); });

  grid.addEventListener("pointermove", function (e) {
    var c = e.target.closest(".p-card"); if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  });
  function openCase(id, trigger) {
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    lastFocus = trigger;
    body.innerHTML = (p.shot ? '<img class="case-shot" src="' + esc(p.shot) + '" alt="' + esc(p.shotAlt) + '" width="1280" height="800">' : "") + '<p class="eyebrow">' + esc(p.year) + " · Case study</p>" +
      '<h2 id="caseTitle">' + esc(p.title) + "</h2><p>" + esc(p.summary) + "</p>" +
      "<h3>Technologies</h3><ul class=\"p-tags\">" + p.tech.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      "<h3>My contribution</h3><p>" + esc(p.role) + "</p>" +
      "<h3>Main features</h3><ul>" + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      (p.note ? "<h3>Notes</h3><p>" + esc(p.note) + "</p>" : "") +
      '<div class="case-links">' +
      (p.live ? '<a class="btn btn-primary" href="' + esc(p.live) + '" target="_blank" rel="noopener">Live demo</a>' : "") +
      (p.code ? '<a class="btn btn-ghost" href="' + esc(p.code) + '" target="_blank" rel="noopener">GitHub repository</a>' : "") + '</div>';
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    document.documentElement.style.overflow = "hidden";
    $("#caseClose").focus();
  }
  function closeCase() {
    if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
  }
  dlg.addEventListener("close", function () { document.documentElement.style.overflow = ""; if (lastFocus) lastFocus.focus(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) closeCase(); });
  $("#caseClose").addEventListener("click", closeCase);
  grid.addEventListener("click", function (e) { var c = e.target.closest(".p-card"); if (c) openCase(c.dataset.id, c); });

  /* ---------------- Contact form (validated; sends via the user's email app) ---------------- */
  var form = $("#contactForm"), note = $("#formNote");
  function setErr(id, msg) {
    var input = $("#" + id), err = $("#err-" + id);
    err.textContent = msg || "";
    if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    return !msg;
  }
  function validate() {
    var name = $("#cname").value.trim(), email = $("#cemail").value.trim(), msg = $("#cmsg").value.trim();
    var ok = [
      setErr("cname", name ? "" : "Please enter your name."),
      setErr("cemail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Please enter a valid email address."),
      setErr("cmsg", msg.length >= 10 ? "" : "Please write at least 10 characters.")
    ];
    var firstBad = ["cname", "cemail", "cmsg"].filter(function (_, i) { return !ok[i]; })[0];
    return { valid: !firstBad, firstBad: firstBad, name: name, email: email, msg: msg };
  }
  ["cname", "cemail", "cmsg"].forEach(function (id) { $("#" + id).addEventListener("blur", function () { if ($("#" + id).value) validate(); }); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    note.classList.remove("ok");
    var r = validate();
    if (!r.valid) { note.textContent = "Please fix the highlighted fields."; $("#" + r.firstBad).focus(); return; }
    var subject = "Portfolio contact from " + r.name;
    var bodyTxt = r.msg + "\n\n— " + r.name + " (" + r.email + ")";
    window.location.href = "mailto:raniabenalaaya@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyTxt);
    note.textContent = "Thanks, " + r.name + "! Your email app should open with the message ready to send. If it doesn't, write to raniabenalaaya@gmail.com.";
    note.classList.add("ok");
  });
})();
