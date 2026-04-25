export default function Toolbar({ q, onQ, status, onStatus, counts }) {
  const filters = [
    { id: "all", label: "All" },
    { id: "cleared", label: "Cleared" },
    { id: "processing", label: "Processing" },
    { id: "pending", label: "In the mail" },
    { id: "bounced", label: "Returned" },
    { id: "void", label: "Void" },
  ];
  return (
    <div className="toolbar">
      <div className="search">
        <SearchIcon />
        <input
          value={q}
          onChange={(e) => onQ(e.target.value)}
          placeholder="Search by payee, memo, check number…"
          aria-label="Search checks"
        />
        {q && (
          <button className="btn-subtle" onClick={() => onQ("")}>
            Clear
          </button>
        )}
      </div>
      <div className="chips" role="tablist">
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={status === f.id}
            className={"chip " + (status === f.id ? "active" : "")}
            onClick={() => onStatus(f.id)}
          >
            {f.label}
            {counts && counts[f.id] != null && (
              <span className="count">{counts[f.id]}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6" stroke="var(--muted)" strokeWidth="1.8" />
      <path
        d="M20 20l-3.5-3.5"
        stroke="var(--muted)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
