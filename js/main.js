/* =========================================================
   Logique du site : remplissage du contenu + animations
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (t = "") => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- 0. Images manquantes ----------
   Pas de onerror="" dans le HTML (bloqué par la politique de sécurité CSP) :
   chaque image indique dans data-fallback quoi faire si elle ne charge pas. */
const imgFallback = img => {
  const mode = img.dataset.fallback;
  if (mode === "remove") img.remove();
  else if (mode === "hide") img.style.display = "none";
  else if (mode === "hero") { img.style.display = "none"; img.nextElementSibling.style.display = "grid"; }
  else if (mode === "about") img.parentElement.classList.add("no-photo");
};
document.addEventListener("error", e => { if (e.target.dataset?.fallback) imgFallback(e.target); }, true);
// Images déjà en erreur avant le chargement de ce script
$$("img[data-fallback]").forEach(img => { if (img.complete && !img.naturalWidth) imgFallback(img); });

/* ---------- 1. Infos générales ---------- */
const waLink = (msg = SITE.whatsappMessage) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
const binds = {
  "nom": SITE.nom,
  "initiales": `<${SITE.initiales}/>`,
  "initiales-courtes": SITE.initiales,
  "role-principal": SITE.roles[0],
  "accroche": SITE.accroche,
  "bio": SITE.bio,
  "ville": SITE.ville,
  "email": SITE.email,
  "whatsapp-affiche": SITE.whatsappAffiche
};
$$("[data-bind]").forEach(el => { const v = binds[el.dataset.bind]; if (v !== undefined) el.textContent = v; });
$$('[data-bind-href="whatsapp-link"]').forEach(a => (a.href = waLink()));
$$('[data-bind-href="mailto"]').forEach(a => (a.href = `mailto:${SITE.email}`));
$$("[data-bind-alt]").forEach(img => (img.alt = `Photo de ${SITE.nom}`));
$("#year").textContent = new Date().getFullYear();
$$(".counter").forEach(c => (c.dataset.target = SITE.stats[c.dataset.stat] || 0));
const cvBtn = $("#cv-btn");
if (SITE.cv) cvBtn.href = SITE.cv; else cvBtn.remove(); // pas de CV = pas de lien cassé
$("#socials").innerHTML = SITE.socials.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.nom)}</a>`).join("");

/* ---------- 2. Services ---------- */
$("#services-list").innerHTML = SERVICES.map((s, i) => `
  <article class="service-card reveal" style="transition-delay:${i * 100}ms">
    <span class="service-icon" aria-hidden="true">${esc(s.icone)}</span>
    <h3>${esc(s.titre)}</h3>
    <p>${esc(s.texte)}</p>
    <div class="service-meta"><strong>${esc(s.prix)}</strong><span>⏱ ${esc(s.delai)}</span></div>
  </article>`).join("");

/* ---------- 3. Projets + filtres ---------- */
const categories = ["Tous", ...new Set(PROJETS.map(p => p.categorie))];
$("#filters").innerHTML = categories.map((c, i) =>
  `<button type="button" class="filter-btn${i === 0 ? " active" : ""}" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");

$("#projects-list").innerHTML = PROJETS.map((p, i) => `
  <article class="project-card reveal" data-cat="${esc(p.categorie)}" data-index="${i}" tabindex="0" role="button" aria-label="Voir le projet ${esc(p.titre)}" style="transition-delay:${(i % 3) * 100}ms">
    <div class="project-thumb">
      <div class="thumb-fallback">${esc(p.titre)}</div>
      <img src="${esc(p.image)}" alt="Aperçu du projet ${esc(p.titre)}" loading="lazy" data-fallback="remove" />
      <div class="overlay">Voir le projet →</div>
    </div>
    <div class="project-body">
      <span class="project-cat">${esc(p.categorie)}</span>
      <h3>${esc(p.titre)}</h3>
      <p>${esc(p.resume)}</p>
      <div class="tags">${p.technos.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    </div>
  </article>`).join("");

$("#filters").addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn"); if (!btn) return;
  $$(".filter-btn").forEach(b => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", b === btn); });
  $$(".project-card").forEach(card => {
    const show = btn.dataset.cat === "Tous" || card.dataset.cat === btn.dataset.cat;
    card.classList.toggle("hide", !show);
  });
});

