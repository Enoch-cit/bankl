import { useEffect } from "react";
import { fmtUsd, fmtDate, labelFor } from "../App.jsx";

export default function CheckDetail({ check, onClose, onSimulate }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="backdrop" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-head">
          <div>
            <div className="t">Check #{check.number}</div>
            <h3>{check.payee}</h3>
          </div>
          <span className={`badge b-${check.status}`}>
            <span className="bdot" />
            {labelFor(check.status)}
          </span>
        </div>

        <div className="modal-body">
          <div className="big-amt">{fmtUsd(check.amount)}</div>
          <div className="big-sub">
            {check.memo || "No memo"} · {check.category || "—"}
          </div>

          <Timeline check={check} />

          <div className="kv">
            <KV k="Issued on" v={fmtDate(check.issuedOn)} />
            <KV k="Posted on" v={fmtDate(check.postedOn)} />
            <KV k="Cleared on" v={fmtDate(check.clearedOn)} />
            <KV k="Delivery" v={check.method} />
            {check.returnReason && (
              <KV k="Return reason" v={check.returnReason} />
            )}
          </div>
        </div>

        <div className="modal-foot">
          {["pending", "processing"].includes(check.status) && (
            <button
              className="btn btn-ghost"
              onClick={() => onSimulate(check.id)}
            >
              Simulate clearing
            </button>
          )}
          <button className="btn btn-primary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

function KV({ k, v }) {
  return (
    <div className="row2">
      <span className="k">{k}</span>
      <span className="v">{v}</span>
    </div>
  );
}

function Timeline({ check }) {
  const steps = [
    { k: "Written", date: check.issuedOn },
    { k: "Received by bank", date: check.postedOn },
    { k: "Cleared", date: check.clearedOn },
  ];
  let activeIndex = steps.findIndex((s) => !s.date);
  if (check.status === "bounced") activeIndex = 2;
  if (activeIndex === -1) activeIndex = steps.length;

  return (
    <div className="timeline">
      {steps.map((s, i) => {
        const cls =
          i < activeIndex ? "done" : i === activeIndex ? "current" : "";
        return (
          <div key={s.k} className={`tl-item ${cls}`}>
            <div className="tl-dot" />
            <div>
              <div className="tl-k">{s.k}</div>
              <div className="tl-v">
                {check.status === "bounced" && i === 2
                  ? "Returned unpaid"
                  : fmtDate(s.date) || "Waiting…"}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
