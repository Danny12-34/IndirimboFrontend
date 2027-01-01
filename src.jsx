import { useVisit, SingerActivity, DirectoryTime, useDirectoryTimes } from "./activity.jsx";
import { publishSong } from "./publish.mjs";
import { belongsToChoir } from "./shared/choir-access.mjs";
import React, { useState as state, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";
import {
  Download,
  Pencil,
  RefreshCw,
  Menu,
  LogOut,
  ArrowLeft,
  ArrowRight,
  Users,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  CircleCheck,
  CircleAlert,
  RotateCcw,
  RotateCw,
  AudioLines,
  Library,
  Heart,
  Search,
  ChevronDown,
  ChevronRight,
  FileText,
  Headphones,
  Plus,
  X,
  Music2,
  Trash2,
  ArrowDownAZ,
  BookOpen,
} from "lucide-react";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/fraunces/600.css";
import "./style.css";
import "./admin.css";
import "./singer.css";
const config = await (await fetch("/api/config")).json();
const client = config.demo
  ? null
  : createClient(config.url, config.key, {
      db: { schema: "indirimbo" },
      auth: { storageKey: "indirimbo-session" },
    });
const auth = client?.auth;
const bucket = client?.storage.from("indirimbo-songs");
function AdminArt() {
  return (
    <svg className="adminArt" viewBox="0 0 540 230" aria-hidden="true">
      <defs>
        <linearGradient id="vinylBlue" x2="1" y2="1">
          <stop stopColor="#102969" />
          <stop offset=".48" stopColor="#071849" />
          <stop offset=".75" stopColor="#1d439c" />
          <stop offset="1" stopColor="#051a50" />
        </linearGradient>
      </defs>
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={
            "M0 " +
            (150 + i * 9) +
            " C160 " +
            (135 - i * 16) +
            " 320 " +
            (365 - i * 12) +
            " 550 " +
            (37 + i * 9)
          }
          fill="none"
          stroke="#b6dfff"
          opacity=".46"
        />
      ))}
      <circle cx="345" cy="125" r="113" fill="#ffcf32" />
      <circle cx="316" cy="135" r="111" fill="url(#vinylBlue)" />
      {Array.from({ length: 16 }, (_, i) => (
        <circle
          key={i}
          cx="316"
          cy="135"
          r={48 + i * 3.7}
          fill="none"
          stroke="#8ebeff"
          opacity=".24"
        />
      ))}
      <circle cx="316" cy="135" r="42" fill="#ffda43" />
      <circle cx="316" cy="135" r="8" fill="#10265a" />
      {[
        [136, 97, -14, 1],
        [464, 50, 14, 0.72],
        [455, 188, 14, 0.55],
      ].map(([x, y, r, k]) => (
        <g
          key={x}
          transform={
            "translate(" + x + " " + y + ") rotate(" + r + ") scale(" + k + ")"
          }
          fill="#ffdc49"
        >
          <ellipse rx="13" ry="9" />
          <ellipse cx="41" cy="-7" rx="13" ry="9" />
          <path d="M7 0v-50l47-8v51h-6v-36l-35 6V0Z" />
        </g>
      ))}
      {[
        [80, 56],
        [202, 42],
        [162, 178],
        [497, 119],
        [402, 22],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={"translate(" + x + " " + y + ")"}
          fill="white"
          d="M0-11Q1-1 10 0Q1 1 0 11Q-1 1-10 0Q-1-1 0-11"
        />
      ))}
    </svg>
  );
}
function SingerArt() {
  return (
    <svg className="singerArt" viewBox="0 0 600 220" aria-hidden="true">
      <circle cx="407" cy="137" r="121" fill="#fff8bd" opacity=".7" />
      <circle cx="407" cy="137" r="94" fill="#ffcf24" />
      <path d="M40 220 Q145 66 315 136 T600 85V220Z" fill="#b6e769" />
      <path d="M124 220 Q275 60 490 176 L600 165 V220Z" fill="#87d778" />
      <path d="M238 220 Q435 125 600 126 V220Z" fill="#54c777" />
      {Array.from({ length: 5 }, (_, i) => (
        <path
          key={i}
          d={
            "M15 " +
            (105 + i * 9) +
            " C180 " +
            (4 + i * 8) +
            " 250 " +
            (275 + i * 6) +
            " 620 " +
            (12 + i * 9)
          }
          stroke="#fff"
          opacity=".85"
          strokeWidth="2"
          fill="none"
        />
      ))}
      {[
        [213, 123, -15, 0.82],
        [368, 125, 12, 1.1],
        [489, 70, 17, 0.55],
      ].map(([x, y, r, k]) => (
        <g
          key={x}
          transform={
            "translate(" + x + " " + y + ") rotate(" + r + ") scale(" + k + ")"
          }
          fill="#288746"
        >
          <ellipse rx="14" ry="10" />
          <ellipse cx="42" cy="-8" rx="14" ry="10" />
          <path d="M7 0v-54l49-9v55h-7v-40l-35 6V0Z" />
        </g>
      ))}
      {[
        [140, 49],
        [313, 58],
        [515, 146],
        [289, 183],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={"translate(" + x + " " + y + ")"}
          fill="#fff"
          d="M0-13Q1-1 12 0Q1 1 0 13Q-1 1-12 0Q-1-1 0-13"
        />
      ))}
    </svg>
  );
}
function Banner() {
  return (
    <svg className="art" viewBox="0 0 620 200" fill="none">
      {Array.from({ length: 22 }, (_, i) => (
        <path
          key={i}
          stroke="#8fceac"
          opacity=".19"
          d={`M0 ${210 + i * 5} Q170 ${25 + i * 6} 355 ${130 + i * 4} T680 ${20 + i * 6}`}
        />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <path
          key={i}
          stroke="#f6cb80"
          opacity=".65"
          d={`M45 ${240 + i * 11} C240 ${-85 + i * 15} 370 ${270 + i * 10} 660 ${-45 + i * 15}`}
        />
      ))}
      {[
        [207, 100, -12, 1],
        [315, 80, 12, 0.69],
        [480, 102, 9, 1.12],
        [566, 33, -12, 0.55],
        [130, 138, 9, 0.56],
      ].map(([x, y, r, s], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
          fill="#ffdb95"
        >
          <ellipse rx="13" ry="9" transform="rotate(-22)" />
          <path d="M9 0V-54H13V0Z" />
          {i % 2 === 0 && (
            <>
              <path d="M9 -54L55 -63V-51L9 -42ZM51 -55H55V-8H51Z" />
              <ellipse
                cx="43"
                cy="-8"
                rx="13"
                ry="9"
                transform="rotate(-22 43 -8)"
              />
            </>
          )}
        </g>
      ))}
      {[
        [155, 54],
        [390, 57],
        [449, 152],
        [268, 152],
        [548, 126],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={`translate(${x} ${y})`}
          fill="#ffe1aa"
          d="M0 -9Q1 0 8 0Q1 1 0 9Q-1 1 -8 0Q-1 -1 0 -9"
        />
      ))}
    </svg>
  );
}
function Cover({ id }) {
  const i = parseInt(id[0], 16) % 6;
  return (
    <svg
      className="cover"
      viewBox="0 0 60 60"
      style={{
        filter: "hue-rotate(" + [0, -113, 90, 172, -55, 40][i] + "deg)",
      }}
    >
      <rect width="60" height="60" fill="#aed9bd" />
      <circle cx={i % 2 ? 19 : 41} cy="19" r="10" fill="#fff1bc" />
      <path fill="#68a68b" d="M0 36L18 16L34 32L49 23L60 32V60H0" />
      <path
        fill="#337867"
        d={i % 2 ? "M0 47Q32 40 60 18V60H0" : "M0 25Q31 42 60 44V60H0"}
      />
      <path fill="#154941" d="M0 55Q38 42 60 38V60H0" />
      {[6, 13, 20, 53].map((x, j) => (
        <path
          key={x}
          transform={"translate(" + x + " " + (22 + j * 5) + ")"}
          fill="#103e35"
          d="M0 0L-5 21H-2L-7 32H6L3 21H5Z"
        />
      ))}
    </svg>
  );
}

