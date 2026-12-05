"use client";

import { useEffect, useState } from "react";
import { BANK, LEVELS, type Level } from "./questions";

type Item = {
  level: Level;
  q: string;
  ans: string;
  opts: string[];
  fact: string;
  fixed?: boolean;
};

const POINTS = 5;
const SECS = 15;

const ITEMS: Record<string, Item[]> = {};

for (const c of Object.keys(BANK)) {
  ITEMS[c] = BANK[c].map((r): Item => ({
    level: r[0],
    q: r[1],
    ans: r[2],
    opts: [r[2], r[3], r[4], r[5]],
    fact: r[6],
  }));
}

const CATS = Object.keys(ITEMS);
const ALL = CATS.flatMap((c) => ITEMS[c]);

function seeded(seed: string) {
  let h = 1779033703 ^ seed.length;

  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }

  let a = h >>> 0;

  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(a: T[], rnd: () => number = Math.random): T[] {
  const b = [...a];

  for (let k = b.length - 1; k > 0; k--) {
    const j = Math.floor(rnd() * (k + 1));
    [b[k], b[j]] = [b[j], b[k]];
  }

  return b;
}

// Liberian flag
const STRIPE = 100 / 11;
const CANTON = STRIPE * 6;

const STAR = Array.from({ length: 10 }, (_, k) => {
  const a = ((-90 + k * 36) * Math.PI) / 180;
  const r = k % 2 ? 7.3 : 19;

  return (
    (CANTON / 2 + r * Math.cos(a)).toFixed(2) +
    "," +
    (CANTON / 2 + r * Math.sin(a)).toFixed(2)
  );
}).join(" ");

function LiberiaFlag() {
  return (
    <svg
      viewBox="0 0 190 100"
      className="h-7 w-auto shrink-0 rounded-[3px] ring-1 ring-white/20"
      role="img"
      aria-label="Flag of Liberia"
    >
      {Array.from({ length: 11 }, (_, n) => (
        <rect
          key={n}
          x="0"
          y={n * STRIPE}
          width="190"
          height={STRIPE + 0.2}
          fill={n % 2 === 0 ? "#BF0A30" : "#FFFFFF"}
        />
      ))}

      <rect x="0" y="0" width={CANTON} height={CANTON} fill="#002868" />
      <polygon points={STAR} fill="#FFFFFF" />
    </svg>
  );
}

const INTROS = [
  ["Ah ask you small:", "Eh, you know this one?", "Easy one, my people:"],
  ["Listen small:", "Tell me this one:", "Let we see:"],
  ["This one hard-hard, oh:", "Think good now:", "Now we dey on top:"],
];

