import { NavLink, Outlet } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Layout() {
  const { loading, error, load, toast, profile } = useApp();
  const links = [
    ["/", "Dashboard"],
    ["/courses", "Courses"],
    ["/tasks", "Tasks"],
    ["/profile", "Profile"],
  ];
  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Campus Flow</h1>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>
          ))}
        </nav>
        {profile && <p className="muted side-user">{profile.name}</p>}
      </aside>
      <main>
        {loading ? (
          <p className="state">Loading your data…</p>
        ) : error ? (
          <div className="state error">
            <p>{error}</p>
            <button onClick={load}>Try again</button>
          </div>
        ) : (
          <Outlet />
        )}
      </main>
      {toast && <div className={`toast ${toast.type}`}>{toast.text}</div>}
    </div>
  );
}
