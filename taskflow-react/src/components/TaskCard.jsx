export default function TaskCard({ task, onDelete, onMove }) {
  const priorityClass =
    task.priority === "high"
      ? "bg-red-50 text-red-600"
      : "bg-slate-100 text-slate-600";

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md">
      <span
        className={`inline-block rounded-md px-2.5 py-1 text-xs font-medium capitalize ${priorityClass}`}
      >
        {task.priority} priority
      </span>

      <h3 className="mt-3 break-words font-semibold text-slate-800">
        {task.title}
      </h3>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
        {task.status !== "done" ? (
          <button
            type="button"
            onClick={() => onMove(task.id)}
            className="cursor-pointer rounded-md bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-600 hover:bg-indigo-100"
          >
            Move →
          </button>
        ) : (
          <span className="text-xs font-medium text-emerald-600">
            ✓ Completed
          </span>
        )}

        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium text-slate-400 hover:bg-red-50 hover:text-red-600"
        >
          Delete
        </button>
      </div>
    </article>
  );
}