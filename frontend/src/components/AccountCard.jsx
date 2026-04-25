import { fmtUsd } from "../App.jsx";

export default function AccountCard({ account, loading }) {
  if (loading || !account) {
    return (
      <div className="account-card" aria-busy="true">
        <div className="label">Available balance</div>
        <div className="balance" style={{ opacity: 0.5 }}>Loading…</div>
      </div>
    );
  }
  return (
    <div className="account-card">
      <div className="label">Available balance</div>
      <div className="balance">{fmtUsd(account.available)}</div>
      <div className="meta">
        <div className="item">
          <div className="k">Account holder</div>
          <div className="v" style={{ fontFamily: "inherit" }}>
            {account.holder}
          </div>
        </div>
        <div className="item">
          <div className="k">{account.bank}</div>
          <div className="v">{account.accountNumber}</div>
        </div>
        <div className="item">
          <div className="k">Pending holds</div>
          <div className="v">{fmtUsd(account.pendingHolds)}</div>
        </div>
        <div className="item">
          <div className="k">Current balance</div>
          <div className="v">{fmtUsd(account.balance)}</div>
        </div>
      </div>
    </div>
  );
}
