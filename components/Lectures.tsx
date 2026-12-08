"use client";
import { useEffect, useState } from "react";

type F = { module: string; filename: string; size: number; modified: string; download: string };
type Sec = { course: string; courseName: string; sectionIndex: number; section: string; files: F[] };

const short = (c: string) => c.replace(/_\d\d-\d\d$/, "");
const mb = (n: number) => (n >= 1048576 ? `${(n / 1048576).toFixed(0)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

// All Moodle documents per module and week; files open through the board (no Moodle login needed).
export default function Lectures() {
  const [secs, setSecs] = useState<Sec[] | null>(null);
  const [err, setErr] = useState("");
  const [mod, setMod] = useState("");
  const [q, setQ] = useState("");
  useEffect(() => {
    fetch("/api/slides").then((r) => r.json()).then((d) => {
      if (d.error) setErr(d.error); else setSecs(d.sections);
    }).catch(() => setErr("Couldn't load files from Moodle."));
  }, []);
  if (err) return <section className="card"><p className="error">{err}</p></section>;
  if (!secs) return <section className="card"><p className="muted">Loading your Moodle files…</p></section>;
  const modules = Array.from(new Set(secs.map((s) => s.course)));
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = secs
    .filter((s) => !mod || s.course === mod)
    .map((s) => ({ ...s, files: s.files.filter((f) => words.every((w) => `${f.filename} ${f.module} ${s.section}`.toLowerCase().includes(w))) }))
    .filter((s) => s.files.length);
  return (
    <>
      <section className="card">
        <div className="chips">
          <button className={!mod ? "chip on" : "chip"} onClick={() => setMod("")}>All</button>
          {modules.map((m) => <button key={m} className={m === mod ? "chip on" : "chip"} onClick={() => setMod(m)}>{short(m)}</button>)}
        </div>
        <input className="search" placeholder="Search e.g. lecture 3, steel, worksheet" value={q} onChange={(e) => setQ(e.target.value)} />
      </section>
      {shown.map((s) => (
        <section key={s.course + s.sectionIndex} className="card">
          <p className="muted small">{short(s.course)}</p>
          <h3>{s.section.trim() || "General"}</h3>
          {s.files.map((f) => (
            <a key={f.download} className="filerow" href={`${f.download}&view=1`} target="_blank" rel="noreferrer">
              <span className="ext">{f.filename.split(".").pop()?.toUpperCase()}</span>
              <span><strong>{f.filename.replace(/\.[^.]+$/, "")}</strong><br /><span className="muted small">{mb(f.size)} · {f.modified.slice(0, 10)}</span></span>
              <span className="muted">↗</span>
            </a>
          ))}
        </section>
      ))}
      {!shown.length && <section className="card"><p className="muted">No files match.</p></section>}
    </>
  );
}
