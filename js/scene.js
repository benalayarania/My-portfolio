/* Hero 3D scene (Three.js r128). Degrades gracefully: no WebGL / no THREE => canvas hidden. */
(function () {
  "use strict";
  var canvas = document.getElementById("scene");
  if (!canvas) return;
  if (!window.THREE) { canvas.style.display = "none"; return; }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var small = window.matchMedia("(max-width: 760px)").matches;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !small, alpha: true, powerPreference: "high-performance" });
  } catch (err) {
    canvas.style.display = "none";
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = 7;

  var group = new THREE.Group();
  scene.add(group);

  // Glowing core sphere
  var core = new THREE.Mesh(
    new THREE.SphereGeometry(1.05, 48, 48),
    new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x0a2a8a, emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.25, transparent: true, opacity: 0.85 })
  );
  group.add(core);

  // Wireframe shells
  var shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.9, 1),
    new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.45 })
  );
  group.add(shell);
  var shell2 = new THREE.Mesh(
    new THREE.OctahedronGeometry(2.6, 0),
    new THREE.MeshBasicMaterial({ color: 0xa5e7ff, wireframe: true, transparent: true, opacity: 0.18 })
  );
  group.add(shell2);

  // Orbiting ring and small floating solids ("code-like" blocks)
  var ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.3, 0.012, 8, 120),
    new THREE.MeshBasicMaterial({ color: 0x4169e1 })
  );
  ring.rotation.x = Math.PI / 2.4;
  group.add(ring);

  var blocks = [];
  var blockGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
  var blockMat = new THREE.MeshStandardMaterial({ color: 0xa5e7ff, emissive: 0x00d4ff, emissiveIntensity: 0.5, metalness: 0.3, roughness: 0.4 });
  for (var i = 0; i < 7; i++) {
    var b = new THREE.Mesh(blockGeo, blockMat);
    b.userData = { a: (i / 7) * Math.PI * 2, r: 2.2 + (i % 3) * 0.45, s: 0.25 + (i % 4) * 0.08, y: (i % 2 ? 1 : -1) * 0.5 };
    blocks.push(b);
    group.add(b);
  }

  // Particles
  var count = small ? 220 : 650;
  var pos = new Float32Array(count * 3);
  for (var p = 0; p < count; p++) {
    pos[p * 3] = (Math.random() - 0.5) * 22;
    pos[p * 3 + 1] = (Math.random() - 0.5) * 12;
    pos[p * 3 + 2] = (Math.random() - 0.5) * 12 - 1;
  }
  var pg = new THREE.BufferGeometry();
  pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  var points = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xa5e7ff, size: small ? 0.035 : 0.03, transparent: true, opacity: 0.75, sizeAttenuation: true }));
  scene.add(points);

  // Lights follow the pointer
  scene.add(new THREE.AmbientLight(0x4466aa, 0.6));
  var lightA = new THREE.PointLight(0x00d4ff, 2.2, 20);
  var lightB = new THREE.PointLight(0x2563eb, 2.2, 20);
  lightA.position.set(3, 2, 4);
  lightB.position.set(-3, -2, 3);
  scene.add(lightA, lightB);

  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener("pointermove", function (e) {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  function resize() {
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Wide screens: object sits on the right; narrow: centered and smaller behind the text.
    if (w > 900) { group.position.set(3.1, 0.1, 0); group.scale.setScalar(1); }
    else { group.position.set(0, -2.7, -2); group.scale.setScalar(0.62); }
  }
  window.addEventListener("resize", resize);
  resize();

  var running = false, raf = 0, last = performance.now(), t = 0;
  function frame(now) {
    var dt = Math.min((now - last) / 1000, 0.05);
    last = now; t += dt;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    group.rotation.y = t * 0.18 + mouse.x * 0.5;
    group.rotation.x = mouse.y * 0.3;
    shell.rotation.x = t * 0.2; shell.rotation.y = -t * 0.15;
    shell2.rotation.y = t * 0.08; shell2.rotation.z = t * 0.05;
    ring.rotation.z = t * 0.3;
    var s = 1 + Math.sin(t * 1.6) * 0.03;
    core.scale.setScalar(s);
    blocks.forEach(function (b) {
      var d = b.userData, a = d.a + t * d.s;
      b.position.set(Math.cos(a) * d.r, d.y + Math.sin(t + d.a) * 0.25, Math.sin(a) * d.r);
      b.rotation.x = t * 0.8; b.rotation.y = t * 0.6;
    });
    points.rotation.y = t * 0.012;
    lightA.position.x = 3 + mouse.x * 3; lightA.position.y = 2 - mouse.y * 3;
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  }
  function start() { if (running || reduce) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  if (reduce) { frame(performance.now()); return; } // one static frame

  // Only animate while the hero is on screen and the tab is visible.
  var visible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; visible && !document.hidden ? start() : stop(); }).observe(canvas);
  }
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : visible && start(); });
  start();
})();
