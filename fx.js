/* ===== FX layer (each part is independent and optional) ===== */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const body = document.body;
  const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#7c5cff";

  /* 1. intro loader */
  if (!reduce) {
    const ld = document.createElement("div");
    ld.className = "loader";
    ld.innerHTML = '<div class="loader-in"><div class="loader-ring"></div><b>Saniya <span class="grad">Pathan</span></b><small>PORTFOLIO</small></div>';
    body.appendChild(ld);
    let gone = false;
    const hide = () => { if (gone) return; gone = true; ld.classList.add("done"); setTimeout(() => ld.remove(), 800); };
    setTimeout(hide, 1400);
  }

  /* 2. hero name: letters you can poke */
  const h1 = document.querySelector(".hero h1");
  if (h1 && !reduce) {
    const t = h1.firstChild;
    if (t && t.nodeType === 3) {
      const frag = document.createDocumentFragment();
      [...t.textContent].forEach((c) => {
        if (c.trim() === "") { frag.appendChild(document.createTextNode(c)); return; }
        const s = document.createElement("span"); s.className = "ch"; s.textContent = c; frag.appendChild(s);
      });
      h1.replaceChild(frag, t);
    }
  }

  /* 3. custom cursor ring */
  if (fine && !reduce) {
    const ring = document.createElement("div");
    ring.className = "cur-ring"; body.appendChild(ring);
    let x = 0, y = 0, tx = 0, ty = 0;
    addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; ring.classList.add("show"); });
    document.addEventListener("mouseleave", () => ring.classList.remove("show"));
    (function loop() { x += (tx - x) * .18; y += (ty - y) * .18; ring.style.transform = "translate(" + x + "px," + y + "px)"; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", (e) => ring.classList.toggle("big", !!e.target.closest("a,button,.shot,.cert-frame,.leaf")));
  }

  /* 4. 3D tilt on cards */
  if (fine && !reduce) {
    const sel = ".project-card:not(.project-featured),.skill-box,.info-card,.contact-card,.t-card,.chess-intro";
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest && e.target.closest(sel); if (!c) return;
      c.classList.add("tilt-on", "moving");
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.transform = "perspective(900px) rotateX(" + ((.5 - py) * 8) + "deg) rotateY(" + ((px - .5) * 10) + "deg) translateY(-6px)";
    });
    document.addEventListener("pointerout", (e) => {
      const c = e.target.closest && e.target.closest(sel);
      if (c && !c.contains(e.relatedTarget)) { c.classList.remove("moving"); c.style.transform = ""; }
    });
  }

  /* 5. magnetic buttons */
  if (fine && !reduce) {
    document.querySelectorAll(".hero-btns .btn,.contact-card").forEach((b) => {
      if (b.classList.contains("contact-card")) return;
      b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .2) + "px," + ((e.clientY - r.top - r.height / 2) * .3) + "px)"; });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  }

  /* 6. parallax on background blobs */
  if (!reduce) {
    const b1 = document.querySelector(".blob1"), b2 = document.querySelector(".blob2");
    addEventListener("scroll", () => { const y = scrollY; if (b1) b1.style.marginTop = y * .12 + "px"; if (b2) b2.style.marginBottom = y * .1 + "px"; }, { passive: true });
  }

  /* 7. confetti when the resume is downloaded */
  if (!reduce) {
    const cv = document.createElement("canvas"); cv.id = "confetti"; body.appendChild(cv);
    const cx = cv.getContext("2d");
    let bits = [], run = false;
    const fit = () => { cv.width = innerWidth; cv.height = innerHeight; }; fit(); addEventListener("resize", fit);
    function burst(x, y) {
      const cols = [css("--a1"), css("--a2"), "#ffffff", "#ffd479"];
      for (let i = 0; i < 90; i++) {
        const a = Math.random() * 6.283, v = 4 + Math.random() * 7;
        bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, w: 5 + Math.random() * 5, h: 3 + Math.random() * 4, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[i % cols.length], life: 1 });
      }
      if (!run) { run = true; tick(); }
    }
    function tick() {
      cx.clearRect(0, 0, cv.width, cv.height);
      bits = bits.filter((b) => b.life > 0);
      bits.forEach((b) => { b.x += b.vx; b.y += b.vy; b.vy += .22; b.vx *= .99; b.r += b.vr; b.life -= .012;
        cx.save(); cx.globalAlpha = Math.max(b.life, 0); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c; cx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); cx.restore(); });
      if (bits.length) requestAnimationFrame(tick); else { run = false; cx.clearRect(0, 0, cv.width, cv.height); }
    }
    document.querySelectorAll('a[download]').forEach((a) => a.addEventListener("click", (e) => { const r = a.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); }));
    /* a small burst when the certificate book opens for the first time */
    const bw = document.getElementById("bookWrap"), bt = document.getElementById("bToggle");
    if (bt) bt.addEventListener("click", () => { if (bt.textContent.trim() === "OPEN BOOK" && bw) { const r = bw.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 3); } });
  }
})();

