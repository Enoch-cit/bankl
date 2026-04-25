import { useCallback, useState } from "react";

export function useToasts() {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((t) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((cur) => [...cur, { id, ...t }]);
    setTimeout(() => {
      setToasts((cur) => cur.filter((x) => x.id !== id));
    }, 4200);
  }, []);
  return { toasts, push };
}

export default function Toasts({ toasts }) {
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.kind === "ok" ? "" : t.kind}`}>
          <div className="ti">
            {t.kind === "err" ? "!" : t.kind === "warn" ? "·" : "✓"}
          </div>
          <div>
            <div className="tt">{t.title}</div>
            <div className="td">{t.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
