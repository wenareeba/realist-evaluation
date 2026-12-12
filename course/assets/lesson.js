// SPDX-License-Identifier: MIT
/* Realist Evaluation course: lesson behaviour (v1, adapted from the Outcome Harvesting course).
   - Theme: <button data-theme-toggle> switches light and dark; the choice is kept in this browser. Each page also
     carries a one-line head script that applies the saved choice before first paint.
   - Quiz: <div class="quiz" data-quiz="ID" data-title="..."></div> + <script type="application/json" id="ID">
     holding [{stem, options:[4], answer, feedback:[4]}]. One question at a time, keys 1 to 4 or A to D.
   - Contents rail and strip are built from h2[id] inside .main. Each rail entry carries a three-part mark
     (context, mechanism, outcome) whose parts fill as the section is read.
   - Reveal: <button data-reveal="ID" data-show="..." data-hide="..."> toggles #ID.
   - Draft saving: <textarea data-save="KEY"> keeps the learner's draft in this browser only.
   - Self-check tally: <ul class="checks" data-tally="ID"> counts ticked boxes into #ID.
   - Pathway explorer: <div data-pathway> with .pw-link[data-panel] buttons and .pw-panel elements.
   - Sorter: <div data-sorter data-word="..."> with .sort-item[data-answer][data-why] and buttons [data-k].
   - Tabs: <div data-tabs> with buttons [data-panel] and .tab-panel elements.
   - Chooser: <div data-chooser data-multi data-empty> with checkboxes [data-rec] and a .chooser-out element.
   - Theory builder: <div data-builder data-save> with inputs [data-part] and .builder-out[data-template].
   - Configuration builder: <div data-config> with selects [data-slot], options carrying [data-why] and one
     [data-ok] each, a .config-out[data-template], a .config-check button and a .config-fb list. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function safe(name, fn) { try { fn(); } catch (e) { if (window.console) console.error("Realist Evaluation course: " + name + " failed", e); } }
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* theme */
  var saved = store("re-course:theme"); if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  function theme() { var t = root.getAttribute("data-theme"); return t || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }
  $$("[data-theme-toggle]").forEach(function (b) {
    function label() { var d = theme() === "dark"; b.textContent = d ? "Light" : "Dark"; b.setAttribute("aria-label", "Switch to " + (d ? "light" : "dark") + " theme"); }
    b.addEventListener("click", function () { var n = theme() === "dark" ? "light" : "dark"; root.setAttribute("data-theme", n); store("re-course:theme", n); label(); });
    label();
  });

  /* contents: rail with context, mechanism and outcome marks, and the small-screen strip */
  var heads = $$(".main h2[id]");
  function label(h) { return h.getAttribute("data-short") || h.textContent.replace(/^\s*\d+\s*/, ""); }
  var rail = $(".rail ol"), strip = $(".contents-strip ol"), marks = [];
  heads.forEach(function (h) {
    if (rail) {
      var li = document.createElement("li"), a = document.createElement("a"), m = document.createElement("span"), t = document.createElement("span");
      a.href = "#" + h.id; m.className = "cmo"; m.setAttribute("aria-hidden", "true"); m.innerHTML = "<i></i><i></i><i></i>";
      t.textContent = label(h); a.appendChild(m); a.appendChild(t); li.appendChild(a); rail.appendChild(li);
      marks.push({ h: h, parts: $$("i", m), link: a });
    }
    if (strip) { var li2 = document.createElement("li"), a2 = document.createElement("a"); a2.href = "#" + h.id; a2.textContent = label(h); li2.appendChild(a2); strip.appendChild(li2); }
  });

  /* reading progress and rail marks */
  var bar = $(".progress span");
  function onScroll() {
    var d = document.documentElement, y = window.scrollY || d.scrollTop, vh = window.innerHeight, max = d.scrollHeight - vh;
    if (bar) bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
    marks.forEach(function (mk, i) {
      var top = function (el) { return el.getBoundingClientRect().top + y - vh * 0.6; };
      var start = top(mk.h), end = marks[i + 1] ? top(marks[i + 1].h) : max;
      var f = reduce ? 1 : Math.max(0, Math.min(1, (y - start) / Math.max(1, end - start)));
      var n = reduce ? 3 : (y >= start ? Math.max(1, Math.round(f * 3)) : 0);
      mk.parts.forEach(function (p, k) { p.classList.toggle("on", k < n); });
      var here = y >= start && y < end;
      mk.link.classList.toggle("here", here);
      if (here) mk.link.setAttribute("aria-current", "location"); else mk.link.removeAttribute("aria-current");
    });
  }
  var ticking = false;
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); } }, { passive: true });
  window.addEventListener("resize", onScroll); onScroll();

  /* quiz */
  function quiz(host) {
    var data;
    try { data = JSON.parse(document.getElementById(host.dataset.quiz).textContent); }
    catch (e) { host.textContent = "The questions failed to load. Reload the page to try again."; return; }
    var title = host.dataset.title || "Check yourself";
    var order = data.map(function (_, i) { return i; });
    var result = {}, pos = 0;
    host.setAttribute("role", "region"); host.setAttribute("aria-label", title);

    function head() {
      var pips = order.map(function (qi, i) {
        var c = result[qi] === true ? "ok" : result[qi] === false ? "miss" : i === pos ? "now" : "";
        return '<span class="pip ' + c + '"></span>';
      }).join("");
      var lab = pos < order.length ? "Question " + (pos + 1) + " of " + order.length : "Your score";
      return '<div class="q-head"><span>' + lab + '</span><span class="pips" aria-hidden="true">' + pips + "</span></div>";
    }
    function show() {
      if (pos >= order.length) return done();
      var qi = order[pos], q = data[qi];
      host.innerHTML = head() + '<div class="q-body"><p class="q-stem"></p><div class="q-opts" role="group"></div><div class="q-fb" aria-live="polite"></div></div>';
      $(".q-stem", host).textContent = q.stem;
      var opts = $(".q-opts", host), fb = $(".q-fb", host);
      q.options.forEach(function (o, oi) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "q-opt";
        b.innerHTML = '<span class="k">' + "ABCD"[oi] + '</span><span class="o"></span><span class="mark" aria-hidden="true"></span>';
        $(".o", b).textContent = o;
        b.addEventListener("click", function () { answer(oi); });
        opts.appendChild(b);
      });
      function para(lead, text) { var p = document.createElement("p"), s = document.createElement("strong"); s.textContent = lead; p.appendChild(s); p.appendChild(document.createTextNode(" " + text)); return p; }
      function answer(oi) {
        if (result[qi] !== undefined) return;
        var ok = oi === q.answer, bs = $$(".q-opt", opts);
        result[qi] = ok;
        bs.forEach(function (x, i) {
          x.disabled = true;
          if (i === q.answer) { x.classList.add("right"); $(".mark", x).textContent = "✓"; }
          else if (i === oi) { x.classList.add("wrong"); $(".mark", x).textContent = "✗"; }
          else x.classList.add("faded");
        });
        fb.className = "q-fb " + (ok ? "right" : "wrong");
        var fbs = q.feedback || [];
        fb.appendChild(para(ok ? "Correct." : "Not quite.", fbs[oi] || ""));
        if (!ok) fb.appendChild(para("The answer:", fbs[q.answer] || ""));
        $(".q-head", host).outerHTML = head();
        var foot = document.createElement("div"); foot.className = "q-foot";
        var next = document.createElement("button"); next.type = "button"; next.className = "btn";
        next.textContent = pos + 1 < order.length ? "Next question" : "See your score";
        next.addEventListener("click", function () { pos++; show(); var f = $(".q-opt, .q-done .btn", host); if (f) f.focus({ preventScroll: true }); });
        foot.appendChild(next); host.appendChild(foot);
        next.focus({ preventScroll: true });
      }
      host.onkeydown = function (e) {
        var k = e.key.toUpperCase(), i = "1234".indexOf(k); if (i < 0) i = "ABCD".indexOf(k);
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (i >= 0 && i < q.options.length && result[qi] === undefined && !/TEXTAREA|INPUT/.test(document.activeElement.tagName)) { e.preventDefault(); answer(i); }
      };
    }
    function done() {
      var right = order.filter(function (qi) { return result[qi]; }).length;
      var missed = order.filter(function (qi) { return !result[qi]; });
      var msg = missed.length === 0 ? "All correct. Come back in a few days and try again: spacing is what makes it stick."
        : "Look back at the sections behind the ones you missed, then retry them.";
      host.innerHTML = head() + '<div class="q-done"><p class="big">' + right + " of " + order.length + '</p><p class="q-msg"></p><ul></ul><div class="btn-row"></div></div>';
      $(".q-msg", host).textContent = msg;
      var ul = $(".q-done ul", host);
      missed.forEach(function (qi) { var li = document.createElement("li"); li.textContent = data[qi].stem; ul.appendChild(li); });
      if (!missed.length) ul.remove();
      var row = $(".btn-row", host);
      if (missed.length) {
        var r = document.createElement("button"); r.type = "button"; r.className = "btn";
        r.textContent = missed.length === 1 ? "Retry the one you missed" : "Retry the " + missed.length + " you missed";
        r.addEventListener("click", function () { order = missed; missed.forEach(function (qi) { delete result[qi]; }); pos = 0; show(); first(); });
        row.appendChild(r);
      }
      var a = document.createElement("button"); a.type = "button"; a.className = "btn ghost"; a.textContent = "Start again";
      a.addEventListener("click", function () { order = data.map(function (_, i) { return i; }); result = {}; pos = 0; show(); first(); });
      row.appendChild(a);
      host.onkeydown = null;
    }
    function first() { var f = $(".q-opt", host); if (f) f.focus({ preventScroll: true }); }
    show();
  }
  $$("[data-quiz]").forEach(function (h) { safe("quiz", function () { quiz(h); }); });

  /* reveal */
  safe("reveal", function () {
  $$("[data-reveal]").forEach(function (b) {
    var t = document.getElementById(b.dataset.reveal); if (!t) return;
    b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", t.id);
    b.addEventListener("click", function () {
      t.hidden = !t.hidden;
      b.setAttribute("aria-expanded", String(!t.hidden));
      b.textContent = t.hidden ? b.dataset.show : b.dataset.hide;
    });
  });
  });

  /* drafts */
  safe("drafts", function () {
  $$("textarea[data-save]").forEach(function (ta) {
    var key = "re-course:" + ta.dataset.save, note = document.getElementById(ta.id + "-saved"), t;
    var v = store(key); if (v) ta.value = v;
    ta.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () { store(key, ta.value); if (note) note.textContent = "Draft kept in this browser."; }, 400);
    });
  });
  });

  /* self-check tally */
  safe("tally", function () {
  $$("ul.checks[data-tally]").forEach(function (ul) {
    var out = document.getElementById(ul.dataset.tally), boxes = $$("input[type=checkbox]", ul);
    function upd() { var n = boxes.filter(function (b) { return b.checked; }).length; if (out) out.textContent = n + " of " + boxes.length + " checks met"; }
    boxes.forEach(function (b) { b.addEventListener("change", upd); }); upd();
  });
  });

  /* pathway explorer: buttons .pw-link[data-panel] reveal one panel at a time */
  safe("pathway", function () {
  $$("[data-pathway]").forEach(function (pw) {
    var links = $$(".pw-link", pw), panels = $$(".pw-panel", pw);
    function pick(btn) {
      links.forEach(function (l) { l.setAttribute("aria-pressed", String(l === btn)); });
      panels.forEach(function (p) { p.hidden = p.id !== btn.dataset.panel; });
    }
    links.forEach(function (l) { l.addEventListener("click", function () { pick(l); }); });
    var start = links.filter(function (l) { return l.getAttribute("aria-pressed") === "true"; })[0] || links[0];
    if (start) pick(start);
  });
  });

  /* sorter: .sort-item[data-answer][data-why] with buttons [data-k] */
  safe("sorter", function () {
  $$("[data-sorter]").forEach(function (so) {
    var items = $$(".sort-item", so), score = $(".sort-score", so), done = 0, right = 0;
    var word = so.dataset.word || "sorted";
    function upd() { if (score) score.textContent = done < items.length ? done + " of " + items.length + " " + word : right + " of " + items.length + " " + word + " correctly"; }
    items.forEach(function (it) {
      var bs = $$("button[data-k]", it), fb = $(".sort-fb", it);
      if (!fb) { fb = document.createElement("p"); fb.className = "sort-fb"; fb.setAttribute("aria-live", "polite"); it.appendChild(fb); }
      bs.forEach(function (b) {
        b.addEventListener("click", function () {
          var ok = b.dataset.k === it.dataset.answer, rightBtn = bs.filter(function (x) { return x.dataset.k === it.dataset.answer; })[0] || b;
          bs.forEach(function (x) { x.disabled = true; x.classList.add("faded"); });
          rightBtn.classList.remove("faded"); rightBtn.classList.add("right");
          if (!ok) { b.classList.remove("faded"); b.classList.add("wrong"); }
          fb.textContent = ""; var s = document.createElement("strong"); s.textContent = ok ? "Right." : "Not quite.";
          fb.appendChild(s); fb.appendChild(document.createTextNode(" " + (ok ? "" : "Best fit: " + rightBtn.textContent + ". ") + it.dataset.why));
          done++; if (ok) right++; upd();
        });
      });
    });
    var reset = $(".sort-reset", so);
    if (reset) reset.addEventListener("click", function () {
      items.forEach(function (it) { $$("button[data-k]", it).forEach(function (x) { x.disabled = false; x.className = ""; }); var f = $(".sort-fb", it); if (f) f.textContent = ""; });
      done = 0; right = 0; upd();
    });
    upd();
  });
  });

  /* tabs: <div data-tabs> with buttons [data-panel] and .tab-panel elements */
  safe("tabs", function () {
  $$("[data-tabs]").forEach(function (tb) {
    var bs = $$("button[data-panel]", tb), ps = $$(".tab-panel", tb);
    function pick(b) { bs.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); ps.forEach(function (p) { p.hidden = p.id !== b.dataset.panel; }); }
    bs.forEach(function (b) { b.addEventListener("click", function () { pick(b); }); });
    pick(bs.filter(function (b) { return b.getAttribute("aria-pressed") === "true"; })[0] || bs[0]);
  });
  });

  /* chooser: checkboxes [data-rec] build a list in .chooser-out */
  safe("chooser", function () {
  $$("[data-chooser]").forEach(function (ch) {
    var boxes = $$("input[type=checkbox][data-rec]", ch), out = $(".chooser-out", ch);
    if (!out) { out = document.createElement("div"); out.className = "chooser-out"; out.setAttribute("aria-live", "polite"); ch.appendChild(out); }
    function draw() {
      var on = boxes.filter(function (b) { return b.checked; });
      out.textContent = "";
      if (on.length) {
        var ol = document.createElement("ol");
        on.forEach(function (b) { var li = document.createElement("li"); li.textContent = b.dataset.rec; ol.appendChild(li); });
        out.appendChild(ol);
        if (on.length > 1 && ch.dataset.multi) { var p = document.createElement("p"); p.textContent = ch.dataset.multi; out.appendChild(p); }
      } else { var e = document.createElement("p"); e.textContent = ch.dataset.empty || "Tick at least one option."; out.appendChild(e); }
    }
    boxes.forEach(function (b) { b.addEventListener("change", draw); }); draw();
  });
  });


  /* theory builder: <div data-builder> with inputs [data-part="KEY"] and an output .builder-out[data-template]
     whose template uses {KEY} placeholders; empty parts show as "...". */
  safe("builder", function () {
    $$("[data-builder]").forEach(function (bd) {
      var parts = $$("[data-part]", bd), outs = $$(".builder-out[data-template]", bd);
      function draw() {
        var v = {}; parts.forEach(function (p) { v[p.dataset.part] = p.value.trim(); });
        outs.forEach(function (o) {
          o.textContent = o.dataset.template.replace(/\{(\w+)\}/g, function (_, k) { return v[k] || "..."; });
        });
      }
      parts.forEach(function (p) {
        var key = "re-course:" + (bd.dataset.save || "builder") + ":" + p.dataset.part, saved = store(key);
        if (saved) p.value = saved;
        p.addEventListener("input", function () { store(key, p.value); draw(); });
      });
      draw();
    });
  });

  /* configuration builder: one select per part; the sentence updates as parts are chosen, and the check
     button explains each choice. Each select has exactly one option marked data-ok. */
  safe("config", function () {
    $$("[data-config]").forEach(function (cf) {
      var sels = $$("select[data-slot]", cf), out = $(".config-out[data-template]", cf), btn = $(".config-check", cf), fb = $(".config-fb", cf);
      if (!fb) { fb = document.createElement("ul"); fb.className = "config-fb"; cf.appendChild(fb); }
      fb.setAttribute("aria-live", "polite");
      function text(s) { var o = s.options[s.selectedIndex]; return o && o.value ? o.textContent : "..."; }
      function draw() {
        var v = {}; sels.forEach(function (s) { v[s.dataset.slot] = text(s); });
        if (out) out.textContent = out.dataset.template.replace(/\{(\w+)\}/g, function (_, k) { return v[k] || "..."; });
        fb.textContent = "";
      }
      sels.forEach(function (s) { s.addEventListener("change", draw); });
      if (btn) btn.addEventListener("click", function () {
        fb.textContent = ""; var right = 0, chosen = 0;
        sels.forEach(function (s) {
          var o = s.options[s.selectedIndex], li = document.createElement("li"), b = document.createElement("strong");
          var name = (cf.querySelector('label[for="' + s.id + '"]') || {}).textContent || s.dataset.slot;
          if (!o || !o.value) { b.textContent = name + ": not chosen yet."; li.appendChild(b); fb.appendChild(li); return; }
          chosen++; var ok = o.hasAttribute("data-ok"); if (ok) right++;
          li.className = ok ? "ok" : "miss";
          b.textContent = name + (ok ? ": fits." : ": not quite.");
          li.appendChild(b); li.appendChild(document.createTextNode(" " + (o.dataset.why || "")));
          fb.appendChild(li);
        });
        var sum = document.createElement("li"), t = document.createElement("strong");
        t.textContent = chosen < sels.length ? "Choose every part, then check again." : (right === sels.length ? (cf.dataset.done || "All parts fit.") : right + " of " + sels.length + " parts fit. Change the others and check again.");
        sum.className = "sum"; sum.appendChild(t); fb.appendChild(sum);
      });
      draw();
    });
  });
})();
