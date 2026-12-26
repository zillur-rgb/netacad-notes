(function () {
  const data = window.STUDY_DATA;
  const app = document.getElementById("app");
  const title = document.getElementById("title");
  const back = document.getElementById("back");
  const KEY = "netacad-study-v1";

  // Modules whose notes are copied from Notion. Each file lives in content/md/.
  const MD = {
    nb01: "nb01.md", nb02: "nb02.md", nb03: "nb03.md", nb04: "nb04.md",
    nb05: "nb05.md", nb06: "nb06.md", nb07: "nb07.md", nb08: "nb08.md", nb09: "nb09.md",
    nb10: "nb10.md", nb11: "nb11.md", nb12: "nb12.md", nb13: "nb13.md", nb14: "nb14.md", nb15: "nb15.md", nb16: "nb16.md", nb17: "nb17.md",
    m1: "c4m01.md", m2: "c4m02.md", m3: "c4m03.md"
  };
  for (let i = 1; i <= 12; i++) { const id = "c2m" + String(i).padStart(2, "0"); MD[id] = id + ".md"; }
  for (let i = 1; i <= 7; i++) { const id = "c3m" + String(i).padStart(2, "0"); MD[id] = id + ".md"; }
  // IT Support Specialist path: its<course>m<module>, e.g. its2m3.
  [[1, 2], [2, 3], [3, 3], [4, 2]].forEach(([c, n]) => { for (let i = 1; i <= n; i++) MD["its" + c + "m" + i] = "its" + c + "m" + i + ".md"; });
  const LEVEL_LABEL = { easy: "Easy", tricky: "Tricky", interview: "Interview", exam: "Exam-style" };

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage may be blocked */ }
  }
  let state = load();

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    });
    (children || []).forEach((c) => node.append(c));
    return node;
  }

  function setHeader(text, showBack) {
    title.textContent = text;
    back.classList.toggle("hidden", !showBack);
  }

  // ---- Markdown rendering (headings, lists, tables, bold, italics, code) ----

  function inline(text) {
    const nodes = [];
    const re = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g;
    let last = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) nodes.push(document.createTextNode(text.slice(last, m.index)));
      const t = m[0];
      if (t.startsWith("**")) nodes.push(el("strong", { text: t.slice(2, -2) }));
      else if (t.startsWith("`")) nodes.push(el("code", { text: t.slice(1, -1) }));
      else nodes.push(el("em", { text: t.slice(1, -1) }));
      last = m.index + t.length;
    }
    if (last < text.length) nodes.push(document.createTextNode(text.slice(last)));
    return nodes;
  }

  function indentOf(line) { return line.match(/^\s*/)[0].length; }
  function isListItem(line) { return /^\s*(?:-|\d+\.) /.test(line); }
  function isBlockStart(line) {
    return line.startsWith("### ") || line.startsWith("|") || isListItem(line) || line.startsWith("> ") || line.startsWith("??? ") || line.startsWith("![");
  }

  function parseList(lines, i, indent) {
    const ordered = /^\s*\d+\. /.test(lines[i]);
    const list = el(ordered ? "ol" : "ul");
    while (i < lines.length) {
      const m = lines[i].match(/^(\s*)(?:-|\d+\.) (.*)$/);
      if (!m || m[1].length !== indent) break;
      const li = el("li", {}, inline(m[2]));
      i++;
      if (i < lines.length) {
        const n = lines[i].match(/^(\s*)(?:-|\d+\.) /);
        if (n && n[1].length > indent) {
          const sub = parseList(lines, i, n[1].length);
          li.append(sub.node);
          i = sub.next;
        }
      }
      list.append(li);
    }
    return { node: list, next: i };
  }

  function renderTable(rows) {
    const cells = (r) => r.split("|").slice(1, -1).map((c) => c.trim());
    const body = rows.filter((r) => !/^\|\s*-{3,}/.test(r));
    const head = body[0];
    const rest = body.slice(1);
    const thead = el("thead", {}, [el("tr", {}, cells(head).map((c) => el("th", {}, inline(c))))]);
    const tbody = el("tbody", {}, rest.map((r) => el("tr", {}, cells(r).map((c) => el("td", {}, inline(c))))));
    return el("div", { class: "table-wrap" }, [el("table", {}, [thead, tbody])]);
  }

  function renderBlocks(lines) {
    const out = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      if (line.startsWith("### ")) { out.push(el("h3", {}, inline(line.slice(4)))); i++; continue; }
      if (line.startsWith("|")) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith("|")) { rows.push(lines[i]); i++; }
        out.push(renderTable(rows));
        continue;
      }
      if (isListItem(line)) {
        const r = parseList(lines, i, indentOf(line));
        out.push(r.node);
        i = r.next;
        continue;
      }
      // Picture: ![caption](img/file.svg)
      const img = line.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/);
      if (img) {
        out.push(el("figure", { class: "diagram" }, [
          el("img", { src: "content/" + img[2], alt: img[1], loading: "lazy" }),
          el("figcaption", { text: img[1] })
        ]));
        i++; continue;
      }
      // Self-check: ??? question :: answer  (tap to show the answer)
      if (line.startsWith("??? ")) {
        const [q, a] = line.slice(4).split(" :: ");
        out.push(el("details", { class: "selfcheck" }, [
          el("summary", {}, [document.createTextNode("❓ "), ...inline(q)]),
          el("div", { class: "answer" }, inline(a || ""))
        ]));
        i++; continue;
      }
      // Callout box: > 💡 tip, > ⚠️ common mistake, > 🎯 exam fact, > 🧠 idea
      if (line.startsWith("> ")) {
        const t = line.slice(2);
        const kind = t.startsWith("💡") ? "tip" : t.startsWith("⚠") ? "warn" : t.startsWith("🎯") ? "exam" : t.startsWith("🧠") ? "idea" : "plain";
        out.push(el("blockquote", { class: "callout " + kind }, inline(t)));
        i++; continue;
      }
      const buf = [];
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) { buf.push(lines[i].trim()); i++; }
      if (buf.length) out.push(el("p", {}, inline(buf.join(" "))));
      else i++;
    }
    return out;
  }

  // Splits a Notion page into notes, glossary rows and the German interview tip.
  function parseModule(m, text) {
    const sections = [];
    let cur = { heading: "Overview", lines: [] };
    text.split("\n").forEach((line) => {
      if (line.startsWith("## ")) {
        sections.push(cur);
        cur = { heading: line.slice(3).trim(), lines: [] };
      } else {
        cur.lines.push(line);
      }
    });
    sections.push(cur);

    const glossSec = sections.find((s) => /^Glossary/i.test(s.heading));
    const interviewSec = sections.find((s) => /^Interview tip/i.test(s.heading));

    m.glossary = [];
    if (glossSec) {
      const rows = glossSec.lines.filter((l) => l.startsWith("|") && !/^\|\s*-{3,}/.test(l));
      rows.slice(1).forEach((r) => {
        const c = r.split("|").slice(1, -1).map((x) => x.trim());
        if (c[0]) m.glossary.push({ en: c[0], de: c[1] || "", meaning: c[2] || "" });
      });
    }
    m.interview = interviewSec ? interviewSec.lines : null;
    m.notes = sections
      .filter((s) => s !== glossSec && s !== interviewSec && s.lines.some((l) => l.trim()))
      .map((s) => ({ heading: s.heading, lines: s.lines }));
    m.parsed = true;
  }

  // ---- Screens ----

  function moduleCard(m) {
    const best = state[m.id + "-best"];
    const lessons = state[m.id + "-lessons"] ? Object.keys(state[m.id + "-lessons"]).length : 0;
    return el("button", { class: "card", onclick: () => { location.hash = "#" + m.id; } }, [
      el("strong", { text: m.title }),
      el("span", {
        class: "muted",
        text: (MD[m.id] ? "Notes · Glossary · Interview" : (m.notes && m.notes.length ? m.notes.length + " sections" : "Quiz only")) +
          " · " + m.quiz.length + " questions" +
          (best !== undefined ? " · best " + best + "/" + m.quiz.length : "") +
          (lessons ? " · " + lessons + " read" : "")
      })
    ]);
  }

  // Two learning paths, each with four courses. Each module belongs to one course by its id.
  const PATHS = [
    { name: "Network Technician", courses: [
      { name: "Course 1: Networking Basics", match: (m) => /^nb\d/.test(m.id) },
      { name: "Course 2: Networking Devices and Initial Configuration", match: (m) => /^c2m/.test(m.id) },
      { name: "Course 3: Network Addressing and Basic Troubleshooting", match: (m) => /^c3m/.test(m.id) },
      { name: "Course 4: Network Support and Security", match: (m) => /^m\d+$/.test(m.id) }
    ] },
    { name: "IT Support Specialist", courses: [
      { name: "Course 1: IT Customer Support Basics", match: (m) => /^its1m/.test(m.id) },
      { name: "Course 2: Operating Systems Support", match: (m) => /^its2m/.test(m.id) },
      { name: "Course 3: Security and Connectivity Support", match: (m) => /^its3m/.test(m.id) },
      { name: "Course 4: Hardware and Upgrade Support", match: (m) => /^its4m/.test(m.id) }
    ] }
  ];

  function home() {
    location.hash = "";
    const pi = state.path || 0;
    const path = PATHS[pi];
    setHeader(path.name, false);
    // Path switcher: two buttons at the top. The app remembers the last one.
    const switcher = el("nav", { class: "tabs" }, PATHS.map((p, i) =>
      el("button", { class: i === pi ? "tab active" : "tab", text: p.name, onclick: () => { state.path = i; save(state); home(); } })
    ));
    const items = [switcher, el("p", { class: "muted", text: path.name + " path · " + path.courses.length + " courses" })];
    // Each course is a collapsible section. Closed by default; the app remembers which ones you opened.
    const open = state.openCourses || (state.openCourses = {});
    path.courses.forEach((course, ci) => {
      const key = pi + "-" + ci;
      const mods = data.modules.filter(course.match).sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
      const summary = el("summary", {}, [
        el("span", { class: "course-name", text: course.name }),
        el("span", { class: "muted course-count", text: mods.length + " modules" })
      ]);
      const box = el("details", { class: "course" }, [summary, ...mods.map(moduleCard)]);
      if (open[key] || (pi === 0 && open[ci])) box.open = true;
      box.addEventListener("toggle", () => { open[key] = box.open; save(state); });
      items.push(box);
    });
    app.replaceChildren(...items);
  }

  async function moduleView(id) {
    const m = data.modules.find((x) => x.id === id);
    if (!m) return home();
    setHeader(m.title, true);
    if (MD[m.id] && !m.parsed) {
      app.replaceChildren(el("p", { class: "muted", text: "Loading notes…" }));
      try {
        const r = await fetch("content/md/" + MD[m.id]);
        if (!r.ok) throw new Error("HTTP " + r.status);
        parseModule(m, await r.text());
      } catch (e) {
        app.replaceChildren(el("p", { class: "muted", text: "Could not load the notes. Check your connection and reload." }));
        return;
      }
    }

    const tabs = el("nav", { class: "tabs" });
    const body = el("section");
    const tabNames = [];
    if (m.notes && m.notes.length) tabNames.push(["notes", "Notes"]);
    if (m.glossary && m.glossary.length) tabNames.push(["glossary", "Glossary"]);
    if (m.interview) tabNames.push(["interview", "Interview (DE)"]);
    tabNames.push(["quiz", "Quiz"]);

    function show(tab) {
      tabs.replaceChildren(...tabNames.map(([key, label]) =>
        el("button", { class: key === tab ? "tab active" : "tab", text: label, onclick: () => show(key) })
      ));
      body.replaceChildren();
      if (tab === "notes") body.append(...notesView(m));
      if (tab === "glossary") body.append(...glossaryView(m));
      if (tab === "interview") body.append(...renderBlocks(m.interview));
      if (tab === "quiz") body.append(...quizView(m));
    }
    app.replaceChildren(tabs, body);
    show(tabNames[0][0]);
  }

  function notesView(m) {
    const read = state[m.id + "-lessons"] || (state[m.id + "-lessons"] = {});
    return m.notes.map((s, i) => {
      const key = String(i);
      const content = s.lines ? renderBlocks(s.lines) : [el("p", { text: s.text })];
      return el("article", { class: "note" + (read[key] ? " read" : "") }, [
        el("h2", { text: s.heading }),
        ...content,
        el("label", { class: "check" }, [
          el("input", {
            type: "checkbox",
            ...(read[key] ? { checked: "" } : {}),
            onchange: (e) => { read[key] = e.target.checked; save(state); }
          }),
          document.createTextNode(" Read")
        ])
      ]);
    });
  }

  function glossaryView(m) {
    return [
      el("p", { class: "muted", text: "Tap a card to see the German term and its meaning." }),
      ...m.glossary.map((g) => el("button", {
        class: "flash",
        onclick: (e) => { e.currentTarget.classList.toggle("open"); }
      }, [
        el("strong", { text: g.en }),
        el("span", { class: "back", text: (g.de ? g.de + " — " : "") + g.meaning })
      ]))
    ];
  }

  function quizView(m) {
    const picked = [];
    const form = el("div", { class: "quiz" });
    const result = el("p", { class: "result" });
    let submitted = false;

    m.quiz.forEach((item, qi) => {
      const legend = [];
      if (item.level) legend.push(el("span", { class: "level " + item.level, text: LEVEL_LABEL[item.level] || item.level }));
      legend.push(document.createTextNode(" " + (qi + 1) + ". " + item.q));
      const qEl = el("fieldset", { class: "question" }, [el("legend", {}, legend)]);
      item.options.forEach((opt, oi) => {
        qEl.append(el("label", { class: "option" }, [
          el("input", {
            type: "radio",
            name: "q" + qi,
            value: String(oi),
            onchange: () => { picked[qi] = oi; }
          }),
          document.createTextNode(" " + opt)
        ]));
      });
      qEl.append(el("p", { class: "why hidden", "data-q": String(qi), text: item.why }));
      form.append(qEl);
    });

    const submit = el("button", { class: "primary", text: "Check answers", onclick: () => {
      if (submitted) return;
      if (picked.length < m.quiz.length) {
        result.textContent = "Please answer all questions first.";
        return;
      }
      submitted = true;
      let score = 0;
      m.quiz.forEach((item, qi) => {
        const ok = picked[qi] === item.answer;
        if (ok) score++;
        const fs = form.querySelectorAll("fieldset")[qi];
        fs.classList.add(ok ? "right" : "wrong");
        fs.querySelector(".why").classList.remove("hidden");
      });
      result.textContent = "Score: " + score + " / " + m.quiz.length;
      const best = state[m.id + "-best"];
      if (best === undefined || score > best) {
        state[m.id + "-best"] = score;
        save(state);
      }
      submit.disabled = true;
    } });

    const retry = el("button", { class: "ghost", text: "Try again", onclick: () => moduleView(m.id) });
    return [el("h2", { text: "Quiz (" + m.quiz.length + " questions)" }), form, submit, retry, result];
  }

  function route() {
    const id = location.hash.replace("#", "");
    if (!id) return home();
    moduleView(id);
  }

  back.addEventListener("click", () => { location.hash = ""; });
  window.addEventListener("hashchange", route);
  route();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
