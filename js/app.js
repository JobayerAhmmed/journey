(function () {
  "use strict";
  var stages = window.JOURNEY;
  var main = document.getElementById("journey");
  var stops = document.getElementById("stops");
  var SVG = "http://www.w3.org/2000/svg";
  // Starts and ends mid-column, so consecutive stages join into one road.
  var ROAD = "M50 0 C50 18 8 20 8 38 C8 58 92 52 92 74 C92 90 50 84 50 100";
  var BOOKS = { bukhari: "Sahih al-Bukhari", muslim: "Sahih Muslim", tirmidhi: "Jami‘ at-Tirmidhi", abudawud: "Sunan Abi Dawud" };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function source(ref) {
    var parts = ref.split("|");
    var m = parts[0].trim().split(" ");
    var a = el("a");
    a.target = "_blank";
    a.rel = "noopener";
    if (m[0] === "quran") {
      a.href = "https://quran.com/" + m[1].replace(":", "/");
      a.textContent = "Qur’an " + m[1].replace("-", "–");
    } else {
      a.href = "https://sunnah.com/" + m[0] + ":" + m[1];
      a.textContent = BOOKS[m[0]] + " " + m[1] + (parts[1] ? ", " + parts[1].trim() : "");
    }
    return a;
  }

  function sources(refs) {
    var p = el("p", "src");
    refs.forEach(function (r) { p.append(source(r)); });
    return p;
  }

  function quote(text, ref) {
    var q = el("blockquote");
    var c = el("cite");
    c.append(source(ref));
    q.append(el("p", "", "“" + text + "”"), c);
    return q;
  }

  var categories = {};
  window.CATEGORIES.forEach(function (c) { categories[c.id] = c; });

  function wayBack(text) {
    var p = el("p", "back");
    p.append(el("strong", "", "The way back: "), text);
    return p;
  }

  function button(cls, text, onClick) {
    var b = el("button", cls, text);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }

  function card(cat, type, hint) {
    var box = el("details", "deed " + type);
    var sum = el("summary");
    sum.append(el("span", "deed-name", cat[type].name), el("span", "hint", hint));
    var body = el("div", "deed-body");
    box.append(sum, body);
    return { box: box, body: body };
  }

  // On the timeline: the first item only, with a way into the panel for the rest.
  function deed(cat, type) {
    var side = cat[type];
    var c = card(cat, type, type === "good" ? "Its reward" : "Its warning");
    c.body.append(el("p", "", side.items[0].text), sources(side.items[0].src));
    if (side.back) c.body.append(wayBack(side.back));
    var more = side.items.length - 1;
    c.body.append(button("more", more ? "Read " + more + " more on this" : "Open this topic", function () {
      openPanel(type, cat.id);
    }));
    return c.box;
  }

  function deedColumn(stage, type, title) {
    var ids = (stage[type] || []).filter(function (id) {
      if (!categories[id]) console.error("Unknown category \"" + id + "\" in stage \"" + stage.id + "\"");
      return categories[id];
    });
    if (!ids.length) return null;
    var col = el("div", "deed-col");
    col.append(el("h3", type, title));
    ids.forEach(function (id) { col.append(deed(categories[id], type)); });
    return col;
  }

  // The panel: every category, one side at a time.
  var panel = document.getElementById("panel");
  var list = document.getElementById("panel-list");

  function showSide(type, openId) {
    var other = type === "good" ? "bad" : "good";
    var target = null;
    panel.querySelectorAll("[data-side]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.side === type));
    });
    list.textContent = "";
    window.CATEGORIES.forEach(function (cat) {
      var side = cat[type];
      var c = card(cat, type, String(side.items.length));
      side.items.forEach(function (it) {
        var item = el("div", "item");
        item.append(el("p", "", it.text), sources(it.src));
        c.body.append(item);
      });
      if (side.back) c.body.append(wayBack(side.back));
      c.body.append(button("more " + other,
        (other === "good" ? "Glad tidings: " : "Warning: ") + cat[other].name,
        function () { showSide(other, cat.id); }));
      if (cat.id === openId) { c.box.open = true; target = c.box; }
      list.append(c.box);
    });
    list.scrollTop = target ? target.offsetTop - list.offsetTop - 12 : 0;
    if (target) target.querySelector("summary").focus({ preventScroll: true });
  }

  function openPanel(type, id) {
    if (!panel.open) panel.showModal();
    showSide(type, id);
  }

  document.querySelectorAll("[data-open]").forEach(function (b) {
    b.addEventListener("click", function () { openPanel(b.dataset.open); });
  });
  panel.querySelectorAll("[data-side]").forEach(function (b) {
    b.addEventListener("click", function () {
      var open = list.querySelectorAll("details[open]");
      var index = open.length === 1 ? Array.prototype.indexOf.call(list.children, open[0]) : -1;
      showSide(b.dataset.side, index < 0 ? null : window.CATEGORIES[index].id);
      b.focus();
    });
  });
  panel.querySelector(".close").addEventListener("click", function () { panel.close(); });
  panel.addEventListener("click", function (e) { if (e.target === panel) panel.close(); });

  stages.forEach(function (s, i) {
    var sec = el("section", "stage" + (s.dark ? " dark" : ""));
    var next = stages[i + 1];
    sec.id = s.id;
    sec.style.setProperty("--sky", s.sky);
    sec.style.setProperty("--next", next ? next.sky : s.sky);

    var road = el("div", "road");
    road.setAttribute("aria-hidden", "true");
    var svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
    var path = document.createElementNS(SVG, "path");
    path.setAttribute("d", ROAD);
    svg.append(path);
    road.append(svg);

    var body = el("div", "body");
    body.append(el("h2", "", s.name), el("p", "lead", s.text));
    if (s.src) body.append(sources(s.src));
    if (s.quote) body.append(quote(s.quote.text, s.quote.src));

    var cols = [deedColumn(s, "good", "Carry with you"), deedColumn(s, "bad", "Leave behind")].filter(Boolean);
    if (cols.length) {
      var deeds = el("div", "deeds");
      cols.forEach(function (c) { deeds.append(c); });
      body.append(deeds);
    }
    if (s.ends) {
      var ends = el("div", "ends");
      s.ends.forEach(function (e) {
        var g = el("div", "gate " + e.type);
        g.append(el("h3", "", e.name), quote(e.quote, e.src), el("p", "", e.text), sources([e.src2]));
        ends.append(g);
      });
      body.append(ends);
    }
    sec.append(road, body);
    main.append(sec);

    var li = el("li"), a = el("a");
    a.href = "#" + s.id;
    a.append(el("span", "", s.name));
    li.append(a);
    stops.append(li);
  });

  // The traveller: a light that follows the road as the page scrolls.
  var light = el("div", "traveller");
  light.setAttribute("aria-hidden", "true");
  main.append(light);
  var sections = Array.prototype.slice.call(document.querySelectorAll(".stage"));
  var links = Array.prototype.slice.call(stops.querySelectorAll("a"));
  var track = document.querySelector(".road path");
  var total = track.getTotalLength();

  function pointAt(y) { // the road only ever descends, so bisect on y
    var lo = 0, hi = total, p;
    for (var i = 0; i < 14; i++) {
      var mid = (lo + hi) / 2;
      p = track.getPointAtLength(mid);
      if (p.y < y) lo = mid; else hi = mid;
    }
    return p;
  }

  var queued = false;
  function update() {
    queued = false;
    var eye = window.innerHeight * 0.45;
    var first = sections[0].getBoundingClientRect();
    var last = sections[sections.length - 1].getBoundingClientRect();
    var y = Math.min(Math.max(eye, first.top), last.bottom);
    var idx = sections.findIndex(function (s) { return y <= s.getBoundingClientRect().bottom; });
    if (idx < 0) idx = sections.length - 1;
    var road = sections[idx].querySelector(".road").getBoundingClientRect();
    var m = main.getBoundingClientRect();
    var x = pointAt((y - road.top) / road.height * 100).x;
    light.style.transform = "translate(" + (road.left - m.left + x / 100 * road.width) + "px," + (y - m.top) + "px)";
    var started = first.top <= eye;
    links.forEach(function (a, i) {
      if (started && i === idx) a.setAttribute("aria-current", "step");
      else a.removeAttribute("aria-current");
    });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  new ResizeObserver(queue).observe(main);
  update();

  // Stages are created after load, so honour links such as #marriage here.
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }
})();
