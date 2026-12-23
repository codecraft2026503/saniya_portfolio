/* ===== 3D certificate book (own file so it never touches script.js) ===== */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const CERTS = [
  { type: "CERTIFICATION", title: "AZURE FUNDAMENTALS", meta: "SIMPLILEARN SKILLUP (MICROSOFT) · 30 JULY 2026", desc: "Foundational knowledge of cloud concepts and core Microsoft Azure services.", chips: ["CLOUD", "AZURE"], img: "certs/azure.jpg", pdf: "certs/azure.pdf" },
  { type: "CERTIFICATION", title: "GENERATIVE AI FOR BEGINNERS", meta: "SIMPLILEARN SKILLUP · 26 JULY 2026", desc: "Introduction to generative AI concepts and how they are applied.", chips: ["GENERATIVE AI", "AI"], img: "certs/genai.jpg", pdf: "certs/genai.pdf" },
  { type: "TRAINING", title: "VIRTUAL OPS: TOOLS, TECHNIQUES & TACTICS", meta: "PRISMS INFOSYSTEMS PVT. LTD. · 27–31 OCT 2025 · 30 HOURS", desc: "A 30-hour training programme completed in October 2025.", chips: ["TRAINING", "30 HOURS"], img: "certs/virtual-ops.jpg", pdf: "certs/virtual-ops.pdf" },
  { type: "COURSE", title: "PHP FULL STACK DEVELOPMENT ADD-ON COURSE", meta: "SHRI SOFTWARE SOLUTIONS & TRAINING CENTER · 27 MAR – 5 APR 2025", desc: "Add-on course covering PHP full stack development.", chips: ["PHP", "FULL STACK"], img: "certs/php.jpg", pdf: "certs/php.pdf" },
  { type: "ACHIEVEMENT", title: "PYTHON, NUMPY & PANDAS CODING CHALLENGE", meta: "CERTIFICATE OF EXCELLENCE · SHRI SOFTWARE SOLUTIONS · 2025", desc: "Awarded a Certificate of Excellence for the coding challenge held during the internship.", chips: ["PYTHON", "NUMPY", "PANDAS"], img: "certs/python-challenge.jpg", pdf: "certs/python-challenge.pdf" },
  { type: "INTERNSHIP", title: "DATA ANALYSIS INTERNSHIP", meta: "SHRI SOFTWARE SOLUTIONS & TRAINING CENTER · JUN – AUG 2025", desc: "2.5-month internship in Data Analysis using Python, NumPy and Pandas.", chips: ["INTERNSHIP", "DATA ANALYSIS"], img: "certs/internship.jpg", pdf: "certs/internship.pdf" },
];

/* ================= 3D certificate book ================= */
(function () {
  const N = CERTS.length, T = N + 1;            // cover + one leaf per certificate
  const book = $("book3d"), leavesEl = $("leaves"), wrap = $("bookWrap");
  const pad = (n) => String(n).padStart(2, "0");
  let f = 0, busy = false;                       // f = number of leaves turned

  const imgPage = (c, i) => `<div class="paper img-page">
      <button class="cert-frame" type="button" data-zoom="${esc(c.img)}" aria-label="Enlarge ${esc(c.title)}">
        <span class="ph mono">${esc(c.title)}</span><img src="${esc(c.img)}" alt="${esc(c.title)} certificate" onload="if(this.naturalHeight>this.naturalWidth)this.parentNode.classList.add('portrait')" onerror="this.remove()">
      </button>
      <small class="mono hint">${pad(i + 1)} · TAP TO ENLARGE</small></div>`;
  const detailPage = (c, i) => `<div class="paper detail-page">
      <p class="mono red">${esc(c.type)} · ${pad(i + 1)}/${pad(N)}</p>
      <h3>${esc(c.title)}</h3>
      <p class="mono muted">${esc(c.meta)}</p>
      <p class="muted">${esc(c.desc)}</p>
      <div class="chips mono">${c.chips.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      ${c.pdf ? `<a class="btn small" href="${esc(c.pdf)}" target="_blank" rel="noopener">📄 OPEN PDF</a>` : ""}
      <span class="pageno mono">${i * 2 + 2}</span></div>`;
  const cover = `<div class="cover"><div class="cover-in">
      <p class="mono">CREDENTIAL BOOK</p><div class="seal">★</div><h3>CERTIFICATES</h3>
      <p class="mono">SANIYA PATHAN · ${N} DOCUMENTS</p><span class="open-hint mono">CLICK TO OPEN ▸</span></div></div>`;
  const endPage = `<div class="paper end-page"><p class="mono red">THE END</p><h3>THANK YOU</h3>
      <p class="muted">More of my work is on GitHub.</p>
      <a class="btn btn-outline small" href="https://github.com/codecraft2026503" target="_blank" rel="noopener">GITHUB ↗</a>
      <button class="btn small" type="button" data-close>CLOSE BOOK</button></div>`;

  let html = "";
  for (let i = 0; i < T; i++) {
    const front = i === 0 ? cover : detailPage(CERTS[i - 1], i - 1);
    const back = i < N ? imgPage(CERTS[i], i) : endPage;
    html += `<div class="leaf" data-i="${i}"><div class="face front">${front}</div><div class="face back">${back}</div></div>`;
  }
  leavesEl.innerHTML = html;
  const leaves = [...leavesEl.querySelectorAll(".leaf")];

  function render(initial) {
    book.classList.toggle("closed", f === 0);
    book.classList.toggle("ended", f === T);
    leaves.forEach((el, i) => {
      const flipped = i < f, was = el.classList.contains("flipped");
      el.classList.toggle("flipped", flipped);
      const z = flipped ? i + 1 : T - i;
      if (initial || was === flipped) el.style.zIndex = z;
      else { el.style.zIndex = 100; setTimeout(() => (el.style.zIndex = z), 480); }
    });
    $("bCount").textContent = f === 0 ? "COVER" : f === T ? "THE END" : pad(f) + " / " + pad(N);
    $("bPrev").disabled = f === 0;
    $("bNext").disabled = f === T;
    $("bToggle").textContent = f === 0 ? "OPEN BOOK" : "CLOSE BOOK";
  }
  function go(target) {                           // turn one leaf at a time
    if (busy || target === f) return;
    busy = true;
    const step = () => {
      f += target > f ? 1 : -1; render();
      if (f === target) { setTimeout(() => (busy = false), 500); return; }
      setTimeout(step, 340);
    };
    step();
  }

  $("bNext").onclick = () => go(Math.min(T, f + 1));
  $("bPrev").onclick = () => go(Math.max(0, f - 1));
  $("bToggle").onclick = () => go(f === 0 ? 1 : 0);
  leavesEl.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) return go(0);
    if (e.target.closest("a,button")) return;
    const leaf = e.target.closest(".leaf"); if (!leaf) return;
    go(leaf.classList.contains("flipped") ? Math.max(0, f - 1) : Math.min(T, f + 1));
  });
  wrap.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(Math.min(T, f + 1));
    if (e.key === "ArrowLeft") go(Math.max(0, f - 1));
  });
  render(true);

  /* open by itself the first time it scrolls into view */
  new IntersectionObserver((es, ob) => es.forEach((en) => {
    if (en.isIntersecting && wrap.offsetParent !== null) { ob.disconnect(); setTimeout(() => f === 0 && go(1), 900); }
  }), { threshold: 0.6 }).observe(wrap);
})();

document.addEventListener("click", (e) => {
  const z = e.target.closest("[data-zoom]");
  if (z) { const lb = $("lightbox"), im = $("lightboxImg"); im.src = z.dataset.zoom; lb.classList.add("open"); }
});
