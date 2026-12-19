import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { STATUSES } from "../constants";

export default function Dashboard() {
  const { courses, tasks } = useApp();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = tasks
    .filter((t) => t.status !== "Completed" && t.dueDate >= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);
  const recent = [...tasks].sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || "")).slice(0, 5);

  return (
    <>
      <h2>Dashboard</h2>
      <div className="grid">
        <Link to="/courses" className="card stat"><b>{courses.length}</b><span>Courses</span></Link>
        <Link to="/tasks" className="card stat"><b>{tasks.length}</b><span>Tasks</span></Link>
        {STATUSES.map((s) => (
          <div key={s} className="card stat"><b>{tasks.filter((t) => t.status === s).length}</b><span>{s}</span></div>
        ))}
      </div>
      <div className="two cols">
        <section>
          <h3>Upcoming deadlines</h3>
          {upcoming.length ? (
            <ul className="list">
              {upcoming.map((t) => (
                <li key={t.id} className="card"><Link to={`/tasks/${t.id}`}>{t.title}</Link><div className="muted">Due {t.dueDate}</div></li>
              ))}
            </ul>
          ) : <p className="empty">No upcoming deadlines.</p>}
        </section>
        <section>
          <h3>Recently updated</h3>
          {recent.length ? (
            <ul className="list">
              {recent.map((t) => (
                <li key={t.id} className="card"><Link to={`/tasks/${t.id}`}>{t.title}</Link><div className="muted">{t.status}</div></li>
              ))}
            </ul>
          ) : <p className="empty">Nothing updated yet.</p>}
        </section>
      </div>
    </>
  );
}
