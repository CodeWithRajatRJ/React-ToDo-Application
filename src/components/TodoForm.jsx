import { useState } from 'react'
import { Plus } from 'lucide-react'

export default function TodoForm({ onAddTask }) {
  const [taskText, setTaskText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const cleanedText = taskText.trim()

    if (!cleanedText) {
      alert('Task is empty')
      return
    }

    onAddTask(cleanedText)
    setTaskText('')
  }

  return (
    <form onSubmit={handleSubmit} className="mb-7">
      <label htmlFor="task" className="mb-2 block text-sm font-semibold text-slate-700">
        Add a new task
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="task"
          type="text"
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
          placeholder="What do you need to get done?"
          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 active:translate-y-0"
        >
          <Plus size={18} /> Add task
        </button>
      </div>
    </form>
  )
}
