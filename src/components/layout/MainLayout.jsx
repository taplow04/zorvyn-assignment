import { useContext } from "react";
import { AppStateContext } from "../../context/appStateContext.js";
import { Sidebar } from "./Sidebar";
import "./MainLayout.css";

const titles = {
  dashboard: "Dashboard",
  transactions: "Transactions",
  insights: "Insights",
};

export function MainLayout({ children }) {
  const {
    activeRoute,
    role,
    setRole,
    sidebarOpen,
    toggleSidebar,
    theme,
    toggleTheme,
  } = useContext(AppStateContext);

  return (
    <div className="main-layout">
      <Sidebar />
      <div
        className={`main-layout__content ${sidebarOpen ? "main-layout__content--sidebar-open" : ""}`}
      >
        <header className="main-header">
          <div className="main-header__left">
            <button
              type="button"
              className="icon-btn"
              aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
              aria-pressed={sidebarOpen}
              onClick={toggleSidebar}
            >
              <IconPanelLeft />
            </button>
            <h1 className="main-header__title">{titles[activeRoute]}</h1>
          </div>
          <div className="main-header__actions">
            <button
              type="button"
              className="icon-btn"
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              onClick={toggleTheme}
            >
              {theme === "dark" ? <IconSun /> : <IconMoon />}
            </button>
            <div className="role-field">
              <label htmlFor="role-select">Role</label>
              <select
                id="role-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="viewer">Viewer (read-only)</option>
                <option value="admin">Admin (edit data)</option>
              </select>
            </div>
          </div>
        </header>
        <main className="main-layout__main">{children}</main>
      </div>
    </div>
  );
}

function IconPanelLeft() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="9" y1="3" x2="9" y2="21" />
    </svg>
  );
}

function IconSun() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function IconMoon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
