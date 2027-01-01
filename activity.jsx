import React, { useEffect, useRef, useState } from "react";
import { Activity, Clock3, Music2 } from "lucide-react";

export function useVisit(api, identity, song) {
  const queue = useRef(Promise.resolve());
  const flush = useRef(null);
  useEffect(() => {
    if (!identity) return;
    let start = null;
    function send(elapsed) {
      queue.current = queue.current
        .then(() =>
          api("activity", {
            method: "POST",
            keepalive: true,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ elapsed, song }),
          }),
        )
        .catch(() => {});
      return queue.current;
    }
    function tick() {
      if (start === null) return queue.current;
      const now = performance.now();
      const elapsed = Math.min(30000, Math.round(now - start));
      start = now;
      return elapsed > 0 ? send(elapsed) : queue.current;
    }
    function pause() {
      const pending = tick();
      start = null;
      return pending;
    }
    function sync() {
      if (document.hidden) pause();
      else if (start === null) {
        start = performance.now();
        send(0);
      }
    }
    flush.current = pause;
    sync();
    const timer = setInterval(tick, 20000);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pagehide", pause);
    window.addEventListener("pageshow", sync);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pagehide", pause);
      window.removeEventListener("pageshow", sync);
      pause();
      flush.current = null;
    };
  }, [identity, song]);
  return () => flush.current?.();
}

function duration(ms) {
  return (
    Math.floor(ms / 60000) + " min " + Math.floor((ms / 1000) % 60) + " sec"
  );
}

export function useDirectoryTimes(api, accounts) {
  const [times, setTimes] = useState();
  useEffect(() => {
    if (!accounts.some((person) => person.role === "singer")) return;
    const controller = new AbortController();
    let timer;
    async function load() {
      try {
        const response = await api("activity", { signal: controller.signal });
        const result = await response.json();
        if (!controller.signal.aborted) setTimes(result);
      } catch {
        if (!controller.signal.aborted) setTimes(null);
      }
      if (!controller.signal.aborted) timer = setTimeout(load, 30000);
    }
    load();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [accounts]);
  return times;
}

export function DirectoryTime({ person, times }) {
  if (person.role !== "singer") return "Not tracked";
  if (times === undefined) return "Loading...";
  const record = times?.[person.id];
  if (record === null) return "No visits yet";
  if (!record || record.unavailable) return "Unavailable";
  return (
    <div className="directoryTime">
      <span>Total: {duration(record.total)}</span>
      <span>Latest visit: {duration(record.visit)}</span>
      <span>Last seen: {new Date(record.last).toLocaleString()}</span>
    </div>
  );
}

export function SingerActivity({ api, person, full = false }) {
  const [open, toggle] = useState(full);
  const [data, set] = useState();
  const [failed, fail] = useState(false);
  useEffect(() => {
    if (!open) return;
    let active = true;
    let timer;
    async function load() {
      try {
        const report = await (await api("activity/" + person.id)).json();
        if (active) {
          set(report);
          fail(false);
        }
      } catch {
        if (active) fail(true);
      }
      if (active) timer = setTimeout(load, 30000);
    }
    load();
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [open, person.id]);
  return (
    <div className="visitReport">
      {full ? <h2>Activity</h2> : <button type="button" aria-expanded={open} onClick={() => toggle(!open)}>
        <Activity size={17} /> {open ? "Hide activity" : "View activity"}
      </button>}
      {open &&
        (failed ? (
          <p>Could not load activity. Retrying shortly.</p>
        ) : data === undefined ? (
          <p>Loading activity...</p>
        ) : !data ? (
          <p>No visits recorded yet.</p>
        ) : (
          <>
            <table className="timeTable" aria-label="Visit summary">
              <tbody>
                <tr>
                  <th scope="row">Last seen</th>
                  <td>{new Date(data.last).toLocaleString()}</td>
                </tr>
                <tr>
                  <th scope="row">Latest visit</th>
                  <td>{duration(data.visit)}</td>
                </tr>
                <tr>
                  <th scope="row">Total website time</th>
                  <td>{duration(data.total)}</td>
                </tr>
              </tbody>
            </table>
            <table className="timeTable">
              <caption><Music2 size={17} /> Time per song</caption>
              <thead>
                <tr>
                  <th scope="col">Song</th>
                  <th scope="col">Time spent</th>
                </tr>
              </thead>
              <tbody>
                {data.songs.length ? data.songs.map((song) => (
                  <tr key={song.id}>
                    <th scope="row">{song.title}</th>
                    <td>{duration(song.time)}</td>
                  </tr>
                )) : (
                  <tr><td colSpan={2}>No song visits recorded yet.</td></tr>
                )}
              </tbody>
            </table>
            <p>
              <Clock3 size={14} /> Counts visible page time. A new visit starts
              after 90 seconds away.
            </p>
          </>
        ))}
    </div>
  );
}
