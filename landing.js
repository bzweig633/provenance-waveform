// Landing page: the animated example at the top of the page and the project
// description rendered from about.md. Runs after main.js, which shares its
// sample artworks and wave builder through window.PW.
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // ================================================================
  // ABOUT: a small Markdown renderer for about.md
  // Supports headings, paragraphs, **bold**, *italic*, `code`, links,
  // images, lists, blockquotes, horizontal rules and fenced code.
  // Raw HTML is shown as text; <!-- comments --> are dropped.
  // ================================================================

  // Only http(s), mailto and relative URLs are allowed in links and images.
  function safeUrl(u) {
    var m = u.match(/^\s*([a-z][a-z0-9+.\-]*):/i);
    if (m && !/^(https?|mailto)$/i.test(m[1])) return "#";
    return u;
  }

  function inline(src) {
    var codes = [];
    src = src.replace(/`([^`]+)`/g, function (_, c) {
      codes.push("<code>" + escHtml(c) + "</code>");
      return "\u0000" + (codes.length - 1) + "\u0000";
    });
    src = escHtml(src);
    src = src.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;(.*?)&quot;)?\)/g, function (_, alt, url, title) {
      return '<img src="' + safeUrl(url) + '" alt="' + alt + '"' + (title ? ' title="' + title + '"' : "") + ' loading="lazy">';
    });
    src = src.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;(.*?)&quot;)?\)/g, function (_, text, url, title) {
      var href = safeUrl(url);
      var ext = /^https?:/i.test(href) ? ' target="_blank" rel="noopener"' : "";
      return '<a href="' + href + '"' + (title ? ' title="' + title + '"' : "") + ext + ">" + text + "</a>";
    });
    src = src.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, "<strong>$1</strong>")
             .replace(/__(?=\S)([\s\S]*?\S)__/g, "<strong>$1</strong>")
             .replace(/\*(?=\S)([\s\S]*?\S)\*/g, "<em>$1</em>")
             .replace(/(^|[^\w])_(?=\S)([\s\S]*?\S)_(?![\w])/g, "$1<em>$2</em>")
             .replace(/ {2,}\n/g, "<br>\n");
    return src.replace(/\u0000(\d+)\u0000/g, function (_, n) { return codes[+n]; });
  }

  var RE_FENCE = /^\s*```/;
  var RE_HEAD = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
  var RE_HR = /^\s*([-*_])(\s*\1){2,}\s*$/;
  var RE_QUOTE = /^\s*>\s?/;
  var RE_ITEM = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;

  function isBlockStart(line) {
    return RE_FENCE.test(line) || RE_HEAD.test(line) || RE_HR.test(line) || RE_QUOTE.test(line) || RE_ITEM.test(line);
  }

  function renderMarkdown(md) {
    md = md.replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, "");
    var lines = md.split("\n"), out = [], i = 0, m, buf;
    while (i < lines.length) {
      var line = lines[i];
      if (/^\s*$/.test(line)) { i++; continue; }

      if (RE_FENCE.test(line)) {
        buf = []; i++;
        while (i < lines.length && !RE_FENCE.test(lines[i])) buf.push(lines[i++]);
        i++;
        out.push("<pre><code>" + escHtml(buf.join("\n")) + "</code></pre>");
        continue;
      }
      if ((m = line.match(RE_HEAD))) {
        // The page already has an <h1>, so "#" in the file becomes <h2>.
        var lvl = Math.min(6, m[1].length + 1);
        out.push("<h" + lvl + ">" + inline(m[2]) + "</h" + lvl + ">");
        i++; continue;
      }
      if (RE_HR.test(line)) { out.push("<hr>"); i++; continue; }
      if (RE_QUOTE.test(line)) {
        buf = [];
        while (i < lines.length && !/^\s*$/.test(lines[i])) buf.push(lines[i++].replace(RE_QUOTE, ""));
        out.push("<blockquote>" + renderMarkdown(buf.join("\n")) + "</blockquote>");
        continue;
      }
      if ((m = line.match(RE_ITEM))) {
        var ordered = /\d/.test(m[2]), items = [], cur = null;
        while (i < lines.length) {
          var li = lines[i], im = li.match(RE_ITEM);
          if (im) { cur = [im[3]]; items.push(cur); i++; continue; }
          if (/^\s*$/.test(li)) {
            // A blank line ends the list unless the next line is another item.
            if (i + 1 < lines.length && RE_ITEM.test(lines[i + 1])) { i++; continue; }
            break;
          }
          if (/^\s+\S/.test(li) && cur) { cur.push(li.trim()); i++; continue; }
          break;
        }
        var tag = ordered ? "ol" : "ul", html = "<" + tag + ">";
        for (var k = 0; k < items.length; k++) html += "<li>" + inline(items[k].join("\n")) + "</li>";
        out.push(html + "</" + tag + ">");
        continue;
      }
      buf = [];
      while (i < lines.length && !/^\s*$/.test(lines[i]) && !(buf.length && isBlockStart(lines[i]))) buf.push(lines[i++]);
      out.push("<p>" + inline(buf.join("\n")) + "</p>");
    }
    return out.join("\n");
  }

  function initAbout() {
    var el = document.getElementById("aboutBody");
    if (!el) return;
    // no-cache: revalidate on every load so edits to about.md show up on reload.
    fetch("about.md", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (md) {
      el.innerHTML = renderMarkdown(md);
    }, function () {
      el.innerHTML = "<p class=\"about-missing\">The project description lives in <code>about.md</code> and could not be loaded. " +
        "If you opened this file directly from disk, run a local server instead (see the README).</p>";
    });
  }

  // ================================================================
  // HERO: an example provenance drawn as a waveform, event by event
  // ================================================================

  function fmtRecordDate(d, p) {
    var y = Math.floor(d);
    var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    if (p <= 1) return "c. " + Math.floor(y / 100) * 100 + "s";
    if (p === 2) return "c. " + y;
    if (p === 3) return Math.floor(y / 10) * 10 + "s";
    if (p === 4) return String(y);
    if (p === 5) return MONTHS[Math.max(0, Math.min(11, Math.round((d - y) * 12) - 1 || 0))] + " " + y;
    var dt = new Date(y, 0, 1);
    dt.setDate(dt.getDate() + Math.round((d - y) * 365) - 1);
    return dt.getDate() + " " + MONTHS[dt.getMonth()] + " " + y;
  }

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function initHero() {
    var PW = window.PW;
    var svg = document.getElementById("heroWave");
    var stage = document.getElementById("heroStage");
    if (!PW || !svg || !stage) return;

    var titleEl = document.getElementById("heroArtTitle");
    var metaEl = document.getElementById("heroArtMeta");
    var recordEl = document.getElementById("heroRecord");
    var noteEl = document.getElementById("heroNote");
    var pagerEl = document.getElementById("heroPager");
    var openBtn = document.getElementById("heroOpenBtn");

    // Rembrandt first: its record runs from an undated 18th-century owner
    // to day-exact auctions, so the wave visibly tightens as it goes.
    var ORDER = ["rembrandt_1660", "david_napoleon", "monet_normandy"];
    var arts = [];
    for (var o = 0; o < ORDER.length; o++) {
      for (var a = 0; a < PW.artworks.length; a++) if (PW.artworks[a].id === ORDER[o]) arts.push(PW.artworks[a]);
    }
    if (!arts.length) return;

    var DRAW_MS = 7500, HOLD_MS = 4500, FADE_MS = 450;
    var cur = 0;
    var L = null;                 // layout of the current example
    var phase = "draw", phaseT = 0, progress = 0;
    var running = false, visible = true, lastTs = null;

    // ---- pager ----
    var pagerBtns = [];
    for (var p = 0; p < arts.length; p++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "hero-pip";
      b.setAttribute("aria-label", arts[p].title);
      b.title = arts[p].title;
      b.onclick = (function (idx) { return function () { select(idx, true); }; })(p);
      pagerEl.appendChild(b);
      pagerBtns.push(b);
    }

    // ---- layout ----
    function build() {
      var art = arts[cur], events = art.events;
      var box = svg.getBoundingClientRect();
      var W = Math.max(300, Math.round(box.width) || 900), H = Math.max(160, Math.round(box.height) || 280);
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      svg.innerHTML = "";

      var padX = Math.max(14, Math.round(W * 0.025)), padTop = 26, padBot = 30;
      var midY = padTop + (H - padTop - padBot) / 2, amp = (H - padTop - padBot) / 2;
      var t0 = events[0].date, t1 = events[events.length - 1].date, span = Math.max(1e-6, t1 - t0);
      function xOf(t) { return padX + (t - t0) / span * (W - padX * 2); }

      // Grid: dashed centre line and year ticks.
      var grid = el("g", { "class": "hw-grid" }, svg);
      el("line", { x1: padX, x2: W - padX, y1: midY, y2: midY, "class": "hw-axis" }, grid);
      var step = span > 200 ? 100 : span > 80 ? 50 : span > 30 ? 10 : 5;
      // Keep labels at least ~56px apart on narrow screens.
      while ((W - padX * 2) * step / span < 56) step *= 2;
      for (var tv = Math.ceil(t0 / step) * step; tv <= t1; tv += step) {
        var tx = xOf(tv);
        el("line", { x1: tx, x2: tx, y1: padTop * 0.5, y2: H - padBot + 4, "class": "hw-tick" }, grid);
        var lb = el("text", { x: tx, y: H - 9, "class": "hw-year" }, grid);
        lb.textContent = String(Math.round(tv));
      }

      // Wave points, split into runs by style (solid / uncertain / gap).
      var samples = PW.buildSamples(events, { waveType: "sine", width: W });
      var pts = [], segs = [], seg = null, waves = el("g", { "class": "hw-waves" }, svg);
      for (var i = 0; i < samples.length; i++) {
        var s = samples[i];
        var kind = s.gap ? "gap" : s.uncertain ? "unc" : "solid";
        if (!seg || seg.kind !== kind) {
          seg = { kind: kind, d: "", path: el("path", { "class": "hw-line hw-" + kind }, waves) };
          // Start each run where the previous one ended so the line is unbroken.
          if (pts.length) seg.d = "M" + pts[pts.length - 1].x.toFixed(1) + "," + pts[pts.length - 1].y.toFixed(1);
          segs.push(seg);
        }
        pts.push({ x: padX + s.x * (W - padX * 2), y: midY - s.y * amp, seg: seg });
      }

      // Event dots (hidden until the line reaches them).
      var dotsG = el("g", { "class": "hw-dots" }, svg), dots = [];
      for (var e = 0; e < events.length; e++) {
        var ev = events[e];
        var cx = xOf(ev.date), cy = midY - (ev._waveEnv !== undefined ? ev._waveEnv : 0.5) * amp;
        var g = el("g", { "class": "hw-ev" }, dotsG);
        el("circle", { cx: cx, cy: cy, r: 4.5, "class": "hw-ring" }, g);
        el("circle", { cx: cx, cy: cy, r: 4.5, "class": "hw-dot" }, g);
        dots.push({ g: g, frac: (ev.date - t0) / span, ev: ev });
      }

      // Draw head: a hairline and a glowing point at the tip of the line.
      var head = el("g", { "class": "hw-head" }, svg);
      var headLine = el("line", { y1: padTop * 0.5, y2: H - padBot + 4 }, head);
      var headDot = el("circle", { r: 4 }, head);

      // Provenance record as museum-style prose; each clause lights up as
      // the line reaches its event.
      var clauses = [], html = "";
      for (var c = 0; c < events.length; c++) {
        var evc = events[c];
        html += '<span class="rec">' + escHtml(evc.owner) + ", " + escHtml(evc.place) + ", " +
          escHtml(fmtRecordDate(evc.date, evc.precision)) + "</span>" + (c < events.length - 1 ? "; " : ".");
      }
      recordEl.innerHTML = html;
      var spans = recordEl.querySelectorAll(".rec");
      for (var sp = 0; sp < spans.length; sp++) clauses.push(spans[sp]);

      titleEl.textContent = art.title;
      metaEl.textContent = [art.artist, art.when].filter(Boolean).join(" · ");
      noteEl.textContent = "";
      for (var pb = 0; pb < pagerBtns.length; pb++) pagerBtns[pb].setAttribute("aria-pressed", pb === cur ? "true" : "false");

      L = { W: W, H: H, pts: pts, segs: segs, drawn: -1, dots: dots, revealed: 0, clauses: clauses,
            head: head, headLine: headLine, headDot: headDot };
    }

    function revealEvent(i, animate) {
      var d = L.dots[i];
      if (L.revealed > 0) {
        L.dots[L.revealed - 1].g.classList.remove("active");
        L.clauses[L.revealed - 1].classList.remove("active");
      }
      d.g.classList.add("on", "active");
      if (animate) d.g.classList.add("ping");
      L.clauses[i].classList.add("on", "active");
      noteEl.textContent = d.ev.note || "";
    }

    // Draw the line up to fraction f of the timeline. Only new points are
    // appended to the path strings, so each frame costs a few dozen points.
    function setProgress(f, animate) {
      progress = Math.max(0, Math.min(1, f));
      var pts = L.pts, k = Math.round(progress * (pts.length - 1)), touched = null;
      for (var j = L.drawn + 1; j <= k; j++) {
        var pt = pts[j], s = pt.seg;
        s.d += (s.d ? "L" : "M") + pt.x.toFixed(1) + "," + pt.y.toFixed(1);
        if (touched && touched !== s) touched.path.setAttribute("d", touched.d);
        touched = s;
      }
      if (touched) touched.path.setAttribute("d", touched.d);
      L.drawn = Math.max(L.drawn, k);
      while (L.revealed < L.dots.length && L.dots[L.revealed].frac <= progress + 1e-9) {
        revealEvent(L.revealed, animate);
        L.revealed++;
      }
      var hp = pts[Math.max(0, k)];
      L.headLine.setAttribute("x1", hp.x); L.headLine.setAttribute("x2", hp.x);
      L.headDot.setAttribute("cx", hp.x); L.headDot.setAttribute("cy", hp.y);
      L.head.classList.toggle("done", progress >= 1);
    }

    function select(idx, user) {
      cur = (idx + arts.length) % arts.length;
      stage.classList.remove("is-fading");
      build();
      phaseT = 0;
      if (reduceMotion) { phase = "hold"; setProgress(1, false); return; }
      phase = "draw";
      setProgress(0, false);
      if (user) kick();
    }

    // ---- animation loop: draw, hold, fade, next example ----
    function tick(dt) {
      phaseT += dt;
      if (phase === "draw") {
        setProgress(phaseT / DRAW_MS, true);
        if (progress >= 1) { phase = "hold"; phaseT = 0; }
      } else if (phase === "hold") {
        if (phaseT >= HOLD_MS) { phase = "fade"; phaseT = 0; stage.classList.add("is-fading"); }
      } else if (phase === "fade") {
        if (phaseT >= FADE_MS) select(cur + 1, false);
      }
    }
    function shouldRun() { return !reduceMotion && visible && !document.hidden; }
    function loop(ts) {
      if (!shouldRun()) { running = false; lastTs = null; return; }
      // Clamp the step so a long frame gap (tab switch, debugger) doesn't skip the drawing.
      var dt = lastTs === null ? 16 : Math.min(64, ts - lastTs);
      lastTs = ts;
      tick(dt);
      requestAnimationFrame(loop);
    }
    function kick() {
      if (running || !shouldRun()) return;
      running = true; lastTs = null;
      requestAnimationFrame(loop);
    }

    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) kick();
      }).observe(stage);
    }
    document.addEventListener("visibilitychange", function () { if (!document.hidden) kick(); });

    // Rebuild at the new size and redraw to the same point, without replaying pings.
    if (window.ResizeObserver) {
      var lastW = 0, lastH = 0, pending = null;
      new ResizeObserver(function () {
        if (pending) return;
        pending = requestAnimationFrame(function () {
          pending = null;
          var r = svg.getBoundingClientRect();
          if (Math.round(r.width) === lastW && Math.round(r.height) === lastH) return;
          lastW = Math.round(r.width); lastH = Math.round(r.height);
          if (!L) return;
          var f = progress;
          build();
          setProgress(f, false);
        });
      }).observe(svg);
    }

    openBtn.onclick = function () {
      PW.loadArtwork(arts[cur].id);
      var target = document.getElementById("explore");
      if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    };

    select(0, false);
    kick();
  }

  initAbout();
  initHero();
})();
