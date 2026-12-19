import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { STATUSES } from "../constants";
import Modal from "../components/Modal";
import ConfirmModal from "../components/ConfirmModal";
import TaskForm from "../components/TaskForm";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, courses, updateTask, setTaskStatus, deleteTask } = useApp();
  const [modal, setModal] = useState(null);
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) return <div className="state"><p>This task doesn't exist.</p><Link to="/tasks">Back to tasks</Link></div>;
  const course = courses.find((c) => c.id === task.courseId);

  return (
    <>
      <Link to="/tasks" className="muted">← All tasks</Link>
      <div className="head"><h2>{task.title}</h2>
        <div className="actions">
          <button onClick={() => setModal("edit")}>Edit</button>
          <button className="danger" onClick={() => setModal("delete")}>Delete</button>
        </div>
      </div>
      <div className="card details">
        <p>{task.description || "No description."}</p>
        <p><b>Course:</b> {course ? <Link to={`/courses/${course.id}`}>{course.code} – {course.name}</Link> : "—"}</p>
        <p><b>Due date:</b> {task.dueDate}</p>
        <p><b>Priority:</b> <span className={`badge p-${task.priority}`}>{task.priority}</span></p>
        <p><b>Status:</b>{" "}
          <select value={task.status} onChange={(e) => setTaskStatus(task.id, e.target.value)}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </p>
      </div>
      {modal === "edit" && (
        <Modal title="Edit task" onClose={() => setModal(null)}>
          <TaskForm initial={task} onCancel={() => setModal(null)}
            onSubmit={async (d) => { if (await updateTask(task.id, d)) setModal(null); }} />
        </Modal>
      )}
      {modal === "delete" && (
        <ConfirmModal message={`Delete "${task.title}"? This can't be undone.`} onCancel={() => setModal(null)}
          onConfirm={async () => { if (await deleteTask(task.id)) navigate("/tasks"); }} />
      )}
    </>
  );
}
