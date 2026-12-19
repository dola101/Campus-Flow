import { createContext, useCallback, useContext, useEffect, useState } from "react";
import api from "../api/api";

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  // GET
  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [c, t, p] = await Promise.all([api.get("/courses"), api.get("/tasks"), api.get("/profile")]);
      setCourses(c.data);
      setTasks(t.data);
      setProfile(p.data);
    } catch {
      setError("Could not load data. Make sure the API server is running (npm run server).");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    document.documentElement.dataset.theme = profile?.theme || "light";
  }, [profile?.theme]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  // Runs an API action, shows success/error feedback, returns result or null
  const run = async (fn, okMsg) => {
    try {
      const res = await fn();
      setToast({ type: "success", text: okMsg });
      return res;
    } catch {
      setToast({ type: "error", text: "Something went wrong. Please try again." });
      return null;
    }
  };
  const now = () => new Date().toISOString();
  const normTask = (d) => ({ ...d, courseId: Number(d.courseId) });

  // ----- Courses -----
  const addCourse = (d) => run(async () => {
    const { data } = await api.post("/courses", d);
    setCourses((p) => [...p, data]);
    return data;
  }, "Course added");

  const updateCourse = (id, d) => run(async () => {
    const { data } = await api.put(`/courses/${id}`, { ...d, id });
    setCourses((p) => p.map((c) => (c.id === id ? data : c)));
    return data;
  }, "Course updated");

  const deleteCourse = (id) => run(async () => {
    await api.delete(`/courses/${id}?_dependent=tasks`); // also removes its tasks
    setCourses((p) => p.filter((c) => c.id !== id));
    setTasks((p) => p.filter((t) => t.courseId !== id));
    return true;
  }, "Course deleted");

  // ----- Tasks -----
  const addTask = (d) => run(async () => {
    const { data } = await api.post("/tasks", { ...normTask(d), updatedAt: now() });
    setTasks((p) => [...p, data]);
    return data;
  }, "Task added");

  const updateTask = (id, d) => run(async () => {
    const { data } = await api.put(`/tasks/${id}`, { ...normTask(d), id, updatedAt: now() });
    setTasks((p) => p.map((t) => (t.id === id ? data : t)));
    return data;
  }, "Task updated");

  const setTaskStatus = (id, status) => run(async () => {
    const { data } = await api.patch(`/tasks/${id}`, { status, updatedAt: now() });
    setTasks((p) => p.map((t) => (t.id === id ? data : t)));
    return data;
  }, "Status updated");

  const deleteTask = (id) => run(async () => {
    await api.delete(`/tasks/${id}`);
    setTasks((p) => p.filter((t) => t.id !== id));
    return true;
  }, "Task deleted");

  // ----- Profile -----
  const saveProfile = (d) => run(async () => {
    const { data } = await api.put("/profile", d);
    setProfile(data);
    return data;
  }, "Profile saved");

  const value = {
    courses, tasks, profile, loading, error, toast, load,
    addCourse, updateCourse, deleteCourse,
    addTask, updateTask, setTaskStatus, deleteTask, saveProfile,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
