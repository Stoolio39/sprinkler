(function () {
  "use strict";

  var LESSONS = window.SPRINKLER_LESSONS || [];
  var CHEERS = window.SPRINKLER_CHEERS;
  var STORE_KEY = "sprinkler-progress-v1";
  var app = document.getElementById("app");

  // Older Android WebViews lack NodeList.forEach.
  if (window.NodeList && !NodeList.prototype.forEach) NodeList.prototype.forEach = Array.prototype.forEach;

  // ---------- storage ----------
  // Safari private browsing, some iOS file:// pages and locked-down Android
  // WebViews throw on localStorage access. Fall back to memory so the app still runs.
  var memStore = {};
  var store = {
    get: function (k) {
      try { return window.localStorage.getItem(k); }
      catch (e) { return Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : null; }
    },
    set: function (k, v) {
      memStore[k] = String(v);
      try { window.localStorage.setItem(k, v); } catch (e) { /* quota or blocked: keep in memory */ }
    }
  };
  function loadJSON(k) {
    try { return JSON.parse(store.get(k)) || {}; }
    catch (e) { return {}; }
  }

  // ---------- state ----------
  var progress = loadJSON(STORE_KEY);
  function save() { store.set(STORE_KEY, JSON.stringify(progress)); }
  function lp(id) {
    if (!progress[id]) progress[id] = { read: false, mcq: {}, gaps: {}, firstTry: 0, tries: 0, done: false };
    return progress[id];
  }

  function taskCount(l) { return l.mcq.length + l.gaps.length + 1; } // +1 for reading
  function taskDone(l) {
    var p = lp(l.id);
    return (p.read ? 1 : 0) + Object.keys(p.mcq).length + Object.keys(p.gaps).length;
  }
  function pct(l) { return Math.round(100 * taskDone(l) / taskCount(l)); }
  function overall() {
    var d = 0, t = 0;
    LESSONS.forEach(function (l) { d += taskDone(l); t += taskCount(l); });
    return t ? Math.round(100 * d / t) : 0;
  }
  function lessonsDone() { return LESSONS.filter(function (l) { return lp(l.id).done; }).length; }

  // ---------- helpers ----------
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function stripTags(s) { return String(s).replace(/<[^>]+>/g, ""); }

  var toastTimer;
  function toast(msg, ms) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, ms || 2600);
  }

  function sprinkle(n) {
    var box = document.getElementById("confetti");
    var colours = ["#e8735a", "#e9b44c", "#2f8f8a", "#6c4f8c", "#f6a6b2"];
    for (var i = 0; i < (n || 60); i++) {
      var c = document.createElement("i");
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = pick(colours);
      c.style.animationDuration = 1.6 + Math.random() * 1.8 + "s";
      c.style.animationDelay = Math.random() * 0.4 + "s";
      box.appendChild(c);
      setTimeout(function (node) { return function () { node.remove(); }; }(c), 4000);
    }
  }

  function checkComplete(l) {
    var p = lp(l.id);
    if (!p.done && taskDone(l) === taskCount(l)) {
      p.done = true;
      save();
      sprinkle(90);
      toast(pick(CHEERS.complete));
    }
  }

  function highlightTerms(html, vocab) {
    // Placeholders keep later terms from matching inside earlier inserted markup.
    var used = {}, spans = [];
    var out = html.split(/(<[^>]+>)/).map(function (part) {
      if (part.charAt(0) === "<") return part;
      vocab.forEach(function (v) {
        if (used[v.term]) return;
        var stem = v.term.split(" ").map(function (w) {
          return w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\w*";
        }).join(" ");
        var re = new RegExp("\\b(" + stem + ")", "i");
        var m = part.match(re);
        if (m) {
          used[v.term] = true;
          var def = esc(stripTags(v.def));
          spans.push('<span class="term-hl" tabindex="0" role="button" title="' + def + '" data-def="' + def + '">' + m[1] + '</span>');
          part = part.replace(re, "\u0000" + (spans.length - 1) + "\u0000");
        }
      });
      return part;
    }).join("");
    return out.replace(/\u0000(\d+)\u0000/g, function (_, i) { return spans[+i]; });
  }

  // ---------- views ----------
  function viewHome() {
    var done = lessonsDone();
    var greeting = done === 0
      ? "Welcome. Every scholar's English grows one well-chosen word at a time."
      : done === LESSONS.length
        ? "Every lesson complete. A remarkable achievement. Revisit any lesson to keep it fresh."
        : "Welcome back. " + done + " of " + LESSONS.length + " lessons complete. Keep going!";
    var cards = LESSONS.map(function (l, i) {
      var p = lp(l.id);
      return '<a class="card" href="#/lesson/' + l.id + '">' +
        '<div class="period">' + esc(l.period) + '</div>' +
        '<h3>' + (i + 1) + '. ' + esc(l.title) + '</h3>' +
        '<div class="focus">Language focus: ' + esc(l.focus) + '</div>' +
        '<div class="meter dark" style="margin:.7rem 0 .4rem"><span style="width:' + pct(l) + '%"></span></div>' +
        (p.done ? '<span class="badge done">✓ Complete</span>' : '<span class="badge">' + pct(l) + '%</span>') +
        '</a>';
    }).join("");
    app.innerHTML =
      '<section class="hero">' +
        '<h1>English through Art History</h1>' +
        '<p>' + greeting + '</p>' +
        '<div class="meter"><span style="width:' + overall() + '%"></span></div>' +
      '</section>' +
      '<div class="card teacher-only teacher-box" style="margin-top:1rem"><strong>Teacher guide.</strong> ' +
        'Each lesson has four stages: <em>Read</em> (C1 passage with glossed terms), <em>Vocabulary</em> (flip cards), ' +
        '<em>Practice</em> (comprehension, gap-fill, language task) and <em>Discuss</em> (seminar prompts). ' +
        'Teacher mode reveals answer keys, model answers and notes. Suggested session: 60–75 minutes per lesson.</div>' +
      '<div class="grid">' + cards + '</div>';
  }

  function viewLesson(id, tab) {
    var l = LESSONS.filter(function (x) { return x.id === id; })[0];
    if (!l) { location.hash = "#/"; return; }
    tab = tab || "read";
    var idx = LESSONS.indexOf(l);
    var tabs = [["read", "Read"], ["vocab", "Vocabulary"], ["practice", "Practice"], ["discuss", "Discuss"], ["plan", "Lesson plan"]];
    app.innerHTML =
      '<a href="#/">← All lessons</a>' +
      '<div class="period" style="margin-top:1rem">' + esc(l.period) + '</div>' +
      '<h1>' + esc(l.title) + '</h1>' +
      '<div class="meter dark" style="max-width:320px"><span id="lessonMeter" style="width:' + pct(l) + '%"></span></div>' +
      '<div class="tabs">' + tabs.map(function (t) {
        return '<button data-tab="' + t[0] + '" class="' + (t[0] === tab ? "active" : "") + '">' + t[1] + '</button>';
      }).join("") + '</div>' +
      '<section id="panel"></section>' +
      '<div style="display:flex;justify-content:space-between;margin-top:2rem">' +
        (idx > 0 ? '<a href="#/lesson/' + LESSONS[idx - 1].id + '">← ' + esc(LESSONS[idx - 1].title) + '</a>' : '<span></span>') +
        (idx < LESSONS.length - 1 ? '<a href="#/lesson/' + LESSONS[idx + 1].id + '">' + esc(LESSONS[idx + 1].title) + ' →</a>' : '<span></span>') +
      '</div>';
    app.querySelectorAll(".tabs button").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = "#/lesson/" + l.id + "/" + b.dataset.tab; });
    });
    var panel = document.getElementById("panel");
    ({ read: panelRead, vocab: panelVocab, practice: panelPractice, discuss: panelDiscuss, plan: panelPlan }[tab] || panelRead)(l, panel);
  }

  function refreshMeter(l) {
    var m = document.getElementById("lessonMeter");
    if (m) m.style.width = pct(l) + "%";
  }

  function panelRead(l, panel) {
    var p = lp(l.id);
    panel.innerHTML =
      '<div class="card passage">' + highlightTerms("<p>" + l.passage.join("</p><p>") + "</p>", l.vocab) +
      '<p class="hint" style="font-family:inherit;font-size:.85rem">Highlighted words are in the vocabulary list. Hover or tap for a definition.</p>' +
      '<button class="btn warm" id="readBtn">' + (p.read ? "✓ Read. Go to vocabulary" : "I've read this passage") + '</button></div>' +
      '<div class="teacher-only teacher-box"><strong>Teacher notes.</strong> ' + l.teacher + '</div>';
    document.getElementById("readBtn").addEventListener("click", function () {
      if (!p.read) {
        p.read = true; save(); sprinkle(25);
        toast("Lovely reading. Now let's look at the key terms.");
        checkComplete(l);
      }
      location.hash = "#/lesson/" + l.id + "/vocab";
    });
  }

  function panelVocab(l, panel) {
    panel.innerHTML = '<p class="hint">Say each term aloud and try to define it before you click the card.</p>' +
      '<div class="vocab-list">' + l.vocab.map(function (v) {
        return '<div class="card flip" tabindex="0" role="button" aria-expanded="false">' +
          '<h3>' + esc(v.term) + ' <span class="pos">' + esc(v.pos) + '</span></h3>' +
          '<div class="hint">Tap to reveal</div>' +
          '<div class="back"><div>' + v.def + '</div><div class="example">“' + esc(v.example) + '”</div></div>' +
          '</div>';
      }).join("") + '</div>' +
      '<p style="margin-top:1.2rem"><a class="btn" style="text-decoration:none" href="#/lesson/' + l.id + '/practice">Ready to practise →</a></p>';
    panel.querySelectorAll(".flip").forEach(function (c) {
      function toggle() { c.classList.toggle("open"); c.setAttribute("aria-expanded", c.classList.contains("open")); }
      c.addEventListener("click", toggle);
      c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });
  }

  function answerMatches(input, answers) {
    var norm = function (s) { return s.trim().toLowerCase().replace(/\s+/g, " "); };
    return answers.some(function (a) { return norm(a) === norm(input); });
  }

  function panelPractice(l, panel) {
    var p = lp(l.id);
    var bank = l.gaps.map(function (g) { return g.answer[0]; }).sort();
    panel.innerHTML =
      '<div class="card"><h2 style="margin-top:0">A. Comprehension</h2>' +
      l.mcq.map(function (q, qi) {
        return '<div class="q" data-qi="' + qi + '"><div><strong>' + (qi + 1) + '.</strong> ' + q.q + '</div>' +
          '<div class="opts">' + q.options.map(function (o, oi) {
            return '<button data-oi="' + oi + '" class="' + (p.mcq[qi] && oi === q.answer ? "right" : "") +
              (document.body.classList.contains("teacher") && oi === q.answer ? " key" : "") + '">' + o + '</button>';
          }).join("") + '</div><div class="feedback"></div></div>';
      }).join("") + '</div>' +

      '<div class="card" style="margin-top:1rem"><h2 style="margin-top:0">B. Vocabulary in context</h2>' +
      '<div class="wordbank">' + bank.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("") + '</div>' +
      l.gaps.map(function (g, gi) {
        var parts = g.text.split("___");
        var solved = !!p.gaps[gi];
        return '<div class="q gap" data-gi="' + gi + '"><span>' + (gi + 1) + '. ' + parts[0] + '</span>' +
          '<input aria-label="Answer ' + (gi + 1) + '" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="done" class="' + (solved ? "right" : "") + '" value="' + (solved ? esc(g.answer[0]) : "") + '">' +
          '<span>' + (parts[1] || "") + '</span>' +
          '<button class="btn secondary">Check</button>' +
          '<span class="teacher-only" style="color:var(--plum);font-size:.85rem">Key: ' + esc(g.answer.join(" / ")) + '</span>' +
          '<div class="feedback" style="flex-basis:100%"></div></div>';
      }).join("") + '</div>' +

      '<div class="card" style="margin-top:1rem"><h2 style="margin-top:0">C. Academic language: ' + esc(l.focus) + '</h2>' +
      '<p>' + l.language.task + '</p>' +
      '<textarea id="langAnswer" placeholder="Write your answer here…">' + esc(p.langDraft || "") + '</textarea>' +
      '<p><button class="btn secondary" id="showModel">Compare with a model answer</button></p>' +
      '<div id="modelAns" class="teacher-box" style="display:none"><strong>Model answer.</strong> ' + l.language.model + '</div>' +
      '<div class="teacher-only teacher-box"><strong>Model answer (teacher).</strong> ' + l.language.model + '</div>' +
      '</div>';

    // MCQ
    panel.querySelectorAll(".q[data-qi]").forEach(function (qEl) {
      var qi = +qEl.dataset.qi, q = l.mcq[qi], fb = qEl.querySelector(".feedback"), tried = false;
      qEl.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (p.mcq[qi]) return;
          var oi = +b.dataset.oi;
          if (oi === q.answer) {
            b.classList.add("right");
            fb.className = "feedback ok"; fb.textContent = pick(CHEERS.correct);
            p.mcq[qi] = true; if (!tried) p.firstTry++; p.tries++;
            save(); refreshMeter(l); sprinkle(12); checkComplete(l);
          } else {
            b.classList.add("wrong"); tried = true; p.tries++; save();
            fb.className = "feedback no"; fb.textContent = pick(CHEERS.wrong);
          }
        });
      });
    });

    // Gaps
    panel.querySelectorAll(".gap").forEach(function (gEl) {
      var gi = +gEl.dataset.gi, g = l.gaps[gi], input = gEl.querySelector("input"),
          fb = gEl.querySelector(".feedback"), tried = false;
      function check() {
        if (p.gaps[gi] || !input.value.trim()) return;
        if (answerMatches(input.value, g.answer)) {
          input.className = "right";
          fb.className = "feedback ok"; fb.textContent = pick(CHEERS.correct);
          p.gaps[gi] = true; if (!tried) p.firstTry++; p.tries++;
          save(); refreshMeter(l); sprinkle(12); checkComplete(l);
        } else {
          input.className = "wrong"; tried = true; p.tries++; save();
          fb.className = "feedback no"; fb.textContent = pick(CHEERS.wrong) + " Check the word bank.";
        }
      }
      gEl.querySelector("button").addEventListener("click", check);
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
    });

    var ta = document.getElementById("langAnswer");
    ta.addEventListener("input", function () { p.langDraft = ta.value; save(); });
    document.getElementById("showModel").addEventListener("click", function () {
      if (!ta.value.trim()) { toast("Have a go first. Any attempt is valuable."); ta.focus(); return; }
      document.getElementById("modelAns").style.display = "block";
      toast("Great effort. Compare your phrasing with the model.");
    });
  }

  function panelDiscuss(l, panel) {
    panel.innerHTML =
      '<div class="card"><h2 style="margin-top:0">Seminar discussion</h2>' +
      '<p class="hint">Aim for 2–3 minutes per prompt. Use this lesson\'s language focus: <strong>' + esc(l.focus) + '</strong>.</p>' +
      '<ol class="discuss">' + l.discuss.map(function (d) { return "<li>" + d + "</li>"; }).join("") + '</ol>' +
      '<h3>Useful phrases</h3>' +
      '<div class="wordbank">' + ["It could be argued that…", "I'd take issue with…", "To build on that point…", "The evidence suggests…", "That reading overlooks…", "On balance, …"]
        .map(function (s) { return "<span>" + s + "</span>"; }).join("") + '</div></div>' +
      '<div class="teacher-only teacher-box"><strong>Teacher notes.</strong> ' + l.teacher + '</div>';
  }

  // ---------- lesson planning ----------
  var PLAN_KEY = "sprinkler-plans-v1";
  var plans = loadJSON(PLAN_KEY);
  function savePlans() { store.set(PLAN_KEY, JSON.stringify(plans)); }

  function defaultStages(l) {
    var terms = l.vocab.map(function (v) { return v.term; }).join(", ");
    return [
      { name: "Warm-up", mins: 5, activity: "Ask what the learner already knows about the topic: " + stripTags(l.title) + ". Note useful words on the board." },
      { name: "Reading", mins: 15, activity: "Silent reading of the passage, then a one-minute oral summary using the highlighted terms." },
      { name: "Vocabulary", mins: 10, activity: "Flip cards: " + terms + ". Learner defines each term before revealing it." },
      { name: "Practice", mins: 20, activity: "Comprehension and gap-fill, then the academic-language task (" + l.focus + "). Compare with the model answer." },
      { name: "Discussion", mins: 15, activity: "Seminar prompts. Encourage the target structure: " + l.focus.toLowerCase() + "." },
      { name: "Wrap-up", mins: 5, activity: "Learner names three new terms and one structure. Celebrate progress and set homework." }
    ];
  }

  function getPlan(l) {
    if (!plans[l.id]) {
      plans[l.id] = {
        date: "",
        objectives: "By the end of the session the learner can:\n• use " + l.vocab.length + " key terms from " + stripTags(l.title) + " accurately\n• summarise the passage orally in academic English\n• apply the language focus: " + l.focus.toLowerCase(),
        stages: defaultStages(l),
        homework: "Write 150–200 words in response to: " + stripTags(l.discuss[0]) + " Use the language focus: " + l.focus.toLowerCase() + ".",
        notes: ""
      };
    }
    return plans[l.id];
  }

  function panelPlan(l, panel) {
    var plan = getPlan(l);
    function total() { return plan.stages.reduce(function (s, st) { return s + (+st.mins || 0); }, 0); }
    panel.innerHTML =
      '<div class="card plan">' +
        '<div class="plan-head"><h2 style="margin:0">Lesson plan</h2>' +
          '<div class="plan-actions"><button class="btn secondary" id="planReset">Restore defaults</button> ' +
          '<button class="btn" id="planPrint">Print</button></div></div>' +
        '<p class="hint">Edits save automatically in this browser.</p>' +
        '<div class="plan-meta">' +
          '<label>Session date <input type="date" id="planDate" value="' + esc(plan.date) + '"></label>' +
          '<span>Total time: <strong id="planTotal">' + total() + '</strong> min</span>' +
          '<span>Level: <strong>C1</strong></span>' +
        '</div>' +
        '<h3>Objectives</h3>' +
        '<textarea id="planObjectives" rows="4">' + esc(plan.objectives) + '</textarea>' +
        '<h3 style="margin-top:1rem">Stages</h3>' +
        '<div class="table-scroll"><table class="plan-table"><thead><tr><th>Done</th><th>Stage</th><th>Min</th><th>Activity</th></tr></thead><tbody>' +
        plan.stages.map(function (st, i) {
          return '<tr data-i="' + i + '">' +
            '<td><input type="checkbox" class="st-done" aria-label="Mark ' + esc(st.name) + ' done"' + (st.done ? " checked" : "") + '></td>' +
            '<td><strong>' + esc(st.name) + '</strong></td>' +
            '<td><input type="number" min="0" max="120" class="st-mins" value="' + esc(st.mins) + '" aria-label="' + esc(st.name) + ' minutes"></td>' +
            '<td><textarea class="st-act" rows="2" aria-label="' + esc(st.name) + ' activity">' + esc(st.activity) + '</textarea></td></tr>';
        }).join("") +
        '</tbody></table></div>' +
        '<h3 style="margin-top:1rem">Homework</h3>' +
        '<textarea id="planHomework" rows="3">' + esc(plan.homework) + '</textarea>' +
        '<h3 style="margin-top:1rem">Teacher\'s own notes</h3>' +
        '<textarea id="planNotes" rows="4" placeholder="Observations, errors to revisit, ideas for next time…">' + esc(plan.notes) + '</textarea>' +
        '<div class="teacher-box"><strong>Built-in teacher notes.</strong> ' + l.teacher + '</div>' +
      '</div>';

    function bind(id, key) {
      document.getElementById(id).addEventListener("input", function (e) { plan[key] = e.target.value; savePlans(); });
    }
    bind("planDate", "date"); bind("planObjectives", "objectives"); bind("planHomework", "homework"); bind("planNotes", "notes");
    panel.querySelectorAll(".plan-table tr[data-i]").forEach(function (row) {
      var st = plan.stages[+row.dataset.i];
      row.querySelector(".st-mins").addEventListener("input", function (e) {
        st.mins = Math.max(0, +e.target.value || 0); savePlans();
        document.getElementById("planTotal").textContent = total();
      });
      row.querySelector(".st-act").addEventListener("input", function (e) { st.activity = e.target.value; savePlans(); });
      row.classList.toggle("is-done", !!st.done);
      row.querySelector(".st-done").addEventListener("change", function (e) {
        st.done = e.target.checked; savePlans();
        row.classList.toggle("is-done", st.done);
        if (plan.stages.every(function (s) { return s.done; })) { sprinkle(50); toast("Session delivered. Wonderful teaching!"); }
      });
    });
    document.getElementById("planPrint").addEventListener("click", function () { window.print(); });
    document.getElementById("planReset").addEventListener("click", function () {
      if (confirm("Restore the default plan for this lesson? Your edits to it will be lost.")) {
        delete plans[l.id]; savePlans(); panelPlan(l, panel); toast("Default plan restored.");
      }
    });
  }

  // ---------- festive talking points ----------
  function viewFestive() {
    var f = window.SPRINKLER_FESTIVE || { groundRules: [], phrases: [], topics: [] };
    app.innerHTML =
      '<section class="hero festive-hero"><h1>Festive</h1>' +
      '<p>Progressive talking points for family gatherings: warm, calm and kind. Check local figures before quoting numbers.</p></section>' +
      '<div class="grid">' +
        '<div class="card"><h2 style="margin-top:0">Ground rules</h2><ul>' + f.groundRules.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + '</ul></div>' +
        '<div class="card"><h2 style="margin-top:0">Polite phrases</h2><div class="wordbank">' + f.phrases.map(function (p) { return "<span>" + esc(p) + "</span>"; }).join("") + '</div></div>' +
      '</div>' +
      '<h2>Topics</h2>' +
      '<div class="festive-topics">' + f.topics.map(function (t) {
        return '<details class="card festive">' +
          '<summary><h3>' + esc(t.topic) + '</h3><span class="focus">Opener: ' + esc(t.opener) + '</span></summary>' +
          '<h3>Talking points</h3><ul>' + t.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + '</ul>' +
          '<h3>If they say… you could say…</h3>' +
          t.pushback.map(function (pb) {
            return '<div class="exchange"><div class="they">' + esc(pb.they) + '</div><div class="you">' + esc(pb.you) + '</div></div>';
          }).join("") +
          '<div class="teacher-box"><strong>Common ground.</strong> ' + esc(t.commonGround) + '</div>' +
          '</details>';
      }).join("") + '</div>';
    app.querySelectorAll("details.festive").forEach(function (d) {
      d.addEventListener("toggle", function () { if (d.open) sprinkle(10); });
    });
  }

  // ---------- evolution of art ----------
  function viewEvolution() {
    var eras = window.SPRINKLER_EVOLUTION || [];
    function lessonLink(id) {
      var l = LESSONS.filter(function (x) { return x.id === id; })[0];
      return l ? ' <a class="badge done" href="#/lesson/' + l.id + '">Lesson: ' + esc(l.title) + '</a>' : "";
    }
    app.innerHTML = '<h1>The Evolution of Art</h1>' +
      '<p class="focus">From cave painting to contemporary installation: ' + eras.length + ' periods and movements, mainly in the Western tradition. Dates are conventional approximations, and the boundaries between periods are themselves a matter of scholarly debate.</p>' +
      '<nav class="era-ribbon" aria-label="Jump to period">' + eras.map(function (e, i) {
        return '<button data-i="' + i + '" style="--era:' + e.colour + '">' + esc(e.name) + '</button>';
      }).join("") + '</nav>' +
      '<ol class="timeline">' + eras.map(function (e, i) {
        return '<li class="era" id="era-' + i + '" style="--era:' + e.colour + '">' +
          '<div class="card">' +
            '<div class="period" style="color:' + e.colour + '">' + esc(e.dates) + '</div>' +
            '<h2 style="margin:.1rem 0 .4rem">' + esc(e.name) + (e.lesson ? lessonLink(e.lesson) : "") + '</h2>' +
            '<p>' + esc(e.summary) + '</p>' +
            '<div class="era-cols">' +
              '<div><h3>Characteristics</h3><ul>' + e.traits.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul></div>' +
              '<div><h3>Key artists</h3><div class="wordbank">' + e.artists.map(function (a) { return "<span>" + esc(a) + "</span>"; }).join("") + '</div></div>' +
            '</div>' +
            '<h3>Key works</h3><ul class="works">' + e.works.map(function (w) {
              return '<li><em>' + esc(w.title) + '</em>, ' + esc(w.date) + ' · <span class="focus">' + esc(w.place) + '</span>' +
                (w.lesson ? ' <a href="#/lesson/' + w.lesson + '">Study this →</a>' : "") + '</li>';
            }).join("") + '</ul>' +
          '</div></li>';
      }).join("") + '</ol>' +
      '<div class="card teacher-box"><strong>Discussion.</strong> Which transition between two periods seems most like a revolution, and which most like a gradual evolution? Use the language of cause and contrast: <em>whereas, in response to, gave rise to, by contrast</em>.</div>';
    app.querySelectorAll(".era-ribbon button").forEach(function (b) {
      b.addEventListener("click", function () {
        document.getElementById("era-" + b.dataset.i).scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // ---------- murder mysteries ----------
  var MYSTERIES = window.SPRINKLER_MYSTERIES || [];
  var MYST_KEY = "sprinkler-mysteries-v1";
  var myst = loadJSON(MYST_KEY);
  function mp(id) { return myst[id] || (myst[id] = { mcq: {}, guess: "", revealed: false }); }
  function saveMyst() { store.set(MYST_KEY, JSON.stringify(myst)); }

  function viewMysteries() {
    app.innerHTML = '<h1>Mysteries</h1>' +
      '<p class="focus">Famous murder mystery stories, retold in short summaries. Read the case, answer the questions, make your guess, then reveal the solution. Solutions contain spoilers.</p>' +
      '<div class="grid">' + MYSTERIES.map(function (m) {
        var p = mp(m.id);
        var answered = Object.keys(p.mcq).length;
        return '<a class="card" href="#/mysteries/' + m.id + '">' +
          '<div class="period">' + esc(m.author) + ' · ' + m.year + '</div>' +
          '<h3>' + esc(m.title) + '</h3>' +
          '<div class="focus">Detective: ' + esc(m.detective) + '</div>' +
          '<div style="margin-top:.5rem">' + (p.revealed ? '<span class="badge done">✓ Solved</span>' : '<span class="badge">' + answered + ' / ' + m.mcq.length + ' questions</span>') + '</div>' +
          '</a>';
      }).join("") + '</div>';
  }

  function viewMystery(id) {
    var m = MYSTERIES.filter(function (x) { return x.id === id; })[0];
    if (!m) { location.hash = "#/mysteries"; return; }
    var p = mp(m.id);
    app.innerHTML =
      '<a href="#/mysteries">← All mysteries</a>' +
      '<div class="period" style="margin-top:1rem">' + esc(m.author) + ' · ' + m.year + ' · ' + esc(m.published) + '</div>' +
      '<h1>' + esc(m.title) + '</h1>' +
      '<div class="focus">Detective: ' + esc(m.detective) + '</div>' +
      '<div class="card passage" style="margin-top:1rem"><h2 style="margin-top:0">The case</h2>' +
        m.setup.map(function (s) { return "<p>" + esc(s) + "</p>"; }).join("") + '</div>' +
      '<div class="card" style="margin-top:1rem"><h2 style="margin-top:0">Key words</h2>' +
        '<table class="plan-table"><tbody>' + m.vocab.map(function (v) {
          return '<tr><td style="width:auto;text-align:left"><strong>' + esc(v.term) + '</strong></td><td>' + esc(v.def) + '</td></tr>';
        }).join("") + '</tbody></table></div>' +
      '<div class="card" style="margin-top:1rem"><h2 style="margin-top:0">Questions</h2>' +
        m.mcq.map(function (q, qi) {
          return '<div class="q" data-qi="' + qi + '"><div><strong>' + (qi + 1) + '.</strong> ' + esc(q.q) + '</div>' +
            '<div class="opts">' + q.options.map(function (o, oi) {
              return '<button data-oi="' + oi + '" class="' + (p.mcq[qi] && oi === q.answer ? "right" : "") + '">' + esc(o) + '</button>';
            }).join("") + '</div><div class="feedback"></div></div>';
        }).join("") +
        '<h3>Discuss</h3><ol class="discuss">' + m.discuss.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + '</ol></div>' +
      '<div class="card" style="margin-top:1rem"><h2 style="margin-top:0">Whodunit?</h2>' +
        '<p>Who do you think did it, and how? Explain your reasoning in English.</p>' +
        '<textarea id="guess" placeholder="I suspect… because…">' + esc(p.guess) + '</textarea>' +
        '<p><button class="btn warm" id="reveal">Reveal the solution</button></p>' +
        '<div id="solution" class="teacher-box" style="display:' + (p.revealed ? "block" : "none") + '"><strong>Solution.</strong> ' + esc(m.solution) + '</div>' +
      '</div>';

    app.querySelectorAll(".q[data-qi]").forEach(function (qEl) {
      var qi = +qEl.dataset.qi, q = m.mcq[qi], fb = qEl.querySelector(".feedback");
      qEl.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (p.mcq[qi]) return;
          if (+b.dataset.oi === q.answer) {
            b.classList.add("right"); p.mcq[qi] = true; saveMyst();
            fb.className = "feedback ok"; fb.textContent = pick(CHEERS.correct); sprinkle(12);
          } else {
            b.classList.add("wrong");
            fb.className = "feedback no"; fb.textContent = pick(CHEERS.wrong);
          }
        });
      });
    });
    var g = document.getElementById("guess");
    g.addEventListener("input", function () { p.guess = g.value; saveMyst(); });
    document.getElementById("reveal").addEventListener("click", function () {
      if (!g.value.trim() && !confirm("Reveal without making a guess first?")) { g.focus(); return; }
      p.revealed = true; saveMyst();
      document.getElementById("solution").style.display = "block";
      sprinkle(40); toast(g.value.trim() ? "Great detective work. How close were you?" : "Case closed!");
    });
  }

  function viewRecipes() {
    var recipes = window.SPRINKLER_RECIPES || [];
    var courses = ["All", "Vegan"].concat(recipes.map(function (r) { return r.course; })
      .filter(function (c, i, a) { return a.indexOf(c) === i; }));
    var current = "All";
    app.innerHTML = '<h1>Vegetarian recipes</h1>' +
      '<p class="focus">Meat- and fish-free dishes from around the world. Some cheeses (such as traditional Parmesan, and some mozzarella and feta) use animal rennet, so check labels for vegetarian cheese.</p>' +
      '<input class="glossary-search" id="rq" placeholder="Search recipes or ingredients…" aria-label="Search recipes">' +
      '<div class="tabs" id="rcourses">' + courses.map(function (c) {
        return '<button data-course="' + esc(c) + '" class="' + (c === current ? "active" : "") + '">' + esc(c) + '</button>';
      }).join("") + '</div>' +
      '<div class="grid" id="rgrid"></div>';
    var grid = document.getElementById("rgrid"), q = document.getElementById("rq");
    function render() {
      var term = q.value.trim().toLowerCase();
      var list = recipes.filter(function (r) {
        var hay = (r.name + " " + r.ingredients.join(" ")).toLowerCase();
        var okCourse = current === "All" || (current === "Vegan" ? r.vegan : r.course === current);
        return okCourse && (!term || hay.indexOf(term) > -1);
      });
      grid.innerHTML = list.map(function (r) {
        return '<div class="card drink">' +
          '<div class="period">' + esc(r.course) + ' · ' + esc(r.origin) + '</div>' +
          '<h3>' + esc(r.name) + ' ' + (r.vegan ? '<span class="badge done">Vegan</span>' : '<span class="badge">Vegetarian</span>') + '</h3>' +
          '<div class="focus">Serves ' + r.serves + ' · ' + esc(r.time) + '</div>' +
          '<h3 style="margin-top:.6rem">Ingredients</h3>' +
          '<ul>' + r.ingredients.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + '</ul>' +
          '<h3>Method</h3>' +
          '<ol class="steps">' + r.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ol>' +
          '</div>';
      }).join("") || '<div class="card">No recipes match. Try another ingredient.</div>';
    }
    document.querySelectorAll("#rcourses button").forEach(function (b) {
      b.addEventListener("click", function () {
        current = b.dataset.course;
        document.querySelectorAll("#rcourses button").forEach(function (x) { x.classList.toggle("active", x === b); });
        render();
      });
    });
    q.addEventListener("input", render);
    render();
  }

  function viewDrinks() {
    var drinks = window.SPRINKLER_DRINKS || [];
    var bases = ["All"].concat(drinks.map(function (d) { return d.base; })
      .filter(function (b, i, a) { return a.indexOf(b) === i && b !== "Alcohol-free"; }), ["Alcohol-free"]);
    var current = "All";
    app.innerHTML = '<h1>Drinks</h1>' +
      '<p class="focus">Classic cocktail recipes, plus alcohol-free options. Please drink responsibly.</p>' +
      '<input class="glossary-search" id="dq" placeholder="Search drinks or ingredients…" aria-label="Search drinks">' +
      '<div class="tabs" id="dbases">' + bases.map(function (b) {
        return '<button data-base="' + esc(b) + '" class="' + (b === current ? "active" : "") + '">' + esc(b) + '</button>';
      }).join("") + '</div>' +
      '<div class="grid" id="dgrid"></div>';
    var grid = document.getElementById("dgrid"), q = document.getElementById("dq");
    function render() {
      var term = q.value.trim().toLowerCase();
      var list = drinks.filter(function (d) {
        var hay = (d.name + " " + d.ingredients.join(" ")).toLowerCase();
        return (current === "All" || d.base === current) && (!term || hay.indexOf(term) > -1);
      });
      grid.innerHTML = list.map(function (d) {
        return '<div class="card drink">' +
          '<div class="period">' + esc(d.base) + ' · ' + esc(d.glass) + '</div>' +
          '<h3>' + esc(d.name) + '</h3>' +
          '<ul>' + d.ingredients.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + '</ul>' +
          '<p><strong>Method.</strong> ' + esc(d.method) + '</p>' +
          '<p><strong>Garnish.</strong> ' + esc(d.garnish) + '</p>' +
          '<p class="example">' + esc(d.note) + '</p>' +
          '</div>';
      }).join("") || '<div class="card">No drinks match. Try another ingredient.</div>';
    }
    document.querySelectorAll("#dbases button").forEach(function (b) {
      b.addEventListener("click", function () {
        current = b.dataset.base;
        document.querySelectorAll("#dbases button").forEach(function (x) { x.classList.toggle("active", x === b); });
        render();
      });
    });
    q.addEventListener("input", render);
    render();
  }

  // ---------- music ----------
  var MUSIC_KEY = "sprinkler-music-v1";
  var musicProg = loadJSON(MUSIC_KEY); // { artistId: { answered: { qi: true }, firstTry: n } }
  function saveMusic() { store.set(MUSIC_KEY, JSON.stringify(musicProg)); }
  function mup(id) { return musicProg[id] || (musicProg[id] = { answered: {}, firstTry: 0 }); }

  function viewMusic(sub) {
    var M = window.SPRINKLER_MUSIC || { artists: [], vocab: [], prompts: [] };
    var a = M.artists.filter(function (x) { return x.id === sub; })[0] || M.artists[0];
    if (!a) { app.innerHTML = "<h1>Music</h1>"; return; }
    var p = mup(a.id);
    var teacher = document.body.classList.contains("teacher");
    function score() { return Object.keys(p.answered).length; }

    app.innerHTML = '<section class="hero music-hero"><h1>Music</h1>' +
      '<p>Profiles, essential songs and trivia: three artists with long, influential careers.</p></section>' +
      '<div class="tabs">' + M.artists.map(function (x) {
        var xp = mup(x.id), n = Object.keys(xp.answered).length;
        return '<a class="tab-link' + (x.id === a.id ? " active" : "") + '" href="#/music/' + x.id + '">' + esc(x.name) +
          (n === x.quiz.length ? " ✓" : "") + '</a>';
      }).join("") + '</div>' +

      '<div class="card artist" style="border-top:5px solid ' + a.colour + '">' +
        '<div class="period" style="color:' + a.colour + '">' + esc(a.tagline) + '</div>' +
        '<h2 style="margin:.1rem 0 .6rem">' + esc(a.name) + '</h2>' +
        '<table class="plan-table facts"><tbody>' + a.facts.map(function (f) {
          return '<tr><th scope="row">' + esc(f[0]) + '</th><td>' + esc(f[1]) + '</td></tr>';
        }).join("") + '</tbody></table>' +
        '<div class="passage" style="margin-top:1rem">' + a.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + '</div>' +
      '</div>' +

      '<div class="grid">' +
        '<div class="card"><h2 style="margin-top:0">Key albums</h2><ol class="album-list">' + a.albums.map(function (al) {
          return '<li><span class="badge">' + esc(al[0]) + '</span> <em>' + esc(al[1]) + '</em></li>';
        }).join("") + '</ol></div>' +
        '<div class="card"><h2 style="margin-top:0">Essential songs</h2><ul class="song-list">' + a.songs.map(function (s) {
          return '<li><strong>' + esc(s[0]) + '</strong> <span class="pos">(' + esc(s[1]) + ')</span><br><span class="focus">' + esc(s[2]) + '</span></li>';
        }).join("") + '</ul></div>' +
      '</div>' +

      '<div class="card" style="margin-top:1rem"><div class="plan-head"><h2 style="margin:0">Trivia</h2>' +
        '<span class="badge" id="mScore">' + score() + ' / ' + a.quiz.length + '</span></div>' +
        '<div class="meter dark" style="margin:.6rem 0 1rem"><span id="mMeter" style="width:' + Math.round(100 * score() / a.quiz.length) + '%"></span></div>' +
        a.quiz.map(function (q, qi) {
          return '<div class="q" data-qi="' + qi + '"><div><strong>' + (qi + 1) + '.</strong> ' + esc(q.q) + '</div>' +
            '<div class="opts">' + q.options.map(function (o, oi) {
              return '<button data-oi="' + oi + '" class="' + (p.answered[qi] && oi === q.answer ? "right" : "") +
                (teacher && oi === q.answer ? " key" : "") + '">' + esc(o) + '</button>';
            }).join("") + '</div><div class="feedback"></div></div>';
        }).join("") +
        '<p><button class="btn secondary" id="mReset">Try this quiz again</button></p>' +
      '</div>' +

      '<div class="grid">' +
        '<div class="card"><h2 style="margin-top:0">Music words</h2><table class="plan-table"><tbody>' + M.vocab.map(function (v) {
          return '<tr><td style="width:auto;text-align:left"><strong>' + esc(v.term) + '</strong></td><td>' + esc(v.def) + '</td></tr>';
        }).join("") + '</tbody></table></div>' +
        '<div class="card"><h2 style="margin-top:0">Discuss</h2><ol class="discuss">' + M.prompts.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ol></div>' +
      '</div>';

    app.querySelectorAll(".q[data-qi]").forEach(function (qEl) {
      var qi = +qEl.dataset.qi, q = a.quiz[qi], fb = qEl.querySelector(".feedback"), tried = false;
      qEl.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (p.answered[qi]) return;
          if (+b.dataset.oi === q.answer) {
            b.classList.add("right"); p.answered[qi] = true; if (!tried) p.firstTry++; saveMusic();
            fb.className = "feedback ok"; fb.textContent = pick(CHEERS.correct); sprinkle(12);
            document.getElementById("mScore").textContent = score() + " / " + a.quiz.length;
            document.getElementById("mMeter").style.width = Math.round(100 * score() / a.quiz.length) + "%";
            if (score() === a.quiz.length) {
              var tab = app.querySelector("a.tab-link.active");
              if (tab && tab.textContent.indexOf("✓") < 0) tab.textContent += " ✓";
              sprinkle(80);
              toast("All " + a.quiz.length + " answered, " + p.firstTry + " on the first try. Brilliant!");
            }
          } else {
            b.classList.add("wrong"); tried = true;
            fb.className = "feedback no"; fb.textContent = pick(CHEERS.wrong);
          }
        });
      });
    });
    document.getElementById("mReset").addEventListener("click", function () {
      musicProg[a.id] = { answered: {}, firstTry: 0 }; saveMusic(); viewMusic(a.id);
    });
  }

  // ---------- birds (live from iNaturalist) ----------
  var INAT = "https://api.inaturalist.org/v1/";
  var GEO = "https://geocoding-api.open-meteo.com/v1/search";
  var BIRD_KEY = "sprinkler-birds-v1";
  var birdPrefs = loadJSON(BIRD_KEY); // { where: { lat, lng, label }, month: bool }
  function saveBirdPrefs() { store.set(BIRD_KEY, JSON.stringify(birdPrefs)); }
  var birdCache = {};

  function getJSON(url) {
    if (birdCache[url]) return Promise.resolve(birdCache[url]);
    return fetch(url, { headers: { Accept: "application/json" } }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (j) { birdCache[url] = j; return j; });
  }

  function birdTabs(active) {
    return '<div class="tabs">' + [["", "Near you"], ["cape-town", "Cape Town garden birds"]].map(function (t) {
      return '<a class="tab-link' + (t[0] === active ? " active" : "") + '" href="#/birds' + (t[0] ? "/" + t[0] : "") + '">' + t[1] + '</a>';
    }).join("") + '</div>';
  }

  var CT_STATUS = {
    resident: null,
    fynbos: ["Fynbos only", "done"],
    southwest: ["Only in SW southern Africa", "done"],
    summer: ["Mainly summer", ""],
    introduced: ["Introduced", "intro"]
  };

  function viewCapeTown() {
    var C = window.SPRINKLER_CAPETOWN_BIRDS || { groups: [], birds: [], tips: [] };
    var current = "All";
    app.innerHTML = '<section class="hero birds-hero"><h1>Birds</h1>' +
      '<p>' + C.birds.length + ' birds you are likely to see in a Cape Town garden, chosen from the species most often recorded around the Cape Peninsula.</p></section>' +
      birdTabs("cape-town") +
      '<div class="tabs" id="ctGroups" style="margin-top:0">' + ["All"].concat(C.groups).map(function (g) {
        return '<button data-g="' + esc(g) + '" class="' + (g === current ? "active" : "") + '">' + esc(g) + '</button>';
      }).join("") + '</div>' +
      '<div class="grid bird-grid" id="ctGrid">' + C.birds.map(function (b) {
        var s = CT_STATUS[b.status];
        return '<details class="card bird ct-bird" data-group="' + esc(b.group) + '" data-id="' + b.id + '">' +
          '<summary><span class="bird-noimg ct-img" aria-hidden="true">🐦</span>' +
            '<span><strong>' + esc(b.name) + '</strong>' +
            '<span class="pos" style="display:block">' + esc(b.sci) + '</span>' +
            '<span class="focus">' + esc(b.group) + (s ? ' · <span class="badge ' + s[1] + '">' + s[0] + '</span>' : "") + '</span></span>' +
          '</summary>' +
          '<div class="bird-more">' +
            '<div class="ct-photo"></div>' +
            '<p><strong>Look for.</strong> ' + esc(b.look) + '</p>' +
            '<p><strong>Listen for.</strong> ' + esc(b.listen) + '</p>' +
            '<p><strong>In the garden.</strong> ' + esc(b.garden) + '</p>' +
            '<p class="example">' + esc(b.fact) + '</p>' +
            '<p class="bird-links"><a href="https://www.inaturalist.org/taxa/' + b.id + '" target="_blank" rel="noopener">iNaturalist</a></p>' +
          '</div></details>';
      }).join("") + '</div>' +
      '<div class="grid">' +
        '<div class="card"><h2 style="margin-top:0">Make your garden bird-friendly</h2><ul>' +
          C.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul></div>' +
        '<div class="card"><h2 style="margin-top:0">What else is about?</h2>' +
          '<p>See every wild bird recorded near Cape Town, including this month\'s sightings.</p>' +
          '<button class="btn" id="ctLive">Live sightings around Cape Town</button></div>' +
      '</div>';

    var grid = document.getElementById("ctGrid");
    document.querySelectorAll("#ctGroups button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        current = btn.dataset.g;
        document.querySelectorAll("#ctGroups button").forEach(function (x) { x.classList.toggle("active", x === btn); });
        grid.querySelectorAll(".ct-bird").forEach(function (d) {
          d.style.display = current === "All" || d.dataset.group === current ? "" : "none";
        });
      });
    });
    grid.querySelectorAll(".ct-bird").forEach(function (d) {
      d.addEventListener("toggle", function () { if (d.open) sprinkle(6); });
    });
    document.getElementById("ctLive").addEventListener("click", function () {
      birdPrefs.where = { lat: -33.93, lng: 18.42, label: "Cape Town, Western Cape, South Africa" };
      saveBirdPrefs();
      location.hash = "#/birds";
    });

    // Photos are a bonus: the text works offline, and one request fetches every photo.
    getJSON(INAT + "taxa/" + C.birds.map(function (b) { return b.id; }).join(",") + "?locale=en").then(function (j) {
      j.results.forEach(function (t) {
        var d = grid.querySelector('.ct-bird[data-id="' + t.id + '"]'), ph = t.default_photo;
        if (!d || !ph) return;
        var name = d.querySelector("strong").textContent;
        d.querySelector(".ct-img").outerHTML = '<img src="' + esc(ph.square_url) + '" alt="" loading="lazy" width="75" height="75">';
        d.querySelector(".ct-photo").innerHTML = '<img class="bird-photo" src="' + esc(ph.medium_url) + '" alt="' + esc(name) + '" loading="lazy">' +
          '<div class="bird-credit">' + esc(ph.attribution) + '</div>';
      });
    }).catch(function () { /* offline: keep emoji placeholders */ });
  }

  function viewBirds(sub) {
    if (sub === "cape-town") { viewCapeTown(); return; }
    var B = window.SPRINKLER_BIRDS || { vocab: [], phrases: [], prompts: [] };
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var thisMonth = new Date().getMonth();
    app.innerHTML = '<section class="hero birds-hero"><h1>Birds</h1>' +
      '<p>Wild birds recorded near you, from verified iNaturalist sightings. Use your location or search for a place.</p></section>' +
      birdTabs("") +
      '<div class="card">' +
        '<div class="bird-where">' +
          '<button class="btn" id="bLocate">📍 Use my location</button>' +
          '<form id="bSearch" class="bird-search" role="search">' +
            '<input class="glossary-search" id="bPlace" placeholder="Or type a town, region or country…" aria-label="Search for a place" autocomplete="off" enterkeyhint="search">' +
            '<button class="btn secondary" type="submit">Search</button>' +
          '</form>' +
        '</div>' +
        '<div id="bPlaces" class="tabs" style="margin:.4rem 0 0"></div>' +
        '<label class="bird-month"><input type="checkbox" id="bMonth"' + (birdPrefs.month ? " checked" : "") + '> Only birds seen in ' + months[thisMonth] + '</label>' +
        '<p class="hint" style="margin:.4rem 0 0">Your location is rounded to about 1 km and sent only to iNaturalist to find nearby sightings. It is remembered in this browser.</p>' +
      '</div>' +
      '<p id="bStatus" class="focus" style="margin-top:1rem" role="status"></p>' +
      '<div class="grid bird-grid" id="bGrid"></div>' +
      '<div class="grid">' +
        '<div class="card"><h2 style="margin-top:0">Bird words</h2><table class="plan-table"><tbody>' + B.vocab.map(function (v) {
          return '<tr><td style="width:auto;text-align:left"><strong>' + esc(v.term) + '</strong></td><td>' + esc(v.def) + '</td></tr>';
        }).join("") + '</tbody></table></div>' +
        '<div class="card"><h2 style="margin-top:0">Describe a bird</h2><div class="wordbank">' + B.phrases.map(function (p) { return "<span>" + esc(p) + "</span>"; }).join("") + '</div>' +
          '<h3>Discuss</h3><ol class="discuss">' + B.prompts.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + '</ol></div>' +
      '</div>';

    var status = document.getElementById("bStatus"), grid = document.getElementById("bGrid"),
        places = document.getElementById("bPlaces"), monthBox = document.getElementById("bMonth");
    var token = 0;

    function load() {
      var w = birdPrefs.where;
      if (!w) { status.textContent = "Choose a location to see its birds."; grid.innerHTML = ""; return; }
      var q = "lat=" + w.lat + "&lng=" + w.lng + "&radius=25";
      var url = INAT + "observations/species_counts?" + q + "&iconic_taxa=Aves&quality_grade=research&captive=false&rank=species&per_page=48&locale=en" +
        (birdPrefs.month ? "&month=" + (thisMonth + 1) : "");
      var mine = ++token;
      status.textContent = "Looking for birds near " + w.label + "…";
      grid.innerHTML = "";
      getJSON(url).then(function (j) {
        if (mine !== token) return;
        if (!j.results.length) { status.textContent = "No verified bird sightings found near " + w.label + ". Try a larger place or turn off the month filter."; return; }
        status.textContent = j.total_results + " species recorded within 25 km of " + w.label + (birdPrefs.month ? " in " + months[thisMonth] : "") +
          ". Showing the " + j.results.length + " most often seen. Tap a bird to learn more.";
        grid.innerHTML = j.results.map(function (r) {
          var t = r.taxon, ph = t.default_photo;
          var cs = t.conservation_status && t.conservation_status.status_name;
          return '<details class="card bird" data-id="' + t.id + '">' +
            '<summary>' +
              (ph ? '<img src="' + esc(ph.square_url) + '" alt="" loading="lazy" width="75" height="75">' : '<span class="bird-noimg" aria-hidden="true">🐦</span>') +
              '<span><strong>' + esc(t.preferred_common_name || t.name) + '</strong>' +
              '<span class="pos" style="display:block">' + esc(t.name) + '</span>' +
              '<span class="focus">' + r.count.toLocaleString() + ' sightings' + (cs ? ' · <span class="badge">' + esc(cs) + '</span>' : "") + '</span></span>' +
            '</summary>' +
            '<div class="bird-more"><p class="hint">Loading…</p></div>' +
            '</details>';
        }).join("");
        grid.querySelectorAll("details.bird").forEach(function (d) {
          d.addEventListener("toggle", function () {
            if (!d.open || d.dataset.loaded) return;
            d.dataset.loaded = "1";
            var more = d.querySelector(".bird-more");
            getJSON(INAT + "taxa/" + d.dataset.id + "?locale=en").then(function (tj) {
              var t = tj.results[0], ph = t.default_photo;
              more.innerHTML =
                (ph && ph.medium_url ? '<img class="bird-photo" src="' + esc(ph.medium_url) + '" alt="' + esc(t.preferred_common_name || t.name) + '" loading="lazy">' +
                  '<div class="bird-credit">' + esc(ph.attribution) + '</div>' : "") +
                '<p>' + esc(stripTags(t.wikipedia_summary || "No summary available.")) + '</p>' +
                '<p class="bird-links">' +
                  (t.wikipedia_url ? '<a href="' + esc(t.wikipedia_url) + '" target="_blank" rel="noopener">Wikipedia</a> · ' : "") +
                  '<a href="https://www.inaturalist.org/taxa/' + t.id + '" target="_blank" rel="noopener">iNaturalist</a></p>';
            }).catch(function () { d.dataset.loaded = ""; more.innerHTML = '<p class="hint">Could not load details. Check your connection and try again.</p>'; });
          });
        });
      }).catch(function () {
        if (mine !== token) return;
        status.textContent = "Could not reach iNaturalist. Check your internet connection and try again.";
      });
    }

    function setWhere(w) { birdPrefs.where = w; saveBirdPrefs(); places.innerHTML = ""; load(); }

    document.getElementById("bLocate").addEventListener("click", function () {
      if (!navigator.geolocation) { status.textContent = "This browser can't share its location. Search for a place instead."; return; }
      status.textContent = "Finding your location…";
      navigator.geolocation.getCurrentPosition(function (pos) {
        var lat = Math.round(pos.coords.latitude * 100) / 100, lng = Math.round(pos.coords.longitude * 100) / 100;
        setWhere({ lat: lat, lng: lng, label: "you" });
      }, function (err) {
        status.textContent = (err.code === 1
          ? "Location access was declined."
          : location.protocol === "file:" || !window.isSecureContext
            ? "Location only works when the app is opened over https or from localhost."
            : "Your location could not be found.") + " Search for a place instead.";
        document.getElementById("bPlace").focus();
      }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 });
    });

    document.getElementById("bSearch").addEventListener("submit", function (e) {
      e.preventDefault();
      var term = document.getElementById("bPlace").value.trim();
      if (!term) return;
      document.getElementById("bPlace").blur();
      status.textContent = "Searching for " + term + "…";
      // Open-Meteo's geocoder finds towns and cities reliably; iNaturalist's place search favours small parks and sites.
      getJSON(GEO + "?count=8&language=en&format=json&name=" + encodeURIComponent(term)).then(function (j) {
        var res = (j.results || []).map(function (p) {
          return { lat: Math.round(p.latitude * 100) / 100, lng: Math.round(p.longitude * 100) / 100,
                   label: [p.name, p.admin1, p.country].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(", ") };
        });
        if (!res.length) { status.textContent = "No place called " + term + " found. Try a nearby town or city."; places.innerHTML = ""; return; }
        if (res.length === 1) { setWhere(res[0]); return; }
        status.textContent = "Which place did you mean?";
        places.innerHTML = res.map(function (p, i) {
          return '<button type="button" data-i="' + i + '">' + esc(p.label) + '</button>';
        }).join("");
        places.querySelectorAll("button").forEach(function (b) {
          b.addEventListener("click", function () { setWhere(res[+b.dataset.i]); });
        });
      }).catch(function () { status.textContent = "Could not search for places. Check your internet connection and try again."; });
    });

    monthBox.addEventListener("change", function () { birdPrefs.month = monthBox.checked; saveBirdPrefs(); load(); });
    load();
  }

  function viewGlossary() {
    var rows = [];
    LESSONS.forEach(function (l) {
      l.vocab.forEach(function (v) { rows.push({ term: v.term, pos: v.pos, def: v.def, example: v.example, lesson: l }); });
    });
    rows.sort(function (a, b) { return a.term.localeCompare(b.term); });
    app.innerHTML = '<h1>Glossary</h1><p class="focus">' + rows.length + ' terms from all lessons.</p>' +
      '<input class="glossary-search" id="gq" placeholder="Search terms or definitions…" aria-label="Search glossary">' +
      '<div class="table-scroll"><table><thead><tr><th>Term</th><th>Definition</th><th>Lesson</th></tr></thead><tbody id="gbody"></tbody></table></div>';
    var body = document.getElementById("gbody");
    function render(q) {
      q = (q || "").toLowerCase();
      body.innerHTML = rows.filter(function (r) {
        return !q || r.term.toLowerCase().indexOf(q) > -1 || stripTags(r.def).toLowerCase().indexOf(q) > -1;
      }).map(function (r) {
        return '<tr><td><strong>' + esc(r.term) + '</strong> <span class="pos">' + esc(r.pos) + '</span></td>' +
          '<td>' + r.def + '<div class="example">“' + esc(r.example) + '”</div></td>' +
          '<td><a href="#/lesson/' + r.lesson.id + '">' + esc(r.lesson.title) + '</a></td></tr>';
      }).join("") || '<tr><td colspan="3">No matches. Try another word.</td></tr>';
    }
    render();
    document.getElementById("gq").addEventListener("input", function (e) { render(e.target.value); });
  }

  function viewProgress() {
    var first = 0, tries = 0;
    LESSONS.forEach(function (l) { first += lp(l.id).firstTry; tries += lp(l.id).tries; });
    var acc = tries ? Math.round(100 * first / tries) : 0;
    app.innerHTML = '<h1>Your progress</h1>' +
      '<div class="grid">' +
        '<div class="card"><div class="period">Overall</div><h1>' + overall() + '%</h1><div class="meter dark"><span style="width:' + overall() + '%"></span></div></div>' +
        '<div class="card"><div class="period">Lessons complete</div><h1>' + lessonsDone() + ' / ' + LESSONS.length + '</h1></div>' +
        '<div class="card"><div class="period">First-try accuracy</div><h1>' + acc + '%</h1><div class="focus">' + first + ' first-try answers from ' + tries + ' attempts</div></div>' +
      '</div>' +
      '<div class="card" style="margin-top:1rem"><p>' + (lessonsDone() ? "Each completed lesson is a step towards writing and speaking about art with confidence in English." : "Start with any lesson. The order is flexible.") + '</p>' +
      '<button class="btn secondary" id="resetBtn">Reset all progress</button></div>';
    document.getElementById("resetBtn").addEventListener("click", function () {
      if (confirm("Reset all saved progress in this browser?")) {
        progress = {}; save(); toast("Progress reset. A fresh start!"); viewProgress();
      }
    });
  }

  // ---------- O Andy (Pop Goes the Goo game) ----------
  function viewOAndy() {
    app.innerHTML = '<section class="hero oandy-hero"><h1>O Andy</h1>' +
      '<p>Pop Goes the Goo: soak the pop-art paintings, spare the gold-framed masterpieces. Click, tap or press Space to fire.</p></section>' +
      '<div class="game-wrap"><iframe class="game-frame" src="games/pop-goo.html" title="Pop Goes the Goo game" allow="fullscreen" allowfullscreen></iframe></div>' +
      '<p class="game-links"><a href="games/pop-goo.html" target="_blank" rel="noopener">Play full screen ↗</a></p>';
  }

  // ---------- routing ----------
  function route() {
    var parts = location.hash.replace(/^#\/?/, "").split("/");
    document.querySelectorAll(".nav a").forEach(function (a) {
      var target = a.getAttribute("href").replace(/^#\/?/, "");
      a.classList.toggle("active", target === parts[0] || (target === "" && parts[0] === "lesson"));
    });
    if (parts[0] === "lesson") viewLesson(parts[1], parts[2]);
    else if (parts[0] === "glossary") viewGlossary();
    else if (parts[0] === "progress") viewProgress();
    else if (parts[0] === "drinks") viewDrinks();
    else if (parts[0] === "recipes") viewRecipes();
    else if (parts[0] === "evolution") viewEvolution();
    else if (parts[0] === "festive") viewFestive();
    else if (parts[0] === "birds") viewBirds(parts[1]);
    else if (parts[0] === "music") viewMusic(parts[1]);
    else if (parts[0] === "o-andy") viewOAndy();
    else if (parts[0] === "mysteries") parts[1] ? viewMystery(parts[1]) : viewMysteries();
    else viewHome();
    window.scrollTo(0, 0);
  }

  // ---------- teacher mode ----------
  var tm = document.getElementById("teacherMode");
  tm.checked = store.get("sprinkler-teacher") === "1";
  document.body.classList.toggle("teacher", tm.checked);
  tm.addEventListener("change", function () {
    document.body.classList.toggle("teacher", tm.checked);
    store.set("sprinkler-teacher", tm.checked ? "1" : "0");
    route();
  });

  // Touch screens have no hover, so glossed terms show their definition on tap.
  app.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".term-hl");
    if (t) toast(t.textContent + ": " + t.getAttribute("data-def"), 6000);
  });
  app.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("term-hl")) {
      e.preventDefault(); e.target.click();
    }
  });

  window.addEventListener("hashchange", route);
  route();
})();
