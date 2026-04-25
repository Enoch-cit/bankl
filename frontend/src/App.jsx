import { useEffect, useMemo, useState, useCallback } from "react";
import Sidebar from "./components/Sidebar.jsx";
import AccountCard from "./components/AccountCard.jsx";
import StatsRow from "./components/StatsRow.jsx";
import Toolbar from "./components/Toolbar.jsx";
import CheckList from "./components/CheckList.jsx";
import CheckDetail from "./components/CheckDetail.jsx";
import LookupHero from "./components/LookupHero.jsx";
import Toasts, { useToasts } from "./components/Toasts.jsx";

const API = "/api";

export default function App() {
  const [view, setView] = useState("dashboard"); // dashboard | lookup
  const [account, setAccount] = useState(null);
  const [checks, setChecks] = useState([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toasts, push } = useToasts();

  const loadAll = useCallback(async () => {
    try {
      const [a, c] = await Promise.all([
        fetch(`${API}/account`).then((r) => r.json()),
        fetch(`${API}/checks`).then((r) => r.json()),
      ]);
      setAccount(a);
      setChecks(c.checks);
    } catch (err) {
      push({
        kind: "err",
        title: "Couldn't reach the bank",
        desc: "Start the backend with `npm start` inside /backend.",
      });
    } finally {
      setLoading(false);
    }
  }, [push]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return checks.filter((c) => {
      if (status !== "all" && c.status !== status) return false;
      if (!needle) return true;
      return [c.payee, c.memo, c.number, c.category]
        .filter(Boolean)
        .some((f) => String(f).toLowerCase().includes(needle));
    });
  }, [checks, q, status]);

  const statusCounts = useMemo(() => {
    const m = { all: checks.length, cleared: 0, processing: 0, pending: 0, bounced: 0, void: 0 };
    checks.forEach((c) => (m[c.status] = (m[c.status] || 0) + 1));
    return m;
  }, [checks]);

  async function lookupByNumber(raw) {
    const num = String(raw).trim().replace(/^#/, "");
    if (!num) return;
    try {
      const res = await fetch(`${API}/checks/lookup/${encodeURIComponent(num)}`);
      if (!res.ok) {
        const { message } = await res.json();
        push({ kind: "err", title: "Not found", desc: message });
        return;
      }
      const data = await res.json();
      setSelected(data);
      push({
        kind: data.status === "cleared" ? "ok" : data.status === "bounced" ? "err" : "warn",
        title: `Check #${data.number} · ${labelFor(data.status)}`,
        desc: `${data.payee} · ${fmtUsd(data.amount)}`,
      });
    } catch (err) {
      push({ kind: "err", title: "Lookup failed", desc: "Check your network." });
    }
  }

  async function simulateClear(id) {
    const res = await fetch(`${API}/checks/${id}/simulate-clear`, { method: "POST" });
    if (res.ok) {
      const updated = await res.json();
      setChecks((cur) => cur.map((c) => (c.id === updated.id ? updated : c)));
      setSelected(updated);
      push({
        kind: "ok",
        title: `Check #${updated.number} cleared`,
        desc: `${updated.payee} · ${fmtUsd(updated.amount)} posted to your account.`,
      });
    }
  }

  return (
    <div className="app">
      <Sidebar current={view} onChange={setView} />
      <main className="main">
        {view === "dashboard" && (
          <>
            <Header
              title="Checks"
              sub="Track every check you've written and see exactly what's cleared."
              onLookup={() => setView("lookup")}
            />
            <AccountCard account={account} loading={loading} />
            <StatsRow stats={account?.stats} />
            <Toolbar
              q={q}
              onQ={setQ}
              status={status}
              onStatus={setStatus}
              counts={statusCounts}
            />
            <CheckList
              checks={visible}
              onPick={setSelected}
              loading={loading}
            />
          </>
        )}

        {view === "lookup" && (
          <>
            <Header
              title="Check lookup"
              sub="Enter a check number to see its current status in one click."
              onBack={() => setView("dashboard")}
            />
            <LookupHero onSubmit={lookupByNumber} />
            <div style={{ marginTop: 24 }}>
              <div className="toolbar">
                <div style={{ fontSize: 13, color: "var(--muted)" }}>
                  Recent checks
                </div>
              </div>
              <CheckList
                checks={checks.slice(0, 6)}
                onPick={setSelected}
                loading={loading}
              />
            </div>
          </>
        )}
      </main>

      {selected && (
        <CheckDetail
          check={selected}
          onClose={() => setSelected(null)}
          onSimulate={simulateClear}
        />
      )}

      <Toasts toasts={toasts} />
    </div>
  );
}

function Header({ title, sub, onLookup, onBack }) {
  return (
    <div className="topbar">
      <div>
        <h1>{title}</h1>
        <div className="sub">{sub}</div>
      </div>
      <div className="actions">
        {onBack && (
          <button className="btn btn-ghost" onClick={onBack}>
            ← Back
          </button>
        )}
        {onLookup && (
          <button className="btn btn-primary" onClick={onLookup}>
            Lookup a check
          </button>
        )}
      </div>
    </div>
  );
}

export function fmtUsd(n) {
  if (n == null) return "—";
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function labelFor(status) {
  return {
    cleared: "Cleared",
    pending: "In the mail",
    processing: "Processing",
    bounced: "Returned",
    void: "Voided",
  }[status] || status;
}

export function fmtDate(d) {
  if (!d) return "—";
  return new Date(d + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
