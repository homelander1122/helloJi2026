import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

/* ───────── EDIT THESE ───────── */
const HER_NAME = "Nabi"; // her name (the first letter is always made a capital)
const HER = HER_NAME.charAt(0).toUpperCase() + HER_NAME.slice(1);
// any capital letter in a script headline is made a bit bigger and clearer
const Caps = ({ text }) =>
  [...text].map((c, i) =>
    c !== c.toLowerCase() ? (
      <span
        key={i}
        className="font-display"
        style={{ fontSize: "1.2em", fontWeight: 700 }}
      >
        {c}
      </span>
    ) : (
      c
    ),
  );
// big headline name: the first letter is bigger and in a clearer script so it reads as a capital
const HerName = () => (
  <>
    <span
      className="font-display"
      style={{ fontSize: "1.2em", fontWeight: 700 }}
    >
      {HER.charAt(0)}
    </span>
    {HER.slice(1)}
  </>
);
const ME = "Dhruv"; // your name
const OCCASION = "Happy Birthday"; // or "Happy Anniversary", "I Love You"...
const LOVE_LINE = `${HER} I Love uhh so muchhh`; // typed out line by line on the last page

// music: the song/clip that plays when that card flips (files go in public/music/).
// video: plays (with its own sound) on the back of the card when it flips. Files go in public/videos/
const REASONS = [
  {
    front: "Thumak Thumak",
    back: "It makes bad days disappear within seconds.",
    video: "/videos/thumak.mp4",
  },
  {
    front: "Ding Ding",
    back: "You notice people others walk past.",
    video: "/videos/ding.mp4",
  },
  {
    front: "kon hai Babu",
    back: "Yes, even that. It's how you get things done.",
    video: "/videos/kon-hai.mp4",
  },
  {
    front: "Hmmmm... color",
    back: "The only place that feels like home.",
    video: "/videos/color.mp4",
  },
  {
    front: "Idhar dekho",
    back: "I want to be in the front row for every one.",
    video: "/videos/idhar-dekho.mp4",
  },
];

const LETTER_EN = `Wishing you very very Happy birthday Meri pyaari si jaan🥰🎉🥳.. aapko shiv ji hmesha khush rakhe cutie.. har chij de aapko Jo aap chahte ho.. hamesha healthy rakhe aapko..
aapki sari wishes pure ho cutie

kash paas hota yrr cutie gale laga kar wish karna chahta hu cutie aapko..
kiss karna hai aapke forehead pe, dono hatho se aapka face hold karke or thanx bolna hai meri life me aane k liye.. itna jyada pyaar karne k liye.. hmesha special feel karvane k liye.. sath me gaye trips ko yaadgaar banane k liye cutie ji.. humara chup chup k dekhna cutie ek dusre ko👀.. hath pakadna cutie.. hug karna jaanu (hn bs ek hi baar kiye hai par yrr me kabhi bhul nahi sakta usse kaafi special tha mere liye😊)..

Ek to aap itni sundar ho yrr cutie.. pyaari si🥰.. cute si🤌🏼☺️.. hot to ho hi baby 🙈 😅.. yrr hn aapke vo cute cute things🫣😅(aaj Pitai mat karna cutie😅).. Aap Sach me kaafi pyaari ho jaanu🥰.. Paas rahte ho to sirf aap pe hi Nazar rehti hai or Dur rahte ho to Hamesha mind me rahte ho yrr pata nahi kesa jaadu kiya hai cutie ji aapne😅🌝..

Aapko sari khushiyan mile cutie mere hisse ki bhi.. Laado hamesha try karna yrr khush rahne ka..
Me hmesha sath dunga bacha aapka kuch bhi ho jaaye jab koi nahi rahega tab bhi me rahunga aapke liye khada.. bs kabhi khud se dur mat karna yrr cutie.. agar mujhse kabhi kuch galti hogi bhi to mujhe batana aap me use thik karne koshish karunga pakka.. laga nahi tha kabhi kisi se itna pyaar ho jayega par aapse to had se jyada ho gaya hai yrr cutie.. or ab aapke alava kisi se kar bhi nahi paunga.. Samjh nhi aa raha cutie kya kya likhu 🥲.. Man kar raha hai bs apna dil nikal k aapko dedu cutie..

Me sach me kaafi jyada lucky hu cutie ki mujhe aap mile.. aap sabse best ho yrr..
Love you meri Jaan 🥰💞..`;
const LETTER_HI_TITLE = `समर्पण ❤️`;
const LETTER_HI = `मैं आपसे प्यार करता हूँ… और ये बात आपको पाने के लिए नहीं कहता।

मुझे अच्छा लगता है आपका होना… आपकी छोटी-छोटी बातों पर हँसना, बिना किसी ख़ास वजह के कुछ बताते रहना और कभी-कभी अपनी ही बातों में खो जाना।

आपको शायद पता भी नहीं कि आपकी कही हुई कितनी छोटी-छोटी बातें मेरे पास रह जाती हैं। कभी किसी काम के बीच अचानक याद आती हैं, तो कभी रात को सोने से पहले…

मैंने कई बार सोचा है कि आख़िर आपके लिए ऐसा क्या महसूस करता हूँ, जिससे एक शब्द में समझा सकूँ। लेकिन हर बार लगता है कि आपको किसी एक वजह से चाहना, आपके साथ नाइंसाफ़ी होगी।

क्योंकि आप अच्छी लगती हो तब भी, जब आप बहुत कुछ कहती हो… और तब भी, जब आपके पास कहने को कुछ नहीं होता।

आप अच्छी लगती हो जब आप अपने में व्यस्त होती हो… और तब भी, जब हमारी बात नहीं होती।

और अगर आप मुझसे कभी पूछो कि आख़िर इन सारी बातों का मतलब क्या है, तो शायद फिर से आपको समझा नहीं पाऊँगा।

बस आपका हाथ थामकर इतना ही कहूँगा…
कि मैं आपसे प्यार करता हूँ।
और आज भी, इस बात को कहने के लिए मुझे किसी वजह की ज़रूरत नहीं। ❤️`;

// typed one letter at a time (Hindi letters stay together with their marks, emojis stay whole)
const splitUnits = (t) =>
  typeof Intl !== "undefined" && Intl.Segmenter
    ? Array.from(
        new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(t),
        (x) => x.segment,
      )
    : [...t];
const LETTER_PARTS = [
  {
    units: splitUnits(LETTER_EN + "\n\n"),
    cls: "font-nav text-[1.6rem] sm:text-4xl",
  },
  {
    units: splitUnits(LETTER_HI_TITLE + "\n"),
    cls: "font-hindi text-center text-3xl font-bold sm:text-4xl",
  },
  { units: splitUnits(LETTER_HI), cls: "font-hindi text-xl sm:text-2xl" },
  {
    units: splitUnits("Aapka Dhruv 💞"),
    cls: "font-nav mt-8 text-right text-3xl sm:text-4xl",
  },
];
const LETTER_TOTAL = LETTER_PARTS.reduce((sum, p) => sum + p.units.length, 0);

const PAGES = [
  "For You",
  "Your Voice",
  "Letter",
  "Celebrate",
  "A Little Magic",
]; // menu names

const PASSWORD = "0412";

// Put your mp3 files in the /public/music folder and list them here.
// Your birthday song file (optional). If it is missing, a built-in "Happy Birthday" melody plays instead.
const BIRTHDAY_SONG = "/music/birthday.mp3";

const TRACKS = [
  { title: "Line Without a Hook", src: "/music/justABoy.mp3" },
  { title: "Ye Tune Kya Kiya", src: "/music/yeTuneKyaKiya.mp3" },
  { title: "Dagabaaz Re", src: "/music/dagabaazRe.mp3" },
  { title: "SaudeBazi", src: "/music/saudebazi.mp3" },
];

/* ───────── helpers ───────── */
function useBursts() {
  const [items, setItems] = useState([]);
  const id = useRef(0);
  const burst = (x, y, emojis = ["❤️", "💖", "🌸", "✨"], n = 1) => {
    const fresh = Array.from({ length: n }, () => ({
      id: id.current++,
      x: x + (Math.random() - 0.5) * (n > 1 ? 200 : 20),
      y,
      e: emojis[Math.floor(Math.random() * emojis.length)],
      d: Math.random() * 0.4,
    }));
    setItems((p) => [...p, ...fresh]);
    setTimeout(
      () => setItems((p) => p.filter((i) => !fresh.includes(i))),
      3200,
    );
  };
  const layer = (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {items.map((i) => (
        <span
          key={i.id}
          className="float-up absolute text-3xl"
          style={{ left: i.x, top: i.y, animationDelay: `${i.d}s` }}
        >
          {i.e}
        </span>
      ))}
    </div>
  );
  const clear = () => setItems([]);
  return [burst, layer, clear];
}

/* ───────── pages ───────── */
function Home({ go, burst }) {
  return (
    <section className="flex min-h-[80dvh] flex-col items-center justify-center px-6 text-center">
      <p
        className="font-nav rise text-2xl text-rose-200 sm:text-3xl"
        style={{ animationDelay: "0.1s" }}
      >
        For you, with love
      </p>
      <h1 className="font-script mt-4 text-6xl leading-[1.2] text-rose-50 sm:text-9xl">
        {OCCASION.split(" ").flatMap((w, wi, arr) => [
          <span key={"w" + wi} className="inline-block whitespace-nowrap">
            {w.split("").map((c, i) => (
              <span
                key={i}
                className="letter inline-block"
                style={{
                  animationDelay: `${0.3 + (arr.slice(0, wi).join(" ").length + i) * 0.05}s`,
                }}
              >
                {c}
              </span>
            ))}
          </span>,
          wi < arr.length - 1 ? " " : null,
        ])}
      </h1>
      <p
        className="font-script mt-2 text-5xl text-amber-300 sm:text-6xl rise"
        style={{ animationDelay: "1.3s" }}
      >
        <Caps text="My Cutie Pie" />
      </p>
      <p
        className="font-nav rise mt-8 max-w-md text-xl text-rose-50 sm:text-2xl"
        style={{ animationDelay: "1.6s" }}
      >
        I made this for you. Tap anywhere to let some love out, then take a look
        around.
      </p>
      <button
        onClick={() => go(1)}
        className="rise mt-10 rounded-full bg-amber-300 px-8 py-3 text-xl font-semibold text-[#1c0826] transition hover:scale-105 hover:bg-amber-200 active:scale-95"
        style={{ animationDelay: "1.9s" }}
      >
        Let's begin
      </button>
    </section>
  );
}

