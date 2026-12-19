import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { STATUSES } from "../constants";
import Modal from "./Modal";
import ConfirmModal from "./ConfirmModal";
import TaskForm from "./TaskForm";

export default function TaskList({ tasks }) {
  const { courses, setTaskStatus, updateTask, deleteTask } = useApp();
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  if (!tasks.length) return <p className="empty">No tasks match. Add a task or change your filters.</p>;

  return (
    <>
      <ul className="list">
        {tasks.map((t) => {
          const course = courses.find((c) => c.id === t.courseId);
          return (
            <li key={t.id} className="card row">
              <div>
                <Link to={`/tasks/${t.id}`}><strong>{t.title}</strong></Link>
                <div className="muted">
                  {course?.code} · Due {t.dueDate} <span className={`badge p-${t.priority}`}>{t.priority}</span>
                </div>
              </div>
              <div className="actions">
                <select value={t.status} onChange={(e) => setTaskStatus(t.id, e.target.value)} aria-label="Status">
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button onClick={() => setEditing(t)}>Edit</button>
                <button className="danger" onClick={() => setDeleting(t)}>Delete</button>
              </div>
            </li>
          );
        })}
      </ul>
      {editing && (
        <Modal title="Edit task" onClose={() => setEditing(null)}>
          <TaskForm initial={editing} onCancel={() => setEditing(null)}
            onSubmit={async (d) => { if (await updateTask(editing.id, d)) setEditing(null); }} />
        </Modal>
      )}
      {deleting && (
        <ConfirmModal message={`Delete "${deleting.title}"? This can't be undone.`}
          onCancel={() => setDeleting(null)}
          onConfirm={async () => { await deleteTask(deleting.id); setDeleting(null); }} />
      )}
    </>
  );
}