const brand = (
  <strong>
    <AudioLines />
    Indirimbo
  </strong>
);
function App() {
  const [success, announce] = state("");
  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => announce(""), 4000);
    return () => clearTimeout(timer);
  }, [success]);
  const [user, setUser] = state(() =>
    auth
      ? undefined
      : JSON.parse(sessionStorage.getItem("demoSession") || "null"),
  );
  useEffect(() => {
    if (!auth) return;
    const { data } = auth.onAuthStateChange((_, session) =>
      setUser(session?.user || null),
    );
    return () => data.subscription.unsubscribe();
  }, []);
  function local(session) {
    sessionStorage.setItem("demoSession", JSON.stringify(session));
    setUser(session);
  }
  if (user === undefined) return <center>Checking session...</center>;
  if (!user) return <Access local={local} announce={announce} />;
  return (
    <>
      {success && (
        <div className="successToast" role="status">
          <CircleCheck />
          {success}
        </div>
      )}
      <Dashboard key={user.id} user={user} local={local} />
    </>
  );
}

function Access({ local, announce }) {
  const [login, change] = state(true),
    [busy, wait] = state(false),
    [visible, reveal] = state(false),
    [errors, mark] = state({}),
    [message, notify] = state(""),
    [confirmation, registrationNotice] = state("");
  const action = login ? "Sign in" : "Create account";
  function reset() {
    mark({});
    notify("");
    registrationNotice("");
  }
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    fields.email = fields.email.trim();
    fields.choir = fields.choir.trim();
    reset();
    const issues = {};
    if (!fields.email) issues.email = "Enter your email address.";
    else if (form.elements.email.validity.typeMismatch)
      issues.email = "Enter a valid email, such as name@example.com.";
    if (!fields.password) issues.password = "Enter your password.";
    else if ((!login || config.demo) && fields.password.length < 8)
      issues.password = "Use at least 8 characters.";
    if (!fields.choir && (!login || issues.email))
      issues.choir = login
        ? "Enter your choir name. Global Admins can leave it blank."
        : "Enter your choir name.";
    if (Object.keys(issues).length) {
      mark(issues);
      form.elements[Object.keys(issues)[0]].focus();
      return;
    }
    wait(true);
    function unavailableEmail() {
      mark({
        email:
          "This email is already in use or reserved. Sign in if you have an account, or use another email.",
      });
      form.elements.email.focus();
    }
    function wrongChoir() {
      mark({
        choir: fields.choir
          ? "This choir name doesn't match your account. Check the spelling."
          : "Enter the choir name on your account.",
      });
    }
    function wrongLogin() {
      mark({ email: true, password: true });
      notify("The email or password is incorrect. Check both and try again.");
    }
    try {
      if (auth && !login) {
        const response = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(fields),
        });
        if (response.status === 409) return unavailableEmail();
        if (response.status !== 201)
          throw Error(
            [400, 429, 503].includes(response.status)
              ? await response.text()
              : "Registration is unavailable. Please contact the Admin.",
          );
        change(true);
        reveal(false);
        form.elements.password.value = "";
        registrationNotice(
          "Account created. Sign in to see your role and activation status.",
        );
        return;
      } else {
        const response = await fetch(
          auth ? "/api/login" : "/api/demo/" + (login ? "login" : "register"),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(fields),
          },
        );
        if (!response.ok) {
          if (!login) {
            // Older local servers returned 401 for duplicate or reserved registrations.
            if ([401, 409].includes(response.status)) return unavailableEmail();
            throw Error(
              "We couldn't create your account. Please try again shortly.",
            );
          }
          if (
            response.headers
              .get("content-type")
              ?.includes("application/json") &&
            (await response.clone().json()).field === "choir"
          )
            return wrongChoir();
          if (login && !fields.choir && response.status === 400)
            return wrongChoir();
          const reason = await response.text();
          if (login && reason === "Email or password is incorrect.")
            return wrongLogin();
          throw Error(
            response.status >= 500
              ? "Sign-in is unavailable. Try again shortly."
              : reason,
          );
        }
        const session = await response.json();
        if (auth) {
          const { error } = await auth.setSession(session);
          if (error) throw error;
        } else local(session);
      }
      announce(
        login ? "Signed in successfully." : "Account created successfully.",
      );
    } catch (e) {
      notify(
        e instanceof TypeError
          ? "Unable to connect. Check your connection and try again."
          : e.message,
      );
    } finally {
      wait(false);
    }
  }
  return (
    <div className="welcome">
      <div className="intro">
        {brand}
        <h1>
          Your choir's
          <br />
          <em>songbook</em>
        </h1>
        <p>
          Listen, read and rehearse together in your choir's private library.
        </p>
        <div className="scoreArt" aria-hidden="true">
          <Banner />
        </div>
      </div>
      <form
        className="login"
        noValidate
        onSubmit={submit}
        onInput={(e) => {
          const name = e.target.name;
          mark((old) => {
            const next = { ...old };
            delete next[name];
            if (old.email === true) {
              delete next.email;
              delete next.password;
            }
            return next;
          });
          notify("");
          registrationNotice("");
        }}
      >
        <h2>{login ? "Welcome back" : "Create account"}</h2>
        <p>
          {login
            ? "Sign in to your choir library."
            : "The first account in each choir becomes its Choir Admin. Later accounts need approval from that Admin."}
        </p>
        {[
          ["choir", "Choir name", Users, "e.g. Harmony Choir", "organization"],
          ["email", "Email address", Mail, "name@example.com", "username"],
          [
            "password",
            "Password",
            LockKeyhole,
            login ? "Enter your password" : "At least 8 characters",
            login ? "current-password" : "new-password",
          ],
        ].map(([id, label, Icon, placeholder, complete]) => (
          <div className="credential" key={id}>
            <label htmlFor={id}>
              {label}
              {id === "choir" && login && (
                <span>Optional for Global Admin</span>
              )}
            </label>
            <div className="inputLine">
              <Icon aria-hidden="true" />
              <input
                id={id}
                name={id}
                type={
                  id === "email"
                    ? "email"
                    : id === "password" && !visible
                      ? "password"
                      : "text"
                }
                required={id !== "choir" || !login}
                readOnly={busy}
                maxLength={id === "choir" ? 100 : undefined}
                placeholder={placeholder}
                autoComplete={complete}
                aria-invalid={!!errors[id]}
                aria-describedby={
                  errors[id] === true
                    ? "login-error"
                    : errors[id]
                      ? id + "-error"
                      : undefined
                }
              />
              {id === "password" && (
                <button
                  type="button"
                  aria-label={visible ? "Hide password" : "Show password"}
                  onClick={() => reveal(!visible)}
                >
                  {visible ? <EyeOff /> : <Eye />}
                </button>
              )}
            </div>
            {typeof errors[id] === "string" && (
              <div className="fieldError" id={id + "-error"} role="alert">
                {errors[id]}
              </div>
            )}
          </div>
        ))}
        {message && (
          <div className="loginError" id="login-error" role="alert">
            <CircleAlert />
            {message}
          </div>
        )}
        {confirmation && (
          <div className="confirmed" role="status">
            <CircleCheck />
            {confirmation}
          </div>
        )}
        <button className="primary" disabled={busy}>
          {busy ? "Please wait..." : action}
          <ArrowRight />
        </button>
        <div className="authSwitch">
          {login ? "New to Indirimbo?" : "Already registered?"}
          <button
            type="button"
            disabled={busy}
            onClick={(e) => {
              e.currentTarget.form.elements.password.value = "";
              reset();
              reveal(false);
              change(!login);
            }}
          >
            {login ? "Create account" : "Sign in"}
          </button>
        </div>
        {config.demo && (
          <div className="demoHint">
            Local demo. Use test details only. Data resets on restart.
          </div>
        )}
      </form>
    </div>
  );
}
function Dashboard({ user, local }) {
  const libraryKey = "indirimbo-library-" + user.id;
  const [selected, choose] = state(
      () => localStorage.getItem(libraryKey) || "",
    ),
    [pending, setPending] = state(false),
    [choir, setChoir] = state(null),
    [version, refresh] = state(0),
    [admin, A] = state(false),
    [rows, R] = state([]),
    [menu, M] = state(false),
    [fav, F] = state(false),
    [query, Q] = state(""),
    [filter, T] = state("All"),
    [adding, setAdding] = state(false),
    [route, navigate] = state(location.hash),
    [loaded, ready] = state(false),
    [error, E] = state(""),
    [busy, B] = state(false),
    [sorted, O] = state(false),
    [likes, L] = state([]);
  const storage = "favorites-" + user.id + "-" + choir?.id;
  async function logout() {
    await Promise.race([endVisit(), new Promise(resolve => setTimeout(resolve, 1500))]);
    location.hash = "";
    if (auth) {
      const { error } = await auth.signOut({ scope: "local" });
      if (error) E(error.message);
    } else {
      try {
        await api("logout", { method: "POST" });
      } finally {
        local(null);
      }
    }
  }
  async function api(path, options = {}) {
    const session = auth ? (await auth.getSession()).data.session : null;
    if (auth && session?.user.id !== user.id) throw Error("Session changed");
    const token = auth ? session.access_token : user.token;
    if (bucket && choir?.id && /^(files|preview)\//.test(path)) {
      const [kind, file] = path.split("/");
      const name = kind === "preview" ? file.replace(/\.\w+$/, ".json") : file;
      if (!/^[a-f0-9-]+\.\w+$/.test(name)) throw Error("Invalid file name");
      const { data, error } = await bucket.download(choir.id + "/" + name);
      if (data) return new Response(data);
      // Admins can ask the backend to generate missing legacy previews.
      if (kind !== "preview" || !admin) throw error;
    }
    const res = await fetch("/api/" + path, {
      ...options,
      headers: {
        ...(selected || (admin && choir?.id)
          ? { "X-Choir-Id": selected || choir.id }
          : {}),
        ...options.headers,
        Authorization: "Bearer " + token,
      },
    });
    if (res.status === 401 && !auth) local(null);
    if (!res.ok)
      throw Object.assign(Error(await res.text()), { status: res.status });
    return res;
  }
  useEffect(() => {
    if (!user) return;
    let live = true;

    api("songs")
      .then((r) => r.json())
      .then((data) => {
        if (live) {
          if (data.admin && data.choir?.id) {
            localStorage.setItem(libraryKey, data.choir.id);
          } else {
            localStorage.removeItem(libraryKey);
          }
          setPending(data.pending);
          setChoir(data.choir);
          A(data.admin);
          R(
            data.admin
              ? data.rows
              : data.rows.filter((row) => belongsToChoir(row, data.choir)),
          );
          ready(true);
        }
      })
      .catch((e) => {
        if (!live) return;
        if (e.status === 404 && selected) {
          localStorage.removeItem(libraryKey);
          setChoir(null);
          choose("");
          return;
        }
        E(e.message);
      });
    return () => {
      live = false;
    };
  }, [user, version, selected]);
  useEffect(() => {
    if (choir?.globalAdmin || !loaded) return;
    const update = () => refresh((n) => n + 1);
    window.addEventListener("focus", update);
    const timer = setInterval(update, 30000);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", update);
    };
  }, [choir?.globalAdmin, loaded]);
  useEffect(() => {
    L(JSON.parse(localStorage.getItem(storage) || "[]"));
  }, [storage]);
  async function run(fn) {
    B(true);
    E("");
    try {
      await fn();
    } catch (e) {
      E(e.message);
    } finally {
      B(false);
    }
  }
  const id = route.match(/^#song\/(.+)$/)?.[1];
  const song = rows.find((row) => String(row.id) === id);
  const endVisit = useVisit(api, loaded && !admin && choir?.id && user.id + choir.id, song?.id);
  useEffect(() => {
    function sync() {
      navigate(location.hash);
      setAdding(false);
      E("");
    }
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    const page = admin && (route.startsWith("#user/") ? "User information" :
      { "#users": "Users", "#choirs": "Choirs", "#favorites": "Favorites",
        "#lyrics": "Lyrics", "#document": "Documents", "#audio": "Audio" }[route]);
    document.title = (page || song?.title || "Song library") + " | Indirimbo";
  }, [song, admin, route]);
  function open(s) {
    E("");
    M(false);
    if (s?.id) location.hash = "song/" + s.id;
    else setAdding(Boolean(s));
  }
  function favorite(s) {
    const next = likes.includes(s.id)
      ? likes.filter((x) => x !== s.id)
      : [...likes, s.id];
    L(next);
    localStorage.setItem(storage, JSON.stringify(next));
  }
  useEffect(() => {
    if (!admin || route.startsWith("#song/")) return;
    F(route === "#favorites");
    T({ "#lyrics": "Lyrics", "#document": "Document", "#audio": "Audio" }[route] || "All");
    window.scrollTo(0, 0);
  }, [admin, route]);
  const shown = rows.filter(
    (s) =>
      (!fav || likes.includes(s.id)) &&
      (s.title + " " + s.artist + " " + s.lyrics)
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      (filter === "All" || s[filter.toLowerCase()]),
  );
  if (sorted) shown.sort((a, b) => a.title.localeCompare(b.title));
  const logo = brand;
  if (!loaded)
    return (
      <center>
        {error || "Checking choir membership..."}
        {error && <button onClick={logout}>Sign out</button>}
      </center>
    );
  if (!choir)
    return (
      <div className="login">
        {brand}
        <h2>{pending ? "Account inactive" : "Choir unavailable"}</h2>
        <p>
          {pending
            ? "Ask your Choir Admin to activate your account. If you are the Choir Admin, contact the Global Admin."
            : "Ask your administrator to check your choir membership."}
        </p>
        {pending && (
          <button
            className="primary"
            onClick={() => {
              ready(false);
              refresh((n) => n + 1);
            }}
          >
            Check status
          </button>
        )}
        <button onClick={logout}>Sign out</button>
      </div>
    );
  const userId = route.match(/^#user\/([^/]+)$/)?.[1];
  if (id)
    return (
      <div className={admin ? "studio adminView" : "studio singerView"}>
        <div className="studioBar">
          <button onClick={() => (location.hash = "")}>
            <ArrowLeft /> Library
          </button>
          {logo}
          {song && (
            <button
              aria-label="Favorite"
              aria-pressed={likes.includes(song.id)}
              onClick={() => favorite(song)}
            >
              <Heart />
            </button>
          )}
        </div>
        {song ? (
          <SongPage
            key={id}
            {...{ song, api, admin, error, busy }}
            remove={() => {
              if (confirm("Delete this song and its files?"))
                run(async () => {
                  await api("songs/" + song.id, { method: "DELETE" });
                  R(rows.filter((s) => s.id !== song.id));
                  location.replace("#");
                });
            }}
          />
        ) : (
          <center>
            {error || (loaded ? "Song unavailable" : "Loading song...")}
          </center>
        )}
      </div>
    );
  function switchChoir(id) {
    location.hash = "";
    ready(false);
    choose(id);
    refresh((n) => n + 1);
  }
  const choirPanel = admin && choir.globalAdmin && (
    <ChoirPanel {...{ choir, api, busy, run, switchChoir }} />
  );
  return (
    <div className={admin ? "adminView adminShell" : "singerView"}>
      {admin ? (
        <AdminNavigation {...{ choir, user, route, logout, busy }} add={() => open({})} reset={() => { Q(""); T("All"); }} />
      ) : (
      <header>
        <section>
          {logo}
          <nav>
            {["Library", "Favorites"].map((t, i) => (
              <button
                key={t}
                className={fav === !!i ? "active" : ""}
                onClick={() => {
                  F(!!i);
                  Q("");
                  T("All");
                  M(false);
                }}
              >
                {i ? <Heart /> : <Library />}
                {t}
              </button>
            ))}
          </nav>
          <aside>
            <button onClick={() => M(!menu)}>
              <b>{user.email[0].toUpperCase()}</b>
              {choir.globalAdmin
                ? "Global Admin"
                : admin
                  ? "Choir Admin"
                  : "Singer"}
              <ChevronDown size={16} />
            </button>
            {menu && (
              <div className="menu">
                {choir.display_name && <p>{choir.display_name}</p>}
                {user.email.replace(/\.indirimbo\.invalid$/, "")}
                <button onClick={logout}>Sign out</button>
              </div>
            )}
          </aside>
        </section>
      </header>
      )}
      {admin && userId ? (
        <UserInformation key={userId} {...{ userId, choir, api, busy, run, refresh, error }} />
      ) : admin && route === "#users" ? (
        <main className="management">
          <h1>Users</h1>
          {!adding && error && <p role="alert">{error}</p>}
          <UserDirectory {...{ choir, api, busy, run, refresh }} />
        </main>
      ) : choirPanel && route === "#choirs" ? (
        <main className="management">
          <h1>Choirs</h1>
          {!adding && error && <p role="alert">{error}</p>}
          {choirPanel}
          <div className="choirLinks">
            {choir.choices.map((c) => (
              <button key={c.id} disabled={busy} onClick={() => switchChoir(c.id)}>
                <Music2 /> {c.name} <ChevronRight />
              </button>
            ))}
          </div>
        </main>
      ) : (
      <main>
        <article>
          {admin ? <AdminArt /> : <SingerArt />}
          <div>
            <span>
              {choir.globalAdmin
                ? "Global Admin"
                : admin
                  ? "Choir Admin"
                  : "Singer"}{" "}
              dashboard
            </span>
            <h1>{admin ? (fav ? "Favorites" : choir.name)
              : choir.display_name?.trim() || user.email.split("@")[0]}</h1>
            {!admin && <div className="choirSubtitle">{fav ? "Favorites / " : ""}{choir.name}</div>}
            {admin ? (
              <div className="libraryStats">
                {[
                  [Music2, "Songs", rows.length],
                  [Headphones, "Audio", rows.filter((r) => r.audio).length],
                  [
                    FileText,
                    "Documents",
                    rows.filter((r) => r.document).length,
                  ],
                ].map(([Icon, label, count]) => (
                  <span key={label}>
                    <Icon />
                    {count}{" "}
                    {count === 1 && label.endsWith("s")
                      ? label.slice(0, -1)
                      : label}
                  </span>
                ))}
              </div>
            ) : (
              <span>
                {fav
                  ? "Your saved songs in one place."
                  : "Explore lyrics, sheet music, and audio recordings."}
              </span>
            )}
          </div>
        </article>
        {!admin && <p className="visitNotice">Your admins can see your last visit and time spent on the site and each song.</p>}
        {choirPanel}
        <div className="tools">
          <label>
            <Search />
            <input
              placeholder="Search songs, artists, or lyrics..."
              value={query}
              onChange={(e) => Q(e.target.value)}
            />
          </label>
          {["All", "Lyrics", "Document", "Audio"].map((t, i) => (
            <button
              key={t}
              className={filter === t ? "primary" : ""}
              onClick={() => {
                if (admin && !fav) location.hash = t === "All" ? "library" : t.toLowerCase();
                else T(t);
              }}
            >
              {[null, <BookOpen />, <FileText />, <Headphones />][i]}
              {i === 2 ? "Documents" : t}
            </button>
          ))}
        </div>
        <div className="heading">
          <h2>
            {fav
              ? "Saved songs"
              : admin
                ? "Song library"
                : choir.name + " songs"}
          </h2>
          <small>{shown.length}</small>
          <button onClick={() => O(!sorted)}>
            <ArrowDownAZ />
            {sorted ? "Title A–Z" : "Newest first"}
            <ChevronDown size={15} />
          </button>
          {admin && choir.id && (
            <button className="primary" onClick={() => open({})}>
              <Plus />
              Add song
            </button>
          )}
        </div>
        {!adding && error && <p>{error}</p>}
        <div className="list">
          {shown.map((s) => (
            <div className="row" key={s.id}>
              <button className="details" onClick={() => open(s)}>
                <Cover id={s.id} />
                <div>
                  {s.title}
                  <span>{s.artist || choir.name}</span>
                  {admin && !belongsToChoir(s, choir) && (
                    <span className="reviewSong">
                      Hidden from singers. Check choir assignment.
                    </span>
                  )}
                </div>
                <div className="tags">
                  {s.lyrics && (
                    <small>
                      <BookOpen />
                      Lyrics
                    </small>
                  )}
                  {s.document && (
                    <small>
                      <FileText />
                      {s.document.endsWith(".pdf") ? "PDF" : "Word"}
                    </small>
                  )}
                  {s.audio && (
                    <small>
                      <Headphones />
                      Audio
                    </small>
                  )}
                </div>
              </button>
              <button
                aria-label="Favorite"
                aria-pressed={likes.includes(s.id)}
                onClick={() => favorite(s)}
              >
                <Heart />
              </button>
              <button aria-label="Open song" onClick={() => open(s)}>
                <ChevronRight />
              </button>
            </div>
          ))}
          {!shown.length && (
            <center>
              {admin && <Music2 className="emptyIcon" />}
              {fav
                ? "No favorites here yet. Use the heart to save songs."
                : admin && !rows.length
                  ? choir.id
                    ? "Add the first song to this choir's library."
                    : "Create a choir to start your library."
                  : "No songs found."}
            </center>
          )}
        </div>
      </main>
      )}
      {adding && (
        <div className="overlay">
          <div className="modal" role="dialog">
            <button
              className="close"
              aria-label="Close"
              disabled={busy}
              onClick={() => open(null)}
            >
              <X />
            </button>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const body = new FormData(e.target);
                const destination = choir.choices.find(
                  (c) => c.id === body.get("destination"),
                );
                if (!destination) return;
                body.delete("destination");
                body.set("artist", destination.name);
                run(async () => {
                  const headers = { "X-Choir-Id": destination.id };
                  if (bucket) {
                    await publishSong(bucket, destination.id, body, (metadata) =>
                      api("songs/publish", {
                        method: "POST",
                        headers: { ...headers, "Content-Type": "application/json" },
                        body: JSON.stringify(metadata),
                      }),
                    );
                  } else {
                    await api("songs", { method: "POST", headers, body });
                  }
                  localStorage.setItem(libraryKey, destination.id);
                  ready(false);
                  choose(destination.id);
                  refresh((n) => n + 1);
                  location.hash = "";
                  F(false);
                  Q("");
                  T("All");
                  open(null);
                });
              }}
            >
              <h2>Add song</h2>Title
              <input required name="title" />
              <label htmlFor="destination">Choir library</label>
              <select
                required
                id="destination"
                name="destination"
                defaultValue={choir.id}
              >
                {choir.choices.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              Lyrics
              <textarea rows="6" name="lyrics" />
              Document
              <input name="document" type="file" accept=".pdf,.doc,.docx" />
              Audio
              <input name="audio" type="file" accept=".mp3,.wav,.ogg,.m4a" />
              <span>25 MB per file</span>
              <button disabled={busy} className="primary">
                {busy ? "Publishing…" : "Publish song"}
              </button>
            </form>
            {error && <p>{error}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
function AdminNavigation({ choir, user, route, logout, busy, add, reset }) {
  const [expanded, expand] = state(false);
  const active = route.startsWith("#user/") ? "#users" : route || "#library";
  const link = (href, label, Icon) => (
    <a key={href} href={href} aria-current={active === href ? "page" : undefined}
      onClick={() => { expand(false); if (href === "#library" || href === "#favorites") reset(); }}>
      <Icon /> {label}
      {href === "#users" && <span>{choir.accounts.length}</span>}
    </a>
  );
  return (
    <div className="sideNavigation" onKeyDown={(e) => {
      if (e.key === "Escape") expand(false);
    }}>
      <div className="sideBrand">
        {brand}
        <button aria-label="Toggle navigation" aria-expanded={expanded}
          aria-controls="adminLinks" onClick={() => expand(!expanded)}>
          {expanded ? <X /> : <Menu />}
        </button>
      </div>
      <div id="adminLinks" role="navigation" aria-label="Admin" className={expanded ? "expanded" : ""}>
        <h2>Music</h2>
        {link("#library", "Library", Library)}
        {link("#favorites", "Favorites", Heart)}
        {link("#lyrics", "Lyrics", BookOpen)}
        {link("#document", "Documents", FileText)}
        {link("#audio", "Audio", Headphones)}
        {choir.id && <button disabled={busy} onClick={() => { expand(false); add(); }}>
          <Plus /> Add song
        </button>}
        <h2>Management</h2>
        {link("#users", "Users", Users)}
        {choir.globalAdmin && link("#choirs", "Choirs", Music2)}
        <div className="sideAccount">
          {choir.globalAdmin ? "Global Admin" : "Choir Admin"}
          {choir.display_name && <div>{choir.display_name}</div>}
          <div>{user.email.replace(/\.indirimbo\.invalid$/, "")}</div>
        </div>
        <button onClick={logout}><LogOut /> Sign out</button>
      </div>
    </div>
  );
}

function ChoirPanel({ choir, api, busy, run, switchChoir }) {
  const json = { "Content-Type": "application/json" };
  return (
    <div className="adminPanel">
      {choir.globalAdmin && (
        <div className="choirPicker">
          {choir.id && (
            <label>
              Library
              <select
                value={choir.id}
                disabled={busy}
                onChange={(e) => switchChoir(e.target.value)}
              >
                {choir.choices.map((c) => (
                  <option value={c.id} key={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const body = JSON.stringify(
                Object.fromEntries(new FormData(e.currentTarget)),
              );
              run(async () => {
                const data = await (
                  await api("choirs", { method: "POST", headers: json, body })
                ).json();
                switchChoir(data.id);
              });
            }}
          >
            <input
              name="name"
              placeholder="New choir name"
              aria-label="New choir name"
              required
              maxLength={100}
            />
            <button disabled={busy}>
              <Plus />
              Create choir
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function UserInformation({ userId, choir, api, busy, run, refresh, error }) {
  const [notice, setNotice] = state("");
  const person = choir.accounts.find((account) => account.id === userId);
  const group = choir.choices.find((c) => c.id === person?.choir_id);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="adminView profilePage">
      <main>
        <button disabled={busy} onClick={() => { location.hash = "users"; }}>
          <ArrowLeft /> Back to users
        </button>
        <h1>User information</h1>
        {error && <p role="alert">{error}</p>}
        {notice && <p role="status">{notice}</p>}
        {!person ? <p>This account is unavailable.</p> : (
          <>
            <table className="profileFacts" aria-label="User information">
              <tbody>
              {[
                ["Display name", person.display_name || "Not set"],
                ["Email", person.email],
                ["Role", person.role === "choir_admin" ? "Choir Admin" : "Singer"],
                ["Status", person.active ? "Active" : "Inactive"],
                ["Choir", group?.name],
                ["User ID", person.id],
                ["Choir ID", person.choir_id],
              ].map(([label, value]) => (
                <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>
              ))}
              </tbody>
            </table>
            <div className="adminPanel">
              <h2>Manage account</h2>
              <AccountForm full {...{ person, choir, api, busy, run, refresh, setNotice }} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function AccountForm({ person, choir, api, busy, run, refresh, setNotice, full = false }) {
  const json = { "Content-Type": "application/json" };
  const names = new Map(choir.choices.map((c) => [c.id, c.name]));
  return (
    <form
      className="accountRow"
      key={JSON.stringify(person)}
      onSubmit={(e) => {
        e.preventDefault();
        const fields = Object.fromEntries(new FormData(e.currentTarget));
        fields.active = !!fields.active;
        if (fields.role === person.role) delete fields.role;
        setNotice("");
        run(async () => {
          await api("accounts/" + person.id, {
            method: "PATCH",
            headers: json,
            body: JSON.stringify(fields),
          });
          setNotice("Saved " + person.email);
          refresh((n) => n + 1);
        });
      }}
    >
      <label>
        Display name
        <input
          name="display_name"
          defaultValue={person.display_name}
          maxLength={100}
        />
      </label>
      {choir.globalAdmin && (
        <label>
          Role
          <select name="role" defaultValue={person.role}>
            <option value="singer">Singer</option>
            <option value="choir_admin">Choir Admin</option>
          </select>
        </label>
      )}
      {choir.globalAdmin && person.role !== "choir_admin" ? (
        <label>
          Choir
          <select name="choir_id" defaultValue={person.choir_id}>
            {choir.choices.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <div>
          {names.get(person.choir_id)}
          <input type="hidden" name="choir_id" value={person.choir_id} />
        </div>
      )}
      <div className="accountActions">
        <label>
          <input
            type="checkbox"
            name="active"
            defaultChecked={person.active}
          />
          <span>Active</span>
          <span>Inactive</span>
        </label>
        {choir.globalAdmin && (
          <button
            type="button"
            disabled={busy}
            aria-label={"Delete " + person.email}
            title="Delete account"
            onClick={() => {
              if (!confirm("Permanently delete the account for " + person.email + "? This cannot be undone.")) return;
              setNotice("");
              run(async () => {
                await api("accounts/" + person.id, { method: "DELETE" });
                setNotice("Deleted " + person.email);
                if (full) location.hash = "users";
                refresh((n) => n + 1);
              });
            }}
          >
            <Trash2 />{full && <span>Delete account</span>}
          </button>
        )}
        <button disabled={busy} className="primary">
          Save
        </button>
      </div>
      {person.role === "singer" && <SingerActivity api={api} person={person} full={full} />}
    </form>
  );
}

function UserDirectory({ choir, api, busy, run, refresh }) {
  const [query, search] = state(""),
    [notice, setNotice] = state("");
  const names = new Map(choir.choices.map((c) => [c.id, c.name]));
  const times = useDirectoryTimes(api, choir.accounts);
  const [editing, edit] = state(null);
  const [status, setStatus] = state("all");
  const inactive = choir.accounts.filter((a) => !a.active).length;
  const accounts = choir.accounts.filter((a) =>
    (status === "all" || a.active === (status === "active")) &&
    [a.email, a.display_name, names.get(a.choir_id), a.role.replace("_", " ")]
      .join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="adminPanel userDirectory">
      <div className="directoryTools">
        <div className="directorySearch">
          <Search size={18} />
          <input aria-label="Search accounts" placeholder="Search name, email, choir or role"
            value={query} onChange={(e) => search(e.target.value)} />
        </div>
        <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All users ({choir.accounts.length})</option>
          <option value="active">Active ({choir.accounts.length - inactive})</option>
          <option value="inactive">Inactive ({inactive})</option>
        </select>
        <button disabled={busy} onClick={() => { setNotice(""); refresh((n) => n + 1); }}>
          <RefreshCw /> Refresh
        </button>
      </div>
      {notice && <p role="status">{notice}</p>}
      <table className="directoryTable" aria-label="User directory">
        <thead>
          <tr>
            {["User", "Choir", "Role", "Status", "Time", "Actions"].map((label) =>
              <th key={label} scope="col">{label}</th>
            )}
          </tr>
        </thead>
        {accounts.map((person) => (
          <tbody key={person.id}>
            <tr className="memberLine">
              <th scope="row">
                <div className="userIdentity">
                  <span className="userInitial" aria-hidden="true">
                    {(person.display_name?.trim() || person.email)[0].toUpperCase()}
                  </span>
                  <div>
                    {person.display_name || person.email}
                    {person.display_name && <span>{person.email}</span>}
                  </div>
                </div>
              </th>
              <td data-label="Choir">{names.get(person.choir_id)}</td>
              <td data-label="Role">{person.role === "choir_admin" ? "Choir Admin" : "Singer"}</td>
              <td data-label="Status">
                <span className={person.active ? "enabled" : "disabled"}>
                  {person.active ? "Active" : "Inactive"}
                </span>
              </td>
              <td data-label="Time">
                <DirectoryTime person={person} times={times} />
              </td>
              <td>
                <div className="memberButtons">
                  <button className="profileLink" aria-label={"User information for " + person.email}
                    onClick={() => { location.hash = "user/" + person.id; }}>
                    User information <ChevronRight />
                  </button>
                  <button aria-label={"Edit " + person.email} title="Edit account"
                    aria-expanded={editing === person.id}
                    onClick={() => edit(editing === person.id ? null : person.id)}>
                    {editing === person.id ? <X /> : <Pencil />}
                  </button>
                </div>
              </td>
            </tr>
            {editing === person.id && (
              <tr className="userCard">
                <td colSpan={6}>
                  <AccountForm {...{ person, choir, api, busy, run, refresh, setNotice }} />
                </td>
              </tr>
            )}
          </tbody>
        ))}
        {!accounts.length && (
          <tbody><tr><td colSpan={6}>No matching accounts.</td></tr></tbody>
        )}
      </table>
      <div className="directoryCount" aria-live="polite">
        Showing {accounts.length} of {choir.accounts.length} users
      </div>
    </div>
  );
}
function downloadName(title, file) {
  const base = title
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, "-")
    .trim()
    .slice(0, 120);
  return (base || "Indirimbo") + "." + file.split(".").pop();
}
function SongPage({ song, api, admin, error, busy, remove }) {
  const [doc, showDoc] = state(Boolean(song.document));
  const hasText = song.document || song.lyrics;
  return (
    <main className={hasText ? "session" : "session solo"}>
      <div className="deck">
        <div className="sleeve">
          <Cover id={song.id} />
        </div>
        <div className="credits">
          <small>
            <AudioLines /> {song.audio ? "Now listening" : "Songbook"}
          </small>
          <h1>{song.title}</h1>
          <div>{song.artist || "Unknown artist"}</div>
        </div>
        {song.audio && (
          <Media
            name={song.audio}
            api={api}
            downloadAs={admin ? downloadName(song.title, song.audio) : null}
          />
        )}
        {admin && (
          <button
            className="removeSong"
            aria-label="Delete song"
            disabled={busy}
            onClick={remove}
          >
            <Trash2 />
          </button>
        )}
        {error && <div role="alert">{error}</div>}
      </div>
      {hasText && (
        <div className="book">
          {song.document && song.lyrics && (
            <div className="bookTabs">
              <button aria-pressed={doc} onClick={() => showDoc(true)}>
                Document
              </button>
              <button aria-pressed={!doc} onClick={() => showDoc(false)}>
                Lyrics
              </button>
            </div>
          )}
          {song.document && (
            <div hidden={!doc} className="reading" tabIndex={0}>
              <DocumentView
                name={song.document}
                api={api}
                downloadAs={
                  admin ? downloadName(song.title, song.document) : null
                }
              />
            </div>
          )}
          {song.lyrics && (
            <div hidden={doc} className="reading" tabIndex={0}>
              <ReadingText text={song.lyrics} />
            </div>
          )}
        </div>
      )}
    </main>
  );
}
function DocumentView({ name, api, downloadAs }) {
  const [downloading, setDownloading] = state(false);
  const [data, set] = state(null);
  const [read, setRead] = state(false);
  const [attempt, retry] = state(0);
  const [error, fail] = state("");
  useEffect(() => {
    const controller = new AbortController();
    set(null);
    api("preview/" + encodeURIComponent(name), {
      signal: controller.signal,
      cache: "no-store",
    })
      .then((r) => r.json())
      .then((d) => {
        if (!controller.signal.aborted) set(d);
      })
      .catch(() => {
        if (!controller.signal.aborted) set(false);
      });
    return () => controller.abort();
  }, [name, attempt]);
  async function download() {
    setDownloading(true);
    try {
      fail("");
      const response = await api("files/" + encodeURIComponent(name));
      const link = document.createElement("a");
      link.href = URL.createObjectURL(await response.blob());
      link.download = downloadAs;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    } catch {
      fail("Could not download the document.");
    } finally {
      setDownloading(false);
    }
  }
  return (
    <>
      <div className="documentTitle">
        <FileText size={18} />
        {name.endsWith(".pdf") ? "PDF" : "Word"} document
        {data?.readingText && (
          <button onClick={() => setRead(!read)}>
            {read ? "Original pages" : "Read text"}
          </button>
        )}
        {downloadAs && (
          <button
            className="fileDownload"
            disabled={downloading}
            onClick={download}
          >
            <Download />
            {downloading ? "Downloading…" : "Download document"}
          </button>
        )}
      </div>
      {error && <p role="alert">{error}</p>}
      {data === null ? (
        <p>Loading document...</p>
      ) : !data ? (
        <div role="alert">
          Preview unavailable. Ask an admin to open this song.
          <button onClick={() => retry(attempt + 1)}>Try again</button>
        </div>
      ) : data.text || (read && data.readingText) ? (
        <ReadingText text={data.text || data.readingText} />
      ) : (
        data.pages.map((src, i) => (
          <img key={i} loading="lazy" src={src} alt={"Page " + (i + 1)} />
        ))
      )}
    </>
  );
}
function ReadingText({ text }) {
  const [size, resize] = state(21);
  const [night, toggle] = state(false);
  const [sans, switchFont] = state(false);
  return (
    <div className={night ? "paper night" : "paper"} style={{ fontSize: size }}>
      <div className="typeTools" role="group" aria-label="Reading options">
        <button onClick={() => switchFont(!sans)} aria-label="Switch typeface">
          {sans ? "Sans" : "Serif"}
        </button>
        <button
          disabled={size <= 15}
          aria-label="Decrease text size"
          onClick={() => resize(size - 2)}
        >
          A−
        </button>
        <button
          disabled={size >= 33}
          aria-label="Increase text size"
          onClick={() => resize(size + 2)}
        >
          A+
        </button>
        <button aria-pressed={night} onClick={() => toggle(!night)}>
          Night
        </button>
      </div>
      <div className={sans ? "verses" : "verses serif"} dir="auto">
        {text
          .replace(/\r\n?/g, "\n")
          .split(/\n[ \t]*\n+/)
          .map((verse, i) => (
            <p
              key={i}
              className={
                /^\s*(chorus|refrain|inyikirizo)\b/i.test(verse)
                  ? "chorus"
                  : undefined
              }
            >
              {verse}
            </p>
          ))}
      </div>
    </div>
  );
}
function Media({ api, name, downloadAs }) {
  const player = React.useRef(null);
  const [attempt, retry] = state(0);
  const [src, set] = state("");
  const [error, fail] = state("");
  const path = "files/" + encodeURIComponent(name);
  useEffect(() => {
    set("");
    fail("");
    const controller = new AbortController();
    let url;
    api(path, { signal: controller.signal, cache: "no-store" })
      .then((response) => response.blob())
      .then((blob) => {
        if (!blob.size) throw Error("Empty file");
        if (!controller.signal.aborted) set((url = URL.createObjectURL(blob)));
      })
      .catch(() => {
        if (!controller.signal.aborted) fail("Could not load the recording.");
      });
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [path, attempt]);
  const download = downloadAs && src && (
    <a className="fileDownload" href={src} download={downloadAs}>
      <Download />
      Download audio
    </a>
  );
  if (error)
    return (
      <div role="alert">
        <p>{error}</p>
        {download}
        <button onClick={() => retry(attempt + 1)}>Try again</button>
      </div>
    );
  return !src ? (
    <p>Loading...</p>
  ) : (
    <div className="transport">
      <audio
        ref={player}
        controls
        controlsList="nodownload"
        preload="metadata"
        src={src}
        onError={(event) =>
          fail(
            event.currentTarget.error?.code === 3
              ? "The browser could not decode this recording."
              : "Audio playback failed. Please retry.",
          )
        }
      />
      <div className="seek">
        <button
          aria-label="Back 10 seconds"
          onClick={() => (player.current.currentTime -= 10)}
        >
          <RotateCcw />
          10s
        </button>
        <select
          aria-label="Playback speed"
          defaultValue="1"
          onChange={(e) =>
            (player.current.playbackRate = Number(e.target.value))
          }
        >
          {[0.75, 1, 1.25, 1.5, 2].map((n) => (
            <option key={n} value={n}>
              {n}x
            </option>
          ))}
        </select>
        <button
          aria-label="Forward 10 seconds"
          onClick={() => (player.current.currentTime += 10)}
        >
          10s
          <RotateCw />
        </button>
      </div>
      {download}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
