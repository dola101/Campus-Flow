import { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { PRIORITIES, PRIORITY_RANK, STATUSES } from "../constants";
import Modal from "../components/Modal";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Tasks() {
  const { tasks, courses, addTask } = useApp();
  const [adding, setAdding] = useState(false);
  const [f, setF] = useState({ q: "", status: "all", priority: "all", course: "all", sort: "due" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  // Search + filters can be combined; then sort
  const visible = useMemo(() => {
    return tasks
      .filter((t) => t.title.toLowerCase().includes(f.q.trim().toLowerCase()))
      .filter((t) => f.status === "all" || t.status === f.status)
      .filter((t) => f.priority === "all" || t.priority === f.priority)
      .filter((t) => f.course === "all" || t.courseId === Number(f.course))
      .sort((a, b) =>
        f.sort === "due"
          ? a.dueDate.localeCompare(b.dueDate)
          : PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority]
      );
  }, [tasks, f]);

  return (
    <>
      <div className="head"><h2>Tasks</h2><button className="primary" onClick={() => setAdding(true)}>Add task</button></div>
      <div className="filters card">
        <input placeholder="Search by title" value={f.q} onChange={set("q")} />
        <select value={f.status} onChange={set("status")}>
          <option value="all">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={f.priority} onChange={set("priority")}>
          <option value="all">All priorities</option>{PRIORITIES.map((p) => <option key={p}>{p}</option>)}
        </select>
        <select value={f.course} onChange={set("course")}>
          <option value="all">All courses</option>{courses.map((c) => <option key={c.id} value={c.id}>{c.code}</option>)}
        </select>
        <select value={f.sort} onChange={set("sort")}>
          <option value="due">Sort by due date</option><option value="priority">Sort by priority</option>
        </select>
      </div>
      <TaskList tasks={visible} />
      {adding && (
        <Modal title="Add task" onClose={() => setAdding(false)}>
          <TaskForm onCancel={() => setAdding(false)} onSubmit={async (d) => { if (await addTask(d)) setAdding(false); }} />
        </Modal>
      )}
    </>
  );
}
