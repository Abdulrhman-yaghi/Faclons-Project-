export default function Header({ count }) {
    return (
        <header className="flex items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">
                    Task<span className="text-indigo-600">Flow</span>
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Organize your work, one task at a time.
                </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl px-5 py-3 text-center">
                <p className="text-2xl font-bold text-indigo-600">
                    {count}
                </p>

                <p className="text-xs text-slate-500">
                    Total Tasks
                </p>
            </div>
        </header>
    );
}