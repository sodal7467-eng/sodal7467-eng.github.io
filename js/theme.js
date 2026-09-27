/* =========================================================
   Thème clair / sombre
   Chargé dans le <head> (avant l'affichage) pour éviter un flash
   de la mauvaise couleur. Choix du visiteur gardé dans le navigateur ;
   sinon on suit le réglage de son téléphone / ordinateur.
   ========================================================= */
(() => {
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: light)");
  const lire = () => { try { return localStorage.getItem("theme"); } catch { return null; } };
  const ecrire = v => { try { localStorage.setItem("theme", v); } catch {} };

  const appliquer = theme => {
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? "#f7f5f2" : "#0d1224";
    const btn = document.querySelector(".theme-toggle");
    if (btn) {
      const versClair = theme === "dark";
      btn.setAttribute("aria-label", versClair ? "Passer en mode clair" : "Passer en mode sombre");
      btn.title = btn.getAttribute("aria-label");
    }
  };

  appliquer(lire() || (media.matches ? "light" : "dark"));

  // L'appareil change de mode (ex. le soir) : on suit, sauf si le visiteur a choisi
  media.addEventListener("change", e => { if (!lire()) appliquer(e.matches ? "light" : "dark"); });

  document.addEventListener("DOMContentLoaded", () => {
    appliquer(root.dataset.theme);
    const btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const nouveau = root.dataset.theme === "light" ? "dark" : "light";
      ecrire(nouveau);
      appliquer(nouveau);
    });
  });
})();
