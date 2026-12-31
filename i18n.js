/* Portfolio translations, taken from lrpsec.com (i18n.js). Language order: Deutsch, English, Español, Français, Italiano, Português (Brasil), Português (Portugal). */
(function () {
  var KEY = "lrpsec-lang";
  var ORDER = ["de", "en", "es", "fr", "it", "pt-BR", "pt-PT"];
  var LABEL = { en: "EN", es: "ES", "pt-BR": "PT-BR", "pt-PT": "PT-PT", fr: "FR", de: "DE", it: "IT" };
  var NAME = { de: "Deutsch", en: "English", es: "Español", fr: "Français", it: "Italiano", "pt-BR": "Português (Brasil)", "pt-PT": "Português (Portugal)" };
  var DICT = {
    "en": {
      "skip": "Skip to content",
      "theme": "Theme",
      "language": "Language",
      "roleCyber": "Cybersecurity Professional |",
      "roleApps": "Founder of Brutalist Suite",
      "metaPortfolio": "Cybersecurity Professional | Founder of Brutalist Suite",
      "projects": "Projects",
      "links": "Links",
      "visit": "Visit",
      "suiteTagline": "A suite of minimal apps for desktop and mobile.",
      "suiteLicense": "Free and open source under the MIT license. No ads and no tracking.",
      "appBooks": "Books",
      "appCalculator": "Calculator",
      "appCalendar": "Calendar",
      "appCamera": "Camera",
      "appClock": "Clock",
      "appFiles": "Files",
      "appGallery": "Gallery",
      "appMusic": "Music",
      "appNotes": "Notes",
      "appPaint": "Paint",
      "appRecorder": "Recorder",
      "appCinema": "Cinema",
      "appMaps": "Maps",
      "comingSoon": "Coming soon",
      "extraApps": "Extra apps",
      "appGames": "Games",
      "appHome": "Home",
      "appKeyboard": "Keyboard",
      "notFound": "Page not found",
      "notFoundText": "This page does not exist.",
      "backHome": "Back to lrpsec.com",
      "identity": "Identity",
    },
    "es": {
      "skip": "Saltar al contenido",
      "theme": "Tema",
      "language": "Idioma",
      "roleCyber": "Profesional de ciberseguridad |",
      "roleApps": "Fundador de Brutalist Suite",
      "metaPortfolio": "Profesional de ciberseguridad | Fundador de Brutalist Suite",
      "projects": "Proyectos",
      "links": "Enlaces",
      "visit": "Visitar",
      "suiteTagline": "Una suite de aplicaciones mínimas para escritorio y móvil.",
      "suiteLicense": "Gratis y de código abierto bajo la licencia MIT. Sin anuncios y sin rastreo.",
      "appBooks": "Libros",
      "appCalculator": "Calculadora",
      "appCalendar": "Calendario",
      "appCamera": "Cámara",
      "appClock": "Reloj",
      "appFiles": "Archivos",
      "appGallery": "Galería",
      "appMusic": "Música",
      "appNotes": "Notas",
      "appPaint": "Paint",
      "appRecorder": "Grabadora",
      "appCinema": "Cine",
      "appMaps": "Mapas",
      "comingSoon": "Próximamente",
      "extraApps": "Aplicaciones adicionales",
      "appGames": "Juegos",
      "appHome": "Inicio",
      "appKeyboard": "Teclado",
      "notFound": "Página no encontrada",
      "notFoundText": "Esta página no existe.",
      "backHome": "Volver a lrpsec.com",
      "identity": "Identidad",
    },
    "pt-BR": {
      "skip": "Pular para o conteúdo",
      "theme": "Tema",
      "language": "Idioma",
      "roleCyber": "Profissional de cibersegurança |",
      "roleApps": "Fundador de Brutalist Suite",
      "metaPortfolio": "Profissional de cibersegurança | Fundador de Brutalist Suite",
      "projects": "Projetos",
      "links": "Links",
      "visit": "Visitar",
      "suiteTagline": "Uma suíte de aplicativos mínimos para computador e celular.",
      "suiteLicense": "Grátis e de código aberto sob a licença MIT. Sem anúncios e sem rastreamento.",
      "appBooks": "Livros",
      "appCalculator": "Calculadora",
      "appCalendar": "Calendário",
      "appCamera": "Câmera",
      "appClock": "Relógio",
      "appFiles": "Arquivos",
      "appGallery": "Galeria",
      "appMusic": "Música",
      "appNotes": "Notas",
      "appPaint": "Paint",
      "appRecorder": "Gravador",
      "appCinema": "Cinema",
      "appMaps": "Mapas",
      "comingSoon": "Em breve",
      "extraApps": "Aplicativos extras",
      "appGames": "Jogos",
      "appHome": "Início",
      "appKeyboard": "Teclado",
      "notFound": "Página não encontrada",
      "notFoundText": "Esta página não existe.",
      "backHome": "Voltar para lrpsec.com",
      "identity": "Identidade",
    },
    "pt-PT": {
      "skip": "Saltar para o conteúdo",
      "theme": "Tema",
      "language": "Idioma",
      "roleCyber": "Profissional de cibersegurança |",
      "roleApps": "Fundador de Brutalist Suite",
      "metaPortfolio": "Profissional de cibersegurança | Fundador de Brutalist Suite",
      "projects": "Projetos",
      "links": "Ligações",
      "visit": "Visitar",
      "suiteTagline": "Uma suite de aplicações mínimas para computador e telemóvel.",
      "suiteLicense": "Gratuita e de código aberto ao abrigo da licença MIT. Sem anúncios e sem rastreio.",
      "appBooks": "Livros",
      "appCalculator": "Calculadora",
      "appCalendar": "Calendário",
      "appCamera": "Câmara",
      "appClock": "Relógio",
      "appFiles": "Ficheiros",
      "appGallery": "Galeria",
      "appMusic": "Música",
      "appNotes": "Notas",
      "appPaint": "Paint",
      "appRecorder": "Gravador",
      "appCinema": "Cinema",
      "appMaps": "Mapas",
      "comingSoon": "Brevemente",
      "extraApps": "Aplicações extra",
      "appGames": "Jogos",
      "appHome": "Início",
      "appKeyboard": "Teclado",
      "notFound": "Página não encontrada",
      "notFoundText": "Esta página não existe.",
      "backHome": "Voltar a lrpsec.com",
      "identity": "Identidade",
    },
    "fr": {
      "skip": "Aller au contenu",
      "theme": "Thème",
      "language": "Langue",
      "roleCyber": "Professionnel de la cybersécurité |",
      "roleApps": "Fondateur de Brutalist Suite",
      "metaPortfolio": "Professionnel de la cybersécurité | Fondateur de Brutalist Suite",
      "projects": "Projets",
      "links": "Liens",
      "visit": "Visiter",
      "suiteTagline": "Une suite d'applications minimales pour ordinateur et mobile.",
      "suiteLicense": "Gratuit et open source sous la licence MIT. Sans publicité et sans traçage.",
      "appBooks": "Livres",
      "appCalculator": "Calculatrice",
      "appCalendar": "Calendrier",
      "appCamera": "Appareil photo",
      "appClock": "Horloge",
      "appFiles": "Fichiers",
      "appGallery": "Galerie",
      "appMusic": "Musique",
      "appNotes": "Notes",
      "appPaint": "Paint",
      "appRecorder": "Enregistreur",
      "appCinema": "Cinéma",
      "appMaps": "Cartes",
      "comingSoon": "Bientôt",
      "extraApps": "Applications supplémentaires",
      "appGames": "Jeux",
      "appHome": "Accueil",
      "appKeyboard": "Clavier",
      "notFound": "Page introuvable",
      "notFoundText": "Cette page n'existe pas.",
      "backHome": "Retour à lrpsec.com",
      "identity": "Identité",
    },
    "de": {
      "skip": "Zum Inhalt springen",
      "theme": "Thema",
      "language": "Sprache",
      "roleCyber": "Cybersicherheits-Fachkraft |",
      "roleApps": "Gründer von Brutalist Suite",
      "metaPortfolio": "Cybersicherheits-Fachkraft | Gründer von Brutalist Suite",
      "projects": "Projekte",
      "links": "Links",
      "visit": "Besuchen",
      "suiteTagline": "Eine Suite minimaler Apps für Desktop und Mobilgeräte.",
      "suiteLicense": "Kostenlos und Open Source unter der MIT-Lizenz. Keine Werbung und kein Tracking.",
      "appBooks": "Bücher",
      "appCalculator": "Rechner",
      "appCalendar": "Kalender",
      "appCamera": "Kamera",
      "appClock": "Uhr",
      "appFiles": "Dateien",
      "appGallery": "Galerie",
      "appMusic": "Musik",
      "appNotes": "Notizen",
      "appPaint": "Paint",
      "appRecorder": "Rekorder",
      "appCinema": "Kino",
      "appMaps": "Karten",
      "comingSoon": "Demnächst",
      "extraApps": "Zusätzliche Apps",
      "appGames": "Spiele",
      "appHome": "Start",
      "appKeyboard": "Tastatur",
      "notFound": "Seite nicht gefunden",
      "notFoundText": "Diese Seite gibt es nicht.",
      "backHome": "Zurück zu lrpsec.com",
      "identity": "Identität",
    },
    "it": {
      "skip": "Vai al contenuto",
      "theme": "Tema",
      "language": "Lingua",
      "roleCyber": "Professionista della cybersicurezza |",
      "roleApps": "Fondatore di Brutalist Suite",
      "metaPortfolio": "Professionista della cybersicurezza | Fondatore di Brutalist Suite",
      "projects": "Progetti",
      "links": "Collegamenti",
      "visit": "Visita",
      "suiteTagline": "Una suite di app minimali per desktop e mobile.",
      "suiteLicense": "Gratuita e open source sotto la licenza MIT. Senza pubblicità e senza tracciamento.",
      "appBooks": "Libri",
      "appCalculator": "Calcolatrice",
      "appCalendar": "Calendario",
      "appCamera": "Fotocamera",
      "appClock": "Orologio",
      "appFiles": "File",
      "appGallery": "Galleria",
      "appMusic": "Musica",
      "appNotes": "Note",
      "appPaint": "Paint",
      "appRecorder": "Registratore",
      "appCinema": "Cinema",
      "appMaps": "Mappe",
      "comingSoon": "Prossimamente",
      "extraApps": "App aggiuntive",
      "appGames": "Giochi",
      "appHome": "Home",
      "appKeyboard": "Tastiera",
      "notFound": "Pagina non trovata",
      "notFoundText": "Questa pagina non esiste.",
      "backHome": "Torna a lrpsec.com",
      "identity": "Identità",
    }
  };

  function allowed(code) { return ORDER.indexOf(code) !== -1; }
  function detect() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (allowed(saved)) return saved;
    var nav = (navigator.language || "en").toLowerCase();
    if (nav === "pt-pt" || nav.indexOf("pt-pt") === 0) return "pt-PT";
    if (nav === "pt" || nav.indexOf("pt-") === 0) return "pt-BR";
    var primary = nav.split("-")[0];
    if (primary === "en" || primary === "es" || primary === "fr" || primary === "de" || primary === "it") return primary;
    return "en";
  }
  var current = detect();
  function t(key) {
    var table = DICT[current] || DICT.en;
    return table[key] || DICT.en[key] || key;
  }
  function setMeta(name, attr, value) {
    var el = document.querySelector("meta[" + attr + "=\"" + name + "\"]");
    if (el) el.setAttribute("content", value);
  }
  function apply(lang, persist) {
    if (!allowed(lang)) lang = "en";
    current = lang;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    if (persist) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    setMeta("description", "name", t("metaPortfolio"));
    setMeta("og:description", "property", t("metaPortfolio"));
    setMeta("twitter:description", "name", t("metaPortfolio"));
    var currentLabel = document.getElementById("lang-current");
    if (currentLabel) currentLabel.textContent = LABEL[lang];
    document.querySelectorAll(".lang-menu button").forEach(function (btn) {
      btn.setAttribute("aria-current", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    document.documentElement.dispatchEvent(new CustomEvent("lrpsec-lang", { detail: { lang: lang } }));
  }
  function closeMenu() {
    var menu = document.getElementById("lang-menu");
    var toggle = document.getElementById("lang-toggle");
    if (menu) menu.hidden = true;
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }
  function buildMenu() {
    var menu = document.getElementById("lang-menu");
    var toggle = document.getElementById("lang-toggle");
    if (!menu || !toggle) return;
    menu.innerHTML = "";
    ORDER.forEach(function (code) {
      var li = document.createElement("li");
      li.setAttribute("role", "none");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "menuitem");
      btn.setAttribute("data-lang", code);
      btn.setAttribute("lang", code);
      btn.textContent = NAME[code];
      btn.addEventListener("click", function () { apply(code, true); closeMenu(); toggle.focus(); });
      li.appendChild(btn);
      menu.appendChild(li);
    });
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var on = menu.querySelector('[aria-current="true"]') || menu.querySelector("button");
        if (on) on.focus();
      }
    });
    toggle.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        menu.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
        var items = menu.querySelectorAll("button");
        var target = e.key === "ArrowDown" ? items[0] : items[items.length - 1];
        if (target) target.focus();
      }
    });
    menu.addEventListener("keydown", function (e) {
      var items = Array.prototype.slice.call(menu.querySelectorAll("button"));
      var i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
      if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
      if (e.key === "Tab") { closeMenu(); }
    });
    document.addEventListener("click", function (e) { if (!menu.hidden && !menu.parentNode.contains(e.target)) closeMenu(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { closeMenu(); toggle.focus(); } });
  }
  window.lrpsecT = t;
  buildMenu();
  apply(current, false);
})();
