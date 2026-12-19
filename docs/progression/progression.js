/* FocusTrace product evolution: renders milestones.js. Zero external dependencies. */
(function () {
  "use strict";

  var M = window.FT_MILESTONES || [];
  var S = (window.FT_SCREENS || []).slice(0, 4);
  if (!M.length || !S.length) return;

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

  var tour = window.FT_TOUR || {};
  var shortLabel = function (m) {
    return (tour[m.id] && tour[m.id][0]) || m.tag || m.title;
  };

  var preloaded = {};
  var preload = function (src) {
    if (src && !preloaded[src]) {
      preloaded[src] = 1;
      var im = new Image();
      im.src = src;
    }
  };

  /* ---------- Theme Toggle & Peeking Hippo ---------- */
  var darkMQ = window.matchMedia("(prefers-color-scheme: dark)");
  var root = document.documentElement;

  var isDarkActive = function () {
    if (root.dataset.theme === "dark") return true;
    if (root.dataset.theme === "light") return false;
    return darkMQ.matches;
  };

  var syncPeek = function () {
    var art = isDarkActive() ? "midnight" : "paper";
    each(document.querySelectorAll("[data-peek]"), function (im) {
      im.src = "img/art/peek-" + art + ".webp";
    });
  };

  try {
    var savedTheme = localStorage.getItem("ft-progression-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      root.dataset.theme = savedTheme;
    }
  } catch (e) {}

  syncPeek();
  if (darkMQ.addEventListener) darkMQ.addEventListener("change", syncPeek);

  var themeBtn = $("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = isDarkActive() ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("ft-progression-theme", next); } catch (e) {}
      syncPeek();
    });
  }

  /* ---------- Lightbox Galleries ---------- */
  var galleries = {};
  var addShot = function (group, src, caption) {
    (galleries[group] = galleries[group] || []).push({ src: src, caption: caption });
    return galleries[group].length - 1;
  };

  var phoneBtnHtml = function (opt) {
    var i = addShot(opt.group, full(opt.id, opt.file), opt.caption);
    return '<button type="button" class="phone-btn" data-group="' + esc(opt.group) + '" data-zoom="' + i + '" aria-label="Enlarge: ' + esc(opt.caption) + '">' +
      '<span class="phone"><img src="' + thumb(opt.id, opt.file) + '" srcset="' + thumb(opt.id, opt.file) + " 360w, " + full(opt.id, opt.file) + ' 720w" sizes="' + (opt.sizes || "240px") + '" width="360" height="800" loading="lazy" decoding="async" alt="' + esc(opt.caption) + '"></span>' +
      '<span class="zoom-badge" aria-hidden="true">Zoom</span></button>';
  };

  var figHtml = function (m, e, sizes) {
    return "<figure>" +
      phoneBtnHtml({
        group: "timeline",
        id: m.id,
        file: e.file,
        caption: e.caption + " · " + fmtDate(m.date, true) + " (" + m.build + ")",
        sizes: sizes || "(max-width: 639px) 46vw, 230px"
      }) +
      "<figcaption>" + esc(e.caption) + "</figcaption></figure>";
  };

  /* ---------- Section 1: Side-by-Side Comparator ---------- */
  var screenIdx = 0;
  var sel = [0, M.length - 1];
  var latestTodayMode = true; /* true = real-phone Today (default final dashboard); false = matched Midnight Yesterday */
  var playTimer = null;

  var pair = $("pair");
  var rail = $("rail");
  var playBtn = $("playBtn");
  var playLabel = $("playLabel");
  var resetBtn = $("resetBtn");
  var scrubSpan = $("scrubSpan");

  $("tabs").innerHTML = S.map(function (s, i) {
    return '<button type="button" id="tab-' + esc(s.key) + '" data-screen="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(s.label) + "</button>";
  }).join("");

  rail.style.gridTemplateColumns = "repeat(" + M.length + ", minmax(0, 1fr))";
  /* Choose well-spaced labels along the 17-node scrubber so text never collides */
  var labeledIds = { "00": 1, "03": 1, "08": 1, "10": 1, "12": 1, "15": 1 };
  labeledIds[M[M.length - 1].id] = 1;

  rail.innerHTML = M.map(function (m, i) {
    var isEdge = i === 0 || i === M.length - 1;
    var showLbl = labeledIds[m.id] || isEdge;
    var tip = fmtDate(m.date) + " · " + shortLabel(m) + " (" + m.build + ")";
    return '<li><button type="button" data-build="' + i + '" class="' + (m.major ? "major" : "") + '" data-tip="' + esc(tip) + '" aria-label="' + esc(tip) + '">' +
      '<span class="dot" aria-hidden="true"></span>' +
      (showLbl ? '<span class="r-lbl' + (isEdge ? " edge-lbl" : "") + '">' + esc(fmtDate(m.date)) + "</span>" : '<span class="r-lbl" aria-hidden="true"></span>') +
      "</button></li>";
  }).join("");

  /* Vertical build list beside the phones (desktop). */
  var buildList = $("buildList");
  buildList.innerHTML = M.map(function (m, i) {
    return '<li><button type="button" data-build="' + i + '" class="' + (m.major ? "major" : "") + '" aria-label="' +
      esc(fmtDate(m.date, true) + ", " + m.build + ": " + shortLabel(m)) + '">' +
      '<span class="b-date">' + esc(fmtDate(m.date)) + '</span>' +
      '<span class="b-title">' + esc(shortLabel(m)) + '</span>' +
      '<span class="b-mark b-before">Before</span><span class="b-mark b-after">After</span></button></li>';
  }).join("");

  var buildOptionsHtml = M.map(function (m, i) {
    return '<option value="' + i + '">' + esc(fmtDate(m.date) + " · " + shortLabel(m)) + "</option>";
  }).join("");

  var sideHtml = function (s) {
    var isAfter = s === 1;
    return '<div class="side" data-side="' + s + '">' +
      '<div class="side-bar">' +
        '<div class="side-role-row">' +
          '<span class="role-tag" data-role-tag>' + (isAfter ? "Latest" : "Start") + "</span>" +
          (isAfter
            ? '<span class="theme-chip-toggle" id="todayToggle" hidden role="group" aria-label="Latest dashboard session">' +
                '<button type="button" data-today="0" aria-pressed="true" title="Matched Midnight Yesterday capture">Matched</button>' +
                '<button type="button" data-today="1" aria-pressed="false" title="Today on a real phone, with the check-in">Today</button>' +
              "</span>"
            : "") +
        "</div>" +
        '<div class="picker-row">' +
          '<button type="button" class="step" data-step="-1" aria-label="Previous build">‹</button>' +
          '<select class="build-select" id="' + (isAfter ? "selAfter" : "selBefore") + '" aria-label="' + (isAfter ? "After build" : "Before build") + '">' + buildOptionsHtml + "</select>" +
          '<button type="button" class="step" data-step="1" aria-label="Next build">›</button>' +
        "</div>" +
      "</div>" +
      '<button type="button" class="phone-btn stage" aria-label="">' +
        '<span class="phone">' +
          '<img class="shot on" alt="" width="720" height="1600" decoding="async">' +
          '<img class="shot" alt="" width="720" height="1600" decoding="async" aria-hidden="true">' +
        "</span>" +
        '<span class="zoom-badge" aria-hidden="true">Zoom</span>' +
      "</button>" +
      '<p class="side-caption"><a href="#"></a></p>' +
    "</div>";
  };

  pair.innerHTML = sideHtml(0) +
    '<div class="pair-arrow" aria-hidden="true">' +
      '<span class="pair-arrow-circle">→</span>' +
      '<span class="pair-arrow-delta" id="pairDelta"></span>' +
    "</div>" +
    sideHtml(1);

  var sides = pair.querySelectorAll(".side");
  var shownSrc = [null, null];
  var reqToken = [0, 0];

  function captureFor(m, isAfterSlot) {
    var view = S[screenIdx];
    var key = view.key;
    var file = m.screens[key];
    if (!file) return null;

    if (isAfterSlot && key === "dashboard" && m.id === "17" && latestTodayMode) {
      return {
        src: full("17", "dashboard-today"),
        note: "Today · real phone",
        caption: "Dashboard · Today, real phone · " + fmtDate(m.date, true) + " · " + m.build
      };
    }

    return {
      src: full(m.id, file),
      note: shortLabel(m) + " · " + m.build,
      caption: view.label + " · " + fmtDate(m.date, true) + " · " + m.build + " (" + m.title + ")"
    };
  }

  function setImage(s, src, alt) {
    var box = sides[s];
    var imgs = box.querySelectorAll(".shot");
    var front = box.querySelector(".shot.on") || imgs[0];
    var back = front === imgs[0] ? imgs[1] : imgs[0];

    if (!src) return;
    if (shownSrc[s] === src && front.getAttribute("src") === src) {
      front.alt = alt;
      return;
    }

    var token = ++reqToken[s];
    var commitSwap = function () {
      if (reqToken[s] !== token) return;
      shownSrc[s] = src;
      back.alt = alt;
      back.classList.add("on");
      front.classList.remove("on");
      back.removeAttribute("aria-hidden");
      front.setAttribute("aria-hidden", "true");
    };

    back.onload = null;
    back.onerror = null;

    if (reduceMotion || !front.getAttribute("src")) {
      back.src = src;
      commitSwap();
      return;
    }

    back.onload = commitSwap;
    back.onerror = function () {
      if (reqToken[s] !== token) return;
      /* Retry direct assignment on transient failure so stale frame never sticks */
      front.src = src;
      front.alt = alt;
      shownSrc[s] = src;
    };
    back.src = src;
    if (back.complete && back.naturalWidth) {
      back.onload = null;
      commitSwap();
    }
  }

  function stopPlay() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
    playBtn.setAttribute("aria-pressed", "false");
    playBtn.querySelector(".play-ic").textContent = "▶";
    playLabel.textContent = "Play 17 builds";
  }

  function renderCompare(shouldAnnounce) {
    var view = S[screenIdx];
    var showTodaySwitch = view.key === "dashboard" && M[sel[1]].id === "17";
    var todayToggle = $("todayToggle");
    if (todayToggle) {
      todayToggle.hidden = !showTodaySwitch;
      each(todayToggle.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", String((+b.dataset.today === 1) === latestTodayMode));
      });
    }

    [0, 1].forEach(function (s) {
      var idx = sel[s];
      var m = M[idx];
      var shot = captureFor(m, s === 1);
      var box = sides[s];

      var roleTag = box.querySelector("[data-role-tag]");
      if (s === 0) roleTag.textContent = idx === 0 ? "Start" : "Before";
      else roleTag.textContent = idx === M.length - 1 ? "Latest" : "After";

      var selectEl = box.querySelector(".build-select");
      selectEl.value = String(idx);

      setImage(s, shot && shot.src, shot ? shot.caption : view.label);

      var link = box.querySelector(".side-caption a");
      link.textContent = shot ? shot.note + "\u00a0\u2193" : m.title;
      link.href = "#m-" + m.id;

      var stage = box.querySelector(".stage");
      stage.setAttribute("aria-label", (s ? "After: " : "Before: ") + (shot ? shot.caption : view.label) + ". Click to enlarge.");

      box.querySelector('[data-step="-1"]').disabled = idx <= 0;
      box.querySelector('[data-step="1"]').disabled = idx >= M.length - 1;

      /* Preload adjacent builds for instant stepping */
      [idx - 1, idx + 1].forEach(function (adj) {
        if (M[adj]) {
          var nextShot = captureFor(M[adj], s === 1);
          if (nextShot) preload(nextShot.src);
        }
      });
    });

    var diff = sel[1] - sel[0];
    var deltaText = diff === 0 ? "Same build" : "+" + diff + (diff === 1 ? " build" : " builds");
    $("pairDelta").textContent = deltaText;
    scrubSpan.textContent = fmtDate(M[sel[0]].date) + " → " + fmtDate(M[sel[1]].date) + " (" + deltaText + ")";

    resetBtn.hidden = sel[0] === 0 && sel[1] === M.length - 1 && latestTodayMode;

    each($("tabs").children, function (b) {
      b.setAttribute("aria-pressed", String(+b.dataset.screen === screenIdx));
    });

    each(buildList.querySelectorAll("button"), function (btn, i) {
      btn.classList.toggle("sel0", i === sel[0] && sel[0] !== sel[1]);
      btn.classList.toggle("sel1", i === sel[1]);
      if (i === sel[1]) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    });

    var railItems = rail.querySelectorAll("li");
    each(railItems, function (li, i) {
      var btn = li.querySelector("button");
      li.classList.toggle("in-range", i > sel[0] && i <= sel[1]);
      btn.classList.toggle("sel0", i === sel[0] && sel[0] !== sel[1]);
      btn.classList.toggle("sel1", i === sel[1]);
      if (i === sel[1]) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    });

    if (shouldAnnounce) {
      var mAfter = M[sel[1]];
      $("announce").textContent = view.label + " comparison: " + fmtDate(M[sel[0]].date) + " versus " + fmtDate(mAfter.date) + " (" + mAfter.build + ")";
    }
  }

  function updateSideBuild(s, nextIdx) {
    var clamped = Math.max(0, Math.min(M.length - 1, nextIdx));
    sel[s] = clamped;
    /* Keep chronological order intuitive without swapping left/right slots */
    if (s === 0 && sel[0] > sel[1]) {
      sel[1] = sel[0];
    } else if (s === 1 && sel[1] < sel[0]) {
      sel[0] = sel[1];
    }
    renderCompare(true);
  }

  $("tabs").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    screenIdx = +b.dataset.screen;
    renderCompare(true);
  });

  var todayToggleEl = $("todayToggle");
  if (todayToggleEl) {
    todayToggleEl.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      stopPlay();
      latestTodayMode = +b.dataset.today === 1;
      renderCompare(true);
    });
  }

  var onRailClick = function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    stopPlay();
    var idx = +b.dataset.build;
    if (idx < sel[0]) sel[0] = 0;
    sel[1] = idx;
    renderCompare(true);
  };
  rail.addEventListener("click", onRailClick);
  buildList.addEventListener("click", onRailClick);

  playBtn.addEventListener("click", function () {
    if (playTimer) {
      stopPlay();
      return;
    }
    latestTodayMode = false;
    sel[0] = 0;
    if (sel[1] >= M.length - 1 || sel[1] <= 0) sel[1] = 1;
    playBtn.setAttribute("aria-pressed", "true");
    playBtn.querySelector(".play-ic").textContent = "❚❚";
    playLabel.textContent = "Pause";
    renderCompare(true);

    playTimer = setInterval(function () {
      if (sel[1] >= M.length - 1) {
        stopPlay();
        return;
      }
      sel[1] += 1;
      renderCompare(false);
      if (sel[1] >= M.length - 1) {
        stopPlay();
      }
    }, 950);
  });

  resetBtn.addEventListener("click", function () {
    stopPlay();
    sel = [0, M.length - 1];
    latestTodayMode = true;
    renderCompare(true);
  });

  each(sides, function (box, s) {
    box.addEventListener("click", function (e) {
      var st = e.target.closest(".step");
      if (st) {
        stopPlay();
        updateSideBuild(s, sel[s] + (+st.dataset.step));
      }
    });

    var selectEl = box.querySelector(".build-select");
    selectEl.addEventListener("change", function () {
      stopPlay();
      updateSideBuild(s, +selectEl.value);
    });

    var stage = box.querySelector(".stage");
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        stopPlay();
        updateSideBuild(s, sel[s] - 1);
        e.preventDefault();
      } else if (e.key === "ArrowRight") {
        stopPlay();
        updateSideBuild(s, sel[s] + 1);
        e.preventDefault();
      }
    });

    stage.addEventListener("click", function () {
      stopPlay();
      var list = [];
      var startIdx = 0;
      M.forEach(function (m, i) {
        var f = captureFor(m, s === 1 && i === sel[1]);
        if (!f) return;
        if (i === sel[s]) startIdx = list.length;
        list.push({ src: f.src, caption: f.caption });
      });
      galleries.explore = list;
      openZoom("explore", startIdx, stage);
    });
  });

  renderCompare(false);

  /* ---------- Section 2: Chapters & Progressive Story Cards ---------- */
  var detailsHtml = function (m) {
    var d = m.details || {};
    var rows = [];
    [["problem", "Problem"], ["change", "What changed"], ["why", "Why this approach"], ["note", "Note"]].forEach(function (p) {
      if (d[p[0]]) rows.push("<div><dt>" + p[1] + "</dt><dd>" + esc(d[p[0]]) + "</dd></div>");
    });
    rows.push("<div><dt>Build</dt><dd>" + esc(m.build + " · " + m.source) + (m.prs ? " · PR " + esc(m.prs) : "") + "</dd></div>");
    return '<details class="behind"><summary>Behind the change</summary><dl>' + rows.join("") + "</dl></details>";
  };

  var metaAndTitleHtml = function (m) {
    return '<p class="ms-meta"><time datetime="' + esc(m.date) + '">' + esc(fmtDate(m.date, true)) + "</time>" +
      "<span>· " + esc(m.build) + "</span>" +
      (m.tag ? '<span class="tag">' + esc(m.tag) + "</span>" : "") + "</p>" +
      "<h3>" + esc(m.title) + "</h3>" +
      '<p class="ms-summary">' + esc(m.summary) + "</p>";
  };

  /* Renderers for each major milestone layout — always uniform 2-column rhythm */
  var renderMajorCard = function (m) {
    /* 1. Latest milestone (#m-17): Today phone + interactive switcher for Journey / Block / Welcome */
    if (m.id === "17") {
      var views17 = [
        { label: "Focus Journey", file: "journey", caption: "Focus journey on a real phone, with a week of check-ins" },
        { label: "Block screen", file: "block-screen", caption: "Block screen suggesting alternatives" },
        { label: "Welcome", file: "onboarding-1", caption: "Onboarding welcome with the hippo" }
      ];
      var base17 = galleries.timeline ? galleries.timeline.length : 0;
      var todayFig = "<figure>" +
        phoneBtnHtml({
          group: "timeline",
          id: "17",
          file: "dashboard-today",
          caption: "Today, with the check-in · real phone",
          sizes: "(max-width: 639px) 46vw, 230px"
        }) +
        "<figcaption>Today, with the check-in at the top</figcaption></figure>";

      var switcherBase = galleries.timeline.length;
      views17.forEach(function (v) {
        addShot("timeline", full(m.id, v.file), v.caption + " · " + fmtDate(m.date, true) + " (" + m.build + ")");
      });

      return '<article class="story-card" id="m-' + esc(m.id) + '" data-latest-card data-zoom-base="' + switcherBase + '">' +
        '<div class="card-copy">' +
          metaAndTitleHtml(m) +
          '<div class="card-controls">' +
            '<span class="ctrl-label">Companion screens</span>' +
            '<div class="pill-group" role="group" aria-label="Latest build screens">' +
              views17.map(function (v, i) {
                return '<button type="button" data-v17="' + i + '" data-cap="' + esc(v.caption) + '" aria-pressed="' + (i === 0) + '">' + esc(v.label) + "</button>";
              }).join("") +
            "</div>" +
          "</div>" +
          detailsHtml(m) +
        "</div>" +
        '<div class="card-stage">' +
          todayFig +
          '<figure class="v17-stage">' +
            '<button type="button" class="phone-btn" data-v17-zoom aria-label="Enlarge companion screenshot">' +
              '<span class="phone">' +
                views17.map(function (v, i) {
                  return '<img class="shot' + (i === 0 ? " on" : "") + '" src="' + thumb(m.id, v.file) + '" srcset="' + thumb(m.id, v.file) + " 360w, " + full(m.id, v.file) + ' 720w" sizes="(max-width: 639px) 46vw, 230px" width="360" height="800" loading="lazy" alt="' + esc(v.caption) + '"' + (i ? ' aria-hidden="true"' : "") + ">";
                }).join("") +
              '</span><span class="zoom-badge" aria-hidden="true">Zoom</span>' +
            "</button>" +
            '<figcaption data-v17-cap>' + esc(views17[0].caption) + "</figcaption>" +
          "</figure>" +
        "</div>" +
      "</article>";
    }

    /* 2. Themes & Preferred usage (#m-08): 2 balanced phones (Theme switcher + Soft target/Picker switcher) */
    if (m.layout === "themes" && m.themes) {
      var tList = m.themes;
      var themeBase = galleries.timeline ? galleries.timeline.length : 0;
      tList.forEach(function (th) {
        addShot("timeline", full(m.id, th.file), th.name + " theme · " + fmtDate(m.date, true) + " (" + m.build + ")");
      });

      var ex08 = m.extras || [];
      var ex08Base = galleries.timeline.length;
      ex08.forEach(function (e) {
        addShot("timeline", full(m.id, e.file), e.caption + " · " + fmtDate(m.date, true) + " (" + m.build + ")");
      });

      return '<article class="story-card" id="m-' + esc(m.id) + '" data-themes-card data-theme-base="' + themeBase + '" data-ex08-base="' + ex08Base + '">' +
        '<div class="card-copy">' +
          metaAndTitleHtml(m) +
          '<div class="card-controls">' +
            '<span class="ctrl-label">Preview palette</span>' +
            '<div class="swatches" role="group" aria-label="App theme">' +
              tList.map(function (th, i) {
                return '<button type="button" data-theme-i="' + i + '" data-name="' + esc(th.name) + '" aria-pressed="' + (i === 0) + '" style="--sw:' + esc(th.swatch) + '"><span class="dot" aria-hidden="true"></span>' + esc(th.name) + "</button>";
              }).join("") +
            "</div>" +
          "</div>" +
          detailsHtml(m) +
        "</div>" +
        '<div class="card-stage">' +
          '<div class="stage-col">' +
            '<div class="mini-bar" aria-hidden="true"><button type="button" aria-pressed="true" tabindex="-1">Theme</button></div>' +
            '<figure style="width:100%">' +
              '<button type="button" class="phone-btn" data-theme-zoom aria-label="Enlarge theme screenshot">' +
                '<span class="phone">' +
                  tList.map(function (th, i) {
                    return '<img class="shot' + (i === 0 ? " on" : "") + '" src="' + thumb(m.id, th.file) + '" srcset="' + thumb(m.id, th.file) + " 360w, " + full(m.id, th.file) + ' 720w" sizes="(max-width: 639px) 46vw, 230px" width="360" height="800" loading="lazy" alt="' + esc(th.name + " theme") + '"' + (i ? ' aria-hidden="true"' : "") + ">";
                  }).join("") +
                '</span><span class="zoom-badge" aria-hidden="true">Zoom</span>' +
              "</button>" +
              '<figcaption data-theme-cap>' + esc(tList[0].name + " theme") + "</figcaption>" +
            "</figure>" +
          "</div>" +
          (ex08.length
            ? '<div class="stage-col">' +
                (ex08.length > 1
                  ? '<div class="mini-bar" role="group" aria-label="Additional view">' +
                      ex08.map(function (e, i) {
                        var shortLbl = i === 0 ? "Soft target" : "Picker";
                        return '<button type="button" data-ex08-i="' + i + '" data-cap="' + esc(e.caption) + '" aria-pressed="' + (i === 0) + '">' + esc(shortLbl) + "</button>";
                      }).join("") +
                    "</div>"
                  : "") +
                '<figure style="width:100%">' +
                  '<button type="button" class="phone-btn" data-ex08-zoom aria-label="Enlarge soft target screenshot">' +
                    '<span class="phone">' +
                      ex08.map(function (e, i) {
                        return '<img class="shot' + (i === 0 ? " on" : "") + '" src="' + thumb(m.id, e.file) + '" srcset="' + thumb(m.id, e.file) + " 360w, " + full(m.id, e.file) + ' 720w" sizes="(max-width: 639px) 46vw, 230px" width="360" height="800" loading="lazy" alt="' + esc(e.caption) + '"' + (i ? ' aria-hidden="true"' : "") + ">";
                      }).join("") +
                    '</span><span class="zoom-badge" aria-hidden="true">Zoom</span>' +
                  "</button>" +
                  '<figcaption data-ex08-cap>' + esc(ex08[0].caption) + "</figcaption>" +
                "</figure>" +
              "</div>"
            : "") +
        "</div>" +
      "</article>";
    }

    /* 3. Daily Check-in & Swipe-to-Pause (#m-12): Clean 2-phone interactive stage */
    if (m.layout === "checkin" && m.checkin) {
      var c = m.checkin;
      var moods = c.moods;
      moods.forEach(function (md) {
        addShot("checkin", full(m.id, md.file), "Daily check-in: " + md.label + " · " + c.build + " (Peach Rose)");
      });
      addShot("checkin", full(m.id, c.swipe.before), "Today's app cards · " + c.build + " (Peach Rose)");
      addShot("checkin", full(m.id, c.swipe.after), "Card swiped left: pause lock revealed · " + c.build + " (Peach Rose)");

      return '<article class="story-card is-checkin" id="m-' + esc(m.id) + '" data-checkin-card>' +
        '<div class="card-copy">' +
          metaAndTitleHtml(m) +
          '<div class="card-controls">' +
            '<span class="ctrl-label">Try daily check-in mood</span>' +
            '<div class="pill-group" role="group" aria-label="How did today feel?">' +
              moods.map(function (md, i) {
                var lbl = i === 0 ? "Prompt" : md.label;
                return '<button type="button" data-mood-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(lbl) + "</button>";
              }).join("") +
            "</div>" +
          "</div>" +
          detailsHtml(m) +
        "</div>" +
        '<div class="card-stage">' +
          '<div class="stage-col">' +
            '<div class="mini-bar" aria-hidden="true"><button type="button" aria-pressed="true" tabindex="-1">Daily check-in</button></div>' +
            '<figure style="width:100%">' +
              '<button type="button" class="phone-btn" data-mood-zoom aria-label="Enlarge daily check-in screenshot">' +
                '<span class="phone">' +
                  moods.map(function (md, i) {
                    return '<img class="shot' + (i === 0 ? " on" : "") + '" src="' + thumb(m.id, md.file) + '" srcset="' + thumb(m.id, md.file) + " 360w, " + full(m.id, md.file) + ' 720w" sizes="(max-width: 639px) 46vw, 230px" width="360" height="800" loading="lazy" alt="' + esc("Daily check-in: " + md.label) + '"' + (i ? ' aria-hidden="true"' : "") + ">";
                  }).join("") +
                '</span><span class="zoom-badge" aria-hidden="true">Zoom</span>' +
              "</button>" +
              '<figcaption data-mood-cap>How did today feel?</figcaption>' +
            "</figure>" +
          "</div>" +
          '<div class="stage-col" data-gesture-col>' +
            '<div class="mini-bar" role="group" aria-label="Quick pause gesture">' +
              '<button type="button" data-swipe-state="0" aria-pressed="true">Card</button>' +
              '<button type="button" data-swipe-state="1" aria-pressed="false">Swipe left</button>' +
            "</div>" +
            '<figure style="width:100%">' +
              '<div class="g-stage" data-swipe tabindex="0" role="img" aria-label="Today app cards. Drag left or use buttons above to reveal the pause lock.">' +
                '<span class="phone">' +
                  '<img class="shot on" src="' + thumb(m.id, c.swipe.before) + '" srcset="' + thumb(m.id, c.swipe.before) + " 360w, " + full(m.id, c.swipe.before) + ' 720w" sizes="(max-width: 639px) 46vw, 230px" width="360" height="800" loading="lazy" alt="">' +
                  '<img class="shot after" src="' + thumb(m.id, c.swipe.after) + '" srcset="' + thumb(m.id, c.swipe.after) + " 360w, " + full(m.id, c.swipe.after) + ' 720w" sizes="(max-width: 639px) 46vw, 230px" width="360" height="800" loading="lazy" alt="">' +
                "</span>" +
              "</div>" +
              "<figcaption data-swipe-cap>Drag card left to pause app</figcaption>" +
            "</figure>" +
          "</div>" +
        "</div>" +
      "</article>";
    }

    /* 4. Reports tabs (#m-14): 1 interactive phone with Week / Month / Year pills */
    if (m.layout === "tabs" && m.tabs) {
      var tabs = m.tabs;
      var tabBase = galleries.timeline ? galleries.timeline.length : 0;
      tabs.forEach(function (tb) {
        addShot("timeline", full(m.id, tb.file), "Reports: " + tb.label + " · " + fmtDate(m.date, true) + " (" + m.build + ")");
      });

      return '<article class="story-card" id="m-' + esc(m.id) + '" data-tabs-card data-tab-base="' + tabBase + '">' +
        '<div class="card-copy">' +
          metaAndTitleHtml(m) +
          '<div class="card-controls">' +
            '<span class="ctrl-label">Report range</span>' +
            '<div class="pill-group" role="group" aria-label="Reports period">' +
              tabs.map(function (tb, i) {
                return '<button type="button" data-tab-i="' + i + '" data-lbl="' + esc(tb.label) + '" aria-pressed="' + (i === 0) + '">' + esc(tb.label) + "</button>";
              }).join("") +
            "</div>" +
          "</div>" +
          detailsHtml(m) +
        "</div>" +
        '<div class="card-stage single">' +
          "<figure>" +
            '<button type="button" class="phone-btn" data-tab-zoom aria-label="Enlarge Reports screenshot">' +
              '<span class="phone">' +
                tabs.map(function (tb, i) {
                  return '<img class="shot' + (i === 0 ? " on" : "") + '" src="' + thumb(m.id, tb.file) + '" srcset="' + thumb(m.id, tb.file) + " 360w, " + full(m.id, tb.file) + ' 720w" sizes="(max-width: 639px) 68vw, 242px" width="360" height="800" loading="lazy" alt="' + esc("Reports: " + tb.label) + '"' + (i ? ' aria-hidden="true"' : "") + ">";
                }).join("") +
              '</span><span class="zoom-badge" aria-hidden="true">Zoom</span>' +
            "</button>" +
            '<figcaption data-tab-cap>' + esc("Reports · " + tabs[0].label) + "</figcaption>" +
          "</figure>" +
        "</div>" +
      "</article>";
    }

    /* 5. Standard spotlight / wide major milestone: 1 or 2 balanced phones */
    var extras = (m.extras || []).slice(0, 2);
    return '<article class="story-card" id="m-' + esc(m.id) + '">' +
      '<div class="card-copy">' + metaAndTitleHtml(m) + detailsHtml(m) + "</div>" +
      '<div class="card-stage' + (extras.length === 1 ? " single" : "") + '">' +
        extras.map(function (e) { return figHtml(m, e); }).join("") +
      "</div>" +
    "</article>";
  };

  var renderMinorCard = function (m) {
    var extras = (m.extras || []).slice(0, 2);
    return '<article class="minor-card" id="m-' + esc(m.id) + '">' +
      '<div class="card-copy">' + metaAndTitleHtml(m) + detailsHtml(m) + "</div>" +
      '<div class="card-stage">' +
        extras.map(function (e) { return figHtml(m, e, "(max-width: 639px) 44vw, 180px"); }).join("") +
      "</div>" +
    "</article>";
  };

  var renderMinorGroup = function (run, groupIdx) {
    var names = run.map(function (m) { return shortLabel(m); }).join(" · ");
    var countWord = "+" + run.length + (run.length === 1 ? " intermediate build" : " intermediate builds");
    return '<div class="minor-group" data-minor-group="' + groupIdx + '">' +
      '<button type="button" class="minor-bridge" aria-expanded="false">' +
        '<span class="b-count">' + esc(countWord) + "</span>" +
        '<span class="b-names">' + esc(names) + "</span>" +
        '<span class="b-action" data-bridge-lbl>Show ▾</span>' +
      "</button>" +
      '<div class="minor-drawer" hidden>' +
        run.map(renderMinorCard).join("") +
      "</div>" +
    "</div>";
  };

  /* Group milestones into 4 clear narrative chapters */
  var chapterDefs = [
    { num: "Chapter 01", title: "Seeing where time goes", span: "Aug – Oct 2026", test: function (m) { return +m.id <= 2; } },
    { num: "Chapter 02", title: "Gentle nudges, your rules", span: "Oct – Nov 2026", test: function (m) { return +m.id >= 3 && +m.id <= 8; } },
    { num: "Chapter 03", title: "How the day felt", span: "Dec 2 – Dec 9, 2026", test: function (m) { return +m.id >= 9 && +m.id <= 13; } },
    { num: "Chapter 04", title: "Progress, not punishment", span: "Dec 10 – Dec 17, 2026", test: function (m) { return +m.id >= 14; } }
  ];

  var majorTotal = M.filter(function (m) { return !!m.major; }).length;
  $("btnHighlights").textContent = "Highlights (" + majorTotal + ")";
  $("btnAllBuilds").textContent = "All " + M.length + " builds";

  var minorGroupCounter = 0;
  var chaptersHtml = chapterDefs.map(function (ch) {
    var subset = M.filter(ch.test);
    if (!subset.length) return "";
    var blocks = [];
    var minorRun = [];
    var flushMinor = function () {
      if (!minorRun.length) return;
      blocks.push(renderMinorGroup(minorRun, ++minorGroupCounter));
      minorRun = [];
    };
    subset.forEach(function (m) {
      if (m.major) {
        flushMinor();
        blocks.push(renderMajorCard(m));
      } else {
        minorRun.push(m);
      }
    });
    flushMinor();
    return '<section class="chapter">' +
      '<header class="chapter-head">' +
        '<span class="chapter-num">' + esc(ch.num) + "</span>" +
        '<span class="chapter-title">' + esc(ch.title) + "</span>" +
        '<span class="chapter-span">' + esc(ch.span) + "</span>" +
      "</header>" +
      blocks.join("") +
    "</section>";
  }).join("");

  var listEl = $("list");
  listEl.innerHTML = chaptersHtml;

  /* Global Highlights vs All Builds toggle + individual intermediate bridge toggles */
  var allMode = false;
  var setDrawerOpen = function (groupEl, open) {
    var bridge = groupEl.querySelector(".minor-bridge");
    var drawer = groupEl.querySelector(".minor-drawer");
    var lbl = groupEl.querySelector("[data-bridge-lbl]");
    if (!drawer) return;
    drawer.hidden = !open;
    if (bridge) bridge.setAttribute("aria-expanded", String(open));
    if (lbl) lbl.textContent = open ? "Hide ▴" : "Show ▾";
  };

  listEl.addEventListener("click", function (e) {
    var bridge = e.target.closest(".minor-bridge");
    if (!bridge) return;
    var groupEl = bridge.closest(".minor-group");
    var drawer = groupEl.querySelector(".minor-drawer");
    setDrawerOpen(groupEl, drawer.hidden);
  });

  $("viewMode").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    allMode = b.dataset.mode === "all";
    each($("viewMode").querySelectorAll("button"), function (btn) {
      btn.setAttribute("aria-pressed", String(btn === b));
    });
    listEl.classList.toggle("show-all", allMode);
    each(listEl.querySelectorAll(".minor-group"), function (g) {
      setDrawerOpen(g, allMode);
    });
  });

  /* Auto-expand minor drawer if user clicks an anchor link to a collapsed minor milestone */
  var revealHashTarget = function (hash) {
    if (!hash || hash.slice(0, 3) !== "#m-") return;
    var target = document.getElementById(hash.slice(1));
    if (!target) return;
    var drawer = target.closest(".minor-drawer");
    if (drawer && drawer.hidden) {
      setDrawerOpen(drawer.closest(".minor-group"), true);
    }
  };

  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#m-"]');
    if (a) revealHashTarget(a.getAttribute("href"));
  });
  window.addEventListener("hashchange", function () { revealHashTarget(location.hash); });
  if (location.hash) revealHashTarget(location.hash);

  /* ---------- Interactive Story Card Handlers ---------- */

  /* 1. Latest card (#m-17) companion screen switcher */
  each(document.querySelectorAll("[data-latest-card]"), function (card) {
    var cur = 0;
    var base = +card.dataset.zoomBase;
    card.addEventListener("click", function (e) {
      var b = e.target.closest("[data-v17]");
      if (b) {
        cur = +b.dataset.v17;
        each(card.querySelectorAll("[data-v17]"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        each(card.querySelectorAll(".v17-stage .shot"), function (im, i) {
          im.classList.toggle("on", i === cur);
          if (i === cur) im.removeAttribute("aria-hidden");
          else im.setAttribute("aria-hidden", "true");
        });
        card.querySelector("[data-v17-cap]").textContent = b.dataset.cap;
      }
      var z = e.target.closest("[data-v17-zoom]");
      if (z) openZoom("timeline", base + cur, z);
    });
  });

  /* 2. Themes card (#m-08) palette swatches + secondary switcher */
  each(document.querySelectorAll("[data-themes-card]"), function (card) {
    var curTheme = 0;
    var curEx = 0;
    var themeBase = +card.dataset.themeBase;
    var exBase = +card.dataset.ex08Base;
    card.addEventListener("click", function (e) {
      var tb = e.target.closest("[data-theme-i]");
      if (tb) {
        curTheme = +tb.dataset.themeI;
        each(card.querySelectorAll("[data-theme-i]"), function (x) { x.setAttribute("aria-pressed", String(x === tb)); });
        var themePhones = card.querySelectorAll("[data-theme-zoom] .shot");
        each(themePhones, function (im, i) {
          im.classList.toggle("on", i === curTheme);
          if (i === curTheme) im.removeAttribute("aria-hidden");
          else im.setAttribute("aria-hidden", "true");
        });
        card.querySelector("[data-theme-cap]").textContent = tb.dataset.name + " theme";
      }
      var eb = e.target.closest("[data-ex08-i]");
      if (eb) {
        curEx = +eb.dataset.ex08I;
        each(card.querySelectorAll("[data-ex08-i]"), function (x) { x.setAttribute("aria-pressed", String(x === eb)); });
        each(card.querySelectorAll("[data-ex08-zoom] .shot"), function (im, i) {
          im.classList.toggle("on", i === curEx);
          if (i === curEx) im.removeAttribute("aria-hidden");
          else im.setAttribute("aria-hidden", "true");
        });
        card.querySelector("[data-ex08-cap]").textContent = eb.dataset.cap;
      }
      var tz = e.target.closest("[data-theme-zoom]");
      if (tz) openZoom("timeline", themeBase + curTheme, tz);
      var ez = e.target.closest("[data-ex08-zoom]");
      if (ez) openZoom("timeline", exBase + curEx, ez);
    });
  });

  /* 3. Reports card (#m-14) Week / Month / Year tabs */
  each(document.querySelectorAll("[data-tabs-card]"), function (card) {
    var cur = 0;
    var base = +card.dataset.tabBase;
    card.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tab-i]");
      if (b) {
        cur = +b.dataset.tabI;
        each(card.querySelectorAll("[data-tab-i]"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        each(card.querySelectorAll("[data-tab-zoom] .shot"), function (im, i) {
          im.classList.toggle("on", i === cur);
          if (i === cur) im.removeAttribute("aria-hidden");
          else im.setAttribute("aria-hidden", "true");
        });
        card.querySelector("[data-tab-cap]").textContent = "Reports · " + b.dataset.lbl;
      }
      var z = e.target.closest("[data-tab-zoom]");
      if (z) openZoom("timeline", base + cur, z);
    });
  });

  /* 4. Daily Check-in & Swipe-to-Pause card (#m-12) */
  each(document.querySelectorAll("[data-checkin-card]"), function (card) {
    var curMood = 0;
    var moodButtons = card.querySelectorAll("[data-mood-i]");
    var moodShots = card.querySelectorAll("[data-mood-zoom] .shot");
    var moodCap = card.querySelector("[data-mood-cap]");

    card.addEventListener("click", function (e) {
      var mb = e.target.closest("[data-mood-i]");
      if (mb) {
        curMood = +mb.dataset.moodI;
        each(moodButtons, function (x) { x.setAttribute("aria-pressed", String(x === mb)); });
        each(moodShots, function (im, i) {
          im.classList.toggle("on", i === curMood);
          if (i === curMood) im.removeAttribute("aria-hidden");
          else im.setAttribute("aria-hidden", "true");
        });
        moodCap.textContent = curMood === 0 ? "How did today feel?" : "Checked in: " + mb.textContent;
        return;
      }
      var z = e.target.closest("[data-mood-zoom]");
      if (z) openZoom("checkin", curMood, z);
    });

    /* Swipe-to-pause interactive phone */
    var stage = card.querySelector("[data-swipe]");
    var swipeBtns = card.querySelectorAll("[data-swipe-state]");
    var swipeCap = card.querySelector("[data-swipe-cap]");
    var open = false;
    var sx = null;
    var start = 0;

    var setProgress = function (p, animate) {
      stage.classList.toggle("dragging", !animate);
      stage.style.setProperty("--p", p);
    };

    var settle = function (isOpen) {
      open = isOpen;
      setProgress(isOpen ? 1 : 0, true);
      each(swipeBtns, function (b) {
        b.setAttribute("aria-pressed", String((+b.dataset.swipeState === 1) === isOpen));
      });
      swipeCap.textContent = isOpen ? "Pause lock revealed (30m)" : "Drag card left to pause app";
    };

    each(swipeBtns, function (b) {
      b.addEventListener("click", function () {
        settle(+b.dataset.swipeState === 1);
      });
    });

    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { settle(true); e.preventDefault(); }
      else if (e.key === "ArrowRight") { settle(false); e.preventDefault(); }
    });
    stage.addEventListener("dragstart", function (e) { e.preventDefault(); });
    stage.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse") e.preventDefault();
      sx = e.clientX;
      start = open ? 1 : 0;
      if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (sx === null) return;
      var p = start + (sx - e.clientX) / 100;
      setProgress(p > (start ? 0.65 : 0.35) ? 1 : 0, true);
    });
    var endSwipe = function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx;
      sx = null;
      if (Math.abs(dx) < 6) { settle(!open); return; }
      settle(start - dx / 100 > (start ? 0.65 : 0.35));
    };
    stage.addEventListener("pointerup", endSwipe);
    stage.addEventListener("pointercancel", function () { sx = null; settle(open); });
  });

  /* ---------- Fullscreen Lightbox ---------- */
  var dlg = $("zoom");
  var zg = "timeline";
  var zi = 0;
  var opener = null;

  function zoomTo(i) {
    var g = galleries[zg] || [];
    if (!g.length) return;
    zi = (i + g.length) % g.length;
    $("zoomImg").src = g[zi].src;
    $("zoomImg").alt = g[zi].caption;
    $("zoomCap").textContent = g[zi].caption + "  ·  " + (zi + 1) + " / " + g.length;
    preload(g[(zi + 1) % g.length].src);
    preload(g[(zi - 1 + g.length) % g.length].src);
  }

  function openZoom(group, i, from) {
    zg = group;
    opener = from;
    zoomTo(i);
    if (dlg.showModal) dlg.showModal();
    else dlg.setAttribute("open", "");
    $("zoomClose").focus();
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-zoom][data-group]");
    if (b) openZoom(b.dataset.group, +b.dataset.zoom, b);
  });

  var closeZoom = function () {
    if (dlg.close) dlg.close();
    else dlg.removeAttribute("open");
  };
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
    var dx = e.clientX - zx;
    zx = null;
    if (Math.abs(dx) > 50) zoomTo(zi + (dx < 0 ? 1 : -1));
  });

  /* Resilient retry on transient network/server burst failures */
  document.addEventListener("error", function (e) {
    var im = e.target;
    if (!im || im.tagName !== "IMG" || !im.getAttribute("src")) return;
    var tries = +(im.dataset.retry || 0);
    if (tries >= 2) return;
    im.dataset.retry = String(tries + 1);
    var orig = im.getAttribute("src").split("?")[0];
    setTimeout(function () {
      im.src = orig + "?r=" + (tries + 1);
    }, 250 * (tries + 1) + Math.floor(Math.random() * 200));
  }, true);
})();
