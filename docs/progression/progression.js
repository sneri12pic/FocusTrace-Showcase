/* FocusTrace product evolution: renders milestones.js. No dependencies. */
(function () {
  "use strict";

  var M = window.FT_MILESTONES || [];
  var S = window.FT_SCREENS || [];
  if (!M.length) return;

  var $ = function (id) { return document.getElementById(id); };
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var full = function (id, file) { return "img/full/" + id + "-" + file + ".webp"; };
  var thumb = function (id, file) { return "img/thumb/" + id + "-" + file + ".webp"; };
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var fmtDate = function (iso, withYear) {
    var p = iso.split("-");
    return months[+p[1] - 1] + " " + (+p[2]) + (withYear ? ", " + p[0] : "");
  };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var narrow = window.matchMedia("(max-width: 639px)");

  var preloaded = {};
  var preload = function (src) { if (src && !preloaded[src]) { preloaded[src] = 1; var im = new Image(); im.src = src; } };

  /* Lightbox galleries: name -> [{src, caption}]. */
  var galleries = {};
  var addShot = function (group, src, caption) {
    (galleries[group] = galleries[group] || []).push({ src: src, caption: caption });
    return galleries[group].length - 1;
  };

  /* A tappable phone. size: CSS sizes hint for srcset. */
  var phone = function (opt) {
    var i = addShot(opt.group, full(opt.id, opt.file), opt.caption);
    return '<button type="button" class="phone-btn" data-group="' + esc(opt.group) + '" data-zoom="' + i + '" aria-label="Enlarge: ' + esc(opt.caption) + '">' +
      '<span class="phone"><img src="' + thumb(opt.id, opt.file) + '" srcset="' + thumb(opt.id, opt.file) + " 360w, " + full(opt.id, opt.file) + ' 720w" sizes="' + (opt.sizes || "300px") + '" width="360" height="800" loading="lazy" decoding="async" alt="' + esc(opt.caption) + '"></span></button>';
  };
  var fig = function (m, e, cls, sizes) {
    return '<figure class="' + (cls || "") + '">' +
      phone({ group: "timeline", id: m.id, file: e.file, caption: e.caption + " · " + fmtDate(m.date) + ", " + m.build, sizes: sizes }) +
      "<figcaption>" + esc(e.caption) + "</figcaption></figure>";
  };

  /* ---------- Explore the evolution ---------- */
  var screen = 0, active = 1, sel = [0, M.length - 1];
  var pair = $("pair"), rail = $("rail");

  var tour = window.FT_TOUR;
  M.forEach(function (m) {
    if (!tour[m.id]) tour[m.id] = [m.tag || m.title, "dashboard"];
  });
  var byId = function (id) { return M.find(function (m) { return m.id === id; }); };
  var extra = window.FT_FEATURES.map(function (row) {
    return { key: row[0], label: row[1], files: row[2] };
  });
  S = S.concat(extra);
  var variants = {
    dashboard: [["Today", "dashboard-today"], ["Peach Rose", "checkin-dashboard"], ["Checked in", "@peach-rose-dashboard"], ["Matched day", "home-yesterday"]],
    block: [["Choose apps", "block-screen"], ["Saved alternatives", "@midnight-block"]],
    themes: byId("08").themes.map(function (t) { return [t.name, t.file]; }).concat([["Sage", "@sage-dashboard"]]),
    mood: byId("12").checkin.moods.map(function (m) { return [m.label, m.file]; }),
    swipe: [["Before swipe", "swipe-before"], ["Lock revealed", "swipe-after"]],
    preferred: [["Target", "preferred-usage-time"], ["Near", "@midnight-close-to-limit"], ["Over", "@midnight-over-limit-card"]],
    welcome: [["Welcome", "onboarding-1"], ["Goals", "onboarding-3"], ["Permissions", "onboarding-5"]],
    hours: [["Bars", "busiest-hours-bars"], ["Curve", "busiest-hours-curve"]],
    reports: byId("14").tabs.map(function (t) { return [t.label, t.file]; })
  };
  var variant = "";
  function options(key, m) {
    if (key === "dashboard" && m.id !== "17") return [];
    if (key === "reports" && m.id !== "14") return [];
    if (key === "welcome" && m.id !== "09") return [];
    return variants[key] || [];
  }
  function capture(m) {
    var view = S[screen], key = view.key;
    var file = (view.files || {})[m.id] || m.screens[key];
    if (!file) return null;
    var choices = options(key, m);
    if (key === "dashboard" && m.id === "17") file = "dashboard-today";
    var choice = choices.find(function (item) { return item[1] === variant; });
    if (choice) file = choice[1];
    var demo = /^(checkin-|swipe-)/.test(file);
    var sample = file[0] === "@";
    var src = sample ? "img/examples/" + file.slice(1) + ".png" : full(demo ? "12" : m.id, file);
    var name = choices.find(function (item) { return item[1] === file; });
    var note = sample ? "Example · build unknown" : demo ? "Peach Rose · dev 139 demo" :
      file === "dashboard-today" ? "Midnight · Today · real phone" :
      key === "dashboard" ? "Midnight · Yesterday" : view.label;
    return { src: src, note: note, file: file, choices: choices,
      caption: view.label + (name ? " · " + name[0] : "") + (note === view.label ? "" : " · " + note) +
        (sample || demo ? "" : " · " + fmtDate(m.date, true) + " · " + m.build) };
  }
  function showScreen(key) {
    screen = S.findIndex(function (view) { return view.key === key; });
    variant = "";
  }
  var menu = $("features");
  var smallViewport = window.matchMedia("(max-width: 879px)");
  function fillMenu() {
    menu.length = 1;
    (smallViewport.matches ? S : extra).forEach(function (item) { menu.add(new Option(item.label, item.key)); });
    menu.value = smallViewport.matches || S[screen].files ? S[screen].key : "";
  }
  fillMenu();
  smallViewport.addEventListener("change", fillMenu);
  menu.onchange = function () {
    if (!menu.value) return;
    showScreen(menu.value);
    if (!capture(M[sel[active]])) {
      var ids = M.map(function (m, i) { return capture(m) ? i : -1; }).filter(function (i) { return i >= 0; });
      setBuild(active, active ? ids[ids.length - 1] : ids[0]);
      return;
    }
    render(true);
  };
  $("variants").onclick = function (e) {
    var button = e.target.closest("button");
    if (!button) return;
    variant = button.dataset.file;
    render(true);
    $("variants").querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  };

  $("tabs").innerHTML = S.slice(0, 4).map(function (s, i) {
    return '<button type="button" data-screen="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(s.label) + "</button>";
  }).join("");

  rail.innerHTML = M.map(function (m, i) {
    return '<li><button type="button" data-build="' + i + '" class="' + (m.major ? "major" : "") + '">' +
      '<span class="r-date">' + esc(fmtDate(m.date)) + "</span>" +
      '<span class="r-title">' + esc(tour[m.id][0]) + "</span>" +
      '<span class="r-marks"><span class="mk mk0">Before</span><span class="mk mk1">After</span></span></button></li>';
  }).join("");

  pair.innerHTML = [0, 1].map(function (s) {
    return '<div class="side" data-side="' + s + '">' +
      '<div class="side-head">' +
      '<button type="button" class="step" data-step="-1" aria-label="Older build">‹</button>' +
      '<p class="side-label"><span class="side-name">' + (s ? "After" : "Before") + '</span> <span class="side-date"></span> <span class="side-build"></span></p>' +
      '<button type="button" class="step" data-step="1" aria-label="Newer build">›</button>' +
      "</div>" +
      '<button type="button" class="phone-btn stage" aria-label="">' +
      '<span class="phone"><img class="shot on" alt="" width="720" height="1600"><img class="shot" alt="" width="720" height="1600" aria-hidden="true">' +
      '<span class="missing" hidden>Not in this build yet</span></span></button>' +
      '<p class="side-title"><a href="#"></a></p>' +
      "</div>";
  }).join("");

  var sides = pair.querySelectorAll(".side");
  var shownSrc = [null, null];

  function setImage(s, src, alt) {
    var box = sides[s], imgs = box.querySelectorAll(".shot");
    var front = box.querySelector(".shot.on") || imgs[0];
    var back = front === imgs[0] ? imgs[1] : imgs[0];
    box.querySelector(".missing").hidden = !!src;
    if (!src) { each(imgs, function (im) { im.classList.remove("on"); im.removeAttribute("src"); }); shownSrc[s] = null; return; }
    if (shownSrc[s] === src) { front.alt = alt; return; }
    shownSrc[s] = src;
    var swap = function () {
      if (shownSrc[s] !== src) return;
      back.alt = alt;
      back.classList.add("on"); front.classList.remove("on");
      back.removeAttribute("aria-hidden"); front.setAttribute("aria-hidden", "true");
    };
    back.onload = null;
    if (reduceMotion || !front.getAttribute("src")) { back.src = src; swap(); }
    else { back.onload = swap; back.src = src; if (back.complete && back.naturalWidth) { back.onload = null; swap(); } }
  }

  // Skip gaps when stepping through a single screen. A rail selection
  // can still land on a build whose opposite side lacks that feature.
  function nextIndex(side, direction) {
    var i = sel[side] + direction;
    while (M[i] && !capture(M[i])) i += direction;
    return M[i] ? i : sel[side];
  }

  function render(announce) {
    var key = S[screen].key;
    menu.value = smallViewport.matches || S[screen].files ? key : "";
    var current = capture(M[sel[active]]);
    var controls = (narrow.matches || (current && current.choices.length)) ? current : capture(M[sel[1-active]]);
    $("variants").innerHTML = controls ? controls.choices.map(function (v) {
      return '<button type="button" data-file="' + esc(v[1]) + '" aria-pressed="' +
        (controls.file === v[1]) + '">' + esc(v[0]) + '</button>';
    }).join("") : "";
    pair.dataset.active = active;
    [0, 1].forEach(function (s) {
      var m = M[sel[s]], shot = capture(m), box = sides[s];
      var label = shot ? shot.caption : S[screen].label + " · No capture for this build";
      if (!shot && S[screen].files && m.id < Object.keys(S[screen].files).sort()[0]) {
        label = S[screen].label + " · No earlier capture";
      }
      var missing = box.querySelector(".missing");
      if (!shot) {
        missing.innerHTML = '<strong>' + esc(S[screen].label) + '</strong><span>No capture for ' +
          esc(fmtDate(m.date)) + '.</span>';
      }
      box.querySelector(".stage").setAttribute("aria-disabled", String(!shot));
      setImage(s, shot && shot.src, label);
      box.querySelector(".side-date").textContent = fmtDate(m.date, true);
      box.querySelector(".side-build").textContent = m.build;
      var a = box.querySelector(".side-title a");
      a.textContent = shot ? shot.note : "View " + tour[m.id][0] + " in the timeline";
      a.href = "#m-" + m.id;
      box.querySelector(".stage").setAttribute("aria-label", (s ? "After: " : "Before: ") + label + (shot ? ". Enlarge." : "") + " Arrow keys change the build.");
      box.querySelector('[data-step="-1"]').disabled = nextIndex(s, -1) === sel[s];
      box.querySelector('[data-step="1"]').disabled = nextIndex(s, 1) === sel[s];
      box.classList.toggle("active", s === active);
      [sel[s] - 1, sel[s] + 1].forEach(function (j) {
        var n = M[j], f = n && capture(n);
        if (f) preload(f.src);
      });
    });
    each($("tabs").children, function (b) { b.setAttribute("aria-pressed", String(+b.dataset.screen === screen)); });
    each($("sides").children, function (b) { b.setAttribute("aria-pressed", String(+b.dataset.side === active)); });
    each(rail.querySelectorAll("button"), function (b, i) {
      b.classList.toggle("sel0", i === sel[0]);
      b.classList.toggle("sel1", i === sel[1]);
      if (i === sel[active]) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      b.setAttribute("aria-label", fmtDate(M[i].date, true) + ", " + M[i].build + ": " + M[i].title +
        (i === sel[0] ? ". Shown as Before" : "") + (i === sel[1] ? ". Shown as After" : ""));
    });
    var cur = rail.querySelector('[aria-current="true"]');
    if (cur && rail.scrollWidth > rail.clientWidth + 4) {
      rail.scrollTo({ left: rail.scrollLeft + cur.getBoundingClientRect().left - rail.getBoundingClientRect().left - (rail.clientWidth - cur.clientWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
    }
    if (announce) {
      var m = M[sel[active]];
      $("announce").textContent = (active ? "After: " : "Before: ") + fmtDate(m.date, true) + ", " + m.build + ", " + (current ? current.caption : "No capture");
    }
  }
  function setBuild(s, i) {
    sel[s] = Math.max(0, Math.min(M.length - 1, i));
    active = s;
    if (sel[0] > sel[1]) {
      sel.reverse();
      active = 1 - s;
    }
    render(true);
  }

  $("tabs").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    showScreen(S[+b.dataset.screen].key); render(true);
  });
  $("sides").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    active = +b.dataset.side; render(true);
  });
  rail.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var index = +b.dataset.build;
    showScreen(tour[M[index].id][1]);
    setBuild(active, index);
  });
  each(sides, function (box, s) {
    box.addEventListener("click", function (e) {
      var st = e.target.closest(".step");
      if (st) { setBuild(s, nextIndex(s, +st.dataset.step)); return; }
      if (s !== active && !narrow.matches) { active = s; render(false); }
    });
    var stage = box.querySelector(".stage");
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { setBuild(s, nextIndex(s, -1)); e.preventDefault(); }
      else if (e.key === "ArrowRight") { setBuild(s, nextIndex(s, 1)); e.preventDefault(); }
    });
    /* Swipe: on a phone-width screen it flips Before/After, elsewhere it steps the build. */
    var sx = null, sy = 0, swiped = false;
    stage.addEventListener("pointerdown", function (e) { sx = e.clientX; sy = e.clientY; swiped = false; });
    stage.addEventListener("pointerup", function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        swiped = true;
        if (narrow.matches) { active = dx < 0 ? 1 : 0; render(true); }
        else setBuild(s, nextIndex(s, dx < 0 ? 1 : -1));
      }
    });
    stage.addEventListener("pointercancel", function () { sx = null; });
    stage.addEventListener("click", function (e) {
      e.stopPropagation();
      if (swiped) { swiped = false; return; }
      if (s !== active && !narrow.matches) { active = s; render(false); }
      /* Fullscreen with build navigation for this screen. */
      if (!capture(M[sel[s]])) return;
      var list = [], start = 0;
      M.forEach(function (m, i) {
        var f = capture(m);
        if (!f) return;
        if (i === sel[s]) start = list.length;
        if (list.some(function (x) { return x.src === f.src; })) {
          if (i === sel[s]) start = list.findIndex(function (x) { return x.src === f.src; });
          return;
        }
        list.push({ src: f.src, caption: f.caption });
      });
      galleries.explore = list;
      openZoom("explore", start, stage);
    });
  });
  narrow.addEventListener("change", function () { render(false); });
  render(false);

  /* Hippo follows the colour scheme. */
  var dark = window.matchMedia("(prefers-color-scheme: dark)");
  var setPeek = function () {
    each(document.querySelectorAll("[data-peek]"), function (im) {
      im.src = "img/art/peek-" + (im.dataset.peek || (dark.matches ? "midnight" : "paper")) + ".webp";
    });
  };
  setPeek();
  if (dark.addEventListener) dark.addEventListener("change", setPeek);

  /* ---------- Timeline ---------- */
  var detailsHtml = function (m) {
    var d = m.details || {}, rows = [];
    [["problem", "The problem"], ["change", "What changed"], ["why", "Why this way"], ["note", "Note"]].forEach(function (p) {
      if (d[p[0]]) rows.push("<div><dt>" + p[1] + "</dt><dd>" + esc(d[p[0]]) + "</dd></div>");
    });
    rows.push("<div><dt>Build</dt><dd>" + esc(m.build + " · " + m.source) + (m.prs ? " · pull requests " + esc(m.prs) : "") + "</dd></div>");
    return '<details class="behind"><summary>Behind the change</summary><dl>' + rows.join("") + "</dl></details>";
  };
  var head = function (m, h) {
    return '<p class="ms-meta"><time datetime="' + m.date + '">' + esc(fmtDate(m.date, true)) + "</time>" +
      (m.tag ? '<span class="tag">' + esc(m.tag) + "</span>" : "") + "</p>" +
      "<" + h + ">" + esc(m.title) + "</" + h + ">" +
      '<p class="ms-summary">' + esc(m.summary) + "</p>";
  };

  var layouts = {
    spotlight: function (m, flip) {
      var ex = m.extras || [];
      if (m.id === "17") ex = [{ demo: true }].concat(ex);
      return '<div class="spot' + (flip ? " flip" : "") + '">' +
        '<div class="spot-text">' + head(m, "h3") + detailsHtml(m) + "</div>" +
        '<div class="spot-phones n' + Math.min(ex.length, 3) + '">' +
        ex.map(function (e, i) {
          if (e.demo) return '<figure class="lead">' +
          phone({group:"timeline", id:"17", file:"dashboard-today", caption:"Today · Midnight · real phone"}) +
          '<figcaption>Today, with the check-in at the top</figcaption></figure>';
          return fig(m, e, i ? "" : "lead", "(max-width: 639px) 70vw, 320px"); }).join("") +
        "</div></div>";
    },
    wide: function (m) {
      return '<div class="wide">' +
        '<div class="wide-text">' + head(m, "h3") + detailsHtml(m) + "</div>" +
        '<div class="wide-phones">' + (m.extras || []).map(function (e) { return fig(m, e, "", "(max-width: 639px) 70vw, 340px"); }).join("") + "</div></div>";
    },
    themes: function (m) {
      var t = m.themes;
      t.forEach(function (th) { addShot("timeline", full(m.id, th.file), th.name + " theme · " + fmtDate(m.date) + ", " + m.build); });
      return '<div class="themes" style="--glow:' + t[0].swatch + '">' +
        '<div class="spot-text">' + head(m, "h3") +
        '<div class="swatches" role="group" aria-label="Theme">' +
        t.map(function (th, i) {
          return '<button type="button" data-theme-i="' + i + '" aria-pressed="' + (i === 0) + '" style="--sw:' + th.swatch + '"><span class="dot" aria-hidden="true"></span>' + esc(th.name) + "</button>";
        }).join("") + "</div>" + detailsHtml(m) + "</div>" +
        '<div class="theme-stage">' +
        '<figure class="lead"><button type="button" class="phone-btn" data-theme-zoom aria-label="Enlarge: theme screenshot"><span class="phone">' +
        t.map(function (th, i) {
          return '<img class="shot' + (i ? "" : " on") + '" src="' + thumb(m.id, th.file) + '" srcset="' + thumb(m.id, th.file) + " 360w, " + full(m.id, th.file) + ' 720w" sizes="(max-width: 639px) 70vw, 320px" width="360" height="800" loading="lazy" alt="' + esc("Dashboard in the " + th.name + " theme, " + m.build) + '"' + (i ? ' aria-hidden="true"' : "") + ">";
        }).join("") + '</span></button><figcaption data-theme-cap>' + esc(t[0].name) + "</figcaption></figure>" +
        (m.extras || []).map(function (e) { return fig(m, e, "", "(max-width: 639px) 60vw, 260px"); }).join("") +
        "</div></div>";
    },
    tabs: function (m) {
      var t = m.tabs;
      t.forEach(function (tb) { addShot("timeline", full(m.id, tb.file), "Reports: " + tb.label + " · " + fmtDate(m.date) + ", " + m.build); });
      return '<div class="spot flip tabs-l">' +
        '<div class="spot-text">' + head(m, "h3") + detailsHtml(m) + "</div>" +
        '<div class="tab-stage"><div class="seg" role="group" aria-label="Reports period">' +
        t.map(function (tb, i) { return '<button type="button" data-tab-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(tb.label) + "</button>"; }).join("") +
        '</div><button type="button" class="phone-btn" data-tab-zoom aria-label="Enlarge: Reports"><span class="phone">' +
        t.map(function (tb, i) {
          return '<img class="shot' + (i ? "" : " on") + '" src="' + thumb(m.id, tb.file) + '" srcset="' + thumb(m.id, tb.file) + " 360w, " + full(m.id, tb.file) + ' 720w" sizes="(max-width: 639px) 80vw, 340px" width="360" height="800" loading="lazy" alt="' + esc("Reports, " + tb.label + " tab, " + m.build) + '"' + (i ? ' aria-hidden="true"' : "") + ">";
        }).join("") + "</span></button></div></div>";
    },
    checkin: function (m) {
      var c = m.checkin, moods = c.moods;
      moods.forEach(function (md) { addShot("checkin", full(m.id, md.file), "Daily check-in: " + md.label + " · " + c.build + ", Peach Rose"); });
      var dashI = addShot("checkin", full(m.id, c.dashboard), "Dashboard with the check-in banner · " + c.build + ", Peach Rose");
      var icon = {
        calm: '<path d="M6 18c0-7 5-12 12-12 0 7-5 12-12 12Zm0 0 7-7"/>',
        balanced: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
        overwhelmed: '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z"/>'
      };
      return '<div class="checkin" data-mood="initial">' +
        '<div class="ci-text">' + head(m, "h3") +
        '<div class="moods" role="group" aria-label="How did today feel?">' +
        moods.slice(1).map(function (md, i) {
          return '<button type="button" data-mood-i="' + (i + 1) + '" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true">' + icon[md.key] + "</svg>" + esc(md.label) + "</button>";
        }).join("") + "</div>" +
        '<p class="ci-note">Pick a mood. Captured in ' + esc(c.build) + " with the Peach Rose theme.</p>" +
        "</div>" +
        '<figure class="ci-dash"><button type="button" class="phone-btn" data-group="checkin" data-zoom="' + dashI + '" aria-label="Enlarge: dashboard with the check-in banner">' +
        '<span class="phone"><img src="' + thumb(m.id, c.dashboard) + '" srcset="' + thumb(m.id, c.dashboard) + " 360w, " + full(m.id, c.dashboard) + ' 720w" sizes="(max-width: 639px) 60vw, 240px" width="360" height="800" loading="lazy" alt="Dashboard with the hippo peeking over a How did today feel? banner"></span></button>' +
        "<figcaption>The hippo peeks in on today's dashboard</figcaption></figure>" +
        '<figure class="ci-main"><button type="button" class="phone-btn" data-mood-zoom aria-label="Enlarge: daily check-in"><span class="phone">' +
        moods.map(function (md, i) {
          return '<img class="shot' + (i ? "" : " on") + '" src="' + thumb(m.id, md.file) + '" srcset="' + thumb(m.id, md.file) + " 360w, " + full(m.id, md.file) + ' 720w" sizes="(max-width: 639px) 80vw, 340px" width="360" height="800" loading="lazy" alt="' + esc("Daily check-in, " + md.label) + '"' + (i ? ' aria-hidden="true"' : "") + ">";
        }).join("") + "</span></button></figure>" +
        "</div>" + gesture(m) + '<div class="ci-after">' + detailsHtml(m) +
        (m.extras && m.extras.length ? '<div class="mini">' + m.extras.map(function (e) { return fig(m, e, "", "180px"); }).join("") + "</div>" : "") + "</div>";
    }
  };

  function gesture(m) {
    var g = m.checkin.swipe, b = m.checkin.build;
    addShot("checkin", full(m.id, g.before), "Today's app cards · " + b + ", Peach Rose");
    addShot("checkin", full(m.id, g.after), "Card swiped left: the lock is revealed · " + b + ", Peach Rose");
    return '<div class="gesture">' +
      '<div class="g-text"><h4>Swipe to pause an app</h4>' +
      "<p>Swipe one of today's cards to the left and a lock appears. Tap it to pause that app for 30 minutes, or hold it to pick another length. A swipe alone never blocks.</p>" +
      '<button type="button" class="pill" data-swipe-toggle aria-pressed="false">Show the swipe</button></div>' +
      '<div class="g-stage" data-swipe tabindex="0" role="img" aria-label="Today\'s app cards. Drag left, or use the button, to reveal the lock.">' +
      '<span class="phone"><img class="shot on" src="' + thumb(m.id, g.before) + '" srcset="' + thumb(m.id, g.before) + " 360w, " + full(m.id, g.before) + ' 720w" sizes="(max-width: 639px) 80vw, 320px" width="360" height="800" loading="lazy" alt="">' +
      '<img class="shot after" src="' + thumb(m.id, g.after) + '" srcset="' + thumb(m.id, g.after) + " 360w, " + full(m.id, g.after) + ' 720w" sizes="(max-width: 639px) 80vw, 320px" width="360" height="800" loading="lazy" alt="">' +
      '<span class="hand" aria-hidden="true"></span></span></div></div>';
  }

  var compact = function (m) {
    return '<div class="compact" id="m-' + esc(m.id) + '">' +
      '<div class="c-text">' + head(m, "h3") + detailsHtml(m) + "</div>" +
      '<div class="c-phones">' + (m.extras || []).slice(0, 3).map(function (e) { return fig(m, e, "", "(max-width: 639px) 46vw, 200px"); }).join("") + "</div></div>";
  };

  /* Major milestones get a layout of their own; runs of minor ones share a row. */
  var flip = false, items = [], run = [];
  var flush = function () {
    if (!run.length) return;
    items.push('<li class="ms minor n' + run.length + '">' + run.map(compact).join("") + "</li>");
    run = [];
  };
  M.forEach(function (m) {
    if (!(m.major && layouts[m.layout])) { run.push(m); return; }
    flush();
    items.push('<li class="ms major l-' + m.layout + '" id="m-' + esc(m.id) + '">' + layouts[m.layout](m, flip) + "</li>");
    if (m.layout === "spotlight") flip = !flip;
  });
  flush();
  $("list").innerHTML = items.join("");

  /* Theme switcher */
  each(document.querySelectorAll(".themes"), function (box) {
    var m = M.filter(function (x) { return x.layout === "themes"; })[0], cur = 0;
    var base = galleries.timeline.findIndex(function (g) { return g.src === full(m.id, m.themes[0].file); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-theme-i]");
      if (b) {
        cur = +b.dataset.themeI;
        each(box.querySelectorAll("[data-theme-i]"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        each(box.querySelectorAll(".theme-stage .lead .shot"), function (im, i) {
          im.classList.toggle("on", i === cur);
          if (i === cur) im.removeAttribute("aria-hidden"); else im.setAttribute("aria-hidden", "true");
        });
        box.querySelector("[data-theme-cap]").textContent = m.themes[cur].name;
        box.style.setProperty("--glow", m.themes[cur].swatch);
      }
      var z = e.target.closest("[data-theme-zoom]");
      if (z) openZoom("timeline", base + cur, z);
    });
  });

  /* Reports tabs */
  each(document.querySelectorAll(".tab-stage"), function (box) {
    var m = M.filter(function (x) { return x.layout === "tabs"; })[0], cur = 0;
    var base = galleries.timeline.findIndex(function (g) { return g.src === full(m.id, m.tabs[0].file); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tab-i]");
      if (b) {
        cur = +b.dataset.tabI;
        each(box.querySelectorAll("[data-tab-i]"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        each(box.querySelectorAll(".shot"), function (im, i) {
          im.classList.toggle("on", i === cur);
          if (i === cur) im.removeAttribute("aria-hidden"); else im.setAttribute("aria-hidden", "true");
        });
      }
      var z = e.target.closest("[data-tab-zoom]");
      if (z) openZoom("timeline", base + cur, z);
    });
  });

  /* Mood selector */
  each(document.querySelectorAll(".checkin"), function (box) {
    var cur = 0, buttons = box.querySelectorAll("[data-mood-i]"), shots = box.querySelectorAll(".ci-main .shot");
    var m = M.filter(function (x) { return x.layout === "checkin"; })[0];
    var setMood = function (i) {
      cur = i;
      box.dataset.mood = m.checkin.moods[i].key;
      each(buttons, function (b) { b.setAttribute("aria-pressed", String(+b.dataset.moodI === i)); });
      each(shots, function (im, j) {
        im.classList.toggle("on", j === i);
        if (j === i) im.removeAttribute("aria-hidden"); else im.setAttribute("aria-hidden", "true");
      });
    };
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-mood-i]");
      if (b) { var i = +b.dataset.moodI; setMood(i === cur ? 0 : i); return; }
      var z = e.target.closest("[data-mood-zoom]");
      if (z) openZoom("checkin", cur, z);
    });
  });

  /* Swipe-to-block demo: drag left reveals, drag right hides. */
  each(document.querySelectorAll(".gesture"), function (box) {
    var stage = box.querySelector("[data-swipe]"), btn = box.querySelector("[data-swipe-toggle]");
    var open = false, sx = null, start = 0;
    var set = function (p, animate) {
      stage.classList.toggle("dragging", !animate);
      stage.style.setProperty("--p", p);
    };
    var settle = function (o) {
      open = o; set(o ? 1 : 0, true);
      btn.setAttribute("aria-pressed", String(o));
      btn.textContent = o ? "Swipe back" : "Show the swipe";
      stage.setAttribute("aria-label", o ? "The card is swiped left and the lock is revealed." : "Today's app cards. Drag left, or use the button, to reveal the lock.");
      box.classList.add("tried");
    };
    btn.addEventListener("click", function () { settle(!open); });
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { settle(true); e.preventDefault(); }
      else if (e.key === "ArrowRight") { settle(false); e.preventDefault(); }
    });
    stage.addEventListener("dragstart", function (e) { e.preventDefault(); });
    stage.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse") e.preventDefault();
      sx = e.clientX; start = open ? 1 : 0;
      if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (sx === null) return;
      /* Snap between the two real states rather than blending them. */
      var p = start + (sx - e.clientX) / 120;
      set(p > (start ? 0.65 : 0.35) ? 1 : 0, true);
    });
    var end = function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) < 6) { settle(!open); return; }
      settle(start - dx / 120 > (start ? 0.65 : 0.35));
    };
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", function () { sx = null; settle(open); });
  });

  /* ---------- Lightbox ---------- */
  var dlg = $("zoom"), zg = "timeline", zi = 0, opener = null;
  function zoomTo(i) {
    var g = galleries[zg];
    zi = (i + g.length) % g.length;
    $("zoomImg").src = g[zi].src;
    $("zoomImg").alt = g[zi].caption;
    $("zoomCap").textContent = g[zi].caption + "  ·  " + (zi + 1) + " / " + g.length;
    preload(g[(zi + 1) % g.length].src);
    preload(g[(zi - 1 + g.length) % g.length].src);
  }
  function openZoom(group, i, from) {
    zg = group; opener = from;
    zoomTo(i);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    $("zoomClose").focus();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-zoom][data-group]");
    if (b) openZoom(b.dataset.group, +b.dataset.zoom, b);
  });
  var closeZoom = function () { dlg.close ? dlg.close() : dlg.removeAttribute("open"); };
  dlg.addEventListener("close", function () { if (opener) opener.focus(); });
  $("zoomClose").addEventListener("click", closeZoom);
  $("zoomPrev").addEventListener("click", function () { zoomTo(zi - 1); });
  $("zoomNext").addEventListener("click", function () { zoomTo(zi + 1); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) closeZoom(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { zoomTo(zi - 1); e.preventDefault(); }
    else if (e.key === "ArrowRight") { zoomTo(zi + 1); e.preventDefault(); }
  });
  var zx = null;
  dlg.addEventListener("pointerdown", function (e) { zx = e.clientX; });
  dlg.addEventListener("pointerup", function (e) {
    if (zx === null) return;
    var dx = e.clientX - zx; zx = null;
    if (Math.abs(dx) > 50) zoomTo(zi + (dx < 0 ? 1 : -1));
  });
})();
