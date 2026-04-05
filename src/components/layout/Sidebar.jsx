import { useContext } from "react";
import { AppStateContext } from "../../context/appStateContext.js";
import "./Sidebar.css";

const routes = [
  { id: "dashboard", label: "Dashboard", icon: IconLayout },
  { id: "transactions", label: "Transactions", icon: IconList },
  { id: "insights", label: "Insights", icon: IconChart },
];

export function Sidebar() {
  const { activeRoute, setRoute, sidebarOpen, closeSidebar } =
    useContext(AppStateContext);

  return (
    <>
      <button
        type="button"
        className={`sidebar-backdrop ${sidebarOpen ? "sidebar-backdrop--open" : ""}`}
        aria-label="Close menu"
        onClick={closeSidebar}
      />
      <aside className={`sidebar ${sidebarOpen ? "sidebar--open" : ""}`}>
        <div className="sidebar__brand">
          <div className="sidebar__logo" aria-hidden>
            F
          </div>
          <div>
            <div className="sidebar__title">FinTrack</div>
            <div className="sidebar__subtitle">Personal finance</div>
          </div>
        </div>
        <nav className="sidebar__nav" aria-label="Main">
          {routes.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`sidebar__link ${activeRoute === r.id ? "sidebar__link--active" : ""}`}
              onClick={() => setRoute(r.id)}
            >
              <r.icon className="sidebar__link-icon" />
              {r.label}
            </button>
          ))}
        </nav>
        <div className="sidebar__footer">
          <p className="sidebar__hint">
            Demo app with mock data. Switch role in the header to try viewer vs
            admin.
          </p>
        </div>
      </aside>
    </>
  );
}

function IconLayout({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  );
}

function IconList({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <circle cx="4" cy="6" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="4" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="4" cy="18" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconChart({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 3v18h18" />
      <path d="M7 14l4-4 4 4 6-8" />
    </svg>
  );
}
