import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Profile() {
  const { profile, saveProfile } = useApp();
  const [form, setForm] = useState(profile);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <>
      <h2>Profile & settings</h2>
      <form className="card narrow" onSubmit={(e) => { e.preventDefault(); saveProfile(form); }}>
        <label>Name<input required value={form.name} onChange={set("name")} /></label>
        <label>Email<input type="email" required value={form.email} onChange={set("email")} /></label>
        <label>University<input value={form.university} onChange={set("university")} /></label>
        <label>Major<input value={form.major} onChange={set("major")} /></label>
        <label>Theme
          <select value={form.theme} onChange={set("theme")}>
            <option value="light">Light</option><option value="dark">Dark</option>
          </select>
        </label>
        <button className="primary">Save changes</button>
      </form>
    </>
  );
}
