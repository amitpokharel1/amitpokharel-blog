"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, useRef, useEffect } from "react";
import type { Video, PostListItem } from "@/sanity/lib/queries";
import { videoID } from "@/lib/video";
import defaults from "@/lib/gallery.json";
import Link from "next/link";

export function Clock() {
  const [time, set] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kathmandu",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => set(format.format(new Date()));
    const update = () => {
      const bar = document.getElementById("progress");
      if (bar)
        bar.style.transform =
          "scaleX(" +
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight) +
          ")";
    };
    tick();
    update();
    const interval = setInterval(tick, 10000),
      observer = new ResizeObserver(update);
    observer.observe(document.body);
    addEventListener("scroll", update);
    return () => {
      clearInterval(interval);
      observer.disconnect();
      removeEventListener("scroll", update);
    };
  }, []);
  return <time id="clock">{time && " / " + time}</time>;
}

export function Portrait({ src, alt }: { src: string; alt: string }) {
  const wave = useRef<HTMLDivElement>(null);
  function animate(pos: number) {
    Array.from(wave.current!.children).forEach((bar, i) => {
      (bar as HTMLElement).style.transform =
        "scaleY(" + (1 + 0.65 * Math.exp(-((i - pos) ** 2) / 40)) + ")";
    });
  }
  return (
    <div
      className="art"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        animate((104 * (e.clientX - r.left)) / r.width);
      }}
      onPointerLeave={() => animate(-100)}
    >
      <div className="circle" />
      <div id="wave" ref={wave} aria-hidden>
        {Array.from({ length: 104 }, (_, n) => (
          <div
            key={n}
            style={{
              height:
                Math.round(
                  5 +
                    Math.abs(Math.sin(n * 0.48) * Math.cos(n * 0.15)) * 36 +
                    Math.sin(n * 0.29) ** 8 * 38,
                ) + "%",
            }}
          />
        ))}
      </div>
      <img src={src} alt={alt} />
    </div>
  );
}

