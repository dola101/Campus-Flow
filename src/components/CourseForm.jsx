import { useEffect, useRef, useState } from "react";

const empty = { name: "", code: "", instructor: "", description: "" };

export default function CourseForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState({ ...empty, ...initial });
  const firstRef = useRef(null);
  useEffect(() => { firstRef.current?.focus(); }, []);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
      <label>Course name<input ref={firstRef} required value={form.name} onChange={set("name")} /></label>
      <label>Course code<input required value={form.code} onChange={set("code")} /></label>
      <label>Instructor<input required value={form.instructor} onChange={set("instructor")} /></label>
      <label>Description<textarea rows="3" value={form.description} onChange={set("description")} /></label>
      <div className="actions end">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button className="primary">Save course</button>
      </div>
    </form>
  );
}