/* ===== colour style switcher (remembered in the browser) ===== */
(function () {
  const btn = document.getElementById("palBtn"), menu = document.getElementById("palMenu");
  if (!btn || !menu) return;
  const root = document.documentElement;
  const set = (a) => {
    if (a === "violet") root.removeAttribute("data-accent"); else root.setAttribute("data-accent", a);
    menu.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.acc === a));
    try { localStorage.setItem("accent", a); } catch (e) {}
  };
  let saved = "violet"; try { saved = localStorage.getItem("accent") || "violet"; } catch (e) {}
  set(saved);
  btn.addEventListener("click", (e) => { e.stopPropagation(); menu.classList.toggle("open"); });
  menu.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { set(b.dataset.acc); menu.classList.remove("open"); } });
  document.addEventListener("click", () => menu.classList.remove("open"));
})();

/* ===== Hospital showcase: turns the screenshot strips into one stylish viewer ===== */
(function () {
  const art = document.querySelector('.project-card[data-p="hospital"]');
  const host = art && art.querySelector(".pf-shots");
  if (!host) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const groups = [];
  host.querySelectorAll(".shots-label").forEach((h) => {
    const strip = h.nextElementSibling; if (!strip || !strip.classList.contains("shots")) return;
    const items = [...strip.querySelectorAll(".shot")].map((b) => ({ src: b.querySelector("img").getAttribute("src"), cap: b.querySelector("span").textContent.trim() }));
    groups.push({ label: h.textContent.replace(/^[^\w&]+/, "").trim(), items });
  });
  if (!groups.length) return;
  const hint = (host.querySelector(".shots-hint") || {}).textContent || "";
  const flat = []; groups.forEach((g, gi) => g.items.forEach((it) => flat.push({ ...it, gi, group: g.label })));
  let cur = 0, timer = null; const T = 5000;

  host.innerHTML = '<div class="sc">' +
    '<div class="sc-tabs">' + groups.map((g, i) => '<button type="button" data-g="' + i + '">' + g.label + '</button>').join("") + '</div>' +
    '<div class="sc-stage" id="scStage"><div class="sc-bar"><i></i><i></i><i></i><span id="scUrl"></span></div>' +
    '<div class="sc-img" id="scImg"></div>' +
    '<button class="sc-arrow sc-prev" type="button" aria-label="Previous">‹</button><button class="sc-arrow sc-next" type="button" aria-label="Next">›</button>' +
    '<div class="sc-cap"><div><small id="scGroup"></small><b id="scTitle"></b></div><em id="scNo"></em></div>' +
    '<div class="sc-prog"><i id="scProg"></i></div></div>' +
    '<div class="sc-thumbs" id="scThumbs">' + flat.map((f, i) => '<button type="button" data-i="' + i + '" aria-label="' + f.cap + '"><img src="' + f.src + '" alt="" loading="lazy"></button>').join("") + '</div>' +
    '<small class="sc-hint">Auto-playing · click a thumbnail or the big screen to zoom · ' + hint.replace(/^.*·\s*/, "") + '</small></div>';

  const stage = host.querySelector("#scStage"), box = host.querySelector("#scImg"), prog = host.querySelector("#scProg");
  const thumbs = host.querySelector("#scThumbs"), tabs = host.querySelectorAll(".sc-tabs button");
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  function show(i) {
    cur = (i + flat.length) % flat.length; const f = flat[cur];
    const img = new Image(); img.alt = f.cap + " screenshot";
    img.onload = () => {
      img.classList.toggle("tall", img.naturalHeight / img.naturalWidth > 0.78 && !reduce);
      box.querySelectorAll("img").forEach((o) => { o.classList.remove("in"); setTimeout(() => o.remove(), 550); });
      box.appendChild(img); requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add("in")));
    };
    img.src = f.src;
    host.querySelector("#scTitle").textContent = f.cap;
    host.querySelector("#scGroup").textContent = f.group;
    host.querySelector("#scNo").textContent = String(cur + 1).padStart(2, "0") + " / " + String(flat.length).padStart(2, "0");
    host.querySelector("#scUrl").textContent = "medicare-hms.local/" + slug(f.cap);
    tabs.forEach((t) => t.classList.toggle("on", +t.dataset.g === f.gi));
    thumbs.querySelectorAll("button").forEach((b, k) => b.classList.toggle("on", k === cur));
    const tb = thumbs.children[cur]; if (tb) thumbs.scrollTo({ left: tb.offsetLeft - thumbs.clientWidth / 2 + tb.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
    prog.classList.remove("run"); void prog.offsetWidth; if (!reduce) prog.classList.add("run");
  }
  function play() { stop(); if (reduce) return; timer = setInterval(() => show(cur + 1), T); }
  function stop() { clearInterval(timer); timer = null; }

  tabs.forEach((t) => t.addEventListener("click", () => { show(flat.findIndex((f) => f.gi === +t.dataset.g)); play(); }));
  thumbs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { show(+b.dataset.i); play(); } });
  host.querySelector(".sc-prev").addEventListener("click", (e) => { e.stopPropagation(); show(cur - 1); play(); });
  host.querySelector(".sc-next").addEventListener("click", (e) => { e.stopPropagation(); show(cur + 1); play(); });
  stage.addEventListener("click", () => { const lb = document.getElementById("lightbox"), im = document.getElementById("lightboxImg"); if (lb && im) { im.src = flat[cur].src; lb.classList.add("open"); } });
  stage.addEventListener("mouseenter", () => { stop(); stage.classList.add("paused"); });
  stage.addEventListener("mouseleave", () => { stage.classList.remove("paused"); show(cur); play(); });
  new IntersectionObserver((e) => { if (e[0].isIntersecting) { if (!timer) play(); } else stop(); }, { threshold: .3 }).observe(stage);
  show(0);
})();