export default function Page() {
  const [view, setView] = useState<"home" | "level" | "quiz" | "result">("home");
  const [mode, setMode] = useState<"cat" | "daily">("cat");
  const [cat, setCat] = useState("");
  const [lvlName, setLvlName] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [opts, setOpts] = useState<string[][]>([]);
  const [i, setI] = useState(0);
  const [marks, setMarks] = useState<("ok" | "no")[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [best, setBest] = useState<Record<string, number>>({});
  const [timed, setTimed] = useState(false);
  const [left, setLeft] = useState(SECS);
  const [today, setToday] = useState("");
  const [daily, setDaily] = useState<{ date: string; points: number } | null>(null);

  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-CA"));

    try {
      setBest(JSON.parse(localStorage.getItem("lib3-best") || "{}"));
      setDaily(JSON.parse(localStorage.getItem("lib3-daily") || "null"));
    } catch {}
  }, []);

  const right = marks.filter((m) => m === "ok").length;
  const wrong = marks.length - right;
  const points = (right - wrong) * POINTS;

  let streak = 0;

  for (let k = marks.length - 1; k >= 0 && marks[k] === "ok"; k--) {
    streak++;
  }

  const dailyDone = daily !== null && daily.date === today;

  function begin(
    pool: Item[],
    name: string,
    m: "cat" | "daily",
    rnd: () => number = Math.random
  ) {
    const chosen = m === "daily" ? pool : shuffle(pool);

    setMode(m);
    setLvlName(name);
    setItems(chosen);
    setOpts(chosen.map((it) => (it.fixed ? it.opts : shuffle(it.opts, rnd))));
    setI(0);
    setMarks([]);
    setPicked(null);
    setLeft(SECS);
    setView("quiz");
  }

  function startLevel(level: Level | "all") {
    const pool =
      level === "all"
        ? ITEMS[cat]
        : ITEMS[cat].filter((q) => q.level === level);

    begin(
      pool,
      level === "all" ? "All levels" : LEVELS[level],
      "cat"
    );
  }

  function startDaily() {
    if (!today) return;

    const pool = shuffle(ALL, seeded(today)).slice(0, 10);

    setCat("Daily Challenge");
    begin(pool, "Daily", "daily", seeded(today + "-options"));
  }

  function answer(a: string) {
    if (picked !== null) return;

    setPicked(a);
    setMarks((previous) => [
      ...previous,
      a === items[i].ans ? "ok" : "no",
    ]);
  }

  function next() {
    if (i + 1 < items.length) {
      setI(i + 1);
      setPicked(null);
      setLeft(SECS);
      return;
    }

    try {
      if (mode === "daily") {
        const d = { date: today, points };

        setDaily(d);
        localStorage.setItem("lib3-daily", JSON.stringify(d));
      } else {
        const key = cat + " | " + lvlName;

        if (best[key] === undefined || points > best[key]) {
          const nb = { ...best, [key]: points };

          setBest(nb);
          localStorage.setItem("lib3-best", JSON.stringify(nb));
        }
      }
    } catch {}

    setView("result");
  }

  // Timed mode
  useEffect(() => {
    if (view !== "quiz" || !timed || picked !== null) return;

    if (left <= 0) {
      answer("__timeout__");
      return;
    }

    const t = setTimeout(() => setLeft((l) => l - 1), 1000);

    return () => clearTimeout(t);
  }, [view, timed, picked, left]);

  // Keyboard controls
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (view !== "quiz" || picked !== null || !opts[i]) return;

      const n = parseInt(e.key, 10);

      if (n >= 1 && n <= opts[i].length) {
        answer(opts[i][n - 1]);
      }
    };

    window.addEventListener("keydown", h);

    return () => window.removeEventListener("keydown", h);
  }, [view, picked, i, opts, marks]);

  function share() {
    const what =
      mode === "daily" ? "the Daily Challenge" : cat + " (" + lvlName + ")";

    const message = `Lib3via: I get ${points} points on ${what}, ${right}/${items.length} right. Let we see if you can beat me! ${window.location.origin}`;

    window.open(
      "https://wa.me/?text=" + encodeURIComponent(message),
      "_blank"
    );
  }

  const focus =
    " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  const card =
    "min-h-[76px] w-full rounded-lg border border-[#1d3557] bg-[#0d203b] p-4 text-left transition-colors hover:border-[#BF0A30]" +
    focus;

  const primary =
    "min-h-[52px] w-full rounded-lg bg-[#BF0A30] px-4 py-3 font-extrabold text-white transition-colors hover:bg-[#a00828]" +
    focus;

  const ghost =
    "mt-3 min-h-[50px] w-full rounded-lg border border-[#1d3557] bg-[#0d203b] px-4 py-3 transition-colors hover:border-white" +
    focus;

  const dim = "text-[#b8c7dc]";

  const bar = (
    <div className="mb-5 flex h-3.5 w-full gap-[3px]" aria-hidden="true">
      {items.map((_, k) => (
        <i
          key={k}
          className={
            "min-w-0 flex-1 rounded-[1px] transition-colors " +
            (marks[k] === "ok"
              ? "bg-[#007A4D]"
              : marks[k] === "no"
                ? "bg-[#BF0A30]"
                : k === i && view === "quiz"
                  ? "bg-white"
                  : "bg-[#1d3557]")
          }
        />
      ))}
    </div>
  );

  const logo = (
    <div className="mb-6 flex items-center gap-2.5">
      <LiberiaFlag />
      <span className="text-lg font-extrabold tracking-tight text-white">
        Lib<span className="text-[#BF0A30]">3</span>via
      </span>
    </div>
  );

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-[#071426] font-mono text-[15px] leading-relaxed text-white">
      <main className="mx-auto w-full max-w-lg px-3 py-4 pb-8 sm:px-5 sm:py-6">
        {logo}

        {view === "home" && (
          <>
            <h1 className="mb-2 text-[clamp(1.4rem,6vw,2rem)] font-extrabold leading-tight tracking-tight">
              Whole day you love Liberia kan prove it here!
            </h1>

            <p className={"mb-5 text-xs " + dim}>
              +{POINTS} points for a right answer, −{POINTS} for a wrong one.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                onClick={startDaily}
                disabled={dailyDone || !today}
                className={
                  card +
                  " !border-[#BF0A30] disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
                }
              >
                <b className="block text-sm text-white">Daily Challenge</b>

                <span className={"text-xs " + dim}>
                  {dailyDone
                    ? `Today: ${daily?.points} pts. A new set arrives tomorrow.`
                    : "10 questions, the same for everyone today"}
                </span>
              </button>

              {CATS.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCat(c);
                    setView("level");
                  }}
                  className={card}
                >
                  <b className="block text-sm text-white">{c}</b>

                  <span className={"text-xs " + dim}>
                    {ITEMS[c].length} questions
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setTimed(!timed)}
              aria-pressed={timed}
              className={ghost}
            >
              Timed mode ({SECS}s per question): {timed ? "On" : "Off"}
            </button>
          </>
        )}

        {view === "level" && (
          <>
            <h1 className="mb-2 text-2xl font-extrabold">{cat}</h1>

            <p className={"mb-5 " + dim}>
              Pick your level. Let we go!
            </p>

            <div className="grid gap-3">
              {LEVELS.map((l, n) => (
                <button
                  key={l}
                  onClick={() => startLevel(n as Level)}
                  className={card}
                >
                  <b className="block text-sm">{l}</b>

                  <span className={"text-xs " + dim}>
                    {ITEMS[cat].filter((q) => q.level === n).length} questions
                    {" · "}best {best[cat + " | " + l] ?? "–"} pts
                  </span>
                </button>
              ))}

              <button
                onClick={() => startLevel("all")}
                className={card + " !border-[#BF0A30]"}
              >
                <b className="block text-sm">All levels</b>

                <span className={"text-xs " + dim}>
                  {ITEMS[cat].length} questions
                  {" · "}best {best[cat + " | All levels"] ?? "–"} pts
                </span>
              </button>
            </div>

            <button onClick={() => setView("home")} className={ghost}>
              Back
            </button>
          </>
        )}

        {view === "quiz" && items[i] && (
          <>
            {bar}

            <div className={"mb-3 flex flex-wrap items-center justify-between gap-2 text-xs " + dim}>
              <span className="break-words">
                {mode === "daily" ? "Daily Challenge" : cat + " · " + lvlName}
              </span>

              <span className="tabular-nums">
                {i + 1}/{items.length} · {points} pts
                {streak >= 2 ? " · streak " + streak : ""}
                {timed && picked === null ? " · " + left + "s" : ""}
              </span>
            </div>

            <p className={"mb-2 text-xs " + dim}>
              {INTROS[items[i].level][i % 3]}
            </p>

            <h2 className="mb-5 break-words text-[clamp(1.15rem,5vw,1.5rem)] font-bold leading-snug">
              {items[i].q}
            </h2>

            <div className="mb-4 grid gap-3">
              {opts[i].map((o, n) => {
                const state =
                  picked === null
                    ? "border-[#1d3557] bg-[#0d203b] hover:border-[#BF0A30]"
                    : o === items[i].ans
                      ? "border-[#007A4D] bg-[#123b30]"
                      : o === picked
                        ? "border-[#BF0A30] bg-[#3a1424]"
                        : "border-[#1d3557] bg-[#0d203b] opacity-50";

                return (
                  <button
                    key={o}
                    onClick={() => answer(o)}
                    disabled={picked !== null}
                    className={
                      "min-h-[54px] w-full break-words rounded-lg border px-4 py-3.5 text-left text-sm leading-relaxed transition-colors " +
                      state +
                      focus
                    }
                  >
                    <span className={dim}>{n + 1}. </span>
                    {o}
                  </button>
                );
              })}
            </div>

            <div role="status" aria-live="polite">
              {picked !== null && (
                <>
                  <p
                    className={
                      "mb-4 border-l-2 border-[#BF0A30] pl-3 text-[13px] " +
                      dim
                    }
                  >
                    <b>
                      {picked === items[i].ans
                        ? "Da true! +" + POINTS + "."
                        : picked === "__timeout__"
                          ? "Time fini. −" + POINTS + "."
                          : "Ah-ah, no so. −" + POINTS + "."}
                    </b>{" "}
                    {items[i].fact}
                  </p>

                  <button onClick={next} autoFocus className={primary}>
                    {i + 1 < items.length
                      ? "Next question"
                      : "See my score"}
                  </button>
                </>
              )}
            </div>

            <button
              onClick={() =>
                setView(mode === "daily" ? "home" : "level")
              }
              className={"mt-5 min-h-[44px] text-xs underline " + dim + focus}
            >
              Quit this round
            </button>
          </>
        )}

        {view === "result" && (
          <>
            {bar}

            <div className={"mb-3 flex flex-wrap items-center justify-between gap-2 text-xs " + dim}>
              <span>
                {mode === "daily" ? "Daily Challenge" : cat + " · " + lvlName}
              </span>

              <span>Round complete</span>
            </div>

            <div className="my-2 text-6xl font-extrabold text-[#BF0A30]">
              {points}
            </div>

            <p className="mb-2">points out of {items.length * POINTS}</p>

            <p className="mb-2 font-bold text-white">
              {right / items.length >= 0.8
                ? "You know your Liberia, my people!"
                : right / items.length >= 0.5
                  ? "Not bad, small-small you getting there."
                  : "No worry, small-small. Play again."}
            </p>

            <p className={"mb-5 text-sm " + dim}>
              {right} correct (+{right * POINTS}) · {wrong} wrong (−
              {wrong * POINTS})
            </p>

            <button onClick={share} className={primary}>
              Share on WhatsApp
            </button>

            {mode === "cat" && (
              <button
                onClick={() =>
                  startLevel(
                    lvlName === "All levels"
                      ? "all"
                      : (LEVELS.indexOf(
                          lvlName as (typeof LEVELS)[number]
                        ) as Level)
                  )
                }
                className={ghost}
              >
                Play {lvlName} again
              </button>
            )}

            {mode === "cat" && (
              <button onClick={() => setView("level")} className={ghost}>
                Choose another level
              </button>
            )}

            <button onClick={() => setView("home")} className={ghost}>
              Back to home
            </button>
          </>
        )}
      </main>
    </div>
  );
}