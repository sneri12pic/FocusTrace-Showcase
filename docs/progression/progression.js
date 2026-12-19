/* FocusTrace product evolution: renders milestones.js. No dependencies. */
(function () {
  "use strict";

  var M = window.FT_MILESTONES || [];
  var S = window.FT_SCREENS || [];
  if (!M.length) return;

  var $ = function (id) { return document.getElementById(id); };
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
  var buildLine = function (m) { return m.build + (m.source ? " · " + m.source : ""); };
  var screenLabel = function (key) {
    for (var i = 0; i < S.length; i++) if (S[i].key === key) return S[i].label;
    return key;
  };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Every screenshot that can be enlarged, in page order, for the lightbox. */
  var gallery = [];
  var addShot = function (src, caption) { gallery.push({ src: src, caption: caption }); return gallery.length - 1; };

  /* Hero: first and latest dashboard. */
  var first = M[0], last = M[M.length - 1];
  var heroFig = function (m, label) {
    var file = m.screens && m.screens.dashboard;
    var cap = label + ", " + m.build;
    var i = addShot(full(m.id, file), "Dashboard, " + fmtDate(m.date, true) + " · " + m.build);
    return '<figure><button type="button" data-zoom="' + i + '" aria-label="Enlarge: ' + esc(cap) + '">' +
      '<div class="phone"><img src="' + thumb(m.id, file) + '" srcset="' + thumb(m.id, file) + ' 360w, ' + full(m.id, file) + ' 720w" sizes="(max-width: 880px) 45vw, 270px" width="360" height="800" alt="FocusTrace dashboard in ' + esc(m.build) + ', ' + esc(fmtDate(m.date, true)) + '"></div></button>' +
      '<figcaption><strong>' + esc(label) + '</strong>' + esc(m.build) + '</figcaption></figure>';
  };
  $("pair").innerHTML = heroFig(first, fmtDate(first.date, true)) + heroFig(last, fmtDate(last.date, true));

  /* Timeline */
  var std = S.map(function (s) { return s.key; });
  $("list").innerHTML = M.map(function (m) {
    var story = "";
    if (m.story) {
      var parts = [["problem", "The problem"], ["change", "What changed"], ["why", "Why this way"]]
        .filter(function (p) { return m.story[p[0]]; })
        .map(function (p) { return "<div><dt>" + p[1] + "</dt><dd>" + esc(m.story[p[0]]) + "</dd></div>"; });
      if (parts.length) story = '<dl class="story">' + parts.join("") + "</dl>";
    }
    var fig = function (file, caption, isNew) {
      var cap = caption + " · " + fmtDate(m.date) + ", " + m.build;
      var i = addShot(full(m.id, file), cap);
      return '<figure class="' + (isNew ? "new" : "") + '"><button type="button" data-zoom="' + i + '" aria-label="Enlarge: ' + esc(caption) + '">' +
        '<div class="phone"><img src="' + thumb(m.id, file) + '" width="360" height="800" loading="lazy" decoding="async" alt="' + esc(caption + ", " + m.build) + '"></div></button>' +
        "<figcaption>" + esc(caption) + "</figcaption></figure>";
    };
    var extras = (m.extras || []).map(function (e) { return fig(e.file, e.caption, true); }).join("");
    var standard = std.filter(function (k) { return m.screens && m.screens[k]; })
      .map(function (k) { return fig(m.screens[k], screenLabel(k), false); }).join("");
    return '<li class="ms" id="m-' + esc(m.id) + '">' +
      '<div class="ms-head"><span class="ms-date">' + esc(fmtDate(m.date, true)) + '</span><span class="ms-build">' + esc(buildLine(m)) + "</span>" +
      (m.tag ? '<span class="tag">' + esc(m.tag) + "</span>" : "") + "</div>" +
      "<h3>" + esc(m.title) + "</h3>" +
      '<p class="ms-summary">' + esc(m.summary) + "</p>" + story +
      (m.prs ? '<p class="prs">Pull requests ' + esc(m.prs) + "</p>" : "") +
      '<div class="strip" role="list">' + extras + (extras && standard ? '<span class="strip-sep" aria-hidden="true"></span>' : "") + standard + "</div>" +
      (m.gap ? '<p class="gap">' + esc(m.gap) + "</p>" : "") +
      "</li>";
  }).join("");

  /* Compare */
  var screen = 0, idx = 0, front = $("cmpA"), back = $("cmpB");
  var slider = $("slider");
  slider.max = M.length - 1;
  $("tabs").innerHTML = S.map(function (s, i) {
    return '<button type="button" data-screen="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(s.label) + "</button>";
  }).join("");
  $("rail").innerHTML = M.map(function (m, i) {
    return '<button type="button" data-build="' + i + '" aria-label="' + esc(fmtDate(m.date, true) + ", " + m.build) + '">' + esc(fmtDate(m.date)) + "</button>";
  }).join("");

  var preloaded = {};
  var preload = function (src) { if (!preloaded[src]) { preloaded[src] = 1; var im = new Image(); im.src = src; } };

  function show() {
    var m = M[idx], key = S[screen].key, file = m.screens && m.screens[key];
    var src = file ? full(m.id, file) : "";
    $("cmpMissing").hidden = !!file;
    if (file && front.getAttribute("src") !== src) {
      var swap = function () {
        back.alt = S[screen].label + " in " + m.build + ", " + fmtDate(m.date, true);
        back.classList.add("on"); front.classList.remove("on");
        back.removeAttribute("aria-hidden"); front.setAttribute("aria-hidden", "true");
        var t = front; front = back; back = t;
      };
      back.onload = null;
      if (reduceMotion || !front.getAttribute("src")) { back.src = src; swap(); }
      else { back.onload = swap; back.src = src; if (back.complete && back.naturalWidth) { back.onload = null; swap(); } }
    } else if (!file) {
      front.classList.remove("on"); back.classList.remove("on");
      front.removeAttribute("src"); back.removeAttribute("src");
    }
    slider.value = idx;
    slider.setAttribute("aria-valuetext", fmtDate(m.date, true) + ", " + m.build);
    $("nowDate").textContent = fmtDate(m.date, true);
    $("nowBuild").textContent = buildLine(m) + (m.tag ? " · " + m.tag : "");
    $("nowTitle").textContent = m.title;
    $("nowSummary").textContent = m.summary;
    $("nowLink").href = "#m-" + m.id;
    $("prev").disabled = idx === 0;
    $("next").disabled = idx === M.length - 1;
    Array.prototype.forEach.call($("tabs").children, function (b) { b.setAttribute("aria-pressed", String(+b.dataset.screen === screen)); });
    Array.prototype.forEach.call($("rail").children, function (b, i) {
      if (i === idx) {
        b.setAttribute("aria-current", "true");
        var r = $("rail"), left = b.offsetLeft - r.clientWidth / 2 + b.clientWidth / 2;
        r.scrollTo({ left: left, behavior: reduceMotion ? "auto" : "smooth" });
      } else b.removeAttribute("aria-current");
    });
    [idx - 1, idx + 1].forEach(function (j) {
      var n = M[j], f = n && n.screens && n.screens[key];
      if (f) preload(full(n.id, f));
    });
  }
  var go = function (i) { idx = Math.max(0, Math.min(M.length - 1, i)); show(); };

  $("tabs").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    screen = +b.dataset.screen; show();
  });
  $("rail").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (b) go(+b.dataset.build);
  });
  slider.addEventListener("input", function () { go(+slider.value); });
  $("prev").addEventListener("click", function () { go(idx - 1); });
  $("next").addEventListener("click", function () { go(idx + 1); });
  $("stage").addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { go(idx - 1); e.preventDefault(); }
    else if (e.key === "ArrowRight") { go(idx + 1); e.preventDefault(); }
  });
  /* Swipe the phone to change build. */
  var sx = null, sy = 0;
  $("stage").addEventListener("pointerdown", function (e) { sx = e.clientX; sy = e.clientY; });
  $("stage").addEventListener("pointerup", function (e) {
    if (sx === null) return;
    var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1));
  });
  $("stage").addEventListener("pointercancel", function () { sx = null; });
  show();

  /* Lightbox */
  var dlg = $("zoom"), zi = 0, opener = null;
  function zoomTo(i) {
    zi = (i + gallery.length) % gallery.length;
    $("zoomImg").src = gallery[zi].src;
    $("zoomImg").alt = gallery[zi].caption;
    $("zoomCap").textContent = gallery[zi].caption;
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-zoom]");
    if (!b) return;
    opener = b;
    zoomTo(+b.dataset.zoom);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    $("zoomClose").focus();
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
