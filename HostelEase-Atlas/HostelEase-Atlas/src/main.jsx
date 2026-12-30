import { team } from "../team.js";
const paths = {
  home: "M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  plus: "M12 5v14M5 12h14",
  clock: "M12 8v4l3 2 M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20",
  check: "m5 12 4 4L19 6",
  checkCircle: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M7 12l3 3 7-7",
  activity: "M3 12h4l3-7 4 14 3-7h4",
  search: "M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15 M16 16l5 5",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  chevron: "m9 18 6-6-6-6",
  down: "m6 9 6 6 6-6",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  tool: "m14 6 4 4 4-4a7 7 0 0 1-9 9l-6 6-4-4 6-6a7 7 0 0 1 9-9z",
  logout: "M10 17l5-5-5-5m5 5H3m9-9h7v18h-7",
  help: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3h.01",
  drop: "M12 2C9 7 5 10 5 15a7 7 0 0 0 14 0c0-5-4-8-7-13z",
  bolt: "m13 2-9 12h7l-1 8 10-12h-7z",
  wifi: "M3 9a15 15 0 0 1 18 0M6 13a10 10 0 0 1 12 0m-9 4a5 5 0 0 1 6 0m-3 4h.01",
  spark: "m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z",
  chair: "M5 13V5h14v8M3 13h18v5H3zM5 18v4m14-4v4",
  box: "M4 7l8-4 8 4v10l-8 4-8-4z M4 7l8 4 8-4m-8 4v10",
  close: "m6 6 12 12M6 18 18 6",
  menu: "M4 6h16M4 12h16M4 18h16",
  star: "m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  shield: "m12 2 9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6z",
  building:
    "M3 21h18M5 21V7l7-4v18M12 8h7v13M8 10h.01M8 14h.01M8 18h.01M16 12h.01M16 16h.01",
};
Object.assign(paths, {
  moon: "M21 13a9 9 0 1 1-10-10 8 8 0 0 0 10 10Z",
  sun: "M12 7a5 5 0 1 0 .01 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2",
});
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
function scene() {
  let night = document.body.classList.contains("dark");
  function block(x, y, n, m, c) {
    let w = n * 25 + 12,
      h = m * 27 + 11;
    return `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="${c}"/><path fill="#b45b40" d="M0 0l-24 9v${h}l24 -9Z"/><path fill="#67483d" d="M-29 9L0 -4H${w + 4}v6H0l-29 11Z"/>${repeat(m, (j) => `<g transform="translate(0 ${j * 27 + 8})">${repeat(n, (i) => `<g transform="translate(${11 + i * 25} 0)"><rect width="14" height="18" fill="${night && (i + j) % 3 ? "#ffdc75" : "#305355"}"/><path d="M7 0V18M0 6H14" stroke="#eac08e"/><path d="M-2 18H16" stroke="#98513c" stroke-width="2"/></g>`)}<path d="M-1 21H${w}" stroke="#ffe6b9" stroke-width="3"/></g>`)}</g>`;
  }
  function tree(x, y, s, c) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path fill="${c}" d="M0 0Q-31 4 -23 -22Q-31 -36 -14 -47Q-13 -68 3 -66Q18 -65 18 -47Q34 -34 23 -19Q30 0 0 0"/><path d="M0 25V-49M0 -12L-15 -30M0 -22L13 -37" stroke="#243f37" opacity=".72" stroke-width="2.5"/></g>`;
  }
  return `<svg class="scene" viewBox="0 0 580 210"><circle cx="293" cy="76" r="51" fill="${night ? "#fffbdf" : "#f4b65f"}"/><path d="M90 80h150q-5-10-27-8q-14-21-36-4q-22-7-30 7ZM360 41h160q-14-9-37-9q-23-19-47 1Z" fill="#fff9e9" opacity=".64"/><path d="M207 45q6-3 11 4q3-7 11-7m6-15q4 0 8 5q4-6 9-5m-72 33q5-2 8 3q3-6 9-5" stroke="#495043" fill="none" stroke-width="1.7"/>${repeat(15, (i) => tree(110 + i * 36, 180, 0.6 + (i % 4) * 0.14, "#9aa579"))}${block(230, 114, 5, 3, "#e6a967")}${block(435, 82, 6, 4, "#dd8955")}${block(340, 55, 4, 5, "#f6cb91")}<path d="M326 195v-47h56v47" fill="#264239"/><path d="M313 147h79v8h-79" fill="#f7dcab"/><path d="M0 189H580V210H0" fill="#788c57"/>${[155, 202, 248, 281, 425, 470, 509, 566].map((x, i) => tree(x, 177, [0.7, 1.15, 0.75, 0.97, 0.7, 1.12, 0.88, 1.62][i], ["#7d944e", "#395d43", "#c08b39", "#577541"][i % 4])).join("")}<path d="M0 210Q210 177 351 197Q480 175 580 193V210" fill="#325541"/><path d="M334 189H373L422 210H264Z" fill="#f3cc94"/></svg>`;
}
const roles = {
    admin: ["Warden / Admin", "Meera Singh", "MS"],
    staff: ["Maintenance · Ravi Kumar", "Ravi Kumar", "RK"],
    aman: ["Maintenance · Aman Verma", "Aman Verma", "AV"],
    neha: ["Maintenance · Neha Singh", "Neha Singh", "NS"],
    student: ["Student", "Shreya Sawan", "SS"],
  },
  cats = ["Plumbing", "Electrical", "Wi-Fi", "Cleaning", "Furniture", "Other"],
  icons = ["drop", "bolt", "wifi", "spark", "chair", "box"],
  statuses = ["Pending", "Assigned", "In progress", "Resolved"];
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
function Icon({ i }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[i]} />
    </svg>
  );
}
const brand = (
  <div className="brand">
    <div className="mark">
      <Icon i="home" />
    </div>
    <div>
      Hostel<span>Ease</span>
    </div>
  </div>
);
const badge = (c) => (
  <span className={"badge tone" + [1, 4, 2, 3][c.state]}>
    {statuses[c.state]}
  </span>
);
async function request(path, body, method = body ? "POST" : "GET") {
  const r = await fetch("/api/" + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok)
    throw Error(
      r.status === 401
        ? "Please check your password or sign in again."
        : r.status === 503 ? "Database unavailable. Check the Atlas connection in Vercel." : "Could not save. Refresh and try again.",
    );
  return r.json();
}
function App() {
  const [user, setUser] = useState(null),
    [role, setRole] = useState("admin"),
    [password, setPassword] = useState(""),
    [dark, setDark] = useState(localStorage.heTheme === "dark"),
    [page, setPage] = useState(0),
    [f, filter] = useState(""),
    [q, search] = useState(""),
    [cat, category] = useState(""),
    [ticket, open] = useState(null),
    [message, msg] = useState(""),
    [menu, show] = useState(false),
    [busy, working] = useState(false);
  document.body.classList.toggle("dark", dark);
  const theme = (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => {
        localStorage.heTheme = dark ? "light" : "dark";
        setDark(!dark);
      }}
    >
      <Icon i={dark ? "sun" : "moon"} />
    </button>
  );
  const art = (
    <div
      className="art"
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: scene() }}
    />
  );
  async function refresh() {
    setUser(await request("complaints"));
  }
  useEffect(() => {
    refresh().catch(() => {});
  }, []);
  useEffect(() => {
    if (ticket) document.querySelector("dialog").showModal();
  }, [ticket]);
  useEffect(() => {
    if (!user || ticket) return;
    let active = true;
    async function update() {
      try {
        let latest = await request("complaints");
        if (active && latest.role === user.role) setUser(latest);
      } catch {}
    }
    const timer = setInterval(update, 10000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [user?.role, ticket, page]);
  function go(p, v = "") {
    setPage(p);
    filter(v);
    search("");
    category("");
    show(false);
    msg("");
    window.scrollTo(0, 0);
  }
  async function run(fn) {
    working(true);
    msg("");
    try {
      await fn();
    } catch (e) {
      msg(e.message);
    } finally {
      working(false);
    }
  }
  if (!user)
    return (
      <div className="login">
        <div className="hero">
          {art}
          <div className="between" style={{ width: "100%" }}>
            {brand}
            {theme}
          </div>
        </div>
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            run(async () => {
              await request("login", { role, password });
              setPassword("");
              go(0);
              await refresh();
            });
          }}
        >
          <h2>Welcome back</h2>
          <p>ABES Engineering College · Hostel services</p>
          <label>
            Sign in as
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setPassword("");
              }}
            >
              {Object.entries(roles).map(([k, v]) => (
                <option key={k} value={k}>
                  {v[0]}
                </option>
              ))}
            </select>
          </label>
          <label>
            Password
            <input
              type="password"
              required
              placeholder="Enter demo password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button className="primary" disabled={busy}>
            Sign in <Icon i="arrow" />
          </button>
          <small>
            {message || "Review demo · Ask the presenter for access. Use sample data only."}
          </small>
        </form>
      </div>
    );
  const student = user.role === "student",
    admin = user.role === "admin",
    staff = team.includes(user.role),
    [label, name, initials] = roles[user.role];
  const nav = [
    "Overview",
    student ? "My complaints" : admin ? "All complaints" : "My tasks",
    student ? "Feedback" : admin ? "Maintenance team" : "Completed",
    "Help",
  ];
  const match = (c, v) =>
    v === "" || (v === "open" ? [1, 2].includes(c.state) : c.state == v);
  const count = (v) => user.items.filter((c) => match(c, v)).length;
  const items = user.items
    .filter(
      (c) =>
        match(c, page === 2 ? 3 : f) &&
        (cat === "" || c.cat == cat) &&
        [c.title, c.room, c.id, cats[c.cat], roles[c.assignee]?.[1]]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .slice(0, page ? Infinity : 5);
  const add = (
    <button
      className="primary"
      onClick={() => {
        msg("");
        open({});
      }}
    >
      <Icon i="plus" />
      New complaint
    </button>
  );
  const members = team.map((id) => {
    const jobs = user.items.filter(
      (t) => t.assignee === id && match(t, "open"),
    );
    const started = jobs.filter((t) => t.state === 2).length;
    return {
      id,
      jobs,
      started,
      name: roles[id][1],
      status: started ? "Working" : jobs.length ? "Assigned" : "Free",
    };
  });
  const free = members.filter((m) => !m.jobs.length).length;
  const c = ticket,
    action =
      c &&
      (staff && c.state < 3
        ? c.state === 1
          ? "Start work"
          : "Mark resolved"
        : "");
  function save(body) {
    run(async () => {
      await request(
        c.id ? "complaints/" + c.id : "complaints",
        body,
        c.id ? "PATCH" : "POST",
      );
      await refresh();
      open(null);
      if (!c.id) go(1);
    });
  }
  const logout = () =>
    run(async () => {
      await request("logout", {});
      setUser(null);
      go(0);
    });
  return (
    <>
      <aside className={menu ? "open" : ""}>
        <div className="between">
          {brand}
          <button className="mobile" onClick={() => show(false)}>
            ×
          </button>
        </div>
        <small>Workspace</small>
        <nav>
          {nav.map((s, i) => (
            <button
              key={s}
              className={page === i ? "active" : ""}
              onClick={() => go(i)}
            >
              <Icon
                i={
                  [
                    "grid",
                    "list",
                    student ? "star" : admin ? "users" : "checkCircle",
                    "help",
                  ][i]
                }
              />
              {s}
            </button>
          ))}
        </nav>
        <div className="bottom">
          <b>{label}</b>
          <small>{student ? "Room B-204" : "Hostel services"}</small>
        </div>
        <button onClick={logout}>
          <Icon i="logout" />
          Sign out
        </button>
      </aside>
      <main>
        <header className="between">
          <div className="flex">
            <button className="mobile" onClick={() => show(true)}>
              <Icon i="menu" />
            </button>
            <Icon i="building" />
            <b>ABES Engineering College</b>
          </div>
          <div className="flex">
            {theme}
            <button title="Switch account" onClick={logout}>
              <div className="person">
                <span className="avatar">{initials}</span>
                <div className="hide">
                  <b>{name}</b>
                  <small>{label}</small>
                </div>
              </div>
            </button>
          </div>
        </header>
        <section>
          {!page ? (
            <>
              <div className="hero">
                {art}
                <small>
                  {new Date().toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </small>
                <h1>Welcome back, {name.split(" ")[0]}</h1>
                <p>
                  {student
                    ? "Room B-204 · Block B"
                    : admin
                      ? count(0) + " complaints waiting for assignment."
                      : count("open") + " tasks left to complete."}
                </p>
                {student ? (
                  add
                ) : (
                  <button
                    className="primary"
                    onClick={() => go(1, admin ? "0" : "open")}
                  >
                    {admin ? "Review pending" : "View open tasks"}{" "}
                    <Icon i="arrow" />
                  </button>
                )}
              </div>
              <div className="stats">
                {["", staff ? "1" : "0", staff ? "2" : "open", "3"].map(
                  (v, j) => (
                    <button key={v} onClick={() => go(1, v)}>
                      <span className={"ico tone" + j}>
                        <Icon i={["list", "clock", "tool", "checkCircle"][j]} />
                      </span>
                      <div>
                        <small>
                          {
                            [
                              staff ? "Total tasks" : "Total complaints",
                              staff ? "Assigned" : "Pending",
                              staff ? "In progress" : "Active tasks",
                              "Resolved",
                            ][j]
                          }
                        </small>
                        <strong>{count(v)}</strong>
                      </div>
                    </button>
                  ),
                )}
              </div>
            </>
          ) : (
            <div className="between" style={{ marginBottom: 20 }}>
              <h1>{nav[page]}</h1>
              {student && page === 1 && add}
            </div>
          )}
          {page === 3 ? (
            <div className="panel pad">
              <h2>How to use HostelEase</h2>
              <p>
                Students submit complaints from Overview. The warden assigns
                pending complaints to a team member. Maintenance staff select
                Start work, then Mark resolved. Students can rate completed
                repairs under Feedback.
              </p>
              <p>Sign out to switch demo accounts.</p>
            </div>
          ) : page === 2 && admin ? (
            <>
              <div className="between">
                <p>
                  {members.filter((m) => m.started).length} working ·{" "}
                  {members.filter((m) => m.status === "Assigned").length}{" "}
                  assigned · {free} free
                </p>
                <button className="link" onClick={() => run(refresh)}>
                  Refresh
                </button>
              </div>
              <div className="roster">
                {members.map((m) => (
                  <article key={m.id} className="panel">
                    <div className="flex">
                      <span className="avatar">{roles[m.id][2]}</span>
                      <div>
                        <b>{m.name}</b>
                        <small>
                          {
                            {
                              staff: "General repairs",
                              aman: "Electrical & Wi-Fi",
                              neha: "Housekeeping",
                            }[m.id]
                          }
                        </small>
                      </div>
                    </div>
                    <div className="between">
                      <span
                        className={
                          "badge tone" + (m.started ? 2 : m.jobs.length ? 1 : 3)
                        }
                      >
                        {m.status}
                      </span>
                      <small>{m.jobs.length} active</small>
                    </div>
                    {m.jobs.map((job) => (
                      <button
                        key={job.id}
                        className="job"
                        onClick={() => open(job)}
                      >
                        <span>
                          {job.title}
                          <small>
                            Room {job.room} · {statuses[job.state]}
                          </small>
                        </span>
                        <Icon i="chevron" />
                      </button>
                    ))}
                    {!m.jobs.length && <p>Available for a new complaint.</p>}
                  </article>
                ))}
              </div>
              <button className="primary" onClick={() => go(1, "0")}>
                Review pending ({count(0)})
              </button>
            </>
          ) : (
            <>
              {page === 0 && admin && (
                <button
                  className="teamLink panel between"
                  onClick={() => go(2)}
                >
                  <span>
                    <Icon i="users" /> Maintenance team
                  </span>
                  <span>
                    {members.filter((m) => m.started).length} working · {free}{" "}
                    free <Icon i="chevron" />
                  </span>
                </button>
              )}
              {page === 1 && (
                <div className="filter">
                  <input
                    placeholder="Search issue, room, staff or ID"
                    value={q}
                    onChange={(e) => search(e.target.value)}
                  />
                  <select value={f} onChange={(e) => filter(e.target.value)}>
                    <option value="">All statuses</option>
                    {statuses.map((s, i) => (
                      <option key={s} value={i}>
                        {s}
                      </option>
                    ))}
                    <option value="open">Active tasks</option>
                  </select>
                  <select
                    value={cat}
                    onChange={(e) => category(e.target.value)}
                  >
                    <option value="">All categories</option>
                    {cats.map((s, i) => (
                      <option key={s} value={i}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="panel">
                {page === 0 && (
                  <div className="between pad">
                    <h2>{staff ? "Assigned tasks" : "Recent complaints"}</h2>
                    <button className="link" onClick={() => go(1)}>
                      View all <Icon i="arrow" />
                    </button>
                  </div>
                )}
                <div className="row head">
                  <span>Complaint</span>
                  <span>Room</span>
                  <span>Status</span>
                  <span>Submitted</span>
                </div>
                {items.map((t) => (
                  <button
                    className="row"
                    key={t.id}
                    onClick={() => {
                      msg("");
                      open(t);
                    }}
                  >
                    <span className="flex">
                      <span className={"ico tone" + [2, 1, 4, 3, 0, 0][t.cat]}>
                        <Icon i={icons[t.cat]} />
                      </span>
                      <span>
                        <b>{t.title}</b>
                        <small>
                          #{t.id} · {cats[t.cat]}{" "}
                          {t.assignee && !staff
                            ? " · " + roles[t.assignee][1]
                            : ""}
                        </small>
                      </span>
                    </span>
                    <span>{t.room}</span>
                    {badge(t)}
                    <span>
                      {new Date(t.time).toLocaleString("en-IN", {
                        day: "numeric",
                        month: "short",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </span>
                    <Icon i="chevron" />
                  </button>
                ))}
                {!items.length && (
                  <p className="pad">No matching complaints.</p>
                )}
              </div>
            </>
          )}
          {!c && message && <p>{message}</p>}
        </section>
      </main>
      {c && (
        <dialog onCancel={() => open(null)}>
          <div className="between">
            <h2>{c.id ? "Complaint #" + c.id : "New complaint"}</h2>
            <button onClick={() => open(null)}>
              <Icon i="close" />
            </button>
          </div>
          {!c.id ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const values = Object.fromEntries(new FormData(e.target));
                save({ ...values, cat: Number(values.cat) });
              }}
            >
              <p>Room B-204 · Block B</p>
              <label>
                Issue
                <input
                  required
                  name="title"
                  maxLength="75"
                  placeholder="What needs fixing?"
                />
              </label>
              <label>
                Category
                <select name="cat">
                  {cats.map((s, i) => (
                    <option key={s} value={i}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Details
                <textarea name="note" rows="4" required maxLength="500" />
              </label>
              <button disabled={busy} className="primary">
                Submit complaint
              </button>
            </form>
          ) : (
            <>
              <p>{badge(c)}</p>
              <h2>{c.title}</h2>
              <p>
                Room {c.room} · {cats[c.cat]}
                <br />
                {new Date(c.time).toLocaleString("en-IN")}
              </p>
              <p>{c.note}</p>
              <p>
                {c.state
                  ? "Assigned to " + roles[c.assignee]?.[1]
                  : "Waiting for assignment"}
              </p>
              {admin && c.state === 0 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    save({
                      state: 1,
                      assignee: e.target.elements.assignee.value,
                    });
                  }}
                >
                  <label>
                    Assign to
                    <select required name="assignee" defaultValue="">
                      <option disabled value="">
                        Choose a team member
                      </option>
                      {members.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} · {m.status} ({m.jobs.length} active)
                        </option>
                      ))}
                    </select>
                  </label>
                  <button className="primary" disabled={busy}>
                    Assign complaint
                  </button>
                </form>
              )}
              {action && (
                <button
                  className="primary"
                  disabled={busy}
                  onClick={() => save({ state: c.state + 1 })}
                >
                  {action}
                </button>
              )}
              {c.rating ? (
                <b>Rating · {c.rating}/5</b>
              ) : (
                student &&
                c.state === 3 && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      save({ rating: Number(e.target.elements.rating.value) });
                    }}
                  >
                    <label>
                      Rate this repair
                      <select name="rating">
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>
                            {n} / 5
                          </option>
                        ))}
                      </select>
                    </label>
                    <button className="primary" disabled={busy}>
                      Send feedback
                    </button>
                  </form>
                )
              )}
            </>
          )}
          <p>{message}</p>
        </dialog>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
