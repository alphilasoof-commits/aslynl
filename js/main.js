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

  // Contactformulier: verstuurt via Web3Forms (formulier "asly.nl contactformulier",
  // account al.philasoof@gmail.com). De access key is openbaar bedoeld.
  var form = document.getElementById("contact-form");
  if (form) {
    var ENDPOINT = "https://api.web3forms.com/submit";
    var ACCESS_KEY = "439ea292-188c-46dd-9bf4-33f1d37ef182";
    var status = document.getElementById("form-status");
    var button = form.querySelector('button[type="submit"]');

    function toon(tekst, fout) {
      if (!status) return;
      status.innerHTML = tekst;
      status.classList.add("visible");
      status.classList.toggle("error", !!fout);
      status.focus();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      // Honeypot: echte bezoekers zien dit veld niet
      var hp = form.querySelector('[name="botcheck"]');
      if (hp && hp.value) return;

      var naam = form.querySelector("#naam").value.trim();
      var pakketEl = form.querySelector("#pakket");
      var data = {
        naam: naam,
        bedrijf: form.querySelector("#bedrijf").value.trim(),
        email: form.querySelector("#email").value.trim(),
        telefoon: form.querySelector("#telefoon").value.trim(),
        pakket: pakketEl.options[pakketEl.selectedIndex].text,
        bericht: form.querySelector("#bericht").value.trim(),
        access_key: ACCESS_KEY,
        subject: "Nieuwe aanvraag via asly.nl: " + naam,
        from_name: "asly.nl contactformulier",
        replyto: form.querySelector("#email").value.trim()
      };

      if (button) { button.disabled = true; button.textContent = "Bezig met versturen…"; }

      // Geen antwoord binnen 15 s: afbreken en alternatief tonen
      var ctrl = ("AbortController" in window) ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 15000) : null;

      fetch(ENDPOINT, {
        signal: ctrl ? ctrl.signal : undefined,
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (res.ok && String(res.j.success) === "true") {
            toon("Bedankt " + naam.replace(/[<>&"]/g, "") + "! Je aanvraag is verstuurd. Je hoort binnen één werkdag van me, meestal sneller.");
            form.reset();
          } else {
            throw new Error("niet verstuurd");
          }
        })
        .catch(function () {
          toon('Het versturen is helaas niet gelukt. Mail je bericht naar <a href="mailto:info@asly.nl">info@asly.nl</a> of app naar <a href="https://wa.me/31639293727">06 39 29 37 27</a>.', true);
        })
        .then(function () {
          if (timer) clearTimeout(timer);
          if (button) { button.disabled = false; button.textContent = "Verstuur aanvraag"; }
        });
    });
  }
})();
