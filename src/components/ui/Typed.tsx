/** Typewriter text: real text for assistive tech, per-character spans for the effect. */
export function Typed({ text, id }: { text: string; id?: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="tw" id={id} aria-hidden="true">
        {[...text].map((c, i) => (
          <i key={i}>{c}</i>
        ))}
        <b className="caret" />
      </span>
    </>
  );
}

/** Reveal a `.tw` character by character; returns a cancel function. */
export function typeIn(tw: Element, delayMs: number, stepMs: number): () => void {
  const el = tw as HTMLElement;
  if (el.dataset.go) return () => {};
  el.dataset.go = "1";
  const chars = [...el.querySelectorAll("i")];
  const timers = chars.map((c, i) => window.setTimeout(() => c.classList.add("on"), delayMs + i * stepMs));
  timers.push(window.setTimeout(() => el.classList.add("done"), delayMs + chars.length * stepMs));
  return () => {
    timers.forEach(clearTimeout);
    chars.forEach((c) => c.classList.add("on"));
    el.classList.add("done");
  };
}
