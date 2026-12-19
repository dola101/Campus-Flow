import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import ConfirmModal from "../components/ConfirmModal";
import CourseForm from "../components/CourseForm";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, tasks, updateCourse, deleteCourse, addTask } = useApp();
  const [modal, setModal] = useState(null); // "edit" | "delete" | "task"
  const course = courses.find((c) => c.id === Number(id));

  if (!course) return <div className="state"><p>This course doesn't exist.</p><Link to="/courses">Back to courses</Link></div>;

  return (
    <>
      <Link to="/courses" className="muted">← All courses</Link>
      <div className="head"><h2>{course.name}</h2>
        <div className="actions">
          <button onClick={() => setModal("edit")}>Edit</button>
          <button className="danger" onClick={() => setModal("delete")}>Delete</button>
        </div>
      </div>
      <p className="muted">{course.code} · {course.instructor}</p>
      <p>{course.description}</p>
      <div className="head"><h3>Tasks</h3><button className="primary" onClick={() => setModal("task")}>Add task</button></div>
      <TaskList tasks={tasks.filter((t) => t.courseId === course.id)} />

      {modal === "edit" && (
        <Modal title="Edit course" onClose={() => setModal(null)}>
          <CourseForm initial={course} onCancel={() => setModal(null)}
            onSubmit={async (d) => { if (await updateCourse(course.id, d)) setModal(null); }} />
        </Modal>
      )}
      {modal === "task" && (
        <Modal title="Add task" onClose={() => setModal(null)}>
          <TaskForm defaultCourseId={course.id} onCancel={() => setModal(null)}
            onSubmit={async (d) => { if (await addTask(d)) setModal(null); }} />
        </Modal>
      )}
      {modal === "delete" && (
        <ConfirmModal message={`Delete "${course.name}" and all of its tasks?`} onCancel={() => setModal(null)}
          onConfirm={async () => { if (await deleteCourse(course.id)) navigate("/courses"); }} />
      )}
    </>
  );
}
