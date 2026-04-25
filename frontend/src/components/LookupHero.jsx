import { useState } from "react";

export default function LookupHero({ onSubmit }) {
  const [val, setVal] = useState("");
  return (
    <form
      className="hero"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(val);
      }}
    >
      <h2>Has my check cleared?</h2>
      <p>
        Type the check number (for example <strong>1044</strong>) to see its
        current status, delivery timeline, and when it posted to your account.
      </p>
      <div className="lookup-box">
        <div className="search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <circle cx="11" cy="11" r="6" stroke="#fff" strokeWidth="1.8" />
            <path
              d="M20 20l-3.5-3.5"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <input
            autoFocus
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder="Check number"
            inputMode="numeric"
            aria-label="Check number"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Check status
        </button>
      </div>
    </form>
  );
}