function Reasons({ duck }) {
  const [flipped, setFlipped] = useState({});
  const [ready, setReady] = useState({}); // which video has started playing
  const videos = useRef([]);

  const stopAll = () => {
    videos.current.forEach((v) => {
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    });
    duck(false);
  };
  useEffect(() => stopAll, []); // stop everything when leaving this page

  const flip = (i) => {
    const opening = !flipped[i];
    stopAll();
    setFlipped({ [i]: opening }); // opening one card closes all the others
    setReady({});
    if (!opening) return;
    const v = videos.current[i];
    if (!v) return;
    duck(true); // main track goes silent while the video plays with its own sound
    v.play().catch(() => duck(false)); // played inside the tap so the browser allows sound
  };

  return (
    <section className="mx-auto max-w-4xl px-6 py-12">
      <h2 className="font-script text-5xl text-rose-50 pb-4 sm:text-6xl">
        Everything About You Is Special
      </h2>
      <p className="font-nav mt-2 text-xl text-rose-100 sm:text-2xl">
        Tap each card and discover a little moment that makes me smile☺️
      </p>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {REASONS.map((r, i) => (
          <button
            key={i}
            onClick={() => flip(i)}
            className="card-wrap mx-auto h-40 w-full max-w-sm sm:h-44"
            aria-label={`Reason: ${r.front}`}
          >
            <div
              className={`card-inner relative h-full w-full ${flipped[i] ? "flipped" : ""}`}
            >
              <div className="face absolute inset-0 flex items-center justify-center rounded-2xl bg-rose-300 p-4 font-display text-2xl text-[#6b2145]">
                {r.front}
              </div>
              <div className="face back absolute inset-0 overflow-hidden rounded-2xl bg-[#3a1450] ring-1 ring-amber-300/60">
                <video
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  src={r.video}
                  loop
                  playsInline
                  preload="metadata"
                  onPlaying={() => setReady((p) => ({ ...p, [i]: true }))}
                  onError={() => {
                    setReady((p) => ({ ...p, [i]: true }));
                    duck(false);
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {flipped[i] && !ready[i] && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#3a1450] to-[#6b2145]">
                    <div className="shimmer absolute inset-0" />
                    <span className="beat relative text-5xl">💗</span>
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function Letter() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= LETTER_TOTAL) return;
    const t = setTimeout(() => setN(Math.min(LETTER_TOTAL, n + 2)), 24);
    return () => clearTimeout(t);
  }, [n]);
  let left = n,
    last = 0;
  const shown = LETTER_PARTS.map((p, i) => {
    const take = Math.min(left, p.units.length);
    left -= take;
    if (take > 0) last = i;
    return take;
  });
  return (
    <section className="mx-auto max-w-2xl px-6 py-12">
      <h2 className="font-script text-5xl text-rose-50 sm:text-6xl">
        A letter for you
      </h2>
      <div
        className="mt-8 rounded-3xl p-5 shadow-2xl sm:p-8"
        style={{
          background:
            "linear-gradient(160deg,#ffe9f0 0%,#ffd3df 45%,#f8a9c2 100%)",
        }}
      >
        <div className="min-h-[16rem] leading-relaxed text-[#6b2145]">
          {LETTER_PARTS.map(
            (p, i) =>
              shown[i] > 0 && (
                <span key={i} className={`block whitespace-pre-wrap ${p.cls}`}>
                  {p.units.slice(0, shown[i]).join("")}
                  {i === last && n < LETTER_TOTAL && (
                    <span className="blink">|</span>
                  )}
                </span>
              ),
          )}
        </div>
      </div>
      {n < LETTER_TOTAL && (
        <button
          onClick={() => setN(LETTER_TOTAL)}
          className="font-nav mt-4 text-xl text-rose-200 underline sm:text-2xl"
        >
          Show the whole letter
        </button>
      )}
    </section>
  );
}

/* ───────── Blossom: tap the flower and the screen fills with blooms ───────── */
const BLOOM_COLORS = [
  "#f472b6",
  "#fb7185",
  "#e11d48",
  "#f97316",
  "#8b5cf6",
  "#a78bfa",
  "#fff7fb",
  "#60a5fa",
  "#3b82f6",
  "#6ee7b7",
];
const ring = (n, off = 0) =>
  Array.from({ length: n }, (_, i) => (i * 360) / n + off);

function Blossom({ onCovered, onDone }) {
  const [flowers, setFlowers] = useState([]);
  const [started, setStarted] = useState(false);
  const [fading, setFading] = useState(false);
  const queue = useRef(null);
  const nextId = useRef(0);
  const finished = useRef(false);
  const timers = useRef([]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  // a shuffled grid of spots, so flowers spread out and eventually cover everything
  const buildQueue = (W, H, vmin) => {
    const cell = 17 * vmin;
    const cols = Math.ceil(W / cell),
      rows = Math.ceil(H / cell);
    const spots = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        spots.push({
          x: (c + 0.5 + rand(-0.25, 0.25)) * (W / cols),
          y: (r + 0.5 + rand(-0.25, 0.25)) * (H / rows),
        });
    return spots.sort(() => Math.random() - 0.5);
  };

  const spawn = (px, py) => {
    const W = window.innerWidth,
      H = window.innerHeight,
      vmin = Math.min(W, H) / 100;
    if (!queue.current) queue.current = buildQueue(W, H, vmin);
    const make = (x0, y0, delay) => {
      const size = rand(14, 30); // in vmin, so it scales with the screen
      const half = (size * vmin) / 2;
      return {
        id: nextId.current++,
        delay,
        size,
        rot: rand(-35, 35),
        color: BLOOM_COLORS[Math.floor(Math.random() * BLOOM_COLORS.length)],
        left: (clamp(x0, half, W - half) / W) * 100, // clamped: never leaves the screen
        top: (clamp(y0, half, H - half) / H) * 100,
      };
    };
    // one tap: every spot fills in, popping up one after another across the whole screen
    const batch = [make(px, py, 0)];
    let i = 1;
    while (queue.current.length) {
      const c = queue.current.pop();
      batch.push(make(c.x, c.y, i++ * 30));
    }
    setFlowers(batch);
    finished.current = true;
    const covered = i * 30 + 900 + 1000; // last flower finishes blooming, short pause
    timers.current.push(
      setTimeout(() => {
        setFading(true);
        onCovered();
      }, covered), // reveal the message underneath as the flowers fade
      setTimeout(onDone, covered + 900),
    );
  };

  const start = (e) => {
    e.stopPropagation();
    if (started) return;
    setStarted(true);
    spawn(e.clientX, e.clientY);
  };
  const tap = (e) => e.stopPropagation(); // the first tap already fills the screen

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] overflow-hidden transition-opacity duration-700 ${fading ? "opacity-0" : "opacity-100"}`}
      style={{
        background:
          "linear-gradient(160deg,#ffe9f0 0%,#ffd3df 45%,#f8a9c2 100%)",
        touchAction: "none",
      }}
      onPointerDown={tap}
      onClick={(e) => e.stopPropagation()}
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <radialGradient id="bShadow">
            <stop offset="0" stopColor="#000" stopOpacity=".3" />
            <stop offset=".7" stopColor="#000" stopOpacity=".16" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          {/* layered flower: outer petals, a lighter middle ring, a small inner ring, then the centre */}
          <g id="bFlower">
            <circle cy="4" r="50" fill="url(#bShadow)" />
            {ring(8).map((a) => (
              <ellipse
                key={"a" + a}
                cy="-30"
                rx="15"
                ry="22"
                transform={`rotate(${a})`}
                fill="currentColor"
                stroke="rgba(0,0,0,.14)"
                strokeWidth=".8"
              />
            ))}
            {ring(8, 22.5).map((a) => (
              <g key={"b" + a} transform={`rotate(${a})`}>
                <ellipse cy="-22" rx="12" ry="17" fill="currentColor" />
                <ellipse
                  cy="-22"
                  rx="12"
                  ry="17"
                  fill="#fff"
                  opacity=".3"
                  stroke="rgba(0,0,0,.1)"
                  strokeWidth=".8"
                />
              </g>
            ))}
            {ring(6, 10).map((a) => (
              <g key={"c" + a} transform={`rotate(${a})`}>
                <ellipse cy="-13" rx="9" ry="12" fill="currentColor" />
                <ellipse
                  cy="-13"
                  rx="9"
                  ry="12"
                  fill="#000"
                  opacity=".08"
                  stroke="rgba(0,0,0,.1)"
                  strokeWidth=".8"
                />
              </g>
            ))}
            <circle r="8" fill="#fde68a" />
            <circle r="4" fill="#f59e0b" />
          </g>
        </defs>
      </svg>

      {!started && (
        <p
          className="font-script pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center text-5xl sm:text-7xl"
          style={{ color: "#8a3358" }}
        >
          Touch the blossom
        </p>
      )}

      {flowers.map((f) => (
        <div
          key={f.id}
          className="absolute"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: `${f.size}vmin`,
            height: `${f.size}vmin`,
            transform: "translate(-50%,-50%)",
          }}
        >
          <div
            className="bloom h-full w-full"
            style={{
              color: f.color,
              "--r": `${f.rot}deg`,
              animationDelay: `${f.delay}ms`,
            }}
          >
            <svg
              viewBox="-52 -52 104 104"
              className="block h-full w-full"
              aria-hidden="true"
            >
              <use href="#bFlower" />
            </svg>
          </div>
        </div>
      ))}

      <button
        onPointerDown={start}
        aria-label="Touch the blossom"
        className={`absolute flex h-20 w-20 items-center justify-center ${started ? "pointer-events-none" : ""}`}
        style={{ top: "max(12px, env(safe-area-inset-top))", right: 12 }}
      >
        <span
          className={`block h-14 w-14 ${started ? "blossom-out" : "blossom-idle"}`}
          style={{
            color: "#f9a8c9",
            filter: "drop-shadow(0 4px 8px rgba(190,60,110,.35))",
          }}
        >
          <svg
            viewBox="-52 -52 104 104"
            className="block h-full w-full"
            aria-hidden="true"
          >
            <use href="#bFlower" />
          </svg>
        </span>
      </button>
    </div>,
    document.body,
  );
}

const LOVE_EMOJIS = [
  "💗",
  "🥹",
  "🎀",
  "🦋",
  "💕",
  "😚",
  "🧿",
  "❤️",
  "🫶",
  "💗",
  "🦋",
  "🥹",
  "💝",
  "😘",
  "💓",
  "🧸",
  "⭐",
  "💞",
  "🥹",
  "😍",
  "❣️",
  "💗",
  "🫂",
];

// Builds the text one letter at a time, one line per step (spaces join the next letter)
function LoveLines({ text, startDelay = 1800, onDone }) {
  const chars = [...text];
  const lines = [];
  chars.forEach((c, i) => {
    if (c !== " ") lines.push(chars.slice(0, i + 1).join(""));
  });
  // one unit per letter; each line ends with its emoji (one unit) and then a line break
  const units = [];
  lines.forEach((line, li) => {
    [...line].forEach((c) => units.push(c));
    units.push(
      " " +
        (li === lines.length - 1 ? "💍" : LOVE_EMOJIS[li % LOVE_EMOJIS.length]),
    );
    if (li < lines.length - 1) units.push("\n");
  });
  const [n, setN] = useState(0);
  const end = useRef(null);

  useEffect(() => {
    if (n >= units.length) return;
    const last = units[n - 1] || "";
    const wait = n === 0 ? startDelay : last.startsWith(" ") ? 70 : 20; // small pause after each emoji
    const t = setTimeout(() => setN(n + 1), wait);
    return () => clearTimeout(t);
  }, [n]);
  useEffect(() => {
    if (n > 0 && n >= units.length) onDone?.();
  }, [n]);
  useEffect(() => {
    if (units[n - 1] === "\n")
      end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [n]);

  return (
    <>
      {n > 0 && (
        <div
          className="pop font-nav mx-auto mt-10 w-full max-w-lg rounded-3xl px-4 py-4 text-left text-2xl shadow-2xl sm:px-6 sm:py-5 sm:text-3xl"
          style={{
            background:
              "linear-gradient(160deg,#ffe9f0 0%,#ffd3df 45%,#f8a9c2 100%)",
            color: "#8a3358",
          }}
        >
          <p className="whitespace-pre-wrap">
            {units.slice(0, n).join("")}
            {n < units.length && <span className="blink">|</span>}
          </p>
        </div>
      )}
      <div ref={end} className="h-6" />
    </>
  );
}

function Surprise({ burst, onRestart }) {
  const [yes, setYes] = useState(false);
  // the cheeky "No" button: it runs away all over the screen, shrinks, and finally gives up
  const [tries, setTries] = useState(0);
  const [pos, setPos] = useState(null);   // null = still sitting next to "Yes"
  const [tilt, setTilt] = useState(0);
  const noRef = useRef(null);
  const noSize = useRef({ w: 90, h: 48, holderW: 90 }); // w: widest the button can ever be, holderW: its width at the start
  const ghostRef = useRef(null);
  const lastPos = useRef(null);
  const lastDodge = useRef(0);
  const GIVE_UP = 9;
  const giveUp = tries >= GIVE_UP;
  const NO_LINES = ["No", "Are you sure? 🥺", "Think again Cutie😏", "Wrong button! 🤧", "Too slow 😜", "Nice try cutie😂", "Error 404: “No” not found", "Cutie please? 🥹", "Okay okay…"];
  const CAPTIONS = ["Choose wisely 😉", "The No button is feeling shy 🙈", "It really doesn't want to be caught 😂", "Maybe try the other one 👉",
    "It's getting dizzy 🥴", "Still trying? I admire the effort 😌", "The Yes button is getting bigger… 👀", "The No button has left the chat 🏃", "Fine, it gave up. Your move 💖"];

  const GAP = 20; // the button always keeps this much space from the screen edges
  const budget = () => { // the biggest box the No button can ever fill: longest text + a little room for the tilt
    const w = (ghostRef.current ? ghostRef.current.offsetWidth : 160) + 12;
    const h = (noRef.current ? noRef.current.offsetHeight : 56) + 36;
    return { w: Math.min(w, window.innerWidth - GAP * 2), h };
  };
  const spot = () => { // a new place for that box: on screen, away from the last spot, and never on top of anything marked data-avoid
    const W = window.innerWidth, H = window.innerHeight, { w, h } = budget();
    const rects = [...document.querySelectorAll("[data-avoid]")].map((el) => el.getBoundingClientRect());
    const free = (x, y) => !rects.some((r) => x < r.right + 14 && x + w > r.left - 14 && y < r.bottom + 14 && y + h > r.top - 14);
    const pick = () => ({ x: GAP + Math.random() * Math.max(0, W - GAP * 2 - w), y: GAP + Math.random() * Math.max(0, H - GAP * 2 - h) });
    for (let i = 0; i < 80; i++) {
      const c = pick(), l = lastPos.current;
      if (free(c.x, c.y) && (!l || Math.hypot(c.x - l.x, c.y - l.y) > 120)) return c;
    }
    for (let i = 0; i < 80; i++) { const c = pick(); if (free(c.x, c.y)) return c; }
    return { x: GAP, y: H - GAP - h }; // nothing free (very small screen): bottom-left corner
  };
  const toPct = (x, y) => { // pixel corner -> percent position inside the see-through overlay (see the style further down)
    const W = window.innerWidth, H = window.innerHeight, { w, h } = budget();
    const pct = (v, total) => Math.max(0, Math.min(100, (v / Math.max(1, total)) * 100));
    return { px: pct(x - GAP, W - GAP * 2 - w), py: pct(y - GAP, H - GAP * 2 - h) };
  };
  const dodge = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const now = Date.now();
    if (giveUp || now - lastDodge.current < 250) return; // touch fires several events at once
    lastDodge.current = now;
    let from = lastPos.current;
    if (pos === null && noRef.current) { // first jump: start exactly where the button sits now
      const el = noRef.current, r = el.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight;
      noSize.current = { w: el.offsetWidth, h: el.offsetHeight, holderW: el.offsetWidth };
      from = { x: r.left, y: r.top };
      const pct = (v, total) => Math.max(0, Math.min(100, (v / Math.max(1, total)) * 100));
      setPos({ px: pct(r.left - GAP, W - GAP * 2 - el.offsetWidth), py: pct(r.top - GAP, H - GAP * 2 - el.offsetHeight) });
    }
    const to = spot();
    if (from) burst(from.x + 40, from.y + 28, ["", "", "", "", ""], 3);
    lastPos.current = to;
    setTilt((Math.random() - 0.5) * 12);
    setTries((t) => t + 1);
    const target = toPct(to.x, to.y);
    if (pos === null) requestAnimationFrame(() => requestAnimationFrame(() => setPos(target)));
    else setPos(target);
  };
  useEffect(() => { if (giveUp) setPos(null); }, [giveUp]); // it gives up and comes back next to "Yes"
  useEffect(() => { // it never sits still for long
    if (pos === null || giveUp) return;
    const id = setInterval(() => { const to = spot(); lastPos.current = to; setTilt((Math.random() - 0.5) * 12); setPos(toPct(to.x, to.y)); }, 1700);
    return () => clearInterval(id);
  }, [pos === null, giveUp]);
  useEffect(() => { // turning the phone or resizing the window: find a fresh safe place
    if (pos === null) return;
    const onResize = () => { const to = spot(); lastPos.current = to; setPos(toPct(to.x, to.y)); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pos === null]);
  const [bloom, setBloom] = useState(false);
  const [typed, setTyped] = useState(false); // love message finished typing
  const again = useRef(null);
  useEffect(() => { if (typed) again.current?.scrollIntoView({ behavior: "smooth", block: "center" }); }, [typed]);
  const accept = () => setBloom(true); // first the blossom scene, then the birthday message
  const reveal = () => {
    setYes(true); // the message sits under the flowers and shows as they fade
  };
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
      {bloom && <Blossom onCovered={reveal} onDone={() => setBloom(false)} />}
      {bloom && !yes ? null : !yes ? (
        <>
          <h2 data-avoid className="font-script text-5xl text-rose-50 sm:text-7xl">One last question, <HerName /></h2>
          <p data-avoid className="font-script mt-4 text-4xl text-amber-300 sm:text-5xl">Will you keep being mine?</p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            <span data-avoid className="inline-block" style={{ transform: `scale(${Math.min(1 + tries * 0.08, 1.6)})`, transition: "transform .45s cubic-bezier(.34,1.56,.64,1)" }}>
              <button onClick={accept}
                className="yes-btn rounded-full px-9 py-3 text-xl font-bold text-[#1c0826]"
                style={{ background: "linear-gradient(135deg,#ffd166,#ff8fb1)" }}>
                Yes 💖
              </button>
            </span>
            {pos !== null && <span aria-hidden="true" className="inline-block" style={{ width: noSize.current.holderW, height: noSize.current.h }} />}
            <button ref={ghostRef} aria-hidden="true" tabIndex={-1} disabled
              className="font-nav pointer-events-none invisible absolute whitespace-nowrap rounded-full border px-6 py-3 text-xl">
              {[...NO_LINES, "Okay… YES 😭"].reduce((a, b) => (b.length > a.length ? b : a))}
            </button>
            {(() => {
              const small = Math.max(0.7, 1 - tries * 0.04);
              const noProps = {
                ref: noRef, onPointerEnter: dodge, onPointerDown: giveUp ? undefined : dodge, onClick: giveUp ? accept : dodge,
              };
              const label = giveUp ? "Okay… YES 😭" : NO_LINES[Math.min(tries, NO_LINES.length - 1)];
              const look = "font-nav whitespace-nowrap rounded-full border border-rose-300/70 bg-white/10 px-6 py-3 text-xl text-rose-100 shadow-lg backdrop-blur-sm";
              return pos === null ? (
                <button {...noProps} className={`${look} ${giveUp ? "pop" : ""}`} style={{ transform: `scale(${giveUp ? 1 : small})` }}>{label}</button>
              ) : (
                // percent placement + translate(-same%) keeps the button inside this layer, whatever its width
                <div className="pointer-events-none fixed z-[60]" style={{ inset: GAP }}>
                  <button {...noProps} className={`${look} pointer-events-auto absolute`}
                    style={{ left: `${pos.px}%`, top: `${pos.py}%`, maxWidth: `calc(100vw - ${GAP * 2}px)`,
                      transform: `translate(-${pos.px}%, -${pos.py}%) scale(${small}) rotate(${tilt}deg)`,
                      transition: "left .45s cubic-bezier(.34,1.56,.64,1), top .45s cubic-bezier(.34,1.56,.64,1), transform .45s ease" }}>
                    {label}
                  </button>
                </div>
              );
            })()}
          </div>
          <p key={tries} data-avoid className="font-nav rise mt-6 min-h-[2rem] text-xl text-rose-200 sm:text-2xl">{CAPTIONS[Math.min(tries, CAPTIONS.length - 1)]}</p>
        </>
      ) : (
        <div className="py-8">
          <p className="pop text-6xl">💖</p>
          <h2 className="rise font-script mt-4 text-6xl leading-tight sm:text-8xl" style={{ animationDelay: "0.3s", color: "#ffe4ec" }}>Again {OCCASION} My Love!</h2>
          <p className="rise font-nav mt-4 text-3xl sm:text-4xl" style={{ animationDelay: "0.8s", color: "#ffe4ec" }}>Every version of me will always choose you.</p>
          <p className="rise font-display mt-2 text-3xl sm:text-4xl" style={{ animationDelay: "1.3s", color: "#fcd34d" }}>Yours, {ME}</p>
          <LoveLines text={LOVE_LINE} onDone={() => setTyped(true)} />
          {typed && (
            <button ref={again} onClick={onRestart}
              className="rise mb-16 mt-6 rounded-full bg-amber-300 px-8 py-3 text-xl font-semibold text-[#1c0826] transition hover:scale-105 active:scale-95">
              ↺ Start again
            </button>
          )}
        </div>
      )}
    </section>
  );
}


// Built-in "Happy Birthday" melody (fallback when there is no mp3)
const MELODY = [
  [392, 0.75],
  [392, 0.25],
  [440, 1],
  [392, 1],
  [523, 1],
  [494, 2],
  [392, 0.75],
  [392, 0.25],
  [440, 1],
  [392, 1],
  [587, 1],
  [523, 2],
  [392, 0.75],
  [392, 0.25],
  [784, 1],
  [659, 1],
  [523, 1],
  [494, 1],
  [440, 1],
  [698, 0.75],
  [698, 0.25],
  [659, 1],
  [523, 1],
  [587, 1],
  [523, 2],
];
function playMelody(onDone, delay = 0.1) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) {
    onDone();
    return { stop() {} };
  }
  const ctx = new AC();
  const beat = 0.55;
  if (ctx.state === "suspended") ctx.resume();
  let t = ctx.currentTime + delay;
  MELODY.forEach(([f, b]) => {
    const o = ctx.createOscillator(),
      g = ctx.createGain(),
      d = b * beat;
    o.type = "triangle";
    o.frequency.value = f;
    o.connect(g);
    g.connect(ctx.destination);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.25, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t + d * 0.95);
    o.start(t);
    o.stop(t + d);
    t += d;
  });
  const timer = setTimeout(
    () => {
      ctx.close().catch(() => {});
      onDone();
    },
    (t - ctx.currentTime) * 1000,
  );
  return {
    stop() {
      clearTimeout(timer);
      ctx.close().catch(() => {});
    },
  };
}

let popCtx = null;
// A balloon pop is four things at once: a sharp crack, the rubber snapping, a thump of air, and bits of rubber falling.
// Put a real recording at public/sounds/pop.mp3 (and set POP_FILE) if you ever want the real thing.
const POP_FILE = "";
function playPop() {
  if (POP_FILE) {
    const a = new Audio(POP_FILE);
    a.play().catch(() => {});
    return;
  }
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    popCtx = popCtx || new AC();
    const ctx = popCtx;
    if (ctx.state === "suspended") ctx.resume();
    const t = ctx.currentTime,
      r = Math.random();
    const out = ctx.createDynamicsCompressor(); // keeps the loud crack from distorting
    out.threshold.value = -12;
    out.ratio.value = 6;
    out.connect(ctx.destination);
    const noise = (dur, shape) => {
      const n = Math.floor(ctx.sampleRate * dur),
        buf = ctx.createBuffer(1, n, ctx.sampleRate),
        d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * shape(i / n);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      return src;
    };
    const chain = (src, type, freq, q, gain, when = t) => {
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      const g = ctx.createGain();
      g.gain.value = gain;
      src.connect(f);
      f.connect(g);
      g.connect(out);
      src.start(when);
      return f;
    };
    chain(
      noise(0.03, (x) => Math.pow(1 - x, 4)),
      "highpass",
      1500,
      0.7,
      1.5,
    ); // 1) the crack
    const snap = chain(
      noise(0.13, (x) => Math.pow(1 - x, 2.2)),
      "bandpass",
      3400 + r * 1200,
      1.2,
      1.0,
    ); // 2) rubber snap
    snap.frequency.setValueAtTime(3400 + r * 1200, t);
    snap.frequency.exponentialRampToValueAtTime(700, t + 0.11);
    const o = ctx.createOscillator(),
      og = ctx.createGain(); // 3) thump of air
    o.type = "sine";
    o.frequency.setValueAtTime(170 + r * 40, t);
    o.frequency.exponentialRampToValueAtTime(48, t + 0.1);
    og.gain.setValueAtTime(0.6, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    o.connect(og);
    og.connect(out);
    o.start(t);
    o.stop(t + 0.13);
    for (let k = 0; k < 3; k++) {
      // 4) rubber bits falling
      chain(
        noise(0.014, (x) => 1 - x),
        "bandpass",
        2500 + Math.random() * 2500,
        2,
        0.3,
        t + 0.05 + k * 0.035 + Math.random() * 0.02,
      );
    }
  } catch (e) {
    /* no sound, no problem */
  }
}

const BALLOONS = [
  { x: 12, c: "#fb7185", d: 0.0, t: 5 },
  { x: 27, c: "#fcd34d", d: 0.2, t: 6 },
  { x: 42, c: "#a78bfa", d: 0.4, t: 5.5 },
  { x: 57, c: "#34d399", d: 0.1, t: 6.5 },
  { x: 72, c: "#f472b6", d: 0.3, t: 5 },
  { x: 87, c: "#60a5fa", d: 0.5, t: 6 },
];

// ───── Cake: a real 3D scene (three.js, loaded from a CDN only when this page opens) ─────
const THREE_URL =
  "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
let threePromise = null; // started while she is still on the password screen, so it is ready by the Celebrate page
const loadThree = () => {
  threePromise =
    threePromise ||
    import(/* @vite-ignore */ THREE_URL).catch((e) => {
      threePromise = null;
      throw e;
    });
  return threePromise;
};

async function mountCake3D(THREE, host, propsRef, onReady) {
  const { MathUtils } = THREE;
  const R = 1,
    H = 0.9,
    BASE = 0.07,
    TAU = Math.PI * 2; // cake radius, height, board thickness
  const CUT_A = MathUtils.degToRad(150),
    CUT_B = MathUtils.degToRad(195); // the wedge that is cut out (front-left)
  const SLICE_TURN = MathUtils.degToRad(22.5); // how far the slice is turned on its plate
  const SLICE_AT = new THREE.Vector3(-1.52, -0.02, 0.1); // where the slice's pointed end rests
  const PLATE_AT = new THREE.Vector3(-1.95, 0, 0.35);
  const SPONGE = "#a46b39",
    JAM = "#4a1626",
    CREAM = "#f1e4d3",
    FILL = "#efe0cf";
  const breathe = () => new Promise((r) => setTimeout(r, 16)); // lets the browser draw a frame between heavy steps

  // ── renderer, camera, light ──
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1.55, 0.1, 60);
  const target = new THREE.Vector3(-0.29, 0.55, 0);

  // a little studio for the reflections (soft boxes), baked into an environment map
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.add(
    new THREE.Mesh(
      new THREE.BoxGeometry(12, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x3a2745, side: THREE.BackSide }),
    ),
  );
  const softbox = (w, h, x, y, z, k) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(k, k, k),
        side: THREE.DoubleSide,
      }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  };
  softbox(5, 5, 0, 5.5, 0, 8);
  softbox(3, 5, -5.5, 2.5, 2, 6);
  softbox(4, 3, 4, 2, -4, 3);
  let envRT = null; // the reflections are made just after the first picture is on screen

  scene.add(new THREE.HemisphereLight(0xfff2e6, 0x2a1535, 0.55));
  const key = new THREE.DirectionalLight(0xfff0e0, 2.6); // main light: from the left, so shadows fall to the right
  key.position.set(-4.5, 6.5, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, {
    left: -5,
    right: 5,
    top: 5,
    bottom: -5,
    near: 1,
    far: 20,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xb8c8ff, 0.6);
  fill.position.set(5, 2, 3);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffd9f0, 1.2);
  rim.position.set(0, 3, -6);
  scene.add(rim);
  await breathe();

  // ── small canvas helpers for textures ──
  const mkCanvas = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return [c, c.getContext("2d")];
  };
  const colorTex = (c) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  };
  const noiseTex = (w, h, grooves) => {
    // frosting texture: fine grain, plus thin rings around the cake
    const [c, g] = mkCanvas(w, h),
      img = g.createImageData(w, h),
      d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      d[i] = d[i + 1] = d[i + 2] = 112 + ((Math.random() * 46) | 0);
      d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    if (grooves) {
      g.fillStyle = "#2c2c2c";
      grooves.forEach((y) => g.fillRect(0, y * h - 1, w, 2));
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };

  // ── materials ──
  const sheen = {
    sheen: 0.6,
    sheenRoughness: 0.5,
    sheenColor: new THREE.Color(0xfff4ec),
  };
  const frostSide = new THREE.MeshPhysicalMaterial({
    color: 0xf2e7da,
    roughness: 0.58,
    envMapIntensity: 0.55,
    bumpMap: noiseTex(512, 128, [0.3, 0.52, 0.74]),
    bumpScale: 2,
    ...sheen,
  });
  const frostTop = new THREE.MeshPhysicalMaterial({
    color: 0xf4eadd,
    roughness: 0.52,
    envMapIntensity: 0.6,
    bumpMap: noiseTex(256, 256),
    bumpScale: 1.2,
    ...sheen,
  });
  const dollopMat = new THREE.MeshPhysicalMaterial({
    color: 0xf6ecdf,
    roughness: 0.5,
    envMapIntensity: 0.6,
    ...sheen,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xc58a43,
    metalness: 0.75,
    roughness: 0.32,
    envMapIntensity: 1.3,
  });

  // flat cut face with the cake layers painted on it (u: centre -> rim, v: bottom -> top)
  const faceTex = (() => {
    const [c, g] = mkCanvas(1024, 512);
    const bands = [
      [0, 0.075, CREAM],
      [0.075, 0.3, SPONGE],
      [0.3, 0.335, FILL],
      [0.335, 0.385, JAM],
      [0.385, 0.42, FILL],
      [0.42, 0.66, SPONGE],
      [0.66, 0.695, FILL],
      [0.695, 0.745, JAM],
      [0.745, 0.78, FILL],
      [0.78, 0.945, SPONGE],
      [0.945, 1, CREAM],
    ];
    bands.forEach(([a, b, col]) => {
      g.fillStyle = col;
      g.fillRect(0, a * 512, 1024, (b - a) * 512 + 1);
    });
    for (let i = 0; i < 3500; i++) {
      // crumbs
      const y = Math.random() * 512,
        band = bands.find(([a, b]) => y / 512 >= a && y / 512 < b);
      if (!band || band[2] !== SPONGE) continue;
      g.fillStyle =
        Math.random() < 0.5 ? "rgba(70,35,15,.35)" : "rgba(230,175,110,.30)";
      g.fillRect(
        Math.random() * 1024,
        y,
        2 + Math.random() * 3,
        2 + Math.random() * 2,
      );
    }
    g.fillStyle = CREAM;
    g.fillRect(1024 * 0.945, 0, 1024 * 0.055, 512); // the outer frosting edge
    const shade = g.createLinearGradient(0, 0, 256, 0);
    shade.addColorStop(0, "rgba(0,0,0,.28)");
    shade.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = shade;
    g.fillRect(0, 0, 256, 512);
    return colorTex(c);
  })();
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTex,
    roughness: 0.8,
    envMapIntensity: 0.3,
    side: THREE.DoubleSide,
  });
  await breathe();

  // ── building blocks ──
  const body = (start, len) => {
    // a round cake (or a wedge of one)
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(R, R, H, 160, 1, false, start, len),
      [frostSide, frostTop, frostSide],
    );
    m.position.y = BASE + H / 2;
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };
  const face = (t, sign) => {
    // flat cut face standing on the radial line at angle t; sign says which way it faces
    const cx = Math.cos(t),
      cz = Math.sin(t),
      y0 = BASE,
      y1 = BASE + H;
    const v = [0, y0, 0, cx * R, y0, cz * R, cx * R, y1, cz * R, 0, y1, 0];
    const n = new THREE.Vector3(-Math.sin(t) * sign, 0, Math.cos(t) * sign);
    const e1 = new THREE.Vector3(cx * R, 0, cz * R),
      e2 = new THREE.Vector3(0, H, 0);
    const flip = e1.clone().cross(e2).dot(n) < 0;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    g.setAttribute(
      "normal",
      new THREE.Float32BufferAttribute(
        [n.x, n.y, n.z, n.x, n.y, n.z, n.x, n.y, n.z, n.x, n.y, n.z],
        3,
      ),
    );
    g.setAttribute(
      "uv",
      new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2),
    );
    g.setIndex(flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]);
    const m = new THREE.Mesh(g, faceMat);
    m.receiveShadow = true;
    return m;
  };
  const dollopGeo = (() => {
    // piped cream: a swirled teardrop with a ridged surface
    const prof = [
      [0, 0],
      [0.95, 0.02],
      [1.1, 0.28],
      [1.05, 0.55],
      [0.8, 0.85],
      [0.5, 1.15],
      [0.22, 1.45],
      [0, 1.62],
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const g = new THREE.LatheGeometry(prof, 28),
      pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        z = pos.getZ(i),
        k = 1 + 0.07 * Math.cos(Math.atan2(z, x) * 9);
      pos.setX(i, x * k);
      pos.setZ(i, z * k);
    }
    g.computeVertexNormals();
    return g;
  })();
  const arcItems = (from, to, count, radius, y, s, sy) =>
    Array.from({ length: count }, (_, i) => {
      const t = from + ((to - from) * (i + 0.5)) / count;
      return {
        x: Math.cos(t) * radius,
        y,
        z: Math.sin(t) * radius,
        rot: i * 1.7,
        s,
        sy,
      };
    });
  const dollops = (items) => {
    const mesh = new THREE.InstancedMesh(dollopGeo, dollopMat, items.length),
      d = new THREE.Object3D();
    items.forEach((it, i) => {
      d.position.set(it.x, it.y, it.z);
      d.rotation.set(0, it.rot, 0);
      d.scale.set(it.s, it.sy, it.s);
      d.updateMatrix();
      mesh.setMatrixAt(i, d.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };
  const topY = BASE + H - 0.02,
    baseY = BASE + 0.02;
  const wedge = CUT_B - CUT_A,
    restLen = TAU - wedge;

  // whole cake
  const whole = new THREE.Group();
  whole.add(
    body(0, TAU),
    dollops(arcItems(0, TAU, 44, R - 0.03, topY, 0.092, 0.075)),
    dollops(arcItems(0, TAU, 76, R + 0.012, baseY, 0.062, 0.05)),
  );
  const decal = (() => {
    // writing on top (redrawn once the cursive font is ready, without making anyone wait)
    const [c, g] = mkCanvas(1024, 1024);
    const draw = () => {
      g.clearRect(0, 0, 1024, 1024);
      g.textAlign = "center";
      g.fillStyle = "rgba(168,69,107,.95)";
      g.font = '700 130px "Dancing Script", cursive';
      g.fillText("Happy Birthday", 512, 560);
      g.font = '700 170px "Dancing Script", cursive';
      g.fillText(HER + " ♥", 512, 740);
    };
    draw();
    const map = colorTex(c);
    if (document.fonts)
      document.fonts
        .load('700 100px "Dancing Script"')
        .then(() => {
          draw();
          map.needsUpdate = true;
        })
        .catch(() => {});
    const m = new THREE.Mesh(
      new THREE.CircleGeometry(R * 0.8, 64),
      new THREE.MeshBasicMaterial({
        map,
        transparent: true,
        depthWrite: false,
      }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = BASE + H + 0.004;
    return m;
  })();
  whole.add(decal);

  // cake with the wedge missing
  const cutG = new THREE.Group();
  cutG.add(
    body(Math.PI / 2 - CUT_A, restLen),
    face(CUT_A, 1),
    face(CUT_B, -1),
    dollops(
      arcItems(
        CUT_B + 0.06,
        CUT_A + TAU - 0.06,
        38,
        R - 0.03,
        topY,
        0.092,
        0.075,
      ),
    ),
    dollops(
      arcItems(
        CUT_B + 0.03,
        CUT_A + TAU - 0.03,
        64,
        R + 0.012,
        baseY,
        0.062,
        0.05,
      ),
    ),
  );
  cutG.visible = false;

  // the slice (same layers, same frosting)
  const sliceG = new THREE.Group();
  sliceG.add(
    body(Math.PI / 2 - CUT_B, wedge),
    face(CUT_A, -1),
    face(CUT_B, 1),
    dollops(
      arcItems(CUT_A + 0.05, CUT_B - 0.05, 4, R - 0.03, topY, 0.092, 0.075),
    ),
    dollops(
      arcItems(CUT_A + 0.03, CUT_B - 0.03, 6, R + 0.012, baseY, 0.062, 0.05),
    ),
  );
  sliceG.visible = false;

  // golden board
  const board = new THREE.Mesh(
    new THREE.CylinderGeometry(1.42, 1.42, BASE, 128),
    goldMat,
  );
  board.position.y = BASE / 2;
  board.receiveShadow = true;
  board.castShadow = true;
  const boardTop = new THREE.Mesh(
    new THREE.CylinderGeometry(1.36, 1.36, 0.012, 128),
    new THREE.MeshStandardMaterial({
      color: 0xe2ab6a,
      metalness: 0.7,
      roughness: 0.28,
      envMapIntensity: 1.3,
    }),
  );
  boardTop.position.y = BASE + 0.003;
  boardTop.receiveShadow = true;

  // candle with a gold twist and a flame
  const candleG = new THREE.Group();
  const stripe = (() => {
    const [c, g] = mkCanvas(64, 256);
    g.fillStyle = "#fff1c9";
    g.fillRect(0, 0, 64, 256);
    g.fillStyle = "#d9a441";
    for (let i = -2; i < 10; i++) {
      g.beginPath();
      g.moveTo(0, i * 32);
      g.lineTo(64, i * 32 + 32);
      g.lineTo(64, i * 32 + 48);
      g.lineTo(0, i * 32 + 16);
      g.closePath();
      g.fill();
    }
    const t = colorTex(c);
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.set(2, 1);
    return t;
  })();
  const candle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.038, 0.6, 24),
    new THREE.MeshStandardMaterial({
      map: stripe,
      roughness: 0.4,
      metalness: 0.3,
      envMapIntensity: 0.8,
    }),
  );
  candle.position.y = 0.3;
  candle.castShadow = true;
  const wick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.006, 0.07, 8),
    new THREE.MeshStandardMaterial({ color: 0x2b2b2b }),
  );
  wick.position.y = 0.635;
  const flameG = new THREE.Group();
  flameG.position.y = 0.67;
  const flameShape = (sc, color) =>
    new THREE.Mesh(
      new THREE.LatheGeometry(
        [
          [0, 0],
          [0.03, 0.02],
          [0.045, 0.07],
          [0.035, 0.13],
          [0.015, 0.19],
          [0, 0.23],
        ].map(([r, y]) => new THREE.Vector2(r * sc, y * sc)),
        16,
      ),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 }),
    );
  flameG.add(flameShape(1, 0xffa83a), flameShape(0.55, 0xfff2b0));
  const glow = (() => {
    const [c, g] = mkCanvas(128, 128),
      gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,205,120,.95)");
    gr.addColorStop(1, "rgba(255,170,60,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(c),
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    );
    sp.scale.set(0.9, 0.9, 1);
    sp.position.y = 0.12;
    return sp;
  })();
  const candleLight = new THREE.PointLight(0xffb45a, 0, 4, 2);
  candleLight.position.set(0, BASE + H + 0.8, -0.12);
  scene.add(candleLight);
  flameG.add(glow);
  candleG.add(candle, wick, flameG);
  candleG.position.set(0, BASE + H, -0.12);

  const cakeG = new THREE.Group();
  cakeG.add(board, boardTop, whole, cutG, candleG);

  // plate for the slice
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 0.95, 0.05, 96),
    new THREE.MeshStandardMaterial({
      color: 0xe6c4b2,
      metalness: 0.35,
      roughness: 0.35,
      envMapIntensity: 1,
    }),
  );
  plate.position.set(PLATE_AT.x, 0.025, PLATE_AT.z);
  plate.receiveShadow = true;
  plate.castShadow = true;
  plate.visible = false;

  // knife (comes down through the cake just before it is cut)
  const knife = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({
    color: 0xdfe3ea,
    metalness: 0.9,
    roughness: 0.2,
    envMapIntensity: 1.4,
  });
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.55, 0.012), steel);
  blade.position.y = 0.275;
  const handle = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.05, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x5b2f1a, roughness: 0.6 }),
  );
  handle.position.set(0.55, 0.57, 0);
  knife.add(blade, handle);
  const mid = (CUT_A + CUT_B) / 2;
  knife.position.set(Math.cos(mid) * 0.55, 2.1, Math.sin(mid) * 0.55);
  knife.rotation.y = -mid;
  knife.visible = false;

  // dark stage under everything
  const stage = new THREE.Mesh(
    new THREE.CircleGeometry(4.4, 96),
    new THREE.MeshStandardMaterial({ color: 0x140620, roughness: 0.95 }),
  );
  stage.rotation.x = -Math.PI / 2;
  stage.position.y = -0.002;
  stage.receiveShadow = true;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(4.0, 4.03, 128),
    new THREE.MeshBasicMaterial({ color: 0x4a3560, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.001;

  scene.add(stage, ring, cakeG, sliceG, plate, knife);
  await breathe();
  // compile every shader now (including the parts that are hidden until the cut), without freezing the page
  const later = [cutG, sliceG, plate, knife],
    wasVisible = later.map((o) => o.visible);
  later.forEach((o) => {
    o.visible = true;
  });
  try {
    if (renderer.compileAsync) await renderer.compileAsync(scene, camera);
    else renderer.compile(scene, camera);
  } catch (e) {
    /* fine */
  }
  later.forEach((o, i) => {
    o.visible = wasVisible[i];
  });

  // ── size ──
  let dist = 7.2;
  const fit = () => {
    const w = host.clientWidth || 300,
      h = host.clientHeight || 190;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    dist = 7.2 * Math.max(1, 1.55 / camera.aspect);
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(host);

  // ── animation loop ──
  const st = { knife: 0, cut: 0 };
  let envReady = false,
    shown = 0;
  const elev = MathUtils.degToRad(24);
  let raf = 0,
    last = performance.now();
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (host.clientWidth === 0 && shown >= 2) return; // hidden for now (balloon step): nothing to draw
    const time = now / 1000,
      p = propsRef.current;

    st.knife = p.knife && !p.cut ? Math.min(1, st.knife + dt / 0.6) : 0;
    knife.visible = st.knife > 0 && !p.cut;
    knife.position.y = MathUtils.lerp(2.1, 0.62, st.knife * st.knife);

    st.cut = p.cut ? Math.min(1, st.cut + dt / 1.1) : 0;
    const e = 1 - Math.pow(1 - st.cut, 3);
    whole.visible = !p.cut;
    cutG.visible = !!p.cut;
    sliceG.visible = !!p.cut;
    plate.visible = !!p.cut;
    cakeG.position.x = 0.9 * e; // the cake makes room as the slice leaves
    sliceG.position.set(
      MathUtils.lerp(cakeG.position.x, SLICE_AT.x, e),
      MathUtils.lerp(0, SLICE_AT.y, e) + Math.sin(Math.PI * st.cut) * 0.28,
      MathUtils.lerp(0, SLICE_AT.z, e),
    );
    sliceG.rotation.y = SLICE_TURN * e;
    const ps = Math.max(0.001, MathUtils.smoothstep(st.cut, 0.12, 0.7));
    plate.scale.set(ps, 1, ps);

    candleG.visible = !!p.candle && !p.cut;
    const lit = !!p.lit && candleG.visible;
    flameG.visible = lit;
    candleLight.intensity = 0;
    if (lit) {
      const f = 1 + Math.sin(time * 23) * 0.06 + Math.sin(time * 37 + 1) * 0.05;
      flameG.scale.set(0.98 / f, f, 0.98 / f);
      flameG.rotation.z = Math.sin(time * 9) * 0.05;
      candleLight.intensity = 0.9 * (0.92 + 0.08 * Math.sin(time * 31));
    }

    const sway = Math.sin(time * 0.35) * 0.06,
      hr = dist * Math.cos(elev); // slow, gentle camera drift
    camera.position.set(
      target.x + hr * Math.sin(sway),
      target.y + dist * Math.sin(elev),
      target.z + hr * Math.cos(sway),
    );
    camera.lookAt(target);
    renderer.render(scene, camera);
    if (envReady && ++shown === 2 && onReady) onReady(); // two good frames with reflections: now fade the cake in
  };
  raf = requestAnimationFrame(frame);
  const envTimer = setTimeout(() => {
    try {
      envRT = pmrem.fromScene(envScene, 0.04);
      scene.environment = envRT.texture;
    } catch (e) {
      console.warn(e);
    }
    envReady = true;
  }, 80);

  return () => {
    clearTimeout(envTimer);
    cancelAnimationFrame(raf);
    ro.disconnect();
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      (Array.isArray(o.material)
        ? o.material
        : o.material
          ? [o.material]
          : []
      ).forEach((m) => {
        Object.values(m).forEach((v) => {
          if (v && v.isTexture) v.dispose();
        });
        m.dispose();
      });
    });
    if (envRT) envRT.dispose();
    pmrem.dispose();
    renderer.dispose();
    if (canvas.parentNode === host) host.removeChild(canvas);
  };
}

// shown while the 3D cake is built: a little cake bakes itself layer by layer (only transform/opacity animations,
// so it stays smooth even while the browser is busy)
function CakeLoader() {
  const d = (i) => ({ animationDelay: `${i * 0.32 - 1.2}s` });
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <div className="relative h-36 w-56 sm:h-40 sm:w-64">
        <div className="load-glow absolute left-1/2 top-0 h-32 w-32 -translate-x-1/2 rounded-full" />
        <div className="absolute bottom-0 left-1/2 h-5 w-52 -translate-x-1/2 rounded-[50%] bg-[#c08a47]/90 sm:w-60" />
        <div className="absolute bottom-3 left-0 right-0 flex flex-col-reverse items-center">
          <div
            className="lay h-9 w-40 rounded-xl bg-[#e9d7c6] sm:w-44"
            style={d(0)}
          />
          <div
            className="lay h-7 w-36 rounded-xl bg-[#a46b39] sm:w-40"
            style={d(1)}
          />
          <div
            className="lay h-5 w-32 rounded-xl bg-[#f1e4d3] sm:w-36"
            style={d(2)}
          />
          <div className="lay h-9 w-1.5 rounded-sm bg-[#d9a441]" style={d(3)} />
          <div className="lay" style={d(3)}>
            <div className="flame-div h-5 w-3 rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-orange-400 to-yellow-200" />
          </div>
        </div>
      </div>
      <p className="font-nav text-xl text-rose-100 sm:text-2xl">
        Baking your cake<span className="dot inline-block">.</span>
        <span className="dot inline-block" style={{ animationDelay: ".2s" }}>
          .
        </span>
        <span className="dot inline-block" style={{ animationDelay: ".4s" }}>
          .
        </span>
      </p>
      <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
        <div className="load-bar h-full w-1/3 rounded-full bg-rose-300" />
      </div>
    </div>
  );
}

function Cake({ candle, lit, cut, knife }) {
  const host = useRef(null);
  const props = useRef({});
  props.current = { candle, lit, cut, knife };
  const [state, setState] = useState("loading"); // loading | ready | failed
  const [gone, setGone] = useState(false); // loader fully faded out
  useEffect(() => {
    let dead = false,
      off = null;
    (async () => {
      try {
        const THREE = await loadThree();
        if (dead) return;
        const stop = await mountCake3D(THREE, host.current, props, () => {
          if (!dead) setState("ready");
        });
        if (dead) {
          stop();
          return;
        }
        off = stop;
      } catch (err) {
        console.error("3D cake failed:", err);
        if (!dead) setState("failed");
      }
    })();
    return () => {
      dead = true;
      if (off) off();
    };
  }, []);
  useEffect(() => {
    if (state !== "ready") return;
    const t = setTimeout(() => setGone(true), 800);
    return () => clearTimeout(t);
  }, [state]);
  return (
    <div className="relative mx-auto aspect-[31/20] w-full max-w-md">
      <div
        ref={host}
        className={`absolute inset-0 transition-opacity duration-700 ${state === "ready" ? "opacity-100" : "opacity-0"}`}
      />
      {!gone && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${state === "ready" ? "opacity-0" : "opacity-100"}`}
        >
          {state === "failed" ? (
            <div className="flex h-full items-center justify-center px-6 text-center">
              <span className="font-nav text-xl text-rose-100">
                The 3D cake needs an internet connection 🎂
              </span>
            </div>
          ) : (
            <CakeLoader />
          )}
        </div>
      )}
    </div>
  );
}

