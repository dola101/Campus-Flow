import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import { PRIORITIES, STATUSES } from "../constants";

export default function TaskForm({ initial, defaultCourseId, onSubmit, onCancel }) {
  const { courses } = useApp();
  const [form, setForm] = useState({
    title: "", description: "", courseId: defaultCourseId ?? courses[0]?.id ?? "",
    dueDate: "", priority: "Medium", status: "To Do", ...initial,
  });
  const firstRef = useRef(null);
  useEffect(() => { firstRef.current?.focus(); }, []);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (!courses.length) return <p>Add a course first, then you can create tasks for it.</p>;

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
      <label>Title<input ref={firstRef} required value={form.title} onChange={set("title")} /></label>
      <label>Description<textarea rows="3" value={form.description} onChange={set("description")} /></label>
      <label>Course
        <select required value={form.courseId} onChange={set("courseId")}>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.code} – {c.name}</option>)}
        </select>
      </label>
      <label>Due date<input type="date" required value={form.dueDate} onChange={set("dueDate")} /></label>
      <div className="two">
        <label>Priority
          <select value={form.priority} onChange={set("priority")}>{PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select>
        </label>
        <label>Status
          <select value={form.status} onChange={set("status")}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
      </div>
      <div className="actions end">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button className="primary">Save task</button>
      </div>
    </form>
  );
}
