/* TS&P — Sitio web institucional · JS compartido
   Centraliza datos de contacto y redes sociales (objeto SITE), inyecta header/footer,
   hidrata enlaces de contacto en todas las páginas, íconos SVG, menú móvil,
   animaciones de entrada y formulario de cotización (WhatsApp / Correo / Endpoint). */

(function () {
  "use strict";

  /* ---------- Configuración centralizada (editar aquí una sola vez) ---------- */
  var SITE = {
    brand: "TS&P Total Security & Protection",
    phone: "02 2 558 424",
    phoneHref: "+59322558424",
    whatsapp: "098 339 3462",
    whatsappNumber: "593983393462",
    email: "info@tspseguridadprivada.com",
    privacyEmail: "info@tspseguridadprivada.com",
    address: "Reina Victoria y Av. Colón, esquina. Edif. Banco de Guayaquil, Of. 1003",
    city: "Quito, Ecuador",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Edificio Banco de Guayaquil Reina Victoria y Av. Colón Quito"),
    hours: "Atención 24/7 · Oficina: lunes a viernes",
    /* Cuando dispongan de un backend o servicio de formularios (Formspree, Web3Forms, PHP),
       colocar la URL aquí para enviar solicitudes de cotización directo por correo sin abrir el cliente mailto:. */
    formEndpoint: "",
    /* Completar las URLs oficiales cuando Gerencia las confirme; los enlaces vacíos no se muestran. */
    socials: [
      { id: "facebook", label: "Facebook", url: "" },
      { id: "instagram", label: "Instagram", url: "" },
      { id: "linkedin", label: "LinkedIn", url: "" },
      { id: "tiktok", label: "TikTok", url: "" },
      { id: "youtube", label: "YouTube", url: "" },
      { id: "x", label: "X", url: "" }
    ]
  };
  var WA_BASE = "https://wa.me/" + SITE.whatsappNumber;

  /* ---------- Íconos (trazo, 24x24) ---------- */
  var ICONS = {
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z"/>',
    "shield-check": '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.5c2.5 0 4.5 1.8 4.5 4.5"/>',
    activity: '<path d="M3 12h4l2.5-7 4 14 2.5-7H21"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    bank: '<path d="M3 9l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11l2-8H6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    heart: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 6-8 11-8 11z"/>',
    hardhat: '<path d="M3 17h18M5 17a7 7 0 0114 0M12 6v5"/>',
    factory: '<path d="M3 21V11l6 4V11l6 4V7h4v14H3z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    "chevron-right": '<path d="M9 6l6 6-6 6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 000-6H9a3 3 0 010-6h7"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    car: '<path d="M4 16v-4l2-5h12l2 5v4M4 16h16M4 16v2h3v-2M17 16v2h3v-2"/><circle cx="8" cy="13" r=".8"/><circle cx="16" cy="13" r=".8"/>',
    camera: '<path d="M3 8h12v8H3zM15 11l6-3v8l-6-3"/>',
    graduation: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',
    whatsapp: '<path d="M3 21l1.6-4.8A9 9 0 1112 21a9 9 0 01-4.2-1L3 21z"/><path d="M9 8.5c0 3.3 2.7 6 6 6l1.2-1.6-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 8.5z"/>',
    facebook: '<path d="M15 3h-3a4 4 0 00-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 011-1h2V3z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    linkedin: '<path d="M16 8a5 5 0 015 5v7h-4v-7a1.5 1.5 0 00-3 0v7h-4v-7a5 5 0 016-5z"/><rect x="3" y="9" width="4" height="11"/><circle cx="5" cy="5" r="2"/>',
    tiktok: '<path d="M14 3v11a4 4 0 11-3-3.87V6.5"/><path d="M14 3a5 5 0 005 5"/>',
    youtube: '<rect x="2.5" y="6" width="19" height="12" rx="3"/><path d="M10 9.5l5 2.5-5 2.5v-5z"/>',
    x: '<path d="M4 4l16 16M20 4L4 20"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
    radio: '<circle cx="12" cy="12" r="2"/><path d="M7.5 7.5a6 6 0 000 9M16.5 7.5a6 6 0 010 9M4.5 4.5a10 10 0 000 15M19.5 4.5a10 10 0 010 15"/>'
  };

  function svg(name, extra) {
    var body = ICONS[name] || ICONS.shield;
    return '<svg class="icon' + (extra ? " " + extra : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + body + "</svg>";
  }

  function renderSocials(cls) {
    var activeSocials = (SITE.socials || []).filter(function (s) {
      return s && typeof s.url === "string" && s.url.trim().length > 0;
    });
    if (!activeSocials.length) return "";
    return '<div class="' + cls + '" aria-label="Redes sociales">' +
      activeSocials.map(function (s) {
        return '<a href="' + s.url.trim() + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.label + '" title="' + s.label + '">' + svg(s.id) + "</a>";
      }).join("") +
      "</div>";
  }

  var BRAND_MARK =
    '<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">' +
    '<path d="M24 3l17 6v13c0 11-7.5 19-17 23C14.5 41 7 33 7 22V9z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M15 17.5h18M24 17.5V34" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/></svg>';

  var inPages = /\/pages\/|\\pages\\/.test(window.location.pathname) || window.location.href.indexOf("/pages/") !== -1 || window.location.href.indexOf("\\pages\\") !== -1;
  var pfx = inPages ? "" : "pages/";

  function brand() {
    return '<a class="brand" href="' + pfx + 'index.html" aria-label="TS&P — Inicio">' + BRAND_MARK +
      '<span class="brand-text"><strong>TS<span>&amp;</span>P</strong><small>Total Security &amp; Protection</small></span></a>';
  }

  /* ---------- Header ---------- */
  var page = document.body.getAttribute("data-page") || "";
  function active(key) { return page === key ? " active" : ""; }

  var topbarSocials = renderSocials("topbar-socials");
  var footerSocials = renderSocials("social-links");

  var headerHTML =
    '<div class="topbar"><div class="container">' +
      '<ul>' +
        '<li>' + svg("phone") + '<a href="tel:' + SITE.phoneHref + '">' + SITE.phone + '</a></li>' +
        '<li>' + svg("whatsapp") + '<a href="' + WA_BASE + '" target="_blank" rel="noopener noreferrer">' + SITE.whatsapp + '</a></li>' +
        '<li class="hide-md">' + svg("mail") + '<a href="mailto:' + SITE.email + '">' + SITE.email + '</a></li>' +
      '</ul>' +
      '<div class="topbar-right hide-md">' +
        '<ul><li>' + svg("clock") + SITE.hours + '</li></ul>' +
        topbarSocials +
      '</div>' +
    '</div></div>' +
    '<header class="site-header"><div class="container">' + brand() +
      '<button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav">' + svg("menu") + '</button>' +
      '<nav class="nav" id="nav" aria-label="Principal"><ul>' +
        '<li><a class="nav-link' + active("inicio") + '" href="' + pfx + 'index.html">Inicio</a></li>' +
        '<li><a class="nav-link' + active("nosotros") + '" href="' + pfx + 'nosotros.html">Nosotros</a></li>' +
        '<li class="has-sub"><a class="nav-link' + active("servicios") + '" href="' + pfx + 'servicios.html">Servicios ' + svg("chevron") + '</a>' +
          '<div class="submenu">' +
            '<a href="' + pfx + 'servicio-guardias.html">' + svg("shield-check") + 'Guardias de seguridad</a>' +
            '<a href="' + pfx + 'servicio-escolta.html">' + svg("user") + 'Escolta y protección personal</a>' +
            '<a href="' + pfx + 'servicio-poligrafo.html">' + svg("activity") + 'Evaluación de confianza (polígrafo)</a>' +
            '<a href="' + pfx + 'servicio-investigacion.html">' + svg("search") + 'Investigaciones privadas</a>' +
          '</div></li>' +
        '<li><a class="nav-link' + active("sectores") + '" href="' + pfx + 'sectores.html">Sectores</a></li>' +
        '<li><a class="nav-link' + active("casos") + '" href="' + pfx + 'casos.html">Casos y testimonios</a></li>' +
      '</ul>' +
      '<a class="btn btn-primary btn-sm" href="' + WA_BASE + '?text=' + encodeURIComponent("Hola TS&P, quisiera solicitar una cotización.") + '" target="_blank" rel="noopener noreferrer">' + svg("whatsapp") + 'Cotizar</a>' +
      '</nav></div></header>';

  /* ---------- Footer ---------- */
  var footerHTML =
    '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
        '<div>' + brand() +
          '<p style="max-width:26em;font-size:.92rem">Con una sólida trayectoria en seguridad e investigaciones, velamos por tu tranquilidad, la de tu familia y la de tu empresa.</p>' +
          footerSocials +
        '</div>' +
        '<div><h4>Servicios</h4><ul>' +
          '<li><a href="' + pfx + 'servicio-guardias.html">Guardias de seguridad</a></li>' +
          '<li><a href="' + pfx + 'servicio-escolta.html">Escolta y protección personal</a></li>' +
          '<li><a href="' + pfx + 'servicio-poligrafo.html">Evaluación de confianza</a></li>' +
          '<li><a href="' + pfx + 'servicio-investigacion.html">Investigaciones privadas</a></li>' +
        '</ul></div>' +
        '<div><h4>Empresa</h4><ul>' +
          '<li><a href="' + pfx + 'nosotros.html">Nosotros</a></li>' +
          '<li><a href="' + pfx + 'sectores.html">Sectores que protegemos</a></li>' +
          '<li><a href="' + pfx + 'casos.html">Casos y testimonios</a></li>' +
          '<li><a href="' + pfx + 'index.html#cotizar">Solicitar cotización</a></li>' +
          '<li><a href="' + pfx + 'politica-privacidad.html">Política de privacidad</a></li>' +
        '</ul></div>' +
        '<div><h4>Contacto</h4><ul class="contact-mini">' +
          '<li>' + svg("pin") + '<a href="' + SITE.mapsUrl + '" target="_blank" rel="noopener noreferrer">' + SITE.address + '<br>' + SITE.city + '</a></li>' +
          '<li>' + svg("phone") + '<a href="tel:' + SITE.phoneHref + '">' + SITE.phone + '</a></li>' +
          '<li>' + svg("whatsapp") + '<a href="' + WA_BASE + '" target="_blank" rel="noopener noreferrer">' + SITE.whatsapp + '</a></li>' +
          '<li>' + svg("mail") + '<a href="mailto:' + SITE.email + '">' + SITE.email + '</a></li>' +
        '</ul></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>© <span id="year"></span> TS&amp;P Total Security &amp; Protection. Todos los derechos reservados.</span>' +
      '<div class="footer-legal"><a href="' + pfx + 'politica-privacidad.html">Política de privacidad (LOPDP)</a><span>·</span><span>' + SITE.city + '</span></div></div>' +
    '</div></footer>' +
    '<a class="wa-float" href="' + WA_BASE + '?text=' + encodeURIComponent("Hola TS&P, necesito información sobre sus servicios.") + '" target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp">' + svg("whatsapp") + '<span>Escríbenos</span></a>';

  var hSlot = document.getElementById("site-header");
  var fSlot = document.getElementById("site-footer");
  if (hSlot) hSlot.outerHTML = headerHTML;
  if (fSlot) fSlot.outerHTML = footerHTML;

  /* ---------- Header inteligente (sticky: oculta al bajar, reaparece al subir) ---------- */
  var siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    var lastY = window.scrollY || 0;
    var ticking = false;
    var updateHeader = function () {
      var y = window.scrollY || 0;
      var delta = y - lastY;
      var navEl = document.getElementById("nav");
      var menuOpen = navEl && navEl.classList.contains("open");
      var interacting = siteHeader.matches(":hover") || siteHeader.contains(document.activeElement);

      siteHeader.classList.toggle("is-scrolled", y > 36);

      if (y <= 120 || menuOpen || interacting) {
        siteHeader.classList.remove("is-hidden");
      } else if (delta > 8) {
        siteHeader.classList.add("is-hidden");
      } else if (delta < -6) {
        siteHeader.classList.remove("is-hidden");
      }

      lastY = y < 0 ? 0 : y;
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });
    updateHeader();
  }

  /* ---------- Hidratar enlaces y textos de contacto centralizados ---------- */
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var type = el.getAttribute("data-contact");
    var waText = el.getAttribute("data-wa-text");
    if (type === "phone") {
      el.setAttribute("href", "tel:" + SITE.phoneHref);
    } else if (type === "whatsapp") {
      el.setAttribute("href", waText ? WA_BASE + "?text=" + encodeURIComponent(waText) : WA_BASE);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else if (type === "email") {
      el.setAttribute("href", "mailto:" + SITE.email);
    } else if (type === "privacy-email") {
      el.setAttribute("href", "mailto:" + (SITE.privacyEmail || SITE.email));
    } else if (type === "maps") {
      el.setAttribute("href", SITE.mapsUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  document.querySelectorAll("[data-site-text]").forEach(function (el) {
    var key = el.getAttribute("data-site-text");
    if (key && Object.prototype.hasOwnProperty.call(SITE, key) && typeof SITE[key] === "string") {
      el.textContent = SITE[key];
    }
  });

  /* ---------- Reemplazar <i data-icon="..."> por SVG ---------- */
  document.querySelectorAll("[data-icon]").forEach(function (el) {
    var tmp = document.createElement("span");
    tmp.innerHTML = svg(el.getAttribute("data-icon"), el.getAttribute("data-class") || "");
    el.replaceWith(tmp.firstChild);
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Menú móvil ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.innerHTML = svg(open ? "close" : "menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        document.body.style.overflow = "";
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = svg("menu");
      }
    });
  }

  /* ---------- Animación de entrada ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Brillo que sigue al cursor en tarjetas ---------- */
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- Formulario de cotización (WhatsApp + Correo / Endpoint) ---------- */
  var form = document.getElementById("quote-form");
  if (form) {
    var statusEl = document.getElementById("form-status");
    var emailBtn = document.getElementById("quote-email-btn");

    function showStatus(msg, isError) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.className = "form-status" + (isError ? " is-error" : " is-ok");
    }

    function buildPayload() {
      var d = new FormData(form);
      if ((d.get("website") || "").toString().trim() !== "") return null; // Honeypot anti-bot
      return {
        nombre: (d.get("nombre") || "-").toString().trim(),
        telefono: (d.get("telefono") || "-").toString().trim(),
        correo: (d.get("correo") || "-").toString().trim(),
        empresa: (d.get("empresa") || "-").toString().trim(),
        servicio: (d.get("servicio") || "-").toString().trim(),
        detalle: (d.get("detalle") || "-").toString().trim()
      };
    }

    function formatMessage(p) {
      return [
        "Hola TS&P, quisiera solicitar una cotización.",
        "",
        "Nombre: " + p.nombre,
        "Teléfono: " + p.telefono,
        "Correo: " + p.correo,
        "Empresa/Lugar: " + p.empresa,
        "Servicio: " + p.servicio,
        "Detalle: " + p.detalle
      ].join("\n");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var p = buildPayload();
      if (!p) return;
      var text = formatMessage(p);
      window.open(WA_BASE + "?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
      showStatus("Se abrió WhatsApp con los datos de tu solicitud.", false);
    });

    if (emailBtn) {
      emailBtn.addEventListener("click", function () {
        if (!form.reportValidity()) return;
        var p = buildPayload();
        if (!p) return;

        if (SITE.formEndpoint && SITE.formEndpoint.trim().length > 0) {
          emailBtn.disabled = true;
          showStatus("Enviando solicitud por correo…", false);
          fetch(SITE.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(p)
          })
            .then(function (res) {
              if (!res.ok) throw new Error("HTTP " + res.status);
              form.reset();
              showStatus("Solicitud enviada correctamente. Un asesor te contactará pronto.", false);
            })
            .catch(function () {
              showStatus("No se pudo enviar automáticamente. Puedes intentarlo por WhatsApp o escribirnos a " + SITE.email + ".", true);
            })
            .finally(function () {
              emailBtn.disabled = false;
            });
          return;
        }

        var subject = "Solicitud de cotización — " + p.servicio + " (" + p.nombre + ")";
        var mailto = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(formatMessage(p));
        window.location.href = mailto;
        showStatus("Se abrió tu cliente de correo dirigido a " + SITE.email + ".", false);
      });
    }
  }
})();