// Effet 3D au survol des cartes projets (ordinateur uniquement)
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
  $$(".project-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

// Fenêtre de détail d'un projet
const projectModal = $("#project-modal");
const openProject = i => {
  const p = PROJETS[i];
  $("#project-detail").innerHTML = `
    <span class="project-cat">${esc(p.categorie)}</span>
    <h3>${esc(p.titre)}</h3>
    <img class="detail-img" src="${esc(p.image)}" alt="" data-fallback="hide" />
    <div class="detail-block"><strong>Contexte</strong>${esc(p.contexte)}</div>
    <div class="detail-block"><strong>Mon rôle</strong>${esc(p.role)}</div>
    <div class="detail-block"><strong>Résultat</strong>${esc(p.resultat)}</div>
    <div class="tags">${p.technos.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    <div class="detail-links">
      ${p.lien && p.lien !== "#" ? `<a class="btn" href="${esc(p.lien)}" target="_blank" rel="noopener">Voir le site</a>` : ""}
      ${p.code && p.code !== "#" ? `<a class="btn btn-ghost" href="${esc(p.code)}" target="_blank" rel="noopener">Voir le code</a>` : ""}
    </div>`;
  projectModal.showModal();
};
$("#projects-list").addEventListener("click", e => { const c = e.target.closest(".project-card"); if (c) openProject(c.dataset.index); });
$("#projects-list").addEventListener("keydown", e => {
  const c = e.target.closest(".project-card");
  if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProject(c.dataset.index); }
});

/* ---------- 4. Témoignages (carrousel) ---------- */
const track = $("#testimonials-track"), dots = $("#dots");
track.innerHTML = TEMOIGNAGES.map(t => `
  <div class="testimonial">
    <div class="testimonial-inner">
      <div class="testimonial-stars" role="img" aria-label="Note : ${t.note} sur 5">${"★".repeat(t.note)}${"☆".repeat(5 - t.note)}</div>
      <p class="testimonial-text">${esc(t.texte)}</p>
      <div class="testimonial-author">
        <div class="avatar">${esc(t.nom.charAt(0))}</div>
        <div><strong>${esc(t.nom)}</strong><small>${esc(t.activite)}${t.projet ? " · " + esc(t.projet) : ""}</small></div>
      </div>
    </div>
  </div>`).join("");
dots.innerHTML = TEMOIGNAGES.map((_, i) => `<button aria-label="Témoignage ${i + 1}"></button>`).join("");

let slide = 0, timer;
const carousel = $(".carousel");
if (!TEMOIGNAGES.length) carousel.hidden = true;                    // pas encore d'avis : seul le bouton reste
if (TEMOIGNAGES.length < 2) $(".carousel-controls").hidden = true; // rien à faire défiler
const goTo = i => {
  if (!TEMOIGNAGES.length) return;
  slide = (i + TEMOIGNAGES.length) % TEMOIGNAGES.length;
  track.style.transform = `translateX(-${slide * 100}%)`;
  $$("button", dots).forEach((d, k) => { d.classList.toggle("active", k === slide); d.setAttribute("aria-current", k === slide); });
  $$(".testimonial", track).forEach((t, k) => t.setAttribute("aria-hidden", k !== slide));
};
const stop = () => clearInterval(timer);
const autoplay = () => { stop(); if (reduceMotion || TEMOIGNAGES.length < 2) return; timer = setInterval(() => goTo(slide + 1), 6000); };
// Pause quand la souris ou le clavier est sur le carrousel, ou quand l'onglet est caché
carousel.addEventListener("mouseenter", stop);
carousel.addEventListener("mouseleave", autoplay);
carousel.addEventListener("focusin", stop);
carousel.addEventListener("focusout", autoplay);
document.addEventListener("visibilitychange", () => (document.hidden ? stop() : autoplay()));
$("#prev").onclick = () => { goTo(slide - 1); autoplay(); };
$("#next").onclick = () => { goTo(slide + 1); autoplay(); };
dots.addEventListener("click", e => { const i = $$("button", dots).indexOf(e.target); if (i >= 0) { goTo(i); autoplay(); } });
// Glisser du doigt sur mobile
let startX = 0;
track.addEventListener("touchstart", e => (startX = e.touches[0].clientX), { passive: true });
track.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 50) { goTo(slide + (dx < 0 ? 1 : -1)); autoplay(); } });
goTo(0); autoplay();

/* ---------- 5. Compétences ---------- */
$("#skills-list").innerHTML = COMPETENCES.map(c => `
  <div class="reveal">
    <div class="skill-top"><span>${esc(c.nom)}</span><span>${c.niveau}%</span></div>
    <div class="skill-bar"><div class="skill-fill" data-level="${c.niveau}"></div></div>
  </div>`).join("");

