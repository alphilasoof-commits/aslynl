// ASLY Webdesign — gedeelde interactie (bewust minimaal gehouden voor snelheid)

(function () {
  // Mobiel menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Reveal bij scrollen
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("in");
    });
  }

  // Jaartal in footer
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Contactformulier — front-end demo.
  // Koppel in productie een formulier-service (bijv. Formspree of eigen
  // mail-endpoint) via het action-attribuut en verwijder deze handler.
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("form-status");
      var name = form.querySelector("#naam");
      if (status) {
        status.textContent =
          "Bedankt " + (name && name.value ? name.value : "") +
          "! Je aanvraag is verstuurd. Je hoort binnen één werkdag van me — meestal sneller.";
        status.classList.add("visible");
        status.focus();
      }
      form.reset();
    });
  }
})();
