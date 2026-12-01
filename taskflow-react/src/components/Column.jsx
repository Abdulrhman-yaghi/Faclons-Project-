import TaskCard from "./TaskCard";

const statusColors = {
  todo: "bg-slate-400",
  doing: "bg-amber-500",
  done: "bg-emerald-500",
};

export default function Column({
  title,
  status,
  tasks,
  onDelete,
  onMove,
}) {
  return (
    <section className="min-h-80 rounded-xl border border-slate-200 bg-slate-200/50 p-4">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`h-2.5 w-2.5 rounded-full ${statusColors[status]}`}
          />

          <h3 className="font-semibold text-slate-700">
            {title}
          </h3>
        </div>

        <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-600">
          {tasks.length}
        </span>
      </div>

      <div className="space-y-3">
        {tasks.map((t) => (
          <TaskCard
            key={t.id}
            task={t}
            onDelete={onDelete}
            onMove={onMove}
          />
        ))}

        {tasks.length === 0 && (
          <div className="rounded-lg border border-dashed border-slate-300 py-8 text-center">
            <p className="text-sm text-slate-400">
              No tasks yet
            </p>
          </div>
        )}
      </div>
    </section>
  );
}