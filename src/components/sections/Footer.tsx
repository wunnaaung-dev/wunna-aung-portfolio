import { footer } from "@/content/contact";

export default function Footer() {
  return (
    <footer className="foot-wrap">
      <div className="foot-rule" aria-hidden="true">
        <i />
      </div>
      <div className="wrap foot">
        <div className="foot-sign">
          <p className="fin">{footer.fin}</p>
          <p className="lbl">{footer.reel}</p>
        </div>
        <div className="foot-credits">
          {footer.credits.map((c) => (
            <p key={c}>{c}</p>
          ))}
        </div>
      </div>
      <div className="wrap foot-base lbl">
        <span>{footer.copyright}</span>
        <a href="#top">{footer.back}</a>
      </div>
    </footer>
  );
}
