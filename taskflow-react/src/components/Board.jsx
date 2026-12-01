import Column from "./Column";

export default function Board({ tasks, onDelete, onMove }) {
  const todoTasks = tasks.filter((t) => t.status === "todo");
  const doneTasks = tasks.filter((t) => t.status === "done");
  const inProgressTasks = tasks.filter((t) => t.status === "doing");

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-900">
          Task Board
        </h2>

        <span className="text-sm text-slate-500">
          Kanban View
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Column
          title="To Do"
          status="todo"
          tasks={todoTasks}
          onDelete={onDelete}
          onMove={onMove}
        />

        <Column
          title="In Progress"
          status="doing"
          tasks={inProgressTasks}
          onDelete={onDelete}
          onMove={onMove}
        />

        <Column
          title="Done"
          status="done"
          tasks={doneTasks}
          onDelete={onDelete}
          onMove={onMove}
        />
      </div>
    </section>
  );
}