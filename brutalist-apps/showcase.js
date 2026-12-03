(function () {
  var OUTLINKS = {
    itch: {
      href: "https://lrpsec.itch.io/brutalist-apps",
      enabled: false,
      label: "ITCH.IO"
    },
    play: {
      href: "",
      enabled: false,
      label: "GOOGLE PLAY"
    },
    apple: {
      href: "",
      enabled: false,
      label: "APP STORE"
    },
    github: {
      href: "https://github.com/lrpsec/brutalist-apps",
      enabled: true,
      label: "GITHUB",
      handle: "SOURCE"
    }
  };

  var ORDER = ["itch", "play", "apple", "github"];

  var ICONS = {
    itch: '<svg class="link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.07 2.41 2.4 2.41 1.328 0 2.362-1.102 2.362-2.41 0 1.308 1.137 2.41 2.466 2.41h.024c1.33 0 2.466-1.102 2.466-2.41 0 1.308 1.034 2.41 2.363 2.41 1.33 0 2.4-1.102 2.4-2.41 0 1.308 1.106 2.41 2.435 2.41C22.78 8.43 24 7.282 24 5.98V4.95c-.02-.62-2.082-2.99-3.13-3.612-3.253-.114-5.508-.134-8.87-.133-3.362 0-7.945.053-8.87.133zm6.376 6.477a2.74 2.74 0 0 1-.468.602c-.5.49-1.19.795-1.947.795a2.786 2.786 0 0 1-1.95-.795c-.182-.178-.32-.37-.446-.59-.127.222-.303.412-.486.59a2.788 2.788 0 0 1-1.95.795c-.092 0-.187-.025-.264-.052-.107 1.113-.152 2.176-.168 2.95v.005l-.006 1.167c.02 2.334-.23 7.564 1.03 8.85 1.952.454 5.545.662 9.15.663 3.605 0 7.198-.21 9.15-.664 1.26-1.284 1.01-6.514 1.03-8.848l-.006-1.167v-.004c-.016-.775-.06-1.838-.168-2.95-.077.026-.172.052-.263.052a2.788 2.788 0 0 1-1.95-.795c-.184-.178-.36-.368-.486-.59-.127.22-.265.412-.447.59a2.786 2.786 0 0 1-1.95.794c-.76 0-1.446-.303-1.948-.793a2.74 2.74 0 0 1-.468-.602 2.738 2.738 0 0 1-.463.602 2.787 2.787 0 0 1-1.95.794h-.16a2.787 2.787 0 0 1-1.95-.793 2.738 2.738 0 0 1-.464-.602zm-2.004 2.59v.002c.795.002 1.5 0 2.373.953.687-.072 1.406-.108 2.125-.107.72 0 1.438.035 2.125.107.873-.953 1.578-.95 2.372-.953.376 0 1.876 0 2.92 2.934l1.123 4.028c.832 2.995-.266 3.068-1.636 3.07-2.03-.075-3.156-1.55-3.156-3.025-1.124.184-2.436.276-3.748.277-1.312 0-2.624-.093-3.748-.277 0 1.475-1.125 2.95-3.156 3.026-1.37-.004-2.468-.077-1.636-3.072l1.122-4.027c1.045-2.934 2.545-2.934 2.92-2.934zM12 12.714c-.002.002-2.14 1.964-2.523 2.662l1.4-.056v1.22c0 .056.56.033 1.123.007.562.026 1.124.05 1.124-.008v-1.22l1.4.055C14.138 14.677 12 12.713 12 12.713z"/></svg>',
    play: '<svg class="link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>',
    apple: '<svg class="link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>',
    github: '<svg class="link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'
  };

  function renderOutlinks() {
    var mount = document.getElementById("hero-outlinks");
    if (!mount) return;
    mount.innerHTML = "";
    ORDER.forEach(function (key) {
      var item = OUTLINKS[key];
      if (!item) return;
      var live = !!(item.enabled && item.href);
      var soon = window.lrpsecT ? window.lrpsecT("comingSoon") : "COMING SOON";
      var handle = live ? (item.handle || "") : soon;
      var inner =
        (ICONS[key] || "") +
        '<span class="link-copy"><span class="link-label">' + item.label + "</span>" +
        (handle ? ' <span class="link-handle">' + handle + "</span>" : "") +
        "</span>";
      var el;
      if (live) {
        el = document.createElement("a");
        el.className = "hero-link glitch-target";
        el.href = item.href;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.innerHTML = '<span class="glitch-fx">' + inner + "</span>";
      } else {
        el = document.createElement("button");
        el.type = "button";
        el.className = "hero-link";
        el.disabled = true;
        el.setAttribute("aria-disabled", "true");
        el.setAttribute("aria-label", item.label + ", " + soon);
        el.innerHTML = inner;
      }
      mount.appendChild(el);
    });
  }

  renderOutlinks();

  var APPS = window.BRUTALIST_APPS || [];
  var ALIASES = {
    alarms: "clock",
    alarm: "clock",
    explorer: "files",
    launcher: "games",
    note: "notes",
    player: "music",
    reader: "books",
    "book-reader": "books",
    "file-manager": "files",
    "game-launcher": "games",
    "music-player": "music"
  };
  var ROTATE_SKIP = { games: true, home: true, keyboard: true };
  var ROTATE = APPS.filter(function (app) { return !app.comingSoon && !ROTATE_SKIP[app.id]; });
  var grid = document.getElementById("apps-grid");
  var panel = document.getElementById("app-panel");
  if (!grid || !panel || !APPS.length) return;

  function appName(app) {
    if (window.lrpsecT && app.nameKey) return window.lrpsecT(app.nameKey);
    return app.name;
  }

  function resolveId(id) {
    id = (id || "").toLowerCase();
    return ALIASES[id] || id;
  }

  var GLITCH_MS = 500;
  var ROTATE_MS = 5000;
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var index = 0;
  var timer = null;
  var lastButton = null;
  var nameEl = document.getElementById("showcase-name-text");
  var blurbEl = document.getElementById("showcase-blurb");
  var iconWrap = document.getElementById("showcase-icon-wrap");
  var shotEl = document.getElementById("showcase-shot");

  function motionOk() {
    return !(reduce && reduce.matches);
  }

  function themeName() {
    return document.documentElement.getAttribute("data-theme") === "BLACK" ? "BLACK" : "WHITE";
  }

  function copyKey(app, prefix) {
    if (app.nameKey && app.nameKey.indexOf("app") === 0) return prefix + app.nameKey.slice(3);
    return prefix + app.id.charAt(0).toUpperCase() + app.id.slice(1);
  }

  function appCopy(app, prefix) {
    var key = copyKey(app, prefix);
    return window.lrpsecT ? window.lrpsecT(key) : key;
  }

  function escapeHtml(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderFaq() {
    var el = document.getElementById("faq-a8b");
    if (!el || !window.lrpsecT) return;
    var itch = '<a href="https://lrpsec.itch.io/brutalist-apps">itch.io</a>';
    el.innerHTML = escapeHtml(window.lrpsecT("faqA8b")).replace("{itch}", itch);
  }

  function byId(id) {
    for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id) return APPS[i];
    return null;
  }

  function indexOf(id) {
    for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id) return i;
    return -1;
  }

  function liveIndexOf(id) {
    for (var i = 0; i < ROTATE.length; i++) if (ROTATE[i].id === id) return i;
    return -1;
  }

  function iconUrl(id) {
    return "/brutalist-apps/icons/" + id + ".svg?v=6";
  }

  function replay(els, className) {
    if (!motionOk()) return;
    els.forEach(function (el) {
      if (!el) return;
      el.classList.remove("glitch-load", "glitch-soft", "glitch-theme");
    });
    void document.body.offsetWidth;
    els.forEach(function (el) {
      if (el) el.classList.add(className);
    });
    window.setTimeout(function () {
      els.forEach(function (el) {
        if (el) el.classList.remove(className);
      });
    }, GLITCH_MS);
  }

  function showApp(i, animate) {
    if (!ROTATE.length) return;
    index = (i + ROTATE.length) % ROTATE.length;
    var app = ROTATE[index];
    var label = appName(app);
    if (nameEl) {
      nameEl.textContent = label;
      nameEl.setAttribute("data-text", label);
    }
    if (blurbEl) {
      var blurb = appCopy(app, "blurb");
      blurbEl.textContent = blurb;
      blurbEl.setAttribute("data-text", blurb);
    }
    var icon = 'url("' + iconUrl(app.id) + '")';
    if (iconWrap) iconWrap.style.setProperty("--icon", icon);
    showShowcaseMockup(app, !!animate);
    if (animate) replay([nameEl, blurbEl, iconWrap], "glitch-soft");
  }

  function restart() {
    if (timer) window.clearInterval(timer);
    timer = null;
    if (!motionOk() || !showcaseReady || ROTATE.length < 2 || document.hidden) return;
    timer = window.setInterval(function () {
      var next = (index + 1) % ROTATE.length;
      var tries = 0;
      while (tries < ROTATE.length && !isDecoded(mockupPath(ROTATE[next].id))) {
        loadDecoded(mockupPath(ROTATE[next].id));
        next = (next + 1) % ROTATE.length;
        tries++;
      }
      if (tries >= ROTATE.length) return;
      showApp(next, true);
    }, ROTATE_MS);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (timer) window.clearInterval(timer);
      timer = null;
    } else {
      restart();
    }
  });

  if (reduce && reduce.addEventListener) {
    reduce.addEventListener("change", function () {
      if (motionOk()) restart();
      else if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    });
  }

  function updateThemeLabels() {
    var word = themeName();
    panel.querySelectorAll(".shot-ph-theme").forEach(function (el) {
      el.textContent = word;
    });
  }

  document.documentElement.addEventListener("lrpsec-theme", function () {
    updateThemeLabels();
    Promise.all(currentThemePanelUrls().map(function (url) {
      return loadDecoded(url).catch(function () { return null; });
    })).then(function () {
      showApp(index, false);
      var open = panel.getAttribute("data-open");
      if (open && byId(open)) renderShots(byId(open));
      if (lightbox && !lightbox.hidden) showLightboxShot();
    });
  });

  function soonLabel() {
    return window.lrpsecT ? window.lrpsecT("comingSoon") : "COMING SOON";
  }

  function refreshTiles() {
    grid.querySelectorAll(".app-tile").forEach(function (btn) {
      var app = byId(btn.getAttribute("data-app"));
      if (!app) return;
      var label = appName(app);
      var aria = app.comingSoon ? label + ", " + soonLabel() : label;
      btn.setAttribute("aria-label", aria);
      var nameNode = btn.querySelector(".app-tile-name");
      if (nameNode) nameNode.textContent = label;
      var soonNode = btn.querySelector(".app-tile-soon");
      if (soonNode) soonNode.textContent = soonLabel();
    });
  }

  APPS.forEach(function (app) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "app-tile glitch-target";
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("data-app", app.id);
    var label = appName(app);
    if (app.comingSoon) {
      btn.setAttribute("aria-disabled", "true");
      btn.setAttribute("aria-label", label + ", " + soonLabel());
    } else {
      btn.setAttribute("aria-label", label);
    }
    btn.innerHTML =
      '<span class="glitch-fx">' +
      '<span class="app-icon" style="--icon: url(' + iconUrl(app.id) + ')" aria-hidden="true"></span>' +
      '<span class="app-tile-label">' +
      '<span class="app-tile-name">' + label + "</span>" +
      (app.comingSoon ? '<span class="app-tile-soon">' + soonLabel() + "</span>" : "") +
      "</span></span>";
    btn.addEventListener("click", function () {
      if (app.comingSoon) return;
      openApp(app.id, true, true);
    });
    grid.appendChild(btn);
  });

  function tile(id) {
    return grid.querySelector('[data-app="' + id + '"]');
  }

  function shots(app) {
    var dark = themeName() === "BLACK";
    var tone = dark ? "dark" : "light";
    var suf = dark ? "Dark" : "Light";
    var desktop = { file: "desktop-" + tone, row: "desktop", altKey: "shotAltDesktop" + suf, phKey: "phDesktop" + suf };
    var mobile = { file: "mobile-" + tone, row: "mobile", altKey: "shotAltMobile" + suf, phKey: "phMobile" + suf };
    var id = app && app.id;
    if (id === "games") return [desktop];
    if (id === "home" || id === "keyboard") return [mobile];
    return [desktop, mobile];
  }

  function shotPath(appId, shot) {
    return "assets/screens/" + appId + "-" + shot.file + ".png?v=2";
  }

  var MOCKUP_V = "3";
  var decodedImgs = Object.create(null);
  var decodeWait = Object.create(null);
  var showcaseReady = false;

  function mockupPath(appId, tone) {
    if (!tone) tone = themeName() === "BLACK" ? "dark" : "light";
    return "assets/mockups/" + appId + "-" + tone + ".png?v=" + MOCKUP_V;
  }

  function loadDecoded(url) {
    if (decodedImgs[url]) return Promise.resolve(decodedImgs[url]);
    if (decodeWait[url]) return decodeWait[url];
    var im = new Image();
    im.alt = "";
    decodeWait[url] = new Promise(function (resolve, reject) {
      im.onload = function () {
        var p = im.decode ? im.decode() : Promise.resolve();
        p.then(function () {
          decodedImgs[url] = im;
          resolve(im);
        }, reject);
      };
      im.onerror = function () {
        delete decodeWait[url];
        reject(new Error("load failed"));
      };
      im.src = url;
    });
    return decodeWait[url];
  }

  function isDecoded(url) {
    return !!decodedImgs[url];
  }

  function isKnownMissingPanel(app, shot) {
    if (!app || !shot) return true;
    if (app.id === "calculator" && shot.row === "mobile") return true;
    if ((app.id === "home" || app.id === "keyboard") && shot.row === "mobile") return true;
    return false;
  }

  function allRotatorUrls() {
    var urls = [];
    for (var i = 0; i < ROTATE.length; i++) {
      urls.push(mockupPath(ROTATE[i].id, "light"));
      urls.push(mockupPath(ROTATE[i].id, "dark"));
    }
    return urls;
  }

  function currentThemePanelUrls() {
    var urls = [];
    for (var i = 0; i < APPS.length; i++) {
      var app = APPS[i];
      if (app.comingSoon) continue;
      var list = shots(app);
      for (var j = 0; j < list.length; j++) {
        if (isKnownMissingPanel(app, list[j])) continue;
        urls.push(shotPath(app.id, list[j]));
      }
    }
    return urls;
  }

  function attachDecoded(el, src) {
    el.src = src;
    el.setAttribute("data-src", src);
    el.onerror = function () {
      el.classList.remove("is-ready");
      if (el.parentNode) el.parentNode.removeChild(el);
    };
    var p = el.decode ? el.decode() : Promise.resolve();
    return p.then(function () {
      el.classList.add("is-ready");
      return el;
    });
  }

  function showShowcaseMockup(app, animate) {
    if (!shotEl || !app) return;
    var src = mockupPath(app.id);
    var current = shotEl.querySelector("img.shot-current") || shotEl.querySelector("img:not(.shot-leave)");
    if (current && current.getAttribute("data-src") === src) return;
    if (!isDecoded(src)) {
      loadDecoded(src);
      return;
    }

    if (!current || !animate || !motionOk()) {
      shotEl.querySelectorAll("img").forEach(function (el) { el.parentNode.removeChild(el); });
      var img = document.createElement("img");
      img.className = "shot-current";
      img.alt = "";
      shotEl.appendChild(img);
      attachDecoded(img, src).catch(function () {});
      return;
    }

    var incoming = document.createElement("img");
    incoming.className = "shot-enter is-ready";
    incoming.alt = "";
    incoming.src = src;
    incoming.setAttribute("data-src", src);
    incoming.onerror = function () {
      incoming.classList.remove("is-ready");
      if (incoming.parentNode) incoming.parentNode.removeChild(incoming);
    };
    current.classList.remove("shot-current");
    current.classList.add("shot-leave");
    shotEl.appendChild(incoming);
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      if (current.parentNode) current.parentNode.removeChild(current);
      incoming.classList.remove("shot-enter");
      incoming.classList.add("shot-current");
    }
    incoming.addEventListener("animationend", finish);
    current.addEventListener("animationend", finish);
    window.setTimeout(finish, 450);
  }

  function preloadShowcase() {
    var urls = allRotatorUrls().concat(currentThemePanelUrls());
    return Promise.all(urls.map(function (url) {
      return loadDecoded(url).catch(function () { return null; });
    }));
  }

  function renderShots(app) {
    var board = panel.querySelector(".shot-board");
    if (!board) return;
    board.innerHTML = "";
    var tr = window.lrpsecT || function (key) { return key; };
    board.setAttribute("role", "group");
    board.setAttribute("aria-label", tr("shotsLabel"));
    board.classList.remove("shot-board-single", "shot-board-desktop", "shot-board-mobile");

    var desktopRow = document.createElement("div");
    desktopRow.className = "shot-row shot-row-desktop";
    var mobileRow = document.createElement("div");
    mobileRow.className = "shot-row shot-row-mobile";

    var list = shots(app);
    if (list.length === 1) {
      board.classList.add("shot-board-single");
      board.classList.add(list[0].row === "desktop" ? "shot-board-desktop" : "shot-board-mobile");
    }

    list.forEach(function (shot, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shot-btn shot-btn-" + shot.row;
      btn.setAttribute("data-shot-index", String(i));
      var alt = tr(shot.altKey, { name: appName(app) });
      btn.setAttribute("aria-label", alt);

      var frame = document.createElement("span");
      frame.className = "shot-frame shot-frame-" + shot.row;

      var ph = document.createElement("span");
      ph.className = "shot-ph";
      ph.innerHTML =
        '<span class="shot-ph-kicker">' + escapeHtml(tr("placeholder")) + "</span>" +
        '<span class="shot-ph-label">' + escapeHtml(tr(shot.phKey)) + "</span>";
      frame.appendChild(ph);
      btn.appendChild(frame);

      ph.hidden = true;
      if (isKnownMissingPanel(app, shot)) {
        ph.hidden = false;
      } else {
        var url = shotPath(app.id, shot);
        loadDecoded(url).then(function () {
          if (!btn.isConnected) return;
          var img = document.createElement("img");
          img.alt = alt;
          frame.appendChild(img);
          return attachDecoded(img, url).then(function () {
            if (!btn.isConnected) return;
            ph.hidden = true;
          });
        }).catch(function () {
          if (!btn.isConnected) return;
          if (ph.parentNode !== frame) frame.appendChild(ph);
          ph.hidden = false;
        });
      }

      btn.addEventListener("click", function () {
        openLightbox(app, i);
      });

      var item = document.createElement("div");
      item.className = "shot-item";
      item.appendChild(btn);
      var lab = document.createElement("span");
      lab.className = "shot-device-label";
      lab.textContent = tr(shot.row === "desktop" ? "labelDesktop" : "labelMobile");
      item.appendChild(lab);
      (shot.row === "desktop" ? desktopRow : mobileRow).appendChild(item);
    });

    if (desktopRow.childNodes.length) board.appendChild(desktopRow);
    if (mobileRow.childNodes.length) board.appendChild(mobileRow);
  }

  function renderPanel(app) {
    panel.querySelector(".panel-name").textContent = appName(app);
    var blurbP = panel.querySelector(".panel-blurb");
    if (blurbP) blurbP.textContent = appCopy(app, "blurb");
    panel.querySelector(".panel-summary").textContent = appCopy(app, "desc");
    var feat = panel.querySelector(".panel-features");
    if (feat) { feat.innerHTML = ""; feat.hidden = true; }
    renderShots(app);
  }

  var lightbox = document.getElementById("shot-lightbox");
  var lbClose = lightbox ? lightbox.querySelector(".shot-lb-close") : null;
  var lbPrev = lightbox ? lightbox.querySelector(".shot-lb-prev") : null;
  var lbNext = lightbox ? lightbox.querySelector(".shot-lb-next") : null;
  var lbImg = lightbox ? lightbox.querySelector(".shot-lb-img") : null;
  var lbPh = lightbox ? lightbox.querySelector(".shot-lb-ph") : null;
  var lbStatus = lightbox ? lightbox.querySelector(".shot-lb-status") : null;
  var lbState = { app: null, index: 0, lastFocus: null, token: 0, ptrX: 0, ptrDown: false };

  function lbTr(key, vars) {
    return (window.lrpsecT || function (k) { return k; })(key, vars);
  }

  function refreshLightboxChrome() {
    if (!lightbox) return;
    if (lbClose) lbClose.setAttribute("aria-label", lbTr("close"));
    if (lbPrev) lbPrev.setAttribute("aria-label", lbTr("previous"));
    if (lbNext) lbNext.setAttribute("aria-label", lbTr("next"));
    var many = !!(lbState.app && shots(lbState.app).length > 1);
    if (lbPrev) lbPrev.hidden = !many;
    if (lbNext) lbNext.hidden = !many;
  }

  function showLightboxShot() {
    if (!lightbox || !lbState.app) return;
    var list = shots(lbState.app);
    if (!list.length) return;
    lbState.index = (lbState.index + list.length) % list.length;
    var shot = list[lbState.index];
    var app = lbState.app;
    var alt = lbTr(shot.altKey, { name: appName(app) });
    lightbox.setAttribute("aria-label", alt);
    if (lbStatus) lbStatus.textContent = lbTr("shotOf", { n: String(lbState.index + 1), total: String(list.length) });
    if (lbPh) {
      lbPh.className = "shot-lb-ph shot-frame-" + shot.row;
      lbPh.hidden = false;
      var kicker = lbPh.querySelector(".shot-ph-kicker");
      var label = lbPh.querySelector(".shot-ph-label");
      if (kicker) kicker.textContent = lbTr("placeholder");
      if (label) label.textContent = lbTr(shot.phKey);
    }
    if (lbImg) {
      lbImg.hidden = true;
      lbImg.classList.remove("is-ready");
      lbImg.removeAttribute("src");
      lbImg.alt = alt;
    }
    var token = ++lbState.token;
    var url = shotPath(app.id, shot);
    if (isKnownMissingPanel(app, shot)) {
      if (lbPh) lbPh.hidden = false;
    } else {
      loadDecoded(url).then(function () {
        if (lbState.token !== token || !lbImg) return;
        lbImg.alt = alt;
        lbImg.hidden = false;
        return attachDecoded(lbImg, url).then(function () {
          if (lbState.token !== token) return;
          if (lbPh) lbPh.hidden = true;
        });
      }).catch(function () {
        if (lbState.token !== token) return;
        if (lbImg) {
          lbImg.hidden = true;
          lbImg.classList.remove("is-ready");
          lbImg.removeAttribute("src");
          lbImg.alt = alt;
        }
        if (lbPh) lbPh.hidden = false;
      });
    }
  }

  function openLightbox(app, index) {
    if (!lightbox) return;
    lbState.app = app;
    lbState.index = index;
    lbState.lastFocus = document.activeElement;
    refreshLightboxChrome();
    showLightboxShot();
    lightbox.hidden = false;
    document.body.classList.add("lb-open");
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lb-open");
    lbState.token++;
    if (lbImg) {
      lbImg.hidden = true;
      lbImg.removeAttribute("src");
    }
    var back = lbState.lastFocus;
    if (back && typeof back.focus === "function") back.focus();
  }

  function stepLightbox(dir) {
    if (!lightbox || lightbox.hidden) return;
    var n = shots(lbState.app).length;
    if (n < 2) return;
    lbState.index = (lbState.index + dir + n) % n;
    showLightboxShot();
  }

  function lightboxFocusables() {
    return [lbClose, lbPrev, lbNext].filter(function (el) { return el && !el.disabled && !el.hidden; });
  }

  function trapLightboxTab(e) {
    var items = lightboxFocusables();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openApp(id, pushHash, animateShowcase) {
    var app = byId(id);
    if (!app || app.comingSoon) return;
    var at = liveIndexOf(id);
    if (at >= 0) showApp(at, !!animateShowcase);
    if (animateShowcase) restart();
    lastButton = tile(id) || lastButton;
    grid.querySelectorAll(".app-tile").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-app") === id ? "true" : "false");
    });
    renderPanel(app);
    panel.hidden = false;
    panel.setAttribute("data-open", id);
    if (pushHash && location.hash !== "#" + id) {
      history.pushState(null, "", "#" + id);
    }
    panel.scrollIntoView({ block: "nearest", behavior: "auto" });
    var close = panel.querySelector(".panel-close");
    if (close) close.focus();
  }

  function closePanel() {
    if (panel.hidden) return;
    closeLightbox();
    panel.hidden = true;
    panel.removeAttribute("data-open");
    grid.querySelectorAll(".app-tile").forEach(function (b) {
      b.setAttribute("aria-pressed", "false");
    });
    if (location.hash && location.hash.length > 1) {
      history.pushState(null, "", location.pathname + location.search);
    }
    if (lastButton) lastButton.focus();
  }

  function applyHash() {
    var id = resolveId((location.hash || "").replace(/^#/, ""));
    if (id && byId(id)) openApp(id, false, false);
    else if (!panel.hidden) closePanel();
  }

  panel.querySelector(".panel-close").addEventListener("click", closePanel);

  if (lightbox) {
    refreshLightboxChrome();
    if (lbClose) lbClose.addEventListener("click", function (e) {
      e.stopPropagation();
      closeLightbox();
    });
    if (lbPrev) lbPrev.addEventListener("click", function (e) {
      e.stopPropagation();
      stepLightbox(-1);
    });
    if (lbNext) lbNext.addEventListener("click", function (e) {
      e.stopPropagation();
      stepLightbox(1);
    });
    lightbox.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      lbState.ptrDown = true;
      lbState.ptrX = e.clientX;
    });
    lightbox.addEventListener("pointerup", function (e) {
      if (!lbState.ptrDown) return;
      lbState.ptrDown = false;
      if (e.target.closest && e.target.closest(".shot-lb-close, .shot-lb-nav")) return;
      var dx = e.clientX - lbState.ptrX;
      if (Math.abs(dx) > 40) {
        stepLightbox(dx < 0 ? 1 : -1);
        return;
      }
      closeLightbox();
    });
    lightbox.addEventListener("pointercancel", function () {
      lbState.ptrDown = false;
    });
  }

  document.addEventListener("keydown", function (e) {
    if (lightbox && !lightbox.hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
        return;
      }
      if (e.key === "Tab") trapLightboxTab(e);
      return;
    }
    if (e.key === "Escape" && !panel.hidden) {
      e.preventDefault();
      closePanel();
    }
  });

  window.addEventListener("hashchange", applyHash);

  document.documentElement.addEventListener("lrpsec-lang", function () {
    showApp(index, false);
    renderOutlinks();
    refreshTiles();
    renderFaq();
    var open = panel.getAttribute("data-open");
    if (open && byId(open)) renderPanel(byId(open));
    refreshLightboxChrome();
    if (lightbox && !lightbox.hidden) showLightboxShot();
  });

  renderFaq();
  preloadShowcase().then(function () {
    showcaseReady = true;
    var bootId = resolveId((location.hash || "").replace(/^#/, ""));
    if (bootId && byId(bootId)) openApp(bootId, false, false);
    if (liveIndexOf(bootId) < 0) showApp(0, false);
    restart();
  });
})();