// "Happy Birthday, Aanya! 🎂": every letter drops in one after another
function PopTitle() {
  let k = 0;
  const words = [
    ...OCCASION.split(" ").map((w, i, all) =>
      [...(i === all.length - 1 ? w + "," : w)].map((c) => ({ c })),
    ),
    [...HER].map((c, i) => ({ c, big: i === 0 })).concat([{ c: "!" }]),
    [{ c: "🎂" }],
  ];
  return words.map((w, wi) => (
    <span key={wi} className="mr-[.28em] inline-block whitespace-nowrap">
      {w.map((x, i) => (
        <span
          key={i}
          className="letter inline-block"
          style={{
            animationDelay: `${0.1 + k++ * 0.06}s`,
            ...(x.big
              ? {
                  fontFamily: "'Dancing Script',cursive",
                  fontWeight: 700,
                  fontSize: "1.2em",
                }
              : null),
          }}
        >
          {x.c}
        </span>
      ))}
    </span>
  ));
}

function Celebrate({ burst, duck, onNext }) {
  const [stage, setStage] = useState("balloons"); // balloons -> candle -> cake
  const [popped, setPopped] = useState([]);
  const [lit, setLit] = useState(false);
  const [blown, setBlown] = useState(false); // candle blown out, waiting for the cake scene
  const [knife, setKnife] = useState(false);
  const [cut, setCut] = useState(false);
  const left = BALLOONS.length - popped.length;

  const [songOn, setSongOn] = useState(false); // is the birthday song playing?
  const song = useRef(null);
  const fade = useRef(null);
  const looping = useRef(false);
  const stopSong = () => {
    setSongOn(false);
    looping.current = false;
    clearInterval(fade.current);
    song.current?.stop?.();
    song.current?.pause?.();
    song.current = null;
    duck(false);
  };
  const melodyLoop = (delay = 0.1) => {
    // the built-in tune, repeated until it is stopped
    let h = null;
    h = playMelody(() => {
      if (looping.current && song.current === h) melodyLoop(0.9);
    }, delay);
    song.current = h;
  };
  const startSong = () => {
    stopSong();
    looping.current = true;
    duck(true); // the main track stays silent while the birthday song plays
    setSongOn(true);
    const a = new Audio(BIRTHDAY_SONG);
    a.loop = true; // keeps playing until the cake is cut
    song.current = a;
    a.play().catch(() => {
      if (song.current === a) melodyLoop();
    }); // no mp3 found: use the built-in melody
  };
  const fadeOutSong = () => {
    // the cake is cut: the song fades away and the main track comes back
    const a = song.current;
    looping.current = false;
    if (a && a.pause && !a.stop) {
      let v = a.volume;
      clearInterval(fade.current);
      fade.current = setInterval(() => {
        v = Math.max(0, v - 0.1);
        a.volume = v;
        if (v <= 0) stopSong();
      }, 60);
    } else stopSong();
  };
  useEffect(() => {
    startSong();
    return stopSong;
  }, []);
  useEffect(() => {
    if (cut) fadeOutSong();
  }, [cut]);

  useEffect(() => {
    if (stage === "balloons" && left === 0) {
      const t = setTimeout(() => setStage("candle"), 900);
      return () => clearTimeout(t);
    }
  }, [left, stage]);

  const pop = (e, i) => {
    e.stopPropagation();
    playPop();
    setPopped((p) => [...p, i]);
    burst(e.clientX, e.clientY, ["💥", "✨", "🎉"], 6);
  };
  const blow = (e) => {
    e.stopPropagation();
    setLit(false);
    setBlown(true);
    burst(
      window.innerWidth / 2,
      window.innerHeight * 0.6,
      ["💨", "✨", "🌟"],
      12,
    );
    setTimeout(() => setStage("cake"), 1200);
  };
  const slice = (e) => {
    e.stopPropagation();
    setKnife(true);
    setTimeout(() => {
      setCut(true);
      burst(
        window.innerWidth / 2,
        window.innerHeight * 0.7,
        ["🎉", "🎂", "💖", "✨", "🍰"],
        40,
      );
    }, 700);
  };
  const btn =
    "mt-6 rounded-full bg-amber-300 px-8 py-3 text-xl font-semibold text-[#1c0826] transition hover:scale-105 active:scale-95";

  return (
    <section className="mx-auto max-w-2xl px-6 py-12 text-center">
      {!cut && (
        <button
          onClick={() => (songOn ? stopSong() : startSong())}
          className="mb-6 rounded-full border border-rose-300 px-5 py-1.5 text-xl text-rose-100 transition hover:bg-white/10"
        >
          {songOn ? "⏸ Stop the birthday song" : "▶ Start the birthday song"}
        </button>
      )}
      {stage === "balloons" && (
        <>
          <h2 className="font-script text-5xl text-rose-50 sm:text-6xl">
            Pop the balloons!
          </h2>
          <p className="font-nav mt-2 text-xl text-rose-100 sm:text-2xl">
            {left === 0 ? "All popped!" : `${left} left. Tap each one.`}
          </p>
          <div className="relative mx-auto mt-0 h-48 max-w-xl overflow-hidden sm:h-72">
            {BALLOONS.map(
              (b, i) =>
                !popped.includes(i) && (
                  <button
                    key={i}
                    onClick={(e) => pop(e, i)}
                    aria-label="Pop balloon"
                    className="absolute -translate-x-1/2 cursor-pointer"
                    style={{ left: `${b.x}%`, bottom: i % 2 ? 8 : 56 }}
                  >
                    <span
                      className="block"
                      style={{
                        animation: `balloonIn 1.2s ease backwards ${b.d}s, bob ${b.t}s ease-in-out infinite ${b.d}s`,
                      }}
                    >
                      <svg
                        viewBox="0 0 100 190"
                        className="block h-auto w-14 drop-shadow-lg sm:w-24"
                        aria-hidden="true"
                      >
                        <defs>
                          <radialGradient
                            id={`bl${i}`}
                            cx="36%"
                            cy="30%"
                            r="80%"
                          >
                            <stop
                              offset="0"
                              stopColor="#fff"
                              stopOpacity=".75"
                            />
                            <stop offset=".3" stopColor={b.c} />
                            <stop
                              offset="1"
                              stopColor="#000"
                              stopOpacity=".35"
                            />
                          </radialGradient>
                        </defs>
                        {/* wavy string */}
                        <path
                          d="M50 128 C40 140 60 152 50 164 C40 174 56 182 50 188"
                          fill="none"
                          stroke="#fce7f3"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          opacity=".85"
                        />
                        {/* balloon body: round top, slightly pointed bottom */}
                        <path
                          d="M50 4 C20 4 4 30 4 62 C4 96 28 120 46 124 L54 124 C72 120 96 96 96 62 C96 30 80 4 50 4Z"
                          fill={b.c}
                        />
                        <path
                          d="M50 4 C20 4 4 30 4 62 C4 96 28 120 46 124 L54 124 C72 120 96 96 96 62 C96 30 80 4 50 4Z"
                          fill={`url(#bl${i})`}
                        />
                        {/* knot */}
                        <path d="M50 122 L41 134 Q50 129 59 134 Z" fill={b.c} />
                        <path
                          d="M50 122 L41 134 Q50 129 59 134 Z"
                          fill="#000"
                          opacity=".25"
                        />
                        {/* shine */}
                        <ellipse
                          cx="29"
                          cy="36"
                          rx="7"
                          ry="16"
                          transform="rotate(28 29 36)"
                          fill="#fff"
                          opacity=".6"
                        />
                        <circle
                          cx="22"
                          cy="62"
                          r="3"
                          fill="#fff"
                          opacity=".5"
                        />
                      </svg>
                    </span>
                  </button>
                ),
            )}
          </div>
        </>
      )}

      {stage === "candle" && (
        <>
          <h2 className="font-script text-5xl text-rose-50 sm:text-6xl">
            {blown ? "Wish made ✨" : lit ? "Make a wish…" : "Light the candle"}
          </h2>
          <p className="font-nav mt-2 text-xl text-rose-100 sm:text-2xl">
            {blown
              ? "Keep it safe in your heart. Now for the cake…"
              : lit
                ? "Close your eyes, think of your wish, then blow it out."
                : "Tap the button to light it."}
          </p>
        </>
      )}

      {stage === "cake" && (
        <>
          <h2
            key={cut ? "done" : "wait"}
            className={`font-script text-5xl text-rose-50 sm:text-6xl ${cut ? "glow-title" : "rise"}`}
          >
            {cut ? <PopTitle /> : "Now cut the cake"}
          </h2>
          <p
            key={cut ? "d" : "w"}
            className="font-nav rise mt-2 text-xl text-rose-100 sm:text-2xl"
            style={{ animationDelay: cut ? "1.2s" : "0s" }}
          >
            {cut
              ? `Wishing you a year as sweet as you are. Love, ${ME}`
              : "Your wish is made. Time for the best part."}
          </p>
        </>
      )}

      {/* one cake for the whole page: it is built quietly while the balloons are popped, so it is ready at the candle step */}
      <div className={stage === "balloons" ? "hidden" : "rise mt-6"}>
        <Cake candle={stage === "candle"} lit={lit} cut={cut} knife={knife} />
      </div>
      {stage === "candle" &&
        !blown &&
        (!lit ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLit(true);
            }}
            className={btn}
          >
            🕯️ Light the candle
          </button>
        ) : (
          <button onClick={blow} className={btn}>
            💨 Blow it out
          </button>
        ))}
      {stage === "cake" && (
        <>
          {!knife && (
            <button onClick={slice} className={btn}>
              🔪 Cut the cake
            </button>
          )}
          {cut && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className={btn + " rise"}
              style={{ animationDelay: "1.6s" }}
            >
              Next ➜ one last surprise
            </button>
          )}
        </>
      )}
    </section>
  );
}

