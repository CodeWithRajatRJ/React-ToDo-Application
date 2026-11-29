import { Check, Trash2 } from 'lucide-react'

export default function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-3 py-3 transition hover:border-indigo-100 hover:bg-indigo-50/40 sm:px-4">
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
        aria-pressed={task.completed}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition ${
          task.completed
            ? 'border-emerald-500 bg-emerald-500 text-white'
            : 'border-slate-300 bg-white text-transparent hover:border-indigo-500'
        }`}
      >
        <Check size={15} strokeWidth={3} />
      </button>

      <span
        className={`min-w-0 flex-1 break-words text-sm sm:text-base ${
          task.completed ? 'text-slate-400 line-through' : 'text-slate-700'
        }`}
      >
        {task.text}
      </span>

      <button
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.text}`}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
      >
        <Trash2 size={17} />
      </button>
    </li>
  )
}
