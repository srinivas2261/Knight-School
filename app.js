const $ = (id) => document.getElementById(id);
const store = {
  get(k) {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch (e) {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
};
const full = (f) => (!f ? undefined : f.includes(" ") ? f : f + " w - - 0 1");

function Board(host, onMove) {
  const el = document.createElement("div");
  el.className = "board";
  $(host).append(el);
  const b = {
    g: new Chess(),
    sel: null,
    last: null,
    lock: false,
    set(f) {
      b.g = new Chess(full(f === "start" ? "" : f));
      b.sel = b.last = null;
      b.lock = false;
      b.draw();
    },
    draw() {
      const go = b.sel
        ? b.g.moves({ square: b.sel, verbose: true }).map((m) => m.to)
        : [];
      el.innerHTML = "";
      for (let i = 0; i < 64; i++) {
        const s = "abcdefgh"[i % 8] + (8 - (i >> 3)),
          p = b.g.get(s),
          c = document.createElement("button");
        c.className =
          (((i % 8) + (i >> 3)) % 2 ? "" : "l ") +
          (s === b.sel ? "sel " : "") +
          (b.last && (b.last.from === s || b.last.to === s) ? "last " : "") +
          (go.includes(s) ? "go" : "");
        c.setAttribute("aria-label", s + (p ? " " + p.color + p.type : ""));
        if (p)
          c.innerHTML = `<svg class="pc" viewBox="0 0 40 40"><use href="#${p.color + p.type}"/></svg>`;
        c.onclick = () => b.tap(s);
        el.append(c);
      }
    },
    tap(s) {
      if (b.lock) return;
      const p = b.g.get(s);
      if (p && p.color === b.g.turn()) {
        b.sel = s;
        b.draw();
        return;
      }
      if (!b.sel) return;
      const m = b.g.move({ from: b.sel, to: s, promotion: "q" });
      b.sel = null;
      if (m) b.last = m;
      b.draw();
      if (m && onMove) onMove(m);
    },
  };
  b.set("start");
  return b;
}
const ok = (g, m, goal) =>
  goal === "#" ? g.in_checkmate() : m.from + m.to === goal;

let user = "",
  done = [],
  li = 0;
function mark() {
  if (!done.includes(li)) {
    done.push(li);
    store.set("ks-done-" + user, done);
  }
  list();
}
const lb = Board("lboard", (m) => {
  lb.lock = true;
  if (ok(lb.g, m, LESSONS[li].goal)) {
    $("lmsg").textContent = "Correct! Lesson complete.";
    mark();
  } else $("lmsg").textContent = "Not that move. Press Reset and try again.";
});
function list() {
  $("prog").textContent =
    `${done.length} of ${LESSONS.length} lessons complete`;
  $("bar").max = LESSONS.length;
  $("bar").value = done.length;
  let h = "";
  $("list").innerHTML = "";
  LESSONS.forEach((lesson, i) => {
    if (lesson.group !== h) {
      h = lesson.group;
      const t = document.createElement("h3");
      t.textContent = h;
      $("list").append(t);
    }
    const c = document.createElement("button");
    c.textContent = (done.includes(i) ? "✓ " : "") + lesson.title;
    c.setAttribute("aria-pressed", i === li);
    c.onclick = () => {
      lesson(i);
      $("ltitle").scrollIntoView();
    };
    $("list").append(c);
  });
}
function lesson(i) {
  li = i;
  const lesson = LESSONS[i];
  $("ltitle").textContent = lesson.title;
  $("ltext").textContent = lesson.text;
  $("lboard").hidden = !lesson.position;
  if (lesson.position) lb.set(lesson.position);
  lb.lock = Array.isArray(lesson.goal) || !lesson.goal;
  $("lquiz").innerHTML = "";
  $("lreset").hidden = typeof lesson.goal !== "string";
  $("lmsg").textContent = Array.isArray(lesson.goal)
    ? "Choose an answer."
    : lesson.goal
      ? "Tap a piece, then a highlighted square."
      : "Read, then press Next lesson.";
  if (Array.isArray(lesson.goal))
    [...lesson.goal].sort().forEach((o) => {
      const c = document.createElement("button");
      c.textContent = o;
      c.onclick = () => {
        const y = o === lesson.goal[0];
        $("lmsg").textContent = y
          ? "Correct! Lesson complete."
          : "Not quite. Try again.";
        if (y) mark();
      };
      $("lquiz").append(c);
    });
  list();
}
$("lreset").onclick = () => lesson(li);
$("lnext").onclick = () => {
  if (!LESSONS[li].goal) mark();
  lesson((li + 1) % LESSONS.length);
};

const val = { p: 1, n: 3, b: 3.2, r: 5, q: 9, k: 0 };
let timer;
const score = (g) =>
  g
    .board()
    .flat()
    .reduce(
      (s, p) => s + (p ? (p.color === "b" ? 1 : -1) * val[p.type] : 0),
      0,
    );
function ai() {
  const g = pb.g,
    deep = $("level").value === "2";
  let best = -1e9,
    pickm;
  for (const m of g.moves()) {
    g.move(m);
    let v = g.in_checkmate() ? 999 : g.in_draw() ? 0 : score(g);
    if (deep && !g.game_over()) {
      let w = 1e9;
      for (const r of g.moves()) {
        g.move(r);
        w = Math.min(w, g.in_checkmate() ? -999 : score(g));
        g.undo();
      }
      v = w;
    }
    g.undo();
    v += Math.random() * (deep ? 0.2 : 4);
    if (v > best) {
      best = v;
      pickm = m;
    }
  }
  pb.last = g.move(pickm);
  pb.lock = false;
  pb.draw();
  status();
}
function status() {
  const g = pb.g,
    w = g.turn() === "w" ? "White" : "Black";
  $("status").textContent = g.in_checkmate()
    ? `Checkmate. ${w === "White" ? "Black" : "White"} wins.`
    : g.in_draw() || g.in_stalemate() || g.in_threefold_repetition()
      ? "Draw."
      : `${w} to move${g.in_check() ? " (check!)" : ""}`;
  $("hist").textContent = g.history().join("  ");
}
function turn() {
  status();
  if ($("level").value !== "0" && pb.g.turn() === "b" && !pb.g.game_over()) {
    pb.lock = true;
    timer = setTimeout(ai, 300);
  }
}
const pb = Board("pboard", turn);
const newGame = () => {
  clearTimeout(timer);
  pb.set("start");
  status();
};
$("new").onclick = $("level").onchange = newGame;
$("undo").onclick = () => {
  clearTimeout(timer);
  pb.g.undo();
  if ($("level").value !== "0" && pb.g.turn() === "b") pb.g.undo();
  pb.sel = pb.last = null;
  pb.lock = false;
  pb.draw();
  status();
};

const ob = Board("oboard");
let oi = 0,
  on = 0;
function opening() {
  const opening = OPENINGS[oi];
  const moves = opening.moves.split(" ");
  ob.set("start");
  moves.slice(0, on).forEach((m) => (ob.last = ob.g.move(m)));
  ob.lock = true;
  ob.draw();
  $("oname").textContent = opening.name;
  $("oidea").textContent = opening.idea;
  $("omoves").textContent = on
    ? moves.slice(0, on).join("  ")
    : "Press Next move to begin.";
  $("oback").disabled = !on;
  $("ofwd").disabled = on === moves.length;
  [...$("olist").children].forEach((c, i) =>
    c.setAttribute("aria-pressed", i === oi),
  );
}
OPENINGS.forEach((opening, i) => {
  const c = document.createElement("button");
  c.textContent = opening.name;
  c.onclick = () => {
    oi = i;
    on = 0;
    opening();
  };
  $("olist").append(c);
});
$("ofwd").onclick = () => {
  on++;
  opening();
};
$("oback").onclick = () => {
  on--;
  opening();
};

let qi = 0;
const qb = Board("qboard", (m) => {
  qb.lock = true;
  const y = ok(qb.g, m, PUZZLES[qi].goal);
  $("pmsg").textContent = y ? "Solved!" : "Not that move. Press Reset.";
  $("pnext").disabled = !y;
});
function puzzle() {
  $("ptitle").textContent =
    `${qi + 1} of ${PUZZLES.length}: ${PUZZLES[qi].title}`;
  qb.set(PUZZLES[qi].position);
  $("pmsg").textContent = "White to move.";
  $("pnext").disabled = true;
  $("pnext").textContent =
    qi < PUZZLES.length - 1 ? "Next puzzle" : "Start again";
}
$("popen").onclick = () => $("dlg").showModal();
$("pclose").onclick = () => $("dlg").close();
$("preset").onclick = puzzle;
$("pnext").onclick = () => {
  qi = (qi + 1) % PUZZLES.length;
  puzzle();
};

function view(v) {
  document.querySelectorAll(".view").forEach((s) => (s.hidden = s.id !== v));
  document
    .querySelectorAll("[data-v]")
    .forEach((c) => c.setAttribute("aria-pressed", c.dataset.v === v));
}
document
  .querySelectorAll("[data-v]")
  .forEach((c) => (c.onclick = () => view(c.dataset.v)));
function show(e) {
  user = e || "";
  $("gate").hidden = !!e;
  $("app").hidden = !e;
  if (e) {
    done = store.get("ks-done-" + e) || [];
    const n = LESSONS.findIndex((_, i) => !done.includes(i));
    view("learn");
    lesson(Math.max(n, 0));
  }
}
let users = store.get("ks-users") || {},
  signup = false;
async function hash(s) {
  if (!crypto.subtle) return btoa(encodeURIComponent(s));
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(h)]
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
}
$("mode").onclick = () => {
  signup = !signup;
  $("go").textContent = signup ? "Create account" : "Log in";
  $("mode").textContent = signup
    ? "Have an account? Log in"
    : "New here? Create an account";
  $("msg").textContent = "";
};
$("form").onsubmit = async (ev) => {
  ev.preventDefault();
  const m = $("email").value.trim().toLowerCase(),
    h = await hash(m + $("pass").value);
  if (signup) {
    if (users[m]) {
      $("msg").textContent =
        "That email already has an account. Log in instead.";
      return;
    }
    users[m] = h;
    store.set("ks-users", users);
  } else if (users[m] !== h) {
    $("msg").textContent =
      "Email or password not found. New here? Create an account.";
    return;
  }
  store.set("ks-session", m);
  $("pass").value = "";
  show(m);
};
$("out").onclick = () => {
  clearTimeout(timer);
  store.set("ks-session", null);
  show();
};
opening();
puzzle();
newGame();
show(store.get("ks-session"));
