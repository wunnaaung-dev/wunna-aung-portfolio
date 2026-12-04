"use client";

import { useEffect, useState } from "react";

type T = { h: string; m: string; iso: string } | null;

/** Live Asia/Yangon time. Renders `--:--` on the server (no hydration mismatch). */
export default function NavClock() {
  const [t, setT] = useState<T>(null);

  useEffect(() => {
    let fmt: Intl.DateTimeFormat, day: Intl.DateTimeFormat;
    try {
      fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Yangon", hour: "2-digit", minute: "2-digit", hour12: false });
      day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Yangon", year: "numeric", month: "2-digit", day: "2-digit" });
    } catch {
      return;
    }
    const draw = () => {
      const now = new Date();
      const [h, m] = fmt.format(now).split(":");
      setT({ h, m, iso: `${day.format(now)}T${h}:${m}+06:30` });
    };
    draw();
    let iv = 0;
    const to = window.setTimeout(() => {
      draw();
      iv = window.setInterval(draw, 60000);
    }, 60000 - (Date.now() % 60000));
    const vis = () => !document.hidden && draw();
    document.addEventListener("visibilitychange", vis);
    return () => {
      clearTimeout(to);
      clearInterval(iv);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  return (
    <p className="nav-clock lbl">
      <i aria-hidden="true" />
      <span>Yangon</span>
      <time className="ygn-time" dateTime={t?.iso} aria-label={t ? `Local time in Yangon ${t.h}:${t.m}` : undefined}>
        {t ? (
          <>
            {t.h}
            <span className="c">:</span>
            {t.m}
          </>
        ) : (
          "--:--"
        )}
      </time>
      <span className="nav-tz">GMT+6:30</span>
    </p>
  );
}
