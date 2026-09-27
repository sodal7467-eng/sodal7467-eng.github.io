/* Remplit la page Mentions légales à partir de js/data.js */
// Les infos viennent de js/data.js : une seule source à modifier
const infos = { "nom": SITE.nom, "ville": SITE.ville, "email": SITE.email, "whatsapp-affiche": SITE.whatsappAffiche, "hebergeur": SITE.hebergeur };
document.querySelectorAll("[data-bind]").forEach(el => { el.textContent = infos[el.dataset.bind] || ""; });
document.querySelectorAll('[data-bind-href="mailto"]').forEach(a => (a.href = "mailto:" + SITE.email));
