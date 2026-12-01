import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("low");
  const [status, setStatus] = useState("todo");

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "") return;

    onAdd(title.trim(), priority, status);

    setTitle("");
    setPriority("low");
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelClass = "text-sm font-medium text-slate-700";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Create a new task
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Fill in the details to add a task to your board.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-5 grid grid-cols-1 items-end gap-4 md:grid-cols-6"
      >
        <div className="flex flex-col gap-2 md:col-span-3">
          <label htmlFor="title" className={labelClass}>
            Task title
          </label>

          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="priority" className={labelClass}>
            Priority
          </label>

          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className={inputClass}
          >
            <option value="low">Low</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="status" className={labelClass}>
            Status
          </label>

          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={inputClass}
          >
            <option value="todo">To Do</option>
            <option value="doing">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer"
        >
          + Add Task
        </button>
      </form>
    </section>
  );
}