function Lock({ onUnlock }) {
  const len = PASSWORD.length;
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(0);
  const [toast, setToast] = useState(false);
  const [busy, setBusy] = useState(false);

  // keypad press: the last digit is checked right here (inside the tap) so the music is allowed to start
  const press = (d) => {
    if (busy || value.length >= len) return;
    const next = value + d;
    setValue(next);
    if (next.length < len) return;
    if (next === PASSWORD) {
      onUnlock();
      return;
    }
    setBusy(true);
    setWrong((w) => w + 1);
    setToast(true);
    setTimeout(() => {
      setValue("");
      setBusy(false);
    }, 500);
  };
  const back = () => {
    if (!busy) setValue((v) => v.slice(0, -1));
  };

  // physical keyboard works too
  useEffect(() => {
    const onKey = (e) => {
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [value, busy]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 2500);
    return () => clearTimeout(t);
  }, [toast, wrong]);

  const keyStyle = {
    background: "linear-gradient(145deg,#fff9fb,#ffe3ea)",
    color: "#a8456b",
    boxShadow: "0 6px 14px rgba(0,0,0,.35), inset 0 1px 0 #fff",
  };
  const keyClass =
    "flex h-16 w-16 items-center justify-center rounded-full text-xl transition active:scale-90 sm:h-[72px] sm:w-[72px]";

  return (
    <section className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      {toast && (
        <div
          key={wrong}
          role="alert"
          style={{
            position: "fixed",
            top: 24,
            left: 0,
            right: 0,
            margin: "0 auto",
            width: "fit-content",
            zIndex: 9999,
            background: "#fda4af",
            color: "#1c0826",
            padding: "14px 28px",
            borderRadius: 999,
            fontSize: 22,
            fontWeight: 700,
            boxShadow: "0 10px 30px rgba(0,0,0,.5)",
            animation: "shake .5s ease",
          }}
        >
          Try Again Cutie 💔
        </div>
      )}

      {/* little blossom */}
      <svg
        viewBox="-50 -50 100 100"
        className="blossom-idle h-20 w-20"
        aria-hidden="true"
        style={{ filter: "drop-shadow(0 4px 10px rgba(251,122,163,.45))" }}
      >
        <defs>
          <radialGradient id="lkPetal" cx="50%" cy="85%" r="95%">
            <stop offset="0" stopColor="#fb7aa3" />
            <stop offset="1" stopColor="#ffd6e3" />
          </radialGradient>
        </defs>
        {ring(5).map((a) => (
          <path
            key={a}
            transform={`rotate(${a})`}
            d="M0 0 C-22 -14 -24 -44 0 -48 C24 -44 22 -14 0 0Z"
            fill="url(#lkPetal)"
            stroke="rgba(190,60,110,.35)"
            strokeWidth="1"
          />
        ))}
        <circle r="5" fill="#f5c26b" />
      </svg>

      <h1
        className="font-script mt-5 text-5xl sm:text-6xl"
        style={{ color: "#ffe4ec" }}
      >
        For you, my love
      </h1>
      <p
        className="font-nav mx-auto mt-2 max-w-xs text-xl sm:text-2xl"
        style={{ color: "#f9a8c9" }}
      >
        🔒 Enter the secret code to open your surprise.
      </p>

      {/* dots */}
      <div
        key={"d" + wrong}
        className="mt-6 flex gap-4"
        style={wrong && busy ? { animation: "shake .5s ease" } : undefined}
        aria-label="Code entered"
      >
        {Array.from({ length: len }, (_, i) => (
          <span
            key={i}
            className="h-3.5 w-3.5 rounded-full border-2 transition-colors duration-200"
            style={{
              borderColor: "#f472b6",
              background: i < value.length ? "#f472b6" : "transparent",
            }}
          />
        ))}
      </div>

      {/* keypad */}
      <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => press(d)}
            className={keyClass}
            style={keyStyle}
            aria-label={d}
          >
            {d}
          </button>
        ))}
        <span />
        <button
          type="button"
          onClick={() => press("0")}
          className={keyClass}
          style={keyStyle}
          aria-label="0"
        >
          0
        </button>
        <button
          type="button"
          onClick={back}
          className={keyClass}
          style={keyStyle}
          aria-label="Delete"
        >
          ←
        </button>
      </div>
    </section>
  );
}

