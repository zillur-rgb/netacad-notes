(function () {
  const data = window.STUDY_DATA;
  const app = document.getElementById("app");
  const title = document.getElementById("title");
  const back = document.getElementById("back");
  const KEY = "netacad-study-v1";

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

  function moduleCard(m) {
    const best = state[m.id + "-best"];
    const lessons = state[m.id + "-lessons"] ? Object.keys(state[m.id + "-lessons"]).length : 0;
    return el("button", { class: "card", onclick: () => { location.hash = "#" + m.id; } }, [
      el("strong", { text: m.title }),
      el("span", {
        class: "muted",
        text: (m.notes ? m.notes.length + " sections" : "Quiz only") +
          " · " + m.quiz.length + " questions" +
          (best !== undefined ? " · best " + best + "/" + m.quiz.length : "") +
          (lessons ? " · " + lessons + " read" : "")
      })
    ]);
  }

  function home() {
    location.hash = "";
    setHeader("Netacad Study", false);
    const items = [el("p", { class: "muted", text: data.course })];
    let lastGroup = null;
    data.modules.forEach((m) => {
      const group = m.group || "Other";
      if (group !== lastGroup) {
        items.push(el("h2", { class: "group", text: group }));
        lastGroup = group;
      }
      items.push(moduleCard(m));
    });
    app.replaceChildren(...items);
  }

  function moduleView(id) {
    const m = data.modules.find((x) => x.id === id);
    if (!m) return home();
    setHeader(m.title, true);
    const tabs = el("nav", { class: "tabs" });
    const body = el("section");
    const tabNames = [];
    if (m.notes) tabNames.push(["notes", "Notes"]);
    if (m.glossary && m.glossary.length) tabNames.push(["glossary", "Glossary"]);
    tabNames.push(["quiz", "Quiz"]);

    function show(tab) {
      tabs.replaceChildren(...tabNames.map(([key, label]) =>
        el("button", { class: key === tab ? "tab active" : "tab", text: label, onclick: () => show(key) })
      ));
      body.replaceChildren();
      if (tab === "notes") body.append(...notesView(m));
      if (tab === "glossary") body.append(...glossaryView(m));
      if (tab === "quiz") body.append(...quizView(m));
    }
    app.replaceChildren(tabs, body);
    show(tabNames[0][0]);
  }

  function notesView(m) {
    const read = state[m.id + "-lessons"] || (state[m.id + "-lessons"] = {});
    return m.notes.map((s, i) => {
      const key = String(i);
      return el("article", { class: "note" + (read[key] ? " read" : "") }, [
        el("h2", { text: s.heading }),
        el("p", { text: s.text }),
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
      el("p", { class: "muted", text: "Tap a card to see the German term." }),
      ...m.glossary.map((g) => el("button", {
        class: "flash",
        onclick: (e) => { e.currentTarget.classList.toggle("open"); }
      }, [
        el("strong", { text: g.en }),
        el("span", { class: "back", text: g.de + " — " + g.meaning })
      ]))
    ];
  }

  const LEVEL_LABEL = { easy: "Easy", tricky: "Tricky", interview: "Interview", exam: "Exam-style" };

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
