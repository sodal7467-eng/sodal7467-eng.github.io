/* =========================================================
   Thème clair / sombre
   Chargé dans le <head> (avant l'affichage) pour éviter un flash
   de la mauvaise couleur. Sombre par défaut ; le choix du visiteur
   (bouton ☀️/🌙) est gardé dans son navigateur.
   ========================================================= */
(() => {
  const root = document.documentElement;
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

  appliquer(lire() || "dark");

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
