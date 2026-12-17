/* =====================================================================
   Site d'Anaïs Sourdeix — une seule page, menu fixe qui suit la lecture.
   Les textes sont dans content.js.
   ===================================================================== */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let lang = localStorage.getItem("lang") || "fr";
  const t = (k) => (TEXT[lang] && TEXT[lang][k]) || TEXT.fr[k] || "";
  const pick = (o) => (o && (o[lang] || o.fr)) || "";

  /* ---------- Photos / vidéos en collage (format exact de chaque fichier) ---------- */
  const ratio = (f) => { const r = (MEDIA_RATIO[f] || "1/1").split("/"); return r[0] / r[1]; };
  const WEIGHTS = { 1: [1], 2: [1.15, 1], 3: [1, 1.25, 1], 4: [1, 1.2, 1.2, 1] };

  function tile(file, w) {
    const r = ratio(file), src = `images/${file}`;
    const style = `flex:${(r * w).toFixed(3)} 1 0;aspect-ratio:${MEDIA_RATIO[file] || "1/1"};z-index:${w > 1 ? 2 : 1}`;
    if (file.endsWith(".mp4")) {
      return `<figure class="tile is-video" style="${style}" data-video="${src}"><video src="${src}" muted loop playsinline preload="metadata"></video><span class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></figure>`;
    }
    return `<figure class="tile" style="${style}" data-img="${src}"><img src="${src}" alt="" loading="lazy"></figure>`;
  }
  function collage(media, label, link) {
    if (!media || !media.length) return "";
    const ws = WEIGHTS[media.length] || media.map(() => 1);
    const single = media.length === 1 ? (ratio(media[0][0]) < 1 ? "single-p" : "single-l") : "";
    return `<div class="collage-wrap"><div class="collage ${single}">${media.map(([f], i) => tile(f, ws[i])).join("")}</div>${label ? (link ? `<a class="pill pill-link" href="${link}" target="_blank" rel="noopener" title="${t("ui.visit")}">${label}<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></a>` : `<span class="pill">${label}</span>`) : ""}</div>`;
  }
  function strip(media, label) {
    return `<div class="strip">${media.map(([f]) => {
      const src = `images/${f}`;
      return `<figure class="tile" style="aspect-ratio:${MEDIA_RATIO[f]}" data-img="${src}"><img src="${src}" alt="" loading="lazy"></figure>`;
    }).join("")}</div><div class="strip-foot"><span class="pill">${label}</span><span class="swipe">${t("ui.swipe")}</span></div>`;
  }
  const points = (p, label) => p ? `<div class="points"><p class="points-label">${t(label)}</p><ul>${pick(p).map((x) => `<li>${x}</li>`).join("")}</ul></div>` : "";
  const skills = (s) => s ? `<div class="skill-pills">${pick(s).map((x) => `<span>${x}</span>`).join("")}</div>` : "";
  const logos = (l) => l ? `<div class="logos">${l.map((x) => `<img src="images/${x.src}" alt="" class="${x.dark ? "dark" : ""}" style="height:${Math.round(x.h * 0.85)}px">`).join("")}</div>` : "";

  /* ---------- Une expérience ---------- */
  function entry(item, n) {
    const head = `<div class="meta"><span class="date">${pick(item.date)}</span>${logos(item.logos)}</div>
      <p class="org">${item.org}</p><h3>${pick(item.title)}</h3><p class="desc">${pick(item.text)}</p>`;
    const projects = item.projects ? `<div class="projects">
        <h4 class="projects-title">${t("ui.projects")}</h4>
        ${item.projects.map((p, i) => {
          const [h, d] = pick(p);
          const num = String(i + 1).padStart(2, "0");
          const text = `<div class="feat-text"><span class="num">${num}</span><h3>${h}</h3><p class="desc">${d}</p>${points(p.points, "ui.keypoints")}${skills(p.skills)}</div>`;
          if (p.strip) return `<article class="project wide reveal">${text}${strip(p.media, h)}</article>`;
          return `<article class="project feat ${i % 2 ? "reverse" : ""} reveal"><div class="feat-media">${collage(p.media, `${t("ui.project")} ${num}`)}</div>${text}</article>`;
        }).join("")}</div>` : "";

    if (item.media) {
      return `<article class="entry feat ${n % 2 ? "reverse" : ""} ${item.highlight ? "highlight" : ""} reveal">
          <div class="feat-media">${collage(item.media, item.org.split(" — ")[0], item.link)}</div>
          <div class="feat-text">${head}${points(item.points, "ui.missions")}${skills(item.skills)}</div>
        </article>${projects}`;
    }
    if (item.projects) {
      return `<article class="entry solo ${item.highlight ? "highlight" : ""} reveal"><div class="feat-text">${head}${points(item.points, "ui.missions")}${skills(item.skills)}</div></article>${projects}`;
    }
    return null; // expérience courte : affichée dans la grille de cartes
  }

  /* ---------- Construction de la page ---------- */
  function render() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    $$(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));

    const words = t("marquee").split("|").map((w) => `<span>${w}</span><i>✦</i>`).join("");
    $("#marquee").innerHTML = words.repeat(4);

    $("#chips").innerHTML = pick(CHIPS).map((c) => `<span>${c}</span>`).join("");
    $("#interests").innerHTML = INTERESTS.map((it) => {
      const [h, p] = pick(it);
      return `<div class="interest reveal"><span class="ic"><svg viewBox="0 0 24 24">${ICONS[it.icon]}</svg></span><div><h3>${h}</h3><p>${p}</p></div></div>`;
    }).join("");

    $("#steps").innerHTML = EXPLORE.map((e) => {
      const [h, p] = pick(e);
      return `<a href="#${e.view}" class="step reveal"><span class="num">${e.num}</span><h3>${h}</h3><p>${p}</p><span class="arrow">→</span></a>`;
    }).join("");

    $$(".entries").forEach((box) => {
      const items = SECTIONS[box.dataset.section];
      let n = 0; const big = [], small = [];
      items.forEach((it) => { const html = entry(it, n); if (html) { big.push(html); n++; } else small.push(it); });
      const cards = small.length ? `<div class="cards">${small.map((it) => `<article class="card reveal">
          <div class="meta"><span class="date">${pick(it.date)}</span>${logos(it.logos)}</div>
          <p class="org">${it.org}</p><h3>${pick(it.title)}</h3><p class="desc">${pick(it.text)}</p>${skills(it.skills)}</article>`).join("")}</div>` : "";
      box.innerHTML = big.join("") + cards;
    });

    $("#lang-table").innerHTML = pick(LANGUAGES).map(([l, d, w]) => `<div class="row"><b>${l}</b><span>${d}</span><span class="bar"><i style="--w:${w / 100}"></i></span></div>`).join("");
    $("#skills-table").innerHTML = pick(SKILLS).map(([h, list]) => `<div class="col"><p class="col-head">${h}</p><ul>${list.map((s) => `<li>${s}</li>`).join("")}</ul></div>`).join("");

    $("#stats").innerHTML = STATS.map((s) => `<div class="stat reveal"><span class="n" data-to="${s.value}" data-suffix="${s.suffix}">0</span><p>${pick(s)}</p></div>`).join("");
    const rs = pick(REASONS);
    $("#reasons").innerHTML = rs.map(([h, p], i) => `<div class="reason reveal ${i === rs.length - 1 ? "featured" : ""}"><span class="num">${String(i + 1).padStart(2, "0")}</span><h3>${h}</h3><p>${p}</p></div>`).join("");

    $$(".tile video").forEach((v) => vio.observe(v));
    $$(".reveal").forEach((el) => io.observe(el));
    $$(".stat .n").forEach((el) => cio.observe(el));
  }

  /* ---------- Animations à l'apparition ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  const vio = new IntersectionObserver((es) => es.forEach((e) => { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: 0.3 });
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.to, suf = el.dataset.suffix || "", t0 = performance.now();
    const step = (now) => { const k = Math.min((now - t0) / 1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.5 });

  /* ---------- Menu : couleur, rubrique en cours, progression ---------- */
  const header = $("#header"), links = $$(".main-nav a");
  const sections = links.map((a) => $(a.getAttribute("href")));
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    header.classList.toggle("scrolled", y > 40);
    $("#to-top").classList.toggle("show", y > innerHeight);
    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === current));
    // le menu prend la couleur de la bande sur laquelle il se trouve
    const band = document.elementsFromPoint(innerWidth / 2, 40).map((el) => el.closest(".band, .marquee")).find(Boolean);
    header.classList.toggle("on-dark", !!band && (band.classList.contains("dark") || band.classList.contains("marquee")));
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  /* ---------- Menu téléphone ---------- */
  $("#burger").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  links.forEach((a) => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

  /* ---------- Langue ---------- */
  $$(".lang-switch button").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang; localStorage.setItem("lang", lang); render(); onScroll();
  }));

  /* ---------- Visionneuse ---------- */
  const lb = $("#lightbox"), lbm = $(".lb-media");
  document.addEventListener("click", (e) => {
    const f = e.target.closest(".tile"); if (!f) return;
    lbm.innerHTML = f.dataset.video ? `<video src="${f.dataset.video}" controls autoplay playsinline></video>` : `<img src="${f.dataset.img}" alt="">`;
    lb.classList.add("open");
  });
  const closeLb = () => { lb.classList.remove("open"); lbm.innerHTML = ""; };
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-close")) closeLb(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  render();
  onScroll();
  requestAnimationFrame(() => document.body.classList.add("ready"));
})();
