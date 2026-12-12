(function () {
  var config = window.TRENTE || {};

  // Date limite
  if (config.dateLimite) {
    document.querySelectorAll("[data-deadline]").forEach(function (el) {
      el.textContent = config.dateLimite;
    });
  }

  // Google Form intégré
  var url = (config.formUrl || "").trim();
  if (!url) return;

  if (url.indexOf("embedded=true") === -1) {
    url += (url.indexOf("?") === -1 ? "?" : "&") + "embedded=true";
  }

  var conteneur = document.querySelector("[data-form]");
  var attente = document.querySelector("[data-form-placeholder]");
  var secours = document.querySelector("[data-form-fallback]");
  var lien = document.querySelector("[data-form-link]");

  var iframe = document.createElement("iframe");
  iframe.src = url;
  iframe.title = "Formulaire de réponse à l'invitation";
  iframe.loading = "lazy";
  iframe.setAttribute("allowfullscreen", "");

  if (attente) attente.remove();
  conteneur.appendChild(iframe);

  if (lien && secours) {
    lien.href = url.replace(/[?&]embedded=true/, "");
    secours.hidden = false;
  }
})();
