import { ListChecks } from 'lucide-react'
import TodoItem from './TodoItem'

export default function TodoList({ tasks, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-12 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-indigo-500 shadow-sm">
          <ListChecks size={23} />
        </div>
        <h2 className="font-semibold text-slate-700">Your list is clear!</h2>
        <p className="mt-1 text-sm text-slate-400">Add a task above to get started.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-800">Your tasks</h2>
        <span className="text-xs font-medium text-slate-400">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>
      <ul className="space-y-2">
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={onToggleTask}
            onDelete={onDeleteTask}
          />
        ))}
      </ul>
    </div>
  )
}
