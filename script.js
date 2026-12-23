// ---------- Mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// ---------- Dark / Light theme ----------
const themeBtn = document.getElementById("themeBtn");
const root = document.documentElement;

function setTheme(mode) {
  if (mode === "light") {
    root.setAttribute("data-theme", "light");
    themeBtn.textContent = "☀️";
  } else {
    root.removeAttribute("data-theme");
    themeBtn.textContent = "🌙";
  }
  try { localStorage.setItem("theme", mode); } catch (e) {}
}

let saved = "dark";
try { saved = localStorage.getItem("theme") || "dark"; } catch (e) {}
setTheme(saved);

themeBtn.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
});

// ---------- Typing effect ----------
const roles = [
  "Python Developer",
  "Data Analysis Enthusiast",
  "Machine Learning Learner",
  "Cloud Explorer (AWS & Azure)",
];
const typedEl = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const current = roles[roleIndex];
  typedEl.textContent = current.substring(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeLoop, 80);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeLoop, 1400);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 40);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeLoop, 300);
  }
}
typeLoop();

// ---------- Scroll reveal ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ---------- Staggered reveal + hover fix ----------
document
  .querySelectorAll(".skills-grid, .projects, .certs, .contact-grid, .gallery, .about-cards, .stats")
  .forEach((group) => {
    group.querySelectorAll(".reveal").forEach((el, i) => {
      el.style.transitionDelay = i * 0.12 + "s";
    });
  });

document.querySelectorAll(".reveal").forEach((el) => {
  el.addEventListener("transitionend", (e) => {
    if (e.target !== el || !el.classList.contains("visible")) return;
    el.style.transitionDelay = "0s";
    el.classList.add("done");
  });
});

// ---------- Counter animation (hero stats) ----------
document.querySelectorAll("[data-count]").forEach((el) => {
  const target = parseFloat(el.dataset.count);
  const whole = Number.isInteger(target);
  let start = null;
  function tick(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / 1500, 1);
    const val = target * (1 - Math.pow(1 - p, 3));
    el.textContent = whole ? Math.round(val) : val.toFixed(1);
    if (p < 1) requestAnimationFrame(tick);
  }
  setTimeout(() => requestAnimationFrame(tick), 600);
});

// ---------- Floating particles background ----------
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let pts = [];

function initParticles() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const n = Math.min(70, Math.floor(window.innerWidth / 18));
  pts = Array.from({ length: n }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const light = root.getAttribute("data-theme") === "light";
  const rgb = light ? "90,80,200" : "140,130,255";

  pts.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(" + rgb + ",0.7)";
    ctx.fill();
  });

  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 130) {
        ctx.strokeStyle = "rgba(" + rgb + "," + (0.25 * (1 - d / 130)) + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
initParticles();
drawParticles();
window.addEventListener("resize", initParticles);

// ---------- Cursor glow (desktop only) ----------
const glow = document.getElementById("cursorGlow");
if (window.matchMedia("(hover: hover)").matches) {
  window.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}

// ---------- Scroll progress bar ----------
const progress = document.getElementById("progress");
window.addEventListener("scroll", () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
});

// ---------- Photo zoom (lightbox) ----------
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

document.querySelectorAll(".g-item img, .cert-thumb img, .shot img").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.add("open");
  });
});
document.querySelectorAll("[data-full]").forEach((btn) => {
  btn.addEventListener("click", () => {
    lightboxImg.src = btn.dataset.full;
    lightbox.classList.add("open");
  });
});
lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.classList.remove("open");
});

// ---------- Navbar shadow, back-to-top, active link ----------
const navbar = document.getElementById("navbar");
const toTop = document.getElementById("toTop");
const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  toTop.classList.toggle("show", window.scrollY > 500);

  let current = "home";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
  });
  links.forEach((l) =>
    l.classList.toggle("active", l.getAttribute("href") === "#" + current)
  );
});

/* ===== Extra polish: card spotlight + drag-to-scroll screenshots ===== */
(function () {
  const fine = matchMedia("(pointer: fine)").matches;
  document
    .querySelectorAll(".project-card, .skill-box, .cert, .info-card, .contact-card, .t-card, .chess-intro")
    .forEach((c) => {
      c.classList.add("spot");
      if (!fine) return;
      c.addEventListener("pointermove", (e) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", e.clientX - r.left + "px");
        c.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  document.querySelectorAll(".shots").forEach((s) => {
    let down = false, moved = false, sx = 0, sl = 0;
    s.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; sx = e.clientX; sl = s.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 4) { moved = true; s.classList.add("dragging"); }
      s.scrollLeft = sl - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      setTimeout(() => s.classList.remove("dragging"), 0);
    });
    s.addEventListener("click", (e) => {
      if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; }
    }, true);
  });
})();
