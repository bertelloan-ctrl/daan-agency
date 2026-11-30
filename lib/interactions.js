/**
 * Movimiento de toda la página DAAN. JavaScript plano, sin dependencias.
 * Lo usa la página de Next (components/Interactions.tsx) y también la vista previa estática.
 * Todo respeta prefers-reduced-motion y solo reproduce los videos que están en pantalla.
 */
export function init() {
  if (typeof window === "undefined" || window.__daan) return () => {};
  window.__daan = true;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const cleanups = [];
  const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); cleanups.push(() => el.removeEventListener(ev, fn, opt)); };
  document.documentElement.classList.add("js");

  /* ---------- Entrada del hero ---------- */
  requestAnimationFrame(() => setTimeout(() => $$(".load, .fade, .peaks").forEach((e) => e.classList.add("in")), 60));

  /* ---------- Reveals al entrar ---------- */
  const ro = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  $$("[data-reveal], [data-stagger], .case-card, .plan, .mg").forEach((e) => ro.observe(e));

  /* ---------- Videos: cargan cerca, se reproducen solo si se ven y están activos ---------- */
  const vids = $$("video.lv");
  const inactive = (v) => !!v.closest(".pl:not(.on), .panel:not(.on), .cyc-off") || (v.classList.contains("cyc") && !v.classList.contains("on"));
  const sync = (v) => {
    const want = !reduce && v._vis && v.src && !inactive(v) && !document.hidden;
    if (want) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else if (!v.paused) v.pause();
  };
  const load = (v) => { if (!v.src && v.dataset.src) v.src = v.dataset.src; };
  const near = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { load(e.target); near.unobserve(e.target); }
  }), { rootMargin: "500px 300px" });
  const vis = new IntersectionObserver((es) => es.forEach((e) => { e.target._vis = e.isIntersecting; sync(e.target); }), { threshold: 0.15 });
  vids.forEach((v) => { if (v.classList.contains("eager")) load(v); else near.observe(v); vis.observe(v); });
  const syncAll = () => vids.forEach(sync);
  on(document, "visibilitychange", syncAll);

  /* ---------- Hero: cada pico rota entre clips de distintos giros ---------- */
  $$("[data-cycle]").forEach((box, bi) => {
    const clips = $$(".cyc", box);
    if (clips.length < 2 || reduce) return;
    clips.forEach(load);
    let i = 0;
    const t = setInterval(() => {
      clips[i].classList.remove("on");
      i = (i + 1) % clips.length;
      const v = clips[i];
      v.currentTime = 0;
      v.classList.add("on");
      clips.forEach(sync);
    }, 3600 + bi * 700);
    cleanups.push(() => clearInterval(t));
  });

  /* ---------- Header, barra de progreso, WhatsApp móvil ---------- */
  const hdr = $("#hdr"), bar = $("[data-progress]"), mwa = $("#mwa"), contact = $("#contacto");
  let lastY = 0, atContact = false, menuOpen = false;
  if (contact) {
    const co = new IntersectionObserver(([e]) => { atContact = e.isIntersecting; }, {});
    co.observe(contact);
  }

  /* ---------- Menú móvil ---------- */
  const burger = $("#burger"), mm = $("#mmenu");
  const setMenu = (o) => {
    menuOpen = o;
    burger.setAttribute("aria-expanded", String(o));
    burger.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú");
    if (o) { mm.hidden = false; requestAnimationFrame(() => mm.classList.add("open")); }
    else { mm.classList.remove("open"); setTimeout(() => { if (!menuOpen) mm.hidden = true; }, 600); }
    document.body.style.overflow = o ? "hidden" : "";
    hdr.classList.toggle("solid-bg", o || scrollY > 24);
  };
  if (burger && mm) {
    on(burger, "click", () => setMenu(!menuOpen));
    $$("a", mm).forEach((a) => on(a, "click", () => setMenu(false)));
    on(document, "keydown", (e) => { if (e.key === "Escape" && menuOpen) setMenu(false); });
  }

  /* ---------- Giros: pestañas ---------- */
  const tabs = $$("[data-tab]"), panels = $$("[data-panel]");
  const setTab = (i) => {
    tabs.forEach((t, k) => { t.classList.toggle("on", k === i); t.setAttribute("aria-selected", String(k === i)); });
    panels.forEach((p, k) => {
      if (k === i) { p.hidden = false; requestAnimationFrame(() => p.classList.add("on")); $(".rail", p).scrollLeft = 0; }
      else { p.classList.remove("on"); p.hidden = true; }
    });
    requestAnimationFrame(syncAll);
  };
  tabs.forEach((t, i) => {
    on(t, "click", () => setTab(i));
    on(t, "keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
      tabs[n].focus(); setTab(n);
    });
  });

  /* ---------- Rieles: arrastrar con el mouse ---------- */
  $$("[data-rail]").forEach((r) => {
    let down = false, sx = 0, sl = 0, moved = false;
    on(r, "pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = r.scrollLeft; r.classList.add("drag"); });
    on(window, "pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; r.scrollLeft = sl - dx; });
    on(window, "pointerup", () => { if (!down) return; down = false; r.classList.remove("drag"); });
    on(r, "click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  /* ---------- Servicios ---------- */
  const sis = $$("[data-si]");
  const setSvc = (i) => {
    sis.forEach((s, k) => { s.classList.toggle("on", k === i); $("button", s).setAttribute("aria-expanded", String(k === i)); });
    $$("[data-pl]").forEach((p, k) => p.classList.toggle("on", k === i));
    $$("[data-pt]").forEach((p, k) => p.classList.toggle("on", k === i));
    requestAnimationFrame(syncAll);
  };
  sis.forEach((s, i) => {
    const b = $("button", s);
    on(b, "click", () => setSvc(i));
    on(b, "focus", () => setSvc(i));
    on(b, "mouseenter", () => { if (fine && innerWidth >= 1024) setSvc(i); });
  });

  /* ---------- Antes y después ---------- */
  $$("[data-ba]").forEach((ba) => {
    const r = $("input", ba);
    const set = (v) => ba.style.setProperty("--pos", v + "%");
    on(r, "input", () => set(r.value));
    if (!reduce) { // pequeño "guiño" la primera vez que aparece, para que se note que se arrastra
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return; io.disconnect();
        const t0 = performance.now();
        const step = (t) => {
          const k = clamp((t - t0) / 1400, 0, 1);
          const v = 50 + Math.sin(k * Math.PI * 2) * 18 * (1 - k);
          set(v.toFixed(1)); r.value = String(Math.round(v));
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, { threshold: 0.6 });
      io.observe(ba);
    }
  });
  const baTabs = $$("[data-ba-tab]"), bas = $$("[data-ba]");
  baTabs.forEach((t, i) => on(t, "click", () => {
    baTabs.forEach((x, k) => { x.classList.toggle("on", k === i); x.setAttribute("aria-selected", String(k === i)); });
    bas.forEach((x, k) => x.classList.toggle("on", k === i));
  }));

  /* ---------- Contadores ---------- */
  const fmt = (n, d) => n.toLocaleString("es-MX", { minimumFractionDigits: d, maximumFractionDigits: d });
  const co = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; co.unobserve(e.target);
    const el = e.target, to = parseFloat(el.dataset.count), d = parseInt(el.dataset.decimals || "0", 10), pre = el.dataset.prefix || "";
    if (reduce) { el.textContent = pre + fmt(to, d); return; }
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const k = clamp((t - t0) / dur, 0, 1), ease = 1 - Math.pow(1 - k, 4);
      el.textContent = pre + fmt(to * ease, d);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((el) => co.observe(el));

  /* ---------- Scroll: franja, tira, película, parallax, proceso, manifiesto ---------- */
  const bands = $$("[data-band]");
  const strip = $("[data-strip]");
  const film = $("[data-film]");
  const para = $$("[data-parallax]");
  const steps = $("[data-steps]"), sts = $$("[data-st]"), pfill = $("[data-pfill]"), cnt = $("[data-cnt]");
  const mf = $("[data-mf]"), words = mf ? $$(".w", mf) : [];
  let act = 0, stripX = 0, vel = 0, prevY = scrollY, ticking = false;

  const frame = () => {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    hdr.classList.toggle("solid-bg", y > 24 || menuOpen);
    hdr.classList.toggle("hide", y > 520 && y > lastY && !menuOpen);
    lastY = y;
    if (bar) bar.style.transform = `scaleX(${clamp(y / (document.documentElement.scrollHeight - vh), 0, 1)})`;
    if (mwa) mwa.classList.toggle("show", y > vh * 0.7 && !atContact);
    if (reduce) { words.forEach((w) => (w.style.opacity = 1)); return; }

    bands.forEach((b) => {
      const r = b.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const dir = parseFloat(b.dataset.band);
      b.style.transform = `translate3d(${(-25 + dir * ((r.top - vh) / vh) * 18).toFixed(2)}%,0,0)`;
    });

    if (film) {
      const r = film.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh), 0, 1);
      film.style.setProperty("--p", p.toFixed(4));
    }

    para.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const s = parseFloat(el.dataset.parallax);
      el.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * s).toFixed(1)}px,0)`;
    });

    if (steps) {
      const r = steps.getBoundingClientRect();
      pfill.style.transform = `scaleY(${clamp((vh * 0.6 - r.top) / r.height, 0, 1)})`;
      let a = 0;
      sts.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * 0.55) a = i; });
      if (a !== act) {
        act = a;
        sts.forEach((s, i) => s.classList.toggle("on", i === a));
        $$("[data-pm]").forEach((p, i) => p.classList.toggle("on", i === a));
        if (cnt) cnt.textContent = `${String(a + 1).padStart(2, "0")} / ${String(sts.length).padStart(2, "0")}`;
        requestAnimationFrame(syncAll);
      }
    }

    if (mf) {
      const r = mf.getBoundingClientRect(), start = vh * 0.85, end = vh * 0.4;
      const p = clamp((start - r.top) / (r.height + start - end), 0, 1), n = words.length;
      words.forEach((w, i) => { w.style.opacity = (0.14 + 0.86 * clamp(p * n - i, 0, 1)).toFixed(3); });
    }
  };
  const onScroll = () => {
    vel = scrollY - prevY; prevY = scrollY;
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  };
  on(window, "scroll", onScroll, { passive: true });
  on(window, "resize", onScroll, { passive: true });
  frame();

  /* Tira de reels: avanza sola y se acelera con la velocidad del scroll */
  if (strip && !reduce) {
    let raf, last = performance.now(), paused = false, boost = 0;
    on(strip, "mouseenter", () => (paused = true));
    on(strip, "mouseleave", () => (paused = false));
    const loop = (t) => {
      const dt = Math.min(64, t - last); last = t;
      boost += (Math.abs(vel) * 0.6 - boost) * 0.08; vel *= 0.9;
      if (!paused) stripX -= dt * (0.045 + boost * 0.02);
      const kids = strip.children, n = kids.length / 2;
      const half = n >= 1 ? kids[n].offsetLeft - kids[0].offsetLeft : 0;
      if (half > 0 && -stripX >= half) stripX += half;
      strip.style.transform = `translate3d(${stripX.toFixed(2)}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    cleanups.push(() => cancelAnimationFrame(raf));
  }

  /* ---------- Cursor y botones magnéticos (solo con mouse) ---------- */
  if (fine && !reduce) {
    const cur = $(".cursor"), label = cur && $("span", cur);
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy, raf;
    if (cur) {
      document.documentElement.classList.add("has-cursor");
      on(window, "pointermove", (e) => { tx = e.clientX; ty = e.clientY; cur.classList.add("live"); });
      on(document, "pointerleave", () => cur.classList.remove("live"));
      on(document, "pointerover", (e) => {
        const t = e.target.closest && e.target.closest("[data-cursor], a, button, input[type=range]");
        cur.classList.toggle("big", !!(t && t.dataset && t.dataset.cursor));
        cur.classList.toggle("link", !!t && !(t.dataset && t.dataset.cursor));
        if (label) label.textContent = t && t.dataset && t.dataset.cursor ? t.dataset.cursor : "";
      });
      const loop = () => {
        cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
        cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      cleanups.push(() => cancelAnimationFrame(raf));
    }
    $$("[data-magnetic]").forEach((b) => {
      on(b, "pointermove", (e) => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.35;
        b.style.transform = `translate3d(${x}px,${y}px,0)`;
      });
      on(b, "pointerleave", () => { b.style.transform = ""; });
    });
  }

  return () => { cleanups.forEach((f) => f()); ro.disconnect(); near.disconnect(); vis.disconnect(); co.disconnect(); window.__daan = false; };
}
