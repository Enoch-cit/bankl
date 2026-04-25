import { fmtUsd, fmtDate, labelFor } from "../App.jsx";

export default function CheckList({ checks, onPick, loading }) {
  if (loading) {
    return (
      <div className="list-wrap">
        <div className="empty">Loading your checks…</div>
      </div>
    );
  }

  if (!checks.length) {
    return (
      <div className="list-wrap">
        <div className="empty">
          <h4>No checks match</h4>
          <div>Try a different search term or filter.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="list-wrap" role="table" aria-label="Checks">
      <div className="list-head" role="row">
        <div className="c-num" role="columnheader">Check #</div>
        <div role="columnheader">Payee</div>
        <div className="c-cat" role="columnheader">Category</div>
        <div role="columnheader" style={{ textAlign: "right" }}>
          Amount
        </div>
        <div className="c-date" role="columnheader">Issued</div>
        <div role="columnheader">Status</div>
      </div>
      {checks.map((c) => (
        <div
          key={c.id}
          role="row"
          className="row"
          onClick={() => onPick(c)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onPick(c);
            }
          }}
        >
          <div className="num num-cell">#{c.number}</div>
          <div>
            <div className="payee">{c.payee}</div>
            {c.memo && <div className="memo">{c.memo}</div>}
          </div>
          <div className="cat" style={{ color: "var(--muted)", fontSize: 13 }}>
            {c.category || "—"}
          </div>
          <div className="amt" style={{ textAlign: "right" }}>
            {fmtUsd(c.amount)}
          </div>
          <div className="date">{fmtDate(c.issuedOn)}</div>
          <div>
            <span className={`badge b-${c.status}`}>
              <span className="bdot" />
              {labelFor(c.status)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
