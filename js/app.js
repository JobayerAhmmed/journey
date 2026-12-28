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

  // On the timeline: the first item only, with a way into the panel for the rest.
  function deed(cat, type) {
    var side = cat[type];
    var box = el("details", "deed " + type);
    var sum = el("summary");
    sum.append(el("span", "deed-name", side.name),
      el("span", "hint", type === "good" ? "Its reward" : "Its warning"));
    var body = el("div", "deed-body");
    body.append(el("p", "", side.items[0].text), sources(side.items[0].src));
    if (side.back) body.append(wayBack(side.back));
    body.append(button("more", "See its glad tidings and warnings", function () { openPanel(cat.id); }));
    box.append(sum, body);
    return box;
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

  // The full-page panel: every topic, glad tidings beside warnings.
  var panel = document.getElementById("panel");
  var list = document.getElementById("panel-list");
  var topicNav = document.getElementById("topic-nav");
  var topicSelect = document.getElementById("topic-select");
  var topics = {};

  // Qur'an verses, then hadith, each keeping the order of the data file.
  function versesFirst(items) {
    function isVerse(it) { return it.src[0].indexOf("quran ") === 0; }
    return items.filter(isVerse).concat(items.filter(function (it) { return !isVerse(it); }));
  }

  function sideCard(cat, type) {
    var side = cat[type];
    var box = el("article", "side " + type);
    var head = el("header");
    head.append(el("h4", "", side.name));
    // Colour alone tells the sides apart on screen, so name them for screen readers.
    box.setAttribute("aria-label", (type === "good" ? "Glad tidings: " : "Warning: ") + side.name);
    var body = el("div", "side-body");
    versesFirst(side.items).forEach(function (it) {
      var item = el("div", "item");
      item.append(el("p", "", it.text), sources(it.src));
      body.append(item);
    });
    if (side.back) body.append(wayBack(side.back));
    box.append(head, body);
    return box;
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var settling = 0; // timer: set while a smooth scroll to a chosen topic is running

  function goToTopic(id, smooth) {
    var t = topics[id];
    smooth = smooth && !reduceMotion.matches;
    if (smooth) {
      setCurrent(window.CATEGORIES.findIndex(function (c) { return c.id === id; }));
      settle();
    }
    list.scrollTo({ top: t.offsetTop - list.offsetTop, behavior: smooth ? "smooth" : "instant" });
    t.focus({ preventScroll: true });
  }

  // Keep the chosen topic marked, not each one passed, until scrolling stops.
  function settle() {
    clearTimeout(settling);
    settling = setTimeout(function () { settling = 0; markTopic(); }, 150);
  }

  window.CATEGORIES.forEach(function (cat) {
    var topic = el("section", "topic");
    topic.tabIndex = -1;
    var pair = el("div", "pair");
    pair.append(sideCard(cat, "good"), sideCard(cat, "bad"));
    topic.append(el("h3", "", cat.name), pair);
    list.append(topic);
    topics[cat.id] = topic;

    var li = el("li");
    li.append(button("", cat.name, function () { goToTopic(cat.id, true); }));
    topicNav.append(li);
    topicSelect.append(new Option(cat.name, cat.id));
  });
  topicSelect.addEventListener("change", function () { goToTopic(topicSelect.value, true); });

  // Mark the topic being read in the list and the drop-down.
  function markTopic() {
    var current = 0;
    window.CATEGORIES.forEach(function (cat, i) {
      if (topics[cat.id].offsetTop - list.offsetTop <= list.scrollTop + 120) current = i;
    });
    if (list.scrollTop > 0 && list.scrollTop + list.clientHeight >= list.scrollHeight - 2) current = window.CATEGORIES.length - 1;
    setCurrent(current);
  }
  function setCurrent(current) {
    topicSelect.selectedIndex = current;
    Array.prototype.forEach.call(topicNav.children, function (li, i) {
      if (i === current) li.firstChild.setAttribute("aria-current", "true");
      else li.firstChild.removeAttribute("aria-current");
    });
  }
  list.addEventListener("scroll", function () { if (settling) settle(); else markTopic(); }, { passive: true });

  // Because the panel fills the screen, the browser's Back button closes it.
  // history.back() finishes late, so "leaving" covers a quick close and reopen.
  var leaving = false;
  function openPanel(id) {
    panel.showModal();
    if (!leaving) history.pushState({ panel: true }, "");
    if (id) goToTopic(id);
    markTopic();
  }
  if (history.state && history.state.panel) history.replaceState(null, "");
  window.addEventListener("popstate", function () {
    if (leaving) {
      leaving = false;
      if (panel.open) history.pushState({ panel: true }, "");
    } else if (panel.open) {
      panel.close();
    }
  });
  panel.addEventListener("close", function () {
    if (!leaving && history.state && history.state.panel) {
      leaving = true;
      history.back();
    }
  });
  document.getElementById("open-panel").addEventListener("click", function () { openPanel(); });
  panel.querySelector(".close").addEventListener("click", function () { panel.close(); });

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