function MusicPlayer({ track, playing, onPick, onToggle, onNext }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (!box.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", close, true); // any tap outside closes the panel
    return () => document.removeEventListener("pointerdown", close, true);
  }, [open]);
  return (
    <div
      ref={box}
      className="plain-font fixed bottom-4 right-4 z-40"
      onClick={(e) => e.stopPropagation()}
    >
      {open && (
        <div className="pop mb-3 w-60 rounded-2xl bg-[#3a1450] p-4 shadow-2xl ring-1 ring-rose-300/30">
          <div className="mb-3 flex items-center justify-between">
            <button
              onClick={onToggle}
              className="fw rounded-full bg-amber-300 px-4 py-1.5 text-lg text-[#1c0826]"
            >
              {playing ? "Pause" : "Play"}
            </button>
            <button
              onClick={onNext}
              className="text-lg text-rose-200 hover:text-white"
            >
              Next song
            </button>
          </div>
          <ul className="space-y-1">
            {TRACKS.map((t, i) => (
              <li key={t.src}>
                <button
                  onClick={() => onPick(i)}
                  className={`w-full rounded-lg px-3 py-1.5 text-left text-lg transition ${i === track ? "fw bg-rose-300 text-[#1c0826]" : "text-rose-100 hover:bg-white/10"}`}
                >
                  {i === track && playing ? "♪ " : ""}
                  {t.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Music"
        className={`ml-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-300 text-xl text-[#1c0826] shadow-lg transition hover:scale-110 ${playing ? "orb" : ""}`}
      >
        ♫
      </button>
    </div>
  );
}

/* ───────── Neon hearts: a glowing heart pops up where she taps (For You page) ───────── */
const HEART_PATH =
  "M50 84 C20 62 4 44 4 27 C4 13 15 4 28 4 C38 4 46 9 50 17 C54 9 62 4 72 4 C85 4 96 13 96 27 C96 44 80 62 50 84Z";

function NeonHeart() {
  return (
    <svg
      viewBox="-10 -10 120 110"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <path d={HEART_PATH} fill="url(#nhFill)" />
      <path
        d={HEART_PATH}
        fill="none"
        stroke="#ff1f7a"
        strokeWidth="9"
        opacity=".75"
        filter="url(#nhBlur)"
      />
      <path
        d={HEART_PATH}
        fill="none"
        stroke="#ff4d9d"
        strokeWidth="4.5"
        filter="url(#nhBlurS)"
      />
      <path
        d={HEART_PATH}
        fill="none"
        stroke="#ffc2de"
        strokeWidth="1.6"
        opacity=".9"
      />
      <g
        className="sparkle"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <path
          d="M92 4 L94.6 13 L103 16 L94.6 19 L92 28 L89.4 19 L81 16 L89.4 13 Z"
          fill="#fff"
          filter="url(#nhBlurS)"
        />
      </g>
    </svg>
  );
}

function useNeonHearts() {
  const [hearts, setHearts] = useState([]);
  const id = useRef(0);
  const spawn = (x, y) => {
    const W = window.innerWidth,
      H = window.innerHeight;
    const rand = (a, b) => a + Math.random() * (b - a);
    const make = (cx, cy, size, delay) => {
      const half = size / 2;
      return {
        id: id.current++,
        size,
        delay,
        rot: rand(-22, 22),
        x: Math.max(half, Math.min(W - half, cx)),
        y: Math.max(half, Math.min(H - half, cy)),
      }; // stays on screen
    };
    const batch = [make(x, y, rand(110, 170), 0)]; // one big heart right where she tapped
    for (let i = 0; i < 2; i++) {
      // and two smaller ones floating nearby
      const side = Math.random() < 0.5 ? -1 : 1;
      batch.push(
        make(
          x + side * rand(70, 150),
          y - rand(40, 130),
          rand(55, 95),
          0.1 + i * 0.12,
        ),
      );
    }
    setHearts((h) => [...h, ...batch].slice(-18));
    setTimeout(
      () => setHearts((h) => h.filter((i) => !batch.includes(i))),
      3000,
    );
  };
  const layer = (
    <div className="pointer-events-none fixed inset-0 z-[55] overflow-hidden">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <radialGradient id="nhFill" cx=".5" cy=".42" r=".62">
            <stop offset="0" stopColor="#ff2d87" stopOpacity="0" />
            <stop offset=".55" stopColor="#ff2d87" stopOpacity=".07" />
            <stop offset="1" stopColor="#ff3c96" stopOpacity=".8" />
          </radialGradient>
          <filter id="nhBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <filter id="nhBlurS" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.3" />
          </filter>
        </defs>
      </svg>
      {hearts.map((h) => (
        <div
          key={h.id}
          className="neon-heart absolute"
          style={{
            left: h.x - h.size / 2,
            top: h.y - h.size * 0.45,
            width: h.size,
            height: h.size * 0.9,
            "--rot": `${h.rot}deg`,
            animationDelay: `${h.delay}s`,
          }}
        >
          <NeonHeart />
        </div>
      ))}
    </div>
  );
  return [spawn, layer];
}

/* ───────── app ───────── */
export default function App() {
  const [page, setPage] = useState(0);
  const [burst, layer, clearBursts] = useBursts();
  useEffect(() => {
    clearBursts();
  }, [page]); // emojis from the last page never carry over into the next one
  const [neon, neonLayer] = useNeonHearts();
  useEffect(() => {
    loadThree().catch(() => {});
  }, []); // pre-load the 3D cake library in the background
  const go = (i) => {
    setPage(i);
    window.scrollTo({ top: 0 });
  };

  const [unlocked, setUnlocked] = useState(false);
  const [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);
  const play = () => audio.current?.play().catch(() => {});
  const unlock = () => {
    setUnlocked(true);
    play();
  }; // the click lets the browser allow sound
  // silence the main track while a flip sound / birthday song plays
  // (muted works on iPhones too, where volume changes are ignored)
  const duck = (on) => {
    const a = audio.current;
    if (!a) return;
    a.muted = on;
    a.volume = on ? 0 : 1;
  };
  const next = () => setTrack((t) => (t + 1) % TRACKS.length);
  const toggle = () => (playing ? audio.current?.pause() : play());
  useEffect(() => {
    if (unlocked) play();
  }, [track]);

  return (
    <div
      className="relative flex min-h-dvh w-full flex-col overflow-x-hidden bg-[#1c0826] text-rose-50 font-body"
      style={{ background: "#1c0826", color: "#fff1f4" }}
      onClick={(e) => {
        if (unlocked && !e.target.closest("button, video, a, input"))
          neon(e.clientX, e.clientY);
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Dancing+Script:wght@500;600;700&family=Cormorant+Garamond:ital,wght@1,600;1,700&family=Kalam:wght@400;700&display=swap');
        .font-nav{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-weight:700}
        button{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-weight:700;font-size-adjust:.5}
        .plain-font button{font-family:inherit;font-style:normal;font-weight:400;font-size-adjust:none}
        .plain-font button.fw{font-weight:600}
        .font-hindi{font-family:'Kalam','Noto Sans Devanagari','Mukta',system-ui,sans-serif;font-style:italic;line-height:1.9}
        .font-display{font-family:'Dancing Script','Segoe Script',cursive;font-weight:600}
        .font-body{font-family:'Dancing Script','Segoe Script',cursive;font-weight:500;font-size:1.2rem}
        @keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        @keyframes letter{from{opacity:0;transform:translateY(40px) rotate(6deg)}to{opacity:1;transform:none}}
        @keyframes floatUp{from{opacity:1;transform:translateY(0) scale(.6)}to{opacity:0;transform:translateY(-240px) scale(1.4)}}
        @keyframes pop{0%{opacity:0;transform:scale(.7)}70%{transform:scale(1.05)}100%{opacity:1;transform:scale(1)}}
        @keyframes drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-24px)}}
        @keyframes blink{50%{opacity:0}}
        @keyframes shake{0%,100%{transform:translateX(0)}15%{transform:translateX(-12px)}30%{transform:translateX(10px)}45%{transform:translateX(-8px)}60%{transform:translateX(6px)}75%{transform:translateX(-3px)}}
        .shake{animation:shake .5s ease, rise .4s ease}
        @keyframes bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-18px) rotate(2deg)}}
        @keyframes balloonIn{from{opacity:0;transform:translateY(300px)}to{opacity:1;transform:translateY(0)}}
        @keyframes flicker{0%,100%{transform:scale(1,1)}25%{transform:scale(.92,1.08)}50%{transform:scale(1.05,.95)}75%{transform:scale(.95,1.04)}}
        @keyframes glowPulse{0%,100%{opacity:.6}50%{opacity:1}}
        @keyframes knifeDown{0%{transform:translateY(0);opacity:1}70%{transform:translateY(190px);opacity:1}100%{transform:translateY(190px);opacity:0}}
        .flame{transform-box:fill-box;transform-origin:50% 100%;animation:flicker .35s ease-in-out infinite}
        .glow{animation:glowPulse 1.2s ease-in-out infinite}
        .knife{animation:knifeDown 1s ease-in forwards}
        html{-webkit-tap-highlight-color:transparent}
        button{touch-action:manipulation}
        .font-script{font-family:'Great Vibes','Snell Roundhand',cursive}
        @keyframes bloom{0%{opacity:0;transform:scale(0) rotate(calc(var(--r) - 70deg))}65%{opacity:1;transform:scale(1.1) rotate(calc(var(--r) + 6deg))}100%{opacity:1;transform:scale(1) rotate(var(--r))}}
        .bloom{transform:rotate(var(--r));animation:bloom .9s cubic-bezier(.2,.8,.3,1) backwards}
        @keyframes blossomPulse{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.14) rotate(8deg)}}
        @keyframes blossomOut{to{transform:scale(2.2) rotate(200deg);opacity:0}}
        .blossom-idle{animation:blossomPulse 2.4s ease-in-out infinite}
        .blossom-out{animation:blossomOut .8s ease forwards}
        @keyframes beat{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}
        @keyframes shimmerMove{from{background-position:200% 0}to{background-position:-200% 0}}
        .beat{animation:beat 1s ease-in-out infinite}
        .shimmer{background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.2) 50%,transparent 70%);background-size:200% 100%;animation:shimmerMove 1.5s linear infinite}
        @keyframes titleGlow{0%,100%{text-shadow:0 0 0 rgba(252,211,77,0)}50%{text-shadow:0 0 24px rgba(252,211,77,.9)}}
        .glow-title{animation:titleGlow 2.2s ease-in-out 1s 2}
        @keyframes neonHeart{0%{opacity:0;transform:translateY(0) scale(.2) rotate(var(--rot))}15%{opacity:1;transform:translateY(-6px) scale(1.14) rotate(var(--rot))}28%{transform:translateY(-10px) scale(.96) rotate(var(--rot))}42%{transform:translateY(-16px) scale(1.06) rotate(var(--rot))}100%{opacity:0;transform:translateY(-90px) scale(1.12) rotate(var(--rot))}}
        @keyframes sparkle{0%,100%{opacity:.4;transform:scale(.5) rotate(0)}50%{opacity:1;transform:scale(1.15) rotate(25deg)}}
        .neon-heart{opacity:0;animation:neonHeart 2.7s ease-out forwards}
        .sparkle{animation:sparkle 1s ease-in-out infinite}
        @keyframes layerUp{0%{opacity:0;transform:translateY(14px) scaleY(.2)}22%{opacity:1;transform:translateY(0) scaleY(1)}86%{opacity:1}100%{opacity:0}}
        @keyframes dotFade{0%,100%{opacity:.2}50%{opacity:1}}
        @keyframes loadBar{from{transform:translateX(-110%)}to{transform:translateX(320%)}}
        .lay{transform-origin:50% 100%;animation:layerUp 2.8s ease-in-out infinite;will-change:transform,opacity}
        .flame-div{transform-origin:50% 100%;animation:flicker .35s ease-in-out infinite}
        .load-glow{background:radial-gradient(circle,rgba(249,168,201,.38),transparent 70%);animation:glowPulse 1.6s ease-in-out infinite}
        .dot{animation:dotFade 1.2s ease-in-out infinite}
        .load-bar{animation:loadBar 1.5s ease-in-out infinite}
        @keyframes yesGlow{0%,100%{box-shadow:0 0 16px rgba(255,143,177,.5),0 6px 16px rgba(0,0,0,.35)}50%{box-shadow:0 0 36px rgba(255,143,177,.95),0 6px 16px rgba(0,0,0,.35)}}
        .yes-btn{animation:yesGlow 1.6s ease-in-out infinite}
        .rise{opacity:0;animation:rise .7s ease forwards}
        .letter{opacity:0;animation:letter .6s cubic-bezier(.2,.9,.3,1.2) forwards}
        .float-up{animation:floatUp 2.6s ease-out forwards}
        .pop{animation:pop .6s ease forwards}
        .blink{animation:blink 1s step-end infinite}
        .page{animation:rise .5s ease both}
        .orb{animation:drift 8s ease-in-out infinite}
        .card-wrap{perspective:900px}
        .card-inner{transform-style:preserve-3d;transition:transform .6s}
        .card-inner.flipped{transform:rotateY(180deg)}
        .face{backface-visibility:hidden}
        .face.back{transform:rotateY(180deg)}
        @media (prefers-reduced-motion:reduce){*{animation-duration:.01s!important;animation-iteration-count:1!important;animation-delay:0s!important;transition-duration:.01s!important}}
      `}</style>

      {/* soft background glows */}
      <div className="orb pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl" />
      <div
        className="orb pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl"
        style={{ animationDelay: "3s" }}
      />

      <audio
        ref={audio}
        src={TRACKS[track].src}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={next}
      />

      {!unlocked ? (
        <Lock onUnlock={unlock} />
      ) : (
        <>
          <nav
            className="relative z-10 flex flex-wrap justify-center gap-2 px-4 pt-6"
            onClick={(e) => e.stopPropagation()}
          >
            {PAGES.map((p, i) => (
              <button
                key={p}
                onClick={() => go(i)}
                className={`font-nav rounded-full px-3 py-1.5 text-lg transition sm:px-5 sm:py-2 sm:text-2xl ${page === i ? "bg-[#ff9fb2] text-[#1c0826]" : "text-rose-100 hover:bg-white/10"}`}
              >
                {p}
              </button>
            ))}
          </nav>

          <main key={page} className="page relative z-10">
            {page === 0 && <Home go={go} burst={burst} />}
            {page === 1 && <Reasons duck={duck} />}
            {page === 2 && <Letter />}
            {page === 3 && (
              <Celebrate burst={burst} duck={duck} onNext={() => go(4)} />
            )}
            {page === 4 && <Surprise burst={burst} onRestart={() => go(0)} />}
          </main>

          {(page === 1 || page === 2) && (
            <div
              className="relative z-10 px-6 pb-28 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => go(page + 1)}
                className="rounded-full bg-amber-300 px-8 py-3 text-xl font-semibold text-[#1c0826] transition hover:scale-105 active:scale-95"
              >
                Next ➜
              </button>
            </div>
          )}

          <footer className="font-nav relative z-10 mt-auto pb-6 pt-4 text-center text-xl text-rose-200 sm:text-2xl">
            Made with love 💗
          </footer>

          <MusicPlayer
            track={track}
            playing={playing}
            onPick={setTrack}
            onToggle={toggle}
            onNext={next}
          />
        </>
      )}

      {layer}
      {neonLayer}
    </div>
  );
}