export function Gallery({ videos }: { videos: Video[] }) {
  const [index, select] = useState(0),
    [playing, play] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  function thumb(v: Video) {
    const id = videoID(v.url);
    return defaults.some((d) => videoID(d.url) === id)
      ? "/" + id + ".jpg"
      : "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
  }
  const v = videos[index] || videos[0];
  if (!v) return null;
  return (
    <div id="reel">
      <div>
        <div className="screen" ref={screen}>
          {playing ? (
            <iframe
              title={v.title}
              src={
                "https://www.youtube-nocookie.com/embed/" +
                videoID(v.url) +
                "?autoplay=1&playsinline=1"
              }
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button aria-label={"Play " + v.title} onClick={() => play(true)}>
              <img alt="" src={thumb(v)} />
              <span>▶</span>
            </button>
          )}
        </div>
        <h3 aria-live="polite">{v.title}</h3>
        <a href={v.url} target="_blank" rel="noopener noreferrer">
          Watch on YouTube ↗
        </a>
      </div>
      <div className="queue">
        {videos.map((item, i) => (
          <button
            key={i}
            aria-pressed={i === index}
            onClick={() => {
              play(false);
              select(i);
              screen.current?.scrollIntoView({ block: "nearest" });
            }}
          >
            <img src={thumb(item)} alt="" />
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Writing({ posts }: { posts: PostListItem[] }) {
  const [tag, set] = useState("");
  const tags = Array.from(new Set(posts.flatMap((p) => p.tags || [])));
  return (
    <>
      {tags.length > 0 && (
        <div id="filters">
          {["", ...tags].map((t) => (
            <button key={t} aria-pressed={tag === t} onClick={() => set(t)}>
              {t || "All"}
            </button>
          ))}
        </div>
      )}
      <div id="publications">
        {posts
          .filter((p) => !tag || p.tags?.includes(tag))
          .map((p) => (
            <Link key={p._id} href={"/posts/" + p.slug}>
              <small>{p.tags?.[0] || "Blog"}</small>
              <strong>{p.title}</strong>
              <span>→</span>
            </Link>
          ))}
      </div>
      {posts.length > 0 ? (
        <Link href="/blog">All posts →</Link>
      ) : (
        <p>No posts published yet.</p>
      )}
    </>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [status, set] = useState("");
  return (
    <>
      <button
        id="copy"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            set(" Email copied");
          } catch {
            set(" Select the address to copy it manually.");
          }
        }}
      >
        Copy email
      </button>
      <span role="status">{status}</span>
    </>
  );
}

function Prompt({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  const [index, set] = useState(0),
    [playing, play] = useState(false),
    [speed, pace] = useState(140);
  const done = index >= words.length;
  useEffect(() => {
    if (!playing || done) return;
    const timer = setTimeout(() => set((n) => n + 1), 60000 / speed);
    return () => clearTimeout(timer);
  }, [index, playing, speed, done]);
  return (
    <>
      <p>Read this opening aloud. Adjust the pace to find your rhythm.</p>
      <div id="script">
        {words.map((w, i) => (
          <span className={i < index ? "read" : ""} key={i}>
            {w}{" "}
          </span>
        ))}
      </div>
      <label htmlFor="speed">Reading pace {speed} words per minute</label>
      <input
        id="speed"
        type="range"
        min="80"
        max="200"
        step="10"
        value={speed}
        onChange={(e) => pace(+e.target.value)}
      />
      <button
        id="play"
        onClick={() => {
          if (done) set(0);
          play(done || !playing);
        }}
      >
        {done ? "Replay" : playing ? "Pause" : index ? "Resume" : "Start"}
      </button>{" "}
      <button
        onClick={() => {
          play(false);
          set(0);
        }}
      >
        Reset
      </button>
    </>
  );
}
function Chart({ weekly }: { weekly?: number[] }) {
  const [total, set] = useState(false);
  const data = weekly?.length ? weekly : [6, 9, 12, 11, 19, 27];
  const sum = data.reduce((a, b) => a + b, 0),
    last = data[data.length - 1];
  return (
    <>
      <p>Weekly sample registrations for a 100-seat event.</p>
      <div id="modes">
        <button aria-pressed={!total} onClick={() => set(false)}>
          Weekly
        </button>{" "}
        <button aria-pressed={total} onClick={() => set(true)}>
          Cumulative
        </button>
      </div>
      <div id="chart">
        {data.map((n, i) => {
          const count = total
            ? data.slice(0, i + 1).reduce((a, b) => a + b)
            : n;
          return (
            <div key={i}>
              W{i + 1}
              <div>
                <div
                  style={{ width: (100 * count) / Math.max(100, sum) + "%" }}
                />
              </div>
              {count}
            </div>
          );
        })}
      </div>
      <p id="insight" aria-live="polite">
        {total
          ? sum +
            " seats booked. " +
            (sum > 100
              ? sum - 100 + " people need a waitlist or a larger room."
              : 100 - sum + " seats remain.")
          : last +
            " registrations this week. Switch to Cumulative to see how close the room is to capacity."}
      </p>
    </>
  );
}
export function Demo({
  weekly,
  script,
  title,
  description,
  email,
}: {
  weekly?: number[];
  script?: string;
  title: string;
  description: string;
  email?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, set] = useState(false);
  const launch = () => {
    set(true);
    dialog.current?.showModal();
  };
  const action = script ? "Try the teleprompter" : "Explore a data story";
  const heading = script ? "Take the mic" : "Do we need a bigger room?";
  return (
    <article>
      <button className="poster" onClick={launch} aria-label={action}>
        <img alt="" src={script ? "/mic.svg" : "/graph.svg"} />
      </button>
      <b>{script ? "01 / On air" : "02 / In the data"}</b>
      <h3>{title}</h3>
      <p>{description}</p>
      <button data-open onClick={launch}>
        {action} →
      </button>
      {email && (
        <a
          href={
            "mailto:" +
            email +
            "?subject=" +
            (script ? "Presenting%20enquiry" : "Technical%20project")
          }
        >
          {script ? "Discuss an event" : "Discuss a project"} ↗
        </a>
      )}
      <details className="concept">
        <summary>OpenArt concept sketch</summary>
        <img
          loading="lazy"
          src={script ? "/mic.webp" : "/data.webp"}
          alt={script ? "Microphone illustration" : "Chart illustration"}
        />
      </details>
      <dialog ref={dialog} onClose={() => set(false)} aria-label={heading}>
        <form method="dialog">
          <button aria-label="Close">×</button>
        </form>
        <div className="label">Demo</div>
        <h3>{heading}</h3>
        {open &&
          (script ? <Prompt text={script} /> : <Chart weekly={weekly} />)}
      </dialog>
    </article>
  );
}
