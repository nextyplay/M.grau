(function () {
  "use strict";

  var cfg = window.MGRAU_CONFIG;
  var digits = /^\d{2}$/.test(cfg.ddd) ? "55" + cfg.ddd + cfg.phone : "";

  function waLink(text) {
    if (!digits) return "#contato";
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(text);
  }

  // Botões de WhatsApp
  document.querySelectorAll("[data-whatsapp]").forEach(function (a) {
    a.setAttribute("href", waLink(cfg.greeting));
    if (digits) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    }
  });

  // Instagram
  var ig = document.getElementById("igLink");
  if (ig && /^[A-Za-z0-9._]{1,30}$/.test(cfg.instagram)) {
    ig.setAttribute("href", "https://www.instagram.com/" + cfg.instagram + "/");
  }

  var phone = document.getElementById("phoneText");
  if (phone) phone.textContent = cfg.phoneDisplay;

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Menu mobile
  var btn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Formulário -> mensagem pronta no WhatsApp (nada é enviado a servidor)
  var form = document.getElementById("contactForm");
  var err = document.getElementById("formError");

  function clean(value, max) {
    return String(value || "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, max);
  }

  function showError(message) {
    err.textContent = message;
    err.hidden = false;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      err.hidden = true;

      var nome = clean(form.nome.value, 60);
      var evento = clean(form.evento.value, 40);
      var data = clean(form.data.value, 30);
      var msg = clean(form.msg.value, 300);

      if (!nome) return showError("Informe seu nome.");
      if (!evento) return showError("Escolha o tipo de evento.");
      if (!digits) {
        return showError("O número de WhatsApp ainda não foi configurado neste site.");
      }

      var text = "Olá, M.GRAU! Meu nome é " + nome + ". Gostaria de um orçamento para: " + evento + ".";
      if (data) text += " Data prevista: " + data + ".";
      if (msg) text += " " + msg;

      window.open(waLink(text), "_blank", "noopener,noreferrer");
    });
  }
})();
