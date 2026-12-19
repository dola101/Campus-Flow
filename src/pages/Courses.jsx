import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import ConfirmModal from "../components/ConfirmModal";
import CourseForm from "../components/CourseForm";

export default function Courses() {
  const { courses, tasks, addCourse, updateCourse, deleteCourse } = useApp();
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  return (
    <>
      <div className="head"><h2>Courses</h2><button className="primary" onClick={() => setAdding(true)}>Add course</button></div>
      {!courses.length && <p className="empty">No courses yet. Add your first course.</p>}
      <div className="grid wide">
        {courses.map((c) => (
          <div key={c.id} className="card">
            <Link to={`/courses/${c.id}`}><h3>{c.name}</h3></Link>
            <p className="muted">{c.code} · {c.instructor}</p>
            <p>{c.description}</p>
            <p className="muted">{tasks.filter((t) => t.courseId === c.id).length} tasks</p>
            <div className="actions">
              <button onClick={() => setEditing(c)}>Edit</button>
              <button className="danger" onClick={() => setDeleting(c)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {adding && (
        <Modal title="Add course" onClose={() => setAdding(false)}>
          <CourseForm onCancel={() => setAdding(false)} onSubmit={async (d) => { if (await addCourse(d)) setAdding(false); }} />
        </Modal>
      )}
      {editing && (
        <Modal title="Edit course" onClose={() => setEditing(null)}>
          <CourseForm initial={editing} onCancel={() => setEditing(null)}
            onSubmit={async (d) => { if (await updateCourse(editing.id, d)) setEditing(null); }} />
        </Modal>
      )}
      {deleting && (
        <ConfirmModal message={`Delete "${deleting.name}" and all of its tasks? This can't be undone.`}
          onCancel={() => setDeleting(null)}
          onConfirm={async () => { await deleteCourse(deleting.id); setDeleting(null); }} />
      )}
    </>
  );
}
