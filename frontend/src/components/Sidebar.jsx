export default function Sidebar({ current, onChange }) {
  const items = [
    { id: "dashboard", label: "Dashboard", icon: HomeIcon },
    { id: "lookup", label: "Check lookup", icon: SearchIcon },
  ];
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-mark">
          <LogoMark />
        </div>
        Clearwave
      </div>
      <nav>
        {items.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={current === id ? "active" : ""}
            onClick={() => onChange(id)}
          >
            <Icon />
            {label}
          </button>
        ))}
      </nav>
      <div className="footer">
        Sample data · not a real bank account.
        <br />
        Design & build: demo by Clearwave.
      </div>
    </aside>
  );
}

function LogoMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 12c3-4 6-4 9 0s6 4 9 0"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M3 17c3-4 6-4 9 0s6 4 9 0"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-5v-6h-4v6H5a1 1 0 01-1-1v-9z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M20 20l-3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
