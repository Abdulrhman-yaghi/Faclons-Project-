import { useEffect, useState } from "react";
import Board from "../components/Board";
import Header from "../components/Header";
import TaskForm from "../components/TaskForm";

const initialTasks = [
  { id: 1, title: "Add feature", priority: "high", status: "todo" },
  { id: 2, title: "Fix button", priority: "low", status: "doing" },
  { id: 3, title: "Remove button", priority: "low", status: "done" },
];

export default function TaskFlow() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  });
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  // const [tasks, setTasks] = useState(initialTasks)
  const count = tasks.length;

  function addTask(title, priority, status) {
    const newTask = {
      id: crypto.randomUUID(),
      title: title,
      priority: priority,
      status: status,
    };

    setTasks((prev) => [...prev, newTask]);
  }

  function deleteTask(taskId) {
    const newTasks = tasks.filter((t) => t.id !== taskId);
    setTasks(newTasks);
  }

  function moveTask(taskId) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, status: t.status === "todo" ? "doing" : "done" }
          : t,
      ),
    );
  }
  return (
    <div className="min-h-screen bg-slate-100">
      <main className="max-w-7xl mx-auto px-4 py-8 md:px-8 space-y-8">
        <Header count={count} />
        <TaskForm onAdd={addTask} />
        <Board tasks={tasks} onDelete={deleteTask} onMove={moveTask} />
      </main>
    </div>
  );
}
