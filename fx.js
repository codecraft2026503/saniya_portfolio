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