/* ---------- 6. Animations au défilement ---------- */
const animateCounter = el => {
  const target = +el.dataset.target;
  if (reduceMotion) { el.textContent = target; return; }
  const start = performance.now(), dur = 1600;
  const step = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("visible");
    // Le décalage sert à l'apparition seulement : on l'enlève ensuite pour que le survol reste instantané
    if (el.style.transitionDelay) setTimeout(() => (el.style.transitionDelay = ""), 1000);
    $$(".counter", el).forEach(animateCounter);
    $$(".skill-fill", el).forEach(f => (f.style.width = f.dataset.level + "%"));
    io.unobserve(el);
  });
}, { threshold: 0.15 });
$$(".reveal").forEach(el => io.observe(el));

/* ---------- 7. Effet machine à écrire ---------- */
const tw = $(".typewriter");
if (reduceMotion) { tw.textContent = SITE.roles[0]; }
else {
  let r = 0, c = 0, deleting = false;
  const type = () => {
    const word = SITE.roles[r];
    c += deleting ? -1 : 1;
    tw.textContent = word.slice(0, c);
    let delay = deleting ? 40 : 85;
    if (!deleting && c === word.length) { deleting = true; delay = 1800; }
    else if (deleting && c === 0) { deleting = false; r = (r + 1) % SITE.roles.length; delay = 400; }
    setTimeout(type, delay);
  };
  type();
}

/* ---------- 8. En-tête, menu mobile, barre de progression ---------- */
const header = $(".header"), progress = $(".scroll-progress");
const sections = $$("main section[id]"), navLinks = $$(".nav-links a[href^='#']");
const onScroll = () => {
  header.classList.toggle("scrolled", scrollY > 30);
  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  let current = "";
  sections.forEach(s => { if (scrollY >= s.offsetTop - 140) current = s.id; });
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll(); // état correct même si la page est rechargée au milieu

const toggle = $(".nav-toggle"), menu = $(".nav-links");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
const closeMenu = () => { menu.classList.remove("open"); toggle.setAttribute("aria-expanded", false); };
navLinks.forEach(a => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
document.addEventListener("click", e => { if (!e.target.closest(".nav")) closeMenu(); });

/* ---------- 9. Fenêtres ---------- */
$$(".modal").forEach(m => {
  $(".modal-close", m).onclick = () => m.close();
  // Fermer seulement si on clique vraiment à l'extérieur (pas dans la marge intérieure)
  m.addEventListener("click", e => {
    if (e.target !== m) return;
    const r = m.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) m.close();
  });
});
$("#open-review").onclick = () => $("#review-modal").showModal();

/* ---------- 10. Formulaires ----------
   Si une adresse Formspree est configurée dans data.js, le message
   est envoyé par email. Sinon, WhatsApp s'ouvre avec le message prêt. */
const sendForm = async (form, endpoint, whatsappText, okMsg) => {
  const status = $(".form-status", form), btn = $("button[type=submit]", form);
  status.classList.remove("error");
  const data = new FormData(form);
  if (data.get("_gotcha")) return; // anti-spam
  if (endpoint) {
    status.textContent = "Envoi en cours…"; btn.disabled = true;
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      status.textContent = okMsg; form.reset();
    } catch {
      status.classList.add("error");
      status.textContent = "Oups, l'envoi a échoué. Réessayez ou écrivez-moi sur WhatsApp.";
    } finally { btn.disabled = false; }
  } else {
    window.open(waLink(whatsappText(data)), "_blank", "noopener");
    status.textContent = okMsg; form.reset();
  }
};

$("#contact-form").addEventListener("submit", e => {
  e.preventDefault();
  sendForm(e.target, SITE.formspreeContact,
    d => `Bonjour, je suis ${d.get("nom")} (${d.get("telephone")}${d.get("email") ? " · " + d.get("email") : ""}).\nProjet : ${d.get("projet")}\n${d.get("message")}`,
    "Merci ! Je vous réponds très vite.");
});

$("#review-form").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  sendForm(form, SITE.formspreeTemoignage,
    d => `NOUVEAU TÉMOIGNAGE\nNom : ${d.get("nom")}\nActivité : ${d.get("activite")}\nProjet : ${d.get("projet")}\nNote : ${d.get("note")}/5\nAvis : ${d.get("texte")}`,
    "Merci pour votre avis ! Il sera publié après validation.")
    .then(() => { if (!$(".form-status", form).classList.contains("error")) setTimeout(() => form.closest("dialog").close(), 2500); });
});
