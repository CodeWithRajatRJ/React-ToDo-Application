import { useMemo, useState } from 'react'
import { CheckCheck, ClipboardList, ListTodo, Sparkles } from 'lucide-react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

export default function App() {
  const [tasks, setTasks] = useState([])

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  )

  function addTask(text) {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    }
    setTasks((currentTasks) => [newTask, ...currentTasks])
  }

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  return (
    <main className="min-h-screen px-4 py-10 sm:py-16">
      <section className="mx-auto w-full max-w-2xl">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <ListTodo size={28} />
          </div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">
            <Sparkles size={13} /> Make today count
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            My To-Do List
          </h1>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            A little progress every day adds up.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/60">
          <div className="grid grid-cols-2 divide-x divide-slate-100 border-b border-slate-100">
            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <ClipboardList size={17} /> Total tasks
              </div>
              <p className="mt-2 text-3xl font-bold text-slate-900">{tasks.length}</p>
            </div>
            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <CheckCheck size={17} /> Completed
              </div>
              <p className="mt-2 text-3xl font-bold text-emerald-600">{completedCount}</p>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <TodoForm onAddTask={addTask} />
            <TodoList
              tasks={tasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
            />
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Stay focused. You’ve got this!
        </p>
      </section>
    </main>
  )
}